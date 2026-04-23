import { useMemo, useRef, useState } from "react";
import { Upload, Download, Wand2, Image } from "lucide-react";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const preview = useMemo(() => {
    return file ? URL.createObjectURL(file) : null;
  }, [file]);

  const processImage = async () => {
    if (!file) return;

    setLoading(true);

    setTimeout(() => {
      setResult(preview);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="text-center mb-10">
          <h1 className="text-6xl font-bold">CleanShot AI</h1>
          <p className="text-slate-400 mt-3 text-lg">
            Upload image and remove watermark instantly
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-xl">

          <div
            onClick={() => inputRef.current?.click()}
            className="border-2 border-dashed border-slate-600 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-500 transition"
          >
            <input
              type="file"
              hidden
              ref={inputRef}
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />

            <Upload size={50} className="mx-auto mb-4 text-blue-400" />
            <p className="text-xl font-semibold">Click to Upload Image</p>
            <p className="text-slate-400 mt-2">PNG, JPG, WEBP</p>
          </div>

          <div className="flex gap-4 justify-center mt-8 flex-wrap">
            <button
              onClick={processImage}
              disabled={!file || loading}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
            >
              <Wand2 className="inline mr-2" size={18} />
              {loading ? "Processing..." : "Remove Watermark"}
            </button>

            <button
              disabled={!result}
              className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold"
            >
              <Download className="inline mr-2" size={18} />
              Download
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-10">

          <div className="bg-white/5 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-4">Original</h2>

            <div className="h-96 rounded-2xl bg-black/30 flex items-center justify-center overflow-hidden">
              {preview ? (
                <img src={preview} className="max-h-full max-w-full" />
              ) : (
                <Image size={70} className="text-slate-500" />
              )}
            </div>
          </div>

          <div className="bg-white/5 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-4">Processed</h2>

            <div className="h-96 rounded-2xl bg-black/30 flex items-center justify-center overflow-hidden">
              {result ? (
                <img src={result} className="max-h-full max-w-full" />
              ) : (
                <Image size={70} className="text-slate-500" />
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}