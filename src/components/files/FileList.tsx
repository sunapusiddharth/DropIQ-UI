import React from 'react';
import { FiFile, FiFolder, FiDownload, FiShare2, FiTrash2 } from 'react-icons/fi';
import { File } from '@/types';

interface FileListProps {
  files: File[];
  onFileSelect: (file: File) => void;
  onDownload: (file: File) => void;
  onShare: (file: File) => void;
  onDelete: (file: File) => void;
}

const FileList: React.FC<FileListProps> = ({
  files,
  onFileSelect,
  onDownload,
  onShare,
  onDelete,
}) => {
  if (files.length === 0) {
    return (
      <div className="text-center py-12">
        <FiFolder className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">No files</h3>
        <p className="mt-1 text-sm text-gray-500">Get started by uploading a file.</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {files.map((file) => (
          <li key={file.id}>
            <div className="px-4 py-4 flex items-center justify-between hover:bg-gray-50">
              <div className="flex items-center min-w-0">
                {file.is_folder ? (
                  <FiFolder className="h-6 w-6 text-blue-500 mr-3" />
                ) : (
                  <FiFile className="h-6 w-6 text-gray-400 mr-3" />
                )}
                <div className="min-w-0 flex-1">
                  <button
                    onClick={() => onFileSelect(file)}
                    className="text-sm font-medium text-gray-900 truncate hover:text-blue-600"
                  >
                    {file.name}
                  </button>
                  <p className="text-sm text-gray-500">
                    {file.size} • {new Date(file.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                {!file.is_folder && (
                  <>
                    <button
                      onClick={() => onDownload(file)}
                      className="text-gray-400 hover:text-gray-600"
                      title="Download"
                    >
                      <FiDownload className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => onShare(file)}
                      className="text-gray-400 hover:text-gray-600"
                      title="Share"
                    >
                      <FiShare2 className="h-5 w-5" />
                    </button>
                  </>
                )}
                <button
                  onClick={() => onDelete(file)}
                  className="text-gray-400 hover:text-red-600"
                  title="Delete"
                >
                  <FiTrash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FileList;