import React from 'react';
import { FileResponseDTO } from '@/types/responses';
import FileCard from './FileCard';

interface FileGridProps {
  files: FileResponseDTO[];
  onFileUpdate: () => void;
}

const FileGrid: React.FC<FileGridProps> = ({ files, onFileUpdate }) => {
  if (files.length === 0) {
    return (
      <div className="text-center py-12">
        <FolderIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">No files</h3>
        <p className="mt-1 text-sm text-gray-500">Get started by uploading a file.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      {files.map((file) => (
        <FileCard key={file.id} file={file} onUpdate={onFileUpdate} />
      ))}
    </div>
  );
};

export default FileGrid;