import React, { useState, useEffect } from 'react';
import { filesApi } from '@/api';
import { FileResponseDTO } from '@/types/responses';
import FileGrid from './FileGrid';
import FileList from './FileList';
import FileUploader from '../common/FileUploader';
import { useToast } from '@/hooks/useToast';

interface FileBrowserProps {
  folderId?: string;
}

const FileBrowser: React.FC<FileBrowserProps> = ({ folderId }) => {
  const [files, setFiles] = useState<FileResponseDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const { toast } = useToast();

  useEffect(() => {
    loadFiles();
  }, [folderId]);

  const loadFiles = async () => {
    try {
      setLoading(true);
      const response = await filesApi.getFiles({ parent_id: folderId });
      setFiles(response.data);
    } catch (error) {
      toast.error('Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadComplete = () => {
    loadFiles();
  };

  if (loading) {
    return <div className="flex justify-center p-8">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Files</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded ${
              viewMode === 'grid' ? 'bg-gray-200' : 'hover:bg-gray-100'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded ${
              viewMode === 'list' ? 'bg-gray-200' : 'hover:bg-gray-100'
            }`}
          >
            List
          </button>
        </div>
      </div>

      <FileUploader folderId={folderId} onUploadComplete={handleUploadComplete} />

      {viewMode === 'grid' ? (
        <FileGrid files={files} onFileUpdate={loadFiles} />
      ) : (
        <FileList files={files} onFileUpdate={loadFiles} />
      )}
    </div>
  );
};

export default FileBrowser;