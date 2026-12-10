"use client";

import React, { useRef, useState } from "react";

interface FileUploadProps {
  label?: string;
  accept?: string;
  maxSizeMB?: number;
  onFileChange?: (file: File | null) => void;
}

export default function FileUpload({
  label = "License / Credential Document",
  accept = ".pdf,.jpg,.jpeg,.png",
  maxSizeMB = 5,
  onFileChange,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");

  const handleFileChange = (selectedFile: File | undefined) => {
    setError("");

    if (!selectedFile) return;

    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      setError(`File size must be less than ${maxSizeMB} MB.`);
      return;
    }

    setFile(selectedFile);
    onFileChange?.(selectedFile);
  };

  const handleRemove = () => {
    setFile(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    onFileChange?.(null);
  };

  return (
    <div className="w-full">
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      {!file ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-8 text-center transition hover:border-blue-400 hover:bg-blue-50/30"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            ↑
          </div>

          <p className="mt-3 text-sm font-medium text-slate-700">
            Upload your professional license
          </p>

          <p className="mt-1 text-xs text-slate-500">
            PDF, JPG or PNG · Maximum {maxSizeMB} MB
          </p>
        </button>
      ) : (
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">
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
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(event) =>
          handleFileChange(event.target.files?.[0])
        }
      />

      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}