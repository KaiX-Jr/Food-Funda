import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const GEOAPIFY_KEY =
  process.env.GEOAPIFY_API_KEY ||
  (import.meta as any).env?.VITE_GEOAPIFY_API_KEY ||
  (globalThis as any).GEOAPIFY_API_KEY ||
  '';

const hasValidGeoapifyKey = Boolean(GEOAPIFY_KEY) && GEOAPIFY_KEY !== 'YOUR_GEOAPIFY_KEY';

interface LocationPickerMapProps {
  addressValue: string;
  onAddressChange: (address: string, coords?: { lat: number; lng: number }) => void;
  id?: string;
}

export const LocationPickerMap: React.FC<LocationPickerMapProps> = ({
  addressValue,
  onAddressChange,
  id = 'location',
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const pinMarkerRef = useRef<L.Marker | null>(null);

  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [isGeocoding, setIsGeocoding] = useState<boolean>(false);
  const [isMapExpanded, setIsMapExpanded] = useState<boolean>(true);

  // Default fallback coords (NYC Midtown) if no GPS / IP
  const defaultCoords = { lat: 40.748817, lng: -73.985428 };

  // Reverse geocode lat/lng to street address
  const reverseGeocode = async (lat: number, lng: number) => {
    setIsGeocoding(true);
    let resolvedAddress = '';

    try {
      if (hasValidGeoapifyKey) {
        const url = `https://api.geoapify.com/1/geocode/reverse?lat=${lat}&lon=${lng}&apiKey=${GEOAPIFY_KEY}`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          if (data && data.features && data.features.length > 0) {
            resolvedAddress = data.features[0].properties.formatted;
          }
        }
      }

      if (!resolvedAddress) {
        // Fallback to OpenStreetMap Nominatim reverse geocoding
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`;
        const res = await fetch(url, { headers: { 'User-Agent': 'RescuEats/1.0' } });
        if (res.ok) {
          const data = await res.json();
          if (data && data.display_name) {
            resolvedAddress = data.display_name;
          }
        }
      }
    } catch (err) {
      console.warn('Reverse geocoding error:', err);
    } finally {
      setIsGeocoding(false);
    }

    if (!resolvedAddress) {
      resolvedAddress = `Pinned Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
    }

    onAddressChange(resolvedAddress, { lat, lng });
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const initialLat = coords?.lat || defaultCoords.lat;
      const initialLng = coords?.lng || defaultCoords.lng;

      const map = L.map(mapContainerRef.current, {
        center: [initialLat, initialLng],
        zoom: 14,
        zoomControl: false,
        attributionControl: false,
      });

      const tileUrl = hasValidGeoapifyKey
        ? `https://maps.geoapify.com/v1/tile/dark-matter/{z}/{x}/{y}.png?apiKey=${GEOAPIFY_KEY}`
        : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

      L.tileLayer(tileUrl, { maxZoom: 19, subdomains: 'abcd' }).addTo(map);

      // Create Custom Pin Icon
      const pinIcon = L.divIcon({
        className: 'custom-pin-picker-marker',
        html: `
          <div class="relative flex items-center justify-center -translate-x-1/2 -translate-y-full cursor-grab active:cursor-grabbing">
            <div class="w-10 h-10 bg-emerald-500/30 rounded-full animate-ping absolute"></div>
            <div class="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-300 text-slate-950 font-bold rounded-full flex items-center justify-center shadow-2xl border-2 border-white">
              <span class="material-symbols-outlined text-xl" style="font-variation-settings: 'FILL' 1">location_on</span>
            </div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
      });

      const marker = L.marker([initialLat, initialLng], {
        icon: pinIcon,
        draggable: true,
      }).addTo(map);

      pinMarkerRef.current = marker;

      // Click map to move pin
      map.on('click', (e: L.LeafletMouseEvent) => {
        const { lat, lng } = e.latlng;
        marker.setLatLng([lat, lng]);
        setCoords({ lat, lng });
        reverseGeocode(lat, lng);
      });

      // Drag pin marker
      marker.on('dragend', () => {
        const latLng = marker.getLatLng();
        setCoords({ lat: latLng.lat, lng: latLng.lng });
        reverseGeocode(latLng.lat, latLng.lng);
      });

      mapInstanceRef.current = map;

      // Auto detect user location on map init
      detectCurrentLocation();
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const detectCurrentLocation = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setCoords({ lat, lng });
          setIsLocating(false);

          if (mapInstanceRef.current && pinMarkerRef.current) {
            mapInstanceRef.current.setView([lat, lng], 15);
            pinMarkerRef.current.setLatLng([lat, lng]);
          }

          reverseGeocode(lat, lng);
        },
        () => {
          setIsLocating(false);
          // Fallback to IP info
          fetch('https://ipapi.co/json/')
            .then((res) => res.json())
            .then((data) => {
              if (data && data.latitude && data.longitude) {
                const lat = data.latitude;
                const lng = data.longitude;
                setCoords({ lat, lng });
                if (mapInstanceRef.current && pinMarkerRef.current) {
                  mapInstanceRef.current.setView([lat, lng], 13);
                  pinMarkerRef.current.setLatLng([lat, lng]);
                }
                reverseGeocode(lat, lng);
              }
            })
            .catch(() => null);
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setIsLocating(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Address Text Bar with Map Pin Actions */}
      <div className="relative rounded-xl shadow-sm">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
          <span className="material-symbols-outlined text-emerald-400 text-lg">location_on</span>
        </div>
        <input
          id={id}
          type="text"
          required
          value={addressValue}
          onChange={(e) => onAddressChange(e.target.value)}
          placeholder="Pin your location on map or type address..."
          className="pl-10 pr-28 w-full rounded-xl border border-white/10 focus:border-emerald-500 text-sm font-body text-white placeholder-slate-500 bg-white/5 p-2.5 outline-none transition-all focus:bg-white/10"
        />

        <div className="absolute inset-y-0 right-1.5 flex items-center gap-1">
          <button
            type="button"
            onClick={detectCurrentLocation}
            className="p-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded-lg text-xs font-medium transition-all flex items-center gap-1 border border-emerald-500/30"
            title="Use current GPS location"
          >
            <span className={`material-symbols-outlined text-sm ${isLocating ? 'animate-spin' : ''}`}>
              my_location
            </span>
            <span className="hidden sm:inline">GPS</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMapExpanded(!isMapExpanded)}
            className="p-1.5 bg-white/10 hover:bg-white/20 text-slate-300 rounded-lg text-xs transition-all flex items-center gap-1 border border-white/10"
            title={isMapExpanded ? 'Collapse map' : 'Expand map picker'}
          >
            <span className="material-symbols-outlined text-sm">
              {isMapExpanded ? 'map' : 'pin_drop'}
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Leaflet Map Container */}
      {isMapExpanded && (
        <div className="relative w-full h-56 rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl animate-fadeIn">
          <div ref={mapContainerRef} className="w-full h-full z-0" />

          {/* Top Info Banner */}
          <div className="absolute top-3 left-3 right-3 z-[1000] bg-slate-950/85 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-xl text-[11px] text-white flex items-center justify-between shadow-xl">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-semibold text-emerald-300">
                {isGeocoding ? 'Reverse geocoding address...' : 'Click map or drag pin to select exact pickup location'}
              </span>
            </div>
            {coords && (
              <span className="font-mono text-[10px] text-slate-400 hidden sm:inline">
                {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
              </span>
            )}
          </div>

          {/* Recenter & Pin Button HUD */}
          <div className="absolute bottom-3 right-3 z-[1000] flex gap-2">
            <button
              type="button"
              onClick={detectCurrentLocation}
              className="bg-slate-950/90 backdrop-blur-md border border-emerald-500/40 text-emerald-400 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-2xl hover:bg-slate-900 transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">my_location</span>
              <span>Pin My Location</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
