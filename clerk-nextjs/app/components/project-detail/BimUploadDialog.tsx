'use client';

import { useState, useRef } from 'react';
import { Upload, X, CheckCircle2, AlertCircle, Loader } from 'lucide-react';
import { useBimUpload } from '@/app/hooks/useBimUpload';

interface BimUploadDialogProps {
  isOpen: boolean;
  onClose: () => void;
  projectUuid: string;
  onSuccess?: () => void;
}

export default function BimUploadDialog({
  isOpen,
  onClose,
  projectUuid,
  onSuccess,
}: BimUploadDialogProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { uploadBimFile, progress, resetProgress, isUploading } = useBimUpload(projectUuid);
  const [uploadComplete, setUploadComplete] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    const ifcFile = files.find((f) => f.name.endsWith('.ifc'));
    if (ifcFile) {
      setSelectedFile(ifcFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const ifcFile = files.find((f) => f.name.endsWith('.ifc'));
    if (ifcFile) {
      setSelectedFile(ifcFile);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    const result = await uploadBimFile(selectedFile);

    if (result.error) {
      console.error('Upload error:', result.error);
      return;
    }

    // On success, do not auto-download. The backend will persist report links
    // when a project UUID header is provided. Refresh the view so ReportsGrid
    // can fetch the persisted links (Detail page upload case).
    setUploadComplete(true);
    setTimeout(() => {
      onSuccess?.();
      handleClose();
    }, 1200);
  };

  const handleClose = () => {
    setSelectedFile(null);
    setUploadComplete(false);
    resetProgress();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-[#333B69]">Upload BIM File</h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition"
          >
            <X size={20} className="text-[#637381]" />
          </button>
        </div>

        {uploadComplete ? (
          <div className="space-y-4">
            <div className="text-center py-8">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <p className="text-lg font-semibold text-[#333B69]">Upload Successful!</p>
              <p className="text-sm text-[#718EBF] mt-2">
                Reports have been generated and downloaded
              </p>
            </div>
          </div>
        ) : isUploading ? (
          <div className="space-y-4">
            <p className="text-sm text-[#718EBF] mb-4">
              Processing your BIM file and generating reports...
            </p>

            {/* QA Report */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              {progress.qa ? (
                <CheckCircle2 size={20} className="text-green-500" />
              ) : (
                <Loader size={20} className="text-blue-500 animate-spin" />
              )}
              <span className="text-sm font-medium text-[#1E293B]">QA Report</span>
            </div>

            {/* QTO Report */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              {progress.qto ? (
                <CheckCircle2 size={20} className="text-green-500" />
              ) : (
                <Loader size={20} className="text-blue-500 animate-spin" />
              )}
              <span className="text-sm font-medium text-[#1E293B]">QTO Report</span>
            </div>

            {/* BOQ Report */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              {progress.boq ? (
                <CheckCircle2 size={20} className="text-green-500" />
              ) : (
                <Loader size={20} className="text-blue-500 animate-spin" />
              )}
              <span className="text-sm font-medium text-[#1E293B]">BOQ Report</span>
            </div>

            {progress.error && (
              <div className="flex items-start gap-2 p-3 bg-red-50 rounded-lg border border-red-200">
                <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{progress.error}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {selectedFile ? (
              <div className="border-2 border-green-200 bg-green-50 rounded-lg p-4">
                <p className="text-sm font-medium text-[#1E293B]">{selectedFile.name}</p>
                <p className="text-xs text-[#718EBF] mt-1">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            ) : (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition ${
                  isDragging
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-[#DFE4EA] bg-[#FAFDFF]'
                }`}
              >
                <Upload
                  size={32}
                  className={`mx-auto mb-3 ${
                    isDragging ? 'text-blue-500' : 'text-[#637381]'
                  }`}
                />
                <p className="text-sm font-medium text-[#1E293B] mb-1">
                  Drag and drop your IFC file
                </p>
                <p className="text-xs text-[#718EBF] mb-3">or</p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Browse files
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".ifc"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button
                onClick={handleClose}
                className="flex-1 px-4 py-2 border border-[#DFE4EA] rounded-lg text-sm font-medium text-[#637381] hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={!selectedFile || isUploading}
                className="flex-1 px-4 py-2 bg-slate-950 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Generate Reports
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

