
import React, { useRef } from 'react';
import { FileData } from '../types';

interface FileUploaderProps {
  onFileSelect: (data: FileData) => void;
  isLoading: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      onFileSelect({
        file,
        previewUrl: URL.createObjectURL(file),
        mimeType: file.type,
        base64
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full">
      <div 
        onClick={() => !isLoading && fileInputRef.current?.click()}
        className={`relative group cursor-pointer border-2 border-dashed rounded-2xl p-8 transition-all duration-300 flex flex-col items-center justify-center space-y-4
          ${isLoading ? 'border-blue-900 bg-blue-900/10 opacity-50 cursor-not-allowed' : 'border-slate-700 hover:border-blue-500 hover:bg-slate-800/50'}
        `}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept="image/*,video/*"
        />
        
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
          <i className="fas fa-cloud-upload-alt text-2xl text-slate-400 group-hover:text-blue-400"></i>
        </div>
        
        <div className="text-center">
          <h3 className="text-lg font-semibold text-slate-200">Upload Media for Analysis</h3>
          <p className="text-sm text-slate-500 mt-1">Select an image or video file (max 50MB)</p>
        </div>

        <div className="flex space-x-3 mt-4">
          <div className="px-3 py-1 bg-slate-800 rounded-full text-[10px] font-bold text-slate-400 uppercase">JPEG/PNG</div>
          <div className="px-3 py-1 bg-slate-800 rounded-full text-[10px] font-bold text-slate-400 uppercase">MP4/MOV</div>
          <div className="px-3 py-1 bg-slate-800 rounded-full text-[10px] font-bold text-slate-400 uppercase">WEBP</div>
        </div>
      </div>
    </div>
  );
};

export default FileUploader;
