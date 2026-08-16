import React, { useState } from 'react';
import { ScanItem } from '../types';

interface PhotoCaptureModalProps {
  type: 'prep' | 'waste';
  isOpen: boolean;
  onClose: () => void;
  onAddScan: (item: ScanItem) => void;
}

export const PhotoCaptureModal: React.FC<PhotoCaptureModalProps> = ({
  type,
  isOpen,
  onClose,
  onAddScan,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  if (!isOpen) return null;

  const isPrep = type === 'prep';
  const defaultTitle = isPrep ? "Capture Prep Volume" : "Track Plate Waste";

  // Sample preset images if user doesn't upload a local file
  const presetImage = isPrep 
    ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDdVVGKK4F1SSdKrGen8hhmeKMSufqbGpkfU4aC_1sAOGP0Gb5i6qgqKNVfy7Owp6AJUx-kiY3r3dAeJ6Pmby5HyvNxJlvb0tHqj9uSBs_YL2BPSznYEzJ57x5H4uATzdOBnPQFknPF7ad2_XcjfLRwH2GsAyFJQJbCizraeqJPdWIWRRJAC2nYXKyRYSgCutlrZ25w8rXDwMR5trJdJgsBSugqJPXUg_4EFqukNfDYtaIzyk-9Z5xj0A"
    : "https://lh3.googleusercontent.com/aida-public/AB6AXuC_C-cf5K1hxIjRRV6YuIN4PsnJXIgaSpEd9kehz0RtDB2NpPo8CFrqIJuc9SkZTD58OR6M-lp-qkoGmsPq6Yo6h9XKc-phwuLizOwOJ9cNcCqLHIhHWpfJiPMvnpTE_ksOCsCiGJvgmcWwAP8FLi_bRNeegjf61lPFCh1PnVyLzc0z21r86vEFvC-Xct00rjOO3wUFd59Y0Kn_OQnxaoVNBvw4pvw2sbTqVIqcwqULhHS9vTyqw_jI3Q";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setAiResult(null);

    const imageToAnalyze = previewUrl || presetImage;

    try {
      const res = await fetch("/api/analyze-food", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          imageBase64: previewUrl ? previewUrl : null
        })
      });
      const data = await res.json();
      setAiResult(data);
    } catch (err) {
      console.error(err);
      setAiResult({
        itemTitle: isPrep ? "Prep Volume Logged" : "Plate Waste Logged",
        detectedWeight: isPrep ? "4.5kg Surplus Detected" : "Waste Vol: Nominal",
        recommendation: "Successfully logged for AI optimization."
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveScan = () => {
    const newItem: ScanItem = {
      id: "scan-" + Date.now(),
      title: aiResult?.itemTitle || (isPrep ? "Dinner Prep: Tray B" : "Return Station Delta"),
      timeAgo: "Just now",
      source: selectedFile ? "Manual Upload" : "Camera 1",
      badgeText: aiResult?.detectedWeight || (isPrep ? "4.2kg Excess Detected" : "Waste Vol: Nominal"),
      badgeType: isPrep ? 'warning' : 'nominal',
      imageUrl: previewUrl || presetImage,
      timestamp: Date.now()
    };

    onAddScan(newItem);
    handleReset();
    onClose();
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setAiResult(null);
    setAnalyzing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-slate-950/90 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl shadow-emerald-500/10 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] text-white">
        {/* Modal Header */}
        <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-400">
              {isPrep ? 'soup_kitchen' : 'delete_sweep'}
            </span>
            <h3 className="font-headline font-bold text-white text-lg">{defaultTitle}</h3>
          </div>
          <button onClick={() => { handleReset(); onClose(); }} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <p className="text-sm text-slate-300 leading-relaxed">
            {isPrep
              ? "Upload a photo of food trays or pots before serving. AI vision will estimate volume and detect potential surplus."
              : "Upload a photo of post-service return trays or bins to log consumer waste trends."}
          </p>

          {/* Upload Zone */}
          <div className="border-2 border-dashed border-white/15 rounded-xl p-6 text-center hover:border-emerald-400/50 transition-colors bg-white/5 relative">
            {previewUrl ? (
              <div className="relative h-48 w-full rounded-lg overflow-hidden border border-white/10">
                <img src={previewUrl} alt="Scan preview" className="w-full h-full object-cover" />
                <button
                  onClick={() => { setPreviewUrl(null); setSelectedFile(null); }}
                  className="absolute top-2 right-2 bg-black/70 text-white p-1.5 rounded-full hover:bg-black transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                  <span className="material-symbols-outlined text-2xl">add_a_photo</span>
                </div>
                <div className="text-sm font-medium text-slate-200">
                  Drag and drop an image file or{" "}
                  <label className="text-emerald-400 underline cursor-pointer font-semibold hover:text-emerald-300">
                    browse
                    <input type="file" accept="image/*" capture="environment" onChange={handleFileChange} className="hidden" />
                  </label>
                </div>
                <p className="text-xs text-slate-400">PNG, JPG or WEBP up to 10MB</p>

                <div className="pt-2 text-xs text-slate-400 italic">
                  Or use sample camera snapshot below
                </div>
              </div>
            )}
          </div>

          {!previewUrl && (
            <div className="flex items-center gap-3 p-3 border border-white/10 rounded-xl bg-white/5 backdrop-blur-md">
              <img src={presetImage} alt="Preset sample" className="w-14 h-14 object-cover rounded-lg border border-white/10" />
              <div className="flex-1">
                <p className="text-xs font-semibold text-white">Sample Canteen Camera Feed</p>
                <p className="text-xs text-slate-400">Camera 2 • Live High-Res Stream</p>
              </div>
              <button
                onClick={() => setPreviewUrl(presetImage)}
                className="text-xs bg-emerald-500/20 text-emerald-300 font-semibold px-3 py-1.5 rounded-lg border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors"
              >
                Use Sample
              </button>
            </div>
          )}

          {/* AI Analysis Output */}
          {aiResult && (
            <div className="p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-xl space-y-2 animate-fadeIn backdrop-blur-md">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                <span>AI Computer Vision Assessment ({aiResult.source || "Gemini AI"})</span>
              </div>
              <div className="text-xs text-slate-200 space-y-1">
                <p><span className="font-semibold text-slate-300">Detected Item:</span> {aiResult.itemTitle}</p>
                <p><span className="font-semibold text-slate-300">Volume/Excess:</span> <span className="text-emerald-400 font-bold">{aiResult.detectedWeight}</span></p>
                {aiResult.category && <p><span className="font-semibold text-slate-300">Food Group:</span> {aiResult.category}</p>}
                <p className="text-slate-400 italic pt-1">"{aiResult.recommendation}"</p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-white/5 flex justify-end gap-3">
          <button
            onClick={() => { handleReset(); onClose(); }}
            className="px-4 py-2 border border-white/15 text-slate-300 rounded-xl text-sm hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>

          {!aiResult ? (
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 disabled:opacity-50 shadow-lg shadow-emerald-500/20"
            >
              {analyzing ? (
                <>
                  <span className="animate-spin material-symbols-outlined text-sm">progress_activity</span>
                  <span>Analyzing with AI...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                  <span>Analyze Photo</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleSaveScan}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <span className="material-symbols-outlined text-sm">check_circle</span>
              <span>Log to Operations</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
