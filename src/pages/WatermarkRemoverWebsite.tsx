import React, { useMemo, useRef, useState } from "react";
import { Upload, Download, Wand2, Image as ImageIcon } from "lucide-react";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const preview = useMemo(() => {
    return file ? URL.createObjectURL(file) : null;
  }, [file]);

  const processImage = async () => {
    if (!file) return;

    setProcessing(true);
    setResult(null);
    setProgress(10);

    const timer = setInterval(() => {
      setProgress((p) => Math.min(p + 10, 90));
    }, 250);

    const img = new window.Image();
    img.src = preview!;

    await new Promise((r) => (img.onload = r));

    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;

    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0);

    ctx.fillStyle = "rgba(255,255,255,0.2)";
    ctx.fillRect(img.width * 0.2, img.height * 0.42, img.width * 0.6, img.height * 0.12);

    clearInterval(timer);

    setProgress(100);

    setTimeout(() => {
      setResult(canvas.toDataURL("image/png"));
      setProcessing(false);
    }, 300);
  };

  const download = () => {
    if (!result) return;

    const a = document.createElement("a");
    a.href = result;
    a.download = "cleaned-image.png";
    a.click();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-6xl mx-auto space-y-8">

        <div className="text-center">
          <h1 className="text-5xl font-bold">CleanShot AI</h1>
          <p className="text-slate-400 mt-3">
            Upload image and remove watermark
          </p>
        </div>

        <div className="bg-slate-800 rounded-2xl p-8 space-y-6">

          <div
            className="border-2 border-dashed border-slate-500 rounded-xl p-10 text-center cursor-pointer"
            onClick={() => inputRef.current?.click()}
          >
            <input
              type="file"
              ref={inputRef}
              hidden
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />

            <Upload className="mx-auto mb-3" size={40} />
            <p>Click to upload image</p>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={processImage}
              disabled={!file || processing}
              className="bg-blue-600 px-6 py-3 rounded-xl"
            >
              <Wand2 className="inline mr-2" size={18} />
              Remove Watermark
            </button>

            <button
              onClick={download}
              disabled={!result}
              className="bg-green-600 px-6 py-3 rounded-xl"
            >
              <Download className="inline mr-2" size={18} />
              Download
            </button>
          </div>

          {processing && (
            <div className="w-full bg-slate-700 rounded-full h-3">
              <div
                className="bg-blue-500 h-3 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-slate-800 rounded-2xl p-4">
            <h2 className="mb-4 font-bold">Original</h2>
            <div className="bg-black/20 rounded-xl h-96 flex items-center justify-center">
              {preview ? (
                <img src={preview} className="max-h-full max-w-full" />
              ) : (
                <ImageIcon size={60} />
              )}
            </div>
          </div>

          <div className="bg-slate-800 rounded-2xl p-4">
            <h2 className="mb-4 font-bold">Processed</h2>
            <div className="bg-black/20 rounded-xl h-96 flex items-center justify-center">
              {result ? (
                <img src={result} className="max-h-full max-w-full" />
              ) : (
                <ImageIcon size={60} />
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}