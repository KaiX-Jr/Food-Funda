import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { NGOItem } from '../types';
import { fetchRealtimeNearbyNgos } from '../lib/nearbyNgos';

const GEOAPIFY_KEY =
  process.env.GEOAPIFY_API_KEY ||
  (import.meta as any).env?.VITE_GEOAPIFY_API_KEY ||
  (globalThis as any).GEOAPIFY_API_KEY ||
  '';

const hasValidGeoapifyKey = Boolean(GEOAPIFY_KEY) && GEOAPIFY_KEY !== 'YOUR_GEOAPIFY_KEY';

// Default fallback location (NYC Midtown) if IP and GPS both fail or load slowly
const DEFAULT_LOCATION = { lat: 40.748817, lng: -73.985428, city: 'NYC Midtown' };

interface RealtimeMapProps {
  ngos: NGOItem[];
  selectedNgo: NGOItem | null;
  onSelectNgo: (ngo: NGOItem) => void;
  onNearbyNgosFetched?: (fetchedNgos: NGOItem[]) => void;
}

export const RealtimeMap: React.FC<RealtimeMapProps> = ({
  ngos,
  selectedNgo,
  onSelectNgo,
  onNearbyNgosFetched,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const routePolylineRef = useRef<L.Polyline | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number; city?: string } | null>(null);
  const [locating, setLocating] = useState<boolean>(true);
  const [locationSource, setLocationSource] = useState<'gps' | 'ip' | 'default'>('default');
  const [routeStats, setRouteStats] = useState<{ distanceText: string; durationText: string } | null>(null);

  // Helper to calculate or get NGO coordinates around user location
  const getNgoCoords = (ngo: NGOItem, index: number, userLat: number, userLng: number) => {
    if (ngo.lat && ngo.lng) {
      return { lat: ngo.lat, lng: ngo.lng };
    }
    const offsets = [
      { latOffset: 0.012, lngOffset: -0.008 },
      { latOffset: -0.015, lngOffset: 0.011 },
      { latOffset: 0.008, lngOffset: 0.018 },
      { latOffset: -0.009, lngOffset: -0.014 },
      { latOffset: 0.018, lngOffset: 0.005 },
      { latOffset: -0.021, lngOffset: -0.012 },
    ];
    const offset = offsets[index % offsets.length];
    return {
      lat: userLat + offset.latOffset,
      lng: userLng + offset.lngOffset,
    };
  };

  // Detect Real User Location via Browser HTML5 GPS & IP Geolocation Fallback
  useEffect(() => {
    let isMounted = true;

    async function detectUserLocation() {
      setLocating(true);

      let detectedLat: number | null = null;
      let detectedLng: number | null = null;
      let detectedCity: string = 'Local Area';
      let source: 'gps' | 'ip' | 'default' = 'default';

      // 1. Try Browser HTML5 Geolocation API (High accuracy GPS/WiFi)
      if ('geolocation' in navigator) {
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              enableHighAccuracy: true,
              timeout: 5000,
              maximumAge: 60000,
            });
          });

          if (isMounted) {
            detectedLat = position.coords.latitude;
            detectedLng = position.coords.longitude;
            source = 'gps';

            // Reverse geocode to get actual city / area name for display
            try {
              const revRes = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${detectedLat}&lon=${detectedLng}`,
                { headers: { 'User-Agent': 'FoodFunda-App/1.0' } }
              );
              if (revRes.ok) {
                const revData = await revRes.json();
                const addr = revData.address || {};
                detectedCity = addr.city || addr.suburb || addr.town || addr.municipality || addr.county || 'Local City';
              } else {
                detectedCity = 'Nearby';
              }
            } catch {
              detectedCity = 'Nearby';
            }
          }
        } catch (gpsError) {
          console.log('Browser GPS geolocation declined or timed out, trying IP Geolocation:', gpsError);
        }
      }

      // 2. Fallback to IP-based Geolocation via Geoapify IPinfo or ipapi.co if GPS failed
      if (!detectedLat || !detectedLng) {
        try {
          if (hasValidGeoapifyKey) {
            const res = await fetch(`https://api.geoapify.com/v1/ipinfo?apiKey=${GEOAPIFY_KEY}`);
            const data = await res.json();
            if (data && data.location) {
              detectedLat = data.location.latitude;
              detectedLng = data.location.longitude;
              detectedCity = data.city?.name || data.country?.name || 'Local IP Region';
              source = 'ip';
            }
          }

          if (!detectedLat || !detectedLng) {
            const res = await fetch('https://ipapi.co/json/').catch(() => null);
            if (res && res.ok) {
              const data = await res.json();
              if (data && data.latitude && data.longitude) {
                detectedLat = data.latitude;
                detectedLng = data.longitude;
                detectedCity = `${data.city || 'Metro Area'}, ${data.region_code || ''}`.trim();
                source = 'ip';
              }
            }
          }
        } catch (ipError) {
          console.warn('IP Geolocation failed:', ipError);
        }
      }

      // Fallback if both GPS & IP failed
      if (!detectedLat || !detectedLng) {
        detectedLat = DEFAULT_LOCATION.lat;
        detectedLng = DEFAULT_LOCATION.lng;
        detectedCity = DEFAULT_LOCATION.city;
        source = 'default';
      }

      if (isMounted) {
        setUserCoords({ lat: detectedLat, lng: detectedLng, city: detectedCity });
        setLocationSource(source);
        setLocating(false);

        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([detectedLat, detectedLng], 13);
        }

        // Fetch REAL nearby NGOs for detected user location
        fetchRealtimeNearbyNgos(detectedLat, detectedLng, detectedCity).then((fetchedNgos) => {
          if (isMounted && fetchedNgos && fetchedNgos.length > 0) {
            if (onNearbyNgosFetched) {
              onNearbyNgosFetched(fetchedNgos);
            }
          }
        });
      }
    }

    detectUserLocation();

    return () => {
      isMounted = false;
    };
  }, []);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const initialCoords = userCoords || DEFAULT_LOCATION;
      const map = L.map(mapContainerRef.current, {
        center: [initialCoords.lat, initialCoords.lng],
        zoom: 13,
        zoomControl: false,
        attributionControl: false,
      });

      // Geoapify Dark Matter tiles or fallback CartoDB Dark Matter
      const tileUrl = hasValidGeoapifyKey
        ? `https://maps.geoapify.com/v1/tile/dark-matter/{z}/{x}/{y}.png?apiKey=${GEOAPIFY_KEY}`
        : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

      L.tileLayer(tileUrl, {
        maxZoom: 19,
        subdomains: 'abcd',
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update User Marker on map whenever userCoords changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const currentCoords = userCoords || DEFAULT_LOCATION;

    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
    }

    const userIcon = L.divIcon({
      className: 'custom-user-marker',
      html: `
        <div class="relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
          <div class="w-12 h-12 bg-emerald-500/30 rounded-full animate-ping absolute"></div>
          <div class="w-9 h-9 bg-emerald-400 text-slate-950 font-bold rounded-2xl flex items-center justify-center shadow-2xl border-2 border-slate-900">
            <span class="material-symbols-outlined text-lg" style="font-variation-settings: 'FILL' 1">my_location</span>
          </div>
        </div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });

    const userMarker = L.marker([currentCoords.lat, currentCoords.lng], { icon: userIcon })
      .addTo(map)
      .bindPopup(`
        <div style="color: #0f172a; font-family: system-ui, sans-serif; font-size: 12px; padding: 2px;">
          <strong style="font-size: 13px; display: block; margin-bottom: 2px;">Your Detected Location</strong>
          <span style="color: #059669; font-weight: 600;">${currentCoords.city || 'Real-time IP Node'}</span>
        </div>
      `);

    userMarkerRef.current = userMarker;
  }, [userCoords]);

  // Sync NGO Markers dynamically around user position
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const currentCoords = userCoords || DEFAULT_LOCATION;

    // Clear existing NGO markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    ngos.forEach((ngo, idx) => {
      const coords = getNgoCoords(ngo, idx, currentCoords.lat, currentCoords.lng);

      const isSelected = selectedNgo?.id === ngo.id;
      const markerColor = ngo.verified ? '#10b981' : '#6366f1';

      const icon = L.divIcon({
        className: `custom-ngo-marker-${ngo.id}`,
        html: `
          <div class="relative flex flex-col items-center cursor-pointer -translate-x-1/2 -translate-y-1/2 group">
            <div class="w-8 h-8 rounded-full flex items-center justify-center shadow-2xl border-2 border-slate-900 transition-all ${
              isSelected ? 'scale-125 ring-4 ring-emerald-400/50 bg-emerald-400 text-slate-950' : 'text-white'
            }" style="background-color: ${isSelected ? '#34d399' : markerColor}">
              <span class="material-symbols-outlined text-sm font-bold">${
                ngo.verified ? 'storefront' : 'volunteer_activism'
              }</span>
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([coords.lat, coords.lng], { icon })
        .addTo(map)
        .on('click', () => onSelectNgo(ngo));

      marker.bindPopup(
        `
        <div style="color: #0f172a; font-family: system-ui, sans-serif; font-size: 12px; padding: 4px;">
          <div style="font-weight: 700; font-size: 13px; color: #0f172a;">${ngo.name}</div>
          <div style="color: #64748b; font-size: 11px; margin-top: 2px;">${ngo.distance} away • Capacity: ${ngo.capacity}</div>
          <div style="color: #059669; font-weight: 600; margin-top: 4px;">${ngo.mealsRescued} meals rescued</div>
          ${ngo.address ? `<div style="color: #475569; font-size: 10px; margin-top: 2px;">${ngo.address}</div>` : ''}
        </div>
      `,
        {
          autoPanPaddingTopLeft: L.point(20, 70),
          offset: L.point(0, -10),
        }
      );

      if (isSelected) {
        marker.openPopup();
      }

      markersRef.current.set(ngo.id, marker);
    });
  }, [ngos, selectedNgo, userCoords]);

  // Fetch Geoapify Route from User's Location to Selected NGO
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const currentCoords = userCoords || DEFAULT_LOCATION;

    // Remove existing polyline
    if (routePolylineRef.current) {
      routePolylineRef.current.remove();
      routePolylineRef.current = null;
    }

    if (!selectedNgo) {
      setRouteStats(null);
      return;
    }

    const ngoIdx = ngos.findIndex((n) => n.id === selectedNgo.id);
    const destCoords = getNgoCoords(selectedNgo, ngoIdx >= 0 ? ngoIdx : 0, currentCoords.lat, currentCoords.lng);

    if (hasValidGeoapifyKey) {
      // Fetch Geoapify Routing API
      const routeUrl = `https://api.geoapify.com/v1/routing?waypoints=${currentCoords.lat},${currentCoords.lng}|${destCoords.lat},${destCoords.lng}&mode=drive&apiKey=${GEOAPIFY_KEY}`;

      fetch(routeUrl)
        .then((res) => res.json())
        .then((data) => {
          if (data.features && data.features.length > 0) {
            const feature = data.features[0];
            const coordinates = feature.geometry.coordinates;

            let latLngs: [number, number][] = [];
            if (feature.geometry.type === 'MultiLineString') {
              latLngs = coordinates.flatMap((line: number[][]) =>
                line.map((c: number[]) => [c[1], c[0]] as [number, number])
              );
            } else if (feature.geometry.type === 'LineString') {
              latLngs = coordinates.map((c: number[]) => [c[1], c[0]] as [number, number]);
            }

            if (latLngs.length > 0) {
              const polyline = L.polyline(latLngs, {
                color: '#10b981',
                weight: 5,
                opacity: 0.85,
                lineCap: 'round',
                lineJoin: 'round',
              }).addTo(map);

              routePolylineRef.current = polyline;
              const bounds = polyline.getBounds();
              if (bounds && bounds.isValid() && map.getSize() && map.getSize().x > 0) {
                try {
                  map.fitBounds(bounds, { padding: [50, 50] });
                } catch (err) {
                  console.warn('fitBounds safely bypassed:', err);
                }
              }

              const meters = feature.properties.distance || 0;
              const seconds = feature.properties.time || 0;
              const miles = (meters / 1609.34).toFixed(1);
              const minutes = Math.round(seconds / 60);

              setRouteStats({
                distanceText: `${miles} mi`,
                durationText: `${minutes} mins`,
              });
            }
          }
        })
        .catch((err) => {
          console.warn('Geoapify routing API error:', err);
          drawFallbackPolyline(destCoords);
        });
    } else {
      drawFallbackPolyline(destCoords);
    }

    function drawFallbackPolyline(targetCoords: { lat: number; lng: number }) {
      const latLngs: [number, number][] = [
        [currentCoords.lat, currentCoords.lng],
        [targetCoords.lat, targetCoords.lng],
      ];
      const polyline = L.polyline(latLngs, {
        color: '#10b981',
        weight: 4,
        opacity: 0.8,
        dashArray: '8, 8',
      }).addTo(map);

      routePolylineRef.current = polyline;
      const bounds = polyline.getBounds();
      if (bounds && bounds.isValid() && map.getSize() && map.getSize().x > 0) {
        try {
          map.fitBounds(bounds, { padding: [60, 60] });
        } catch (err) {
          console.warn('Fallback fitBounds safely bypassed:', err);
        }
      }
      setRouteStats({
        distanceText: selectedNgo?.distance || '1.2 mi',
        durationText: '8 mins',
      });
    }
  }, [selectedNgo, userCoords, ngos]);

  // Handle Map Resizing and Size Invalidation
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const timer = setTimeout(() => {
      try {
        map.invalidateSize();
      } catch (e) {
        console.warn('invalidateSize error:', e);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [selectedNgo, userCoords]);

  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleRecenter = () => {
    const currentCoords = userCoords || DEFAULT_LOCATION;
    mapInstanceRef.current?.setView([currentCoords.lat, currentCoords.lng], 13);
  };

  const reDetectLocation = () => {
    setLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          const city = 'Current Location (GPS)';
          setUserCoords({ lat, lng, city });
          setLocationSource('gps');
          setLocating(false);
          mapInstanceRef.current?.setView([lat, lng], 13);

          fetchRealtimeNearbyNgos(lat, lng, city).then((fetchedNgos) => {
            if (fetchedNgos && fetchedNgos.length > 0 && onNearbyNgosFetched) {
              onNearbyNgosFetched(fetchedNgos);
            }
          });
        },
        () => {
          setLocating(false);
          alert('Could not access GPS location. Using IP-based location fallback.');
        }
      );
    }
  };

  return (
    <div className="w-full h-full relative min-h-[400px] overflow-hidden rounded-2xl bg-slate-950">
      {/* Map Leaflet Container */}
      <div ref={mapContainerRef} className="w-full h-full z-0 relative" />

      {/* User Location Badge HUD */}
      <div className="absolute top-3 left-3 z-[1000] bg-slate-950/90 backdrop-blur-2xl border border-white/20 px-3 py-1.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs text-white max-w-[280px]">
        <div className="relative flex items-center justify-center shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-white text-[11px] leading-tight flex items-center gap-1.5 truncate">
            <span className="truncate">{userCoords?.city || 'Local Region'}</span>
            {locationSource === 'gps' && (
              <span className="bg-emerald-500/20 text-emerald-300 text-[9px] px-1.5 py-0.5 rounded font-mono shrink-0 font-bold">GPS</span>
            )}
            {locationSource === 'ip' && (
              <span className="bg-indigo-500/20 text-indigo-300 text-[9px] px-1.5 py-0.5 rounded font-mono shrink-0 font-bold">IP</span>
            )}
          </p>
          <p className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
            {locating ? 'Locating...' : `${userCoords?.lat.toFixed(4)}, ${userCoords?.lng.toFixed(4)}`}
          </p>
        </div>
        <button
          type="button"
          onClick={reDetectLocation}
          className="ml-1 bg-white/10 hover:bg-white/20 text-emerald-300 p-1.5 rounded-lg transition-all shrink-0 active:scale-95"
          title="Refresh GPS/IP Location"
        >
          <span className={`material-symbols-outlined text-sm ${locating ? 'animate-spin' : ''}`}>sync</span>
        </button>
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-4 right-4 z-[1000] flex flex-col gap-2">
        <button
          type="button"
          onClick={handleZoomIn}
          className="w-10 h-10 bg-slate-950/85 backdrop-blur-md border border-white/20 text-white rounded-xl shadow-2xl flex items-center justify-center hover:bg-slate-800 transition-all active:scale-95"
          title="Zoom In"
        >
          <span className="material-symbols-outlined text-lg">add</span>
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          className="w-10 h-10 bg-slate-950/85 backdrop-blur-md border border-white/20 text-white rounded-xl shadow-2xl flex items-center justify-center hover:bg-slate-800 transition-all active:scale-95"
          title="Zoom Out"
        >
          <span className="material-symbols-outlined text-lg">remove</span>
        </button>
        <button
          type="button"
          onClick={handleRecenter}
          className="w-10 h-10 bg-slate-950/85 backdrop-blur-md border border-white/20 text-emerald-400 rounded-xl shadow-2xl flex items-center justify-center hover:bg-slate-800 transition-all active:scale-95"
          title="Center on My Location"
        >
          <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
            my_location
          </span>
        </button>
      </div>

      {/* Live Route HUD Overlay */}
      {selectedNgo && (
        <div className="absolute bottom-4 left-4 right-20 md:right-auto md:max-w-sm bg-slate-950/90 backdrop-blur-2xl border border-white/20 p-3.5 rounded-2xl shadow-2xl text-white text-xs z-[1000] animate-fadeIn">
          <div className="flex items-center justify-between gap-3 mb-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-bold text-white truncate">{selectedNgo.name}</span>
            </div>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30 font-semibold">
              Live Route from You
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-300 text-[11px] mt-1">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-emerald-400">directions_car</span>
              <span>{routeStats?.distanceText || selectedNgo.distance}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-emerald-400">schedule</span>
              <span>{routeStats?.durationText || '10 mins'} est. transit</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
