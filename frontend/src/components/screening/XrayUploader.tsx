"use client";

import { useRef, useState } from "react";

interface XrayUploaderProps {
  onFileChange?: (file: File | null) => void;
}

export default function XrayUploader({
  onFileChange,
}: XrayUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");

  const maxSizeMB = 10;

  const handleFile = (selectedFile: File | undefined) => {
    setError("");

    if (!selectedFile) {
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please upload a JPG or PNG image.");
      return;
    }

    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      setError(`File size must be less than ${maxSizeMB} MB.`);
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));

    onFileChange?.(selectedFile);
  };

  const handleRemove = () => {
    setFile(null);
    setPreview(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    onFileChange?.(null);
  };

  return (
    <div className="w-full">
      {!file ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex min-h-80 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white px-6 py-12 text-center transition hover:border-blue-400 hover:bg-blue-50/30"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-600">
            ↑
          </div>

          <h3 className="mt-5 text-base font-semibold text-slate-900">
            Upload your chest X-ray
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Drag and drop your X-ray here, or click to browse files from your
            device.
          </p>

          <span className="mt-5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white">
            Browse Files
          </span>

          <p className="mt-4 text-xs text-slate-400">
            JPG or PNG · Maximum {maxSizeMB} MB
          </p>
        </button>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {file.name}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <button
              type="button"
              onClick={handleRemove}
              className="ml-4 text-sm font-medium text-red-600 hover:text-red-700"
            >
              Remove
            </button>
          </div>

          <div className="flex min-h-80 items-center justify-center bg-slate-950 p-6">
            {preview && (
              <img
                src={preview}
                alt="Selected chest X-ray"
                className="max-h-[500px] max-w-full object-contain"
              />
            )}
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
        className="hidden"
        onChange={(event) =>
          handleFile(event.target.files?.[0])
        }
      />

      {error && (
        <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm text-red-700">
            {error}
          </p>
        </div>
      )}
    </div>
  );
}