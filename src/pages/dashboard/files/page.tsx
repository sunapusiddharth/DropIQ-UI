import React, { useState } from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import FileUploader from '@/components/files/FileUploader';
import FileList from '@/components/files/FileList';
import { useFiles } from '@/hooks/useFiles';
import { QueryClient, dehydrate } from 'react-query';
import { filesApi } from '@/lib/api';
import { File } from '@/types';
import toast from 'react-hot-toast';

const FilesPage: React.FC = () => {
  const [currentFolder, setCurrentFolder] = useState<string>();
  const { data: files, isLoading, refetch } = useFiles({ folderId: currentFolder });

  const handleFileSelect = (file: File) => {
    if (file.is_folder) {
      setCurrentFolder(file.id);
    }
  };

  const handleDownload = async (file: File) => {
    try {
      // Implement download logic
      toast.success(`Downloading ${file.name}`);
    } catch (error) {
      toast.error('Download failed');
    }
  };

  const handleShare = async (file: File) => {
    try {
      // Implement share logic
      toast.success(`Sharing ${file.name}`);
    } catch (error) {
      toast.error('Share failed');
    }
  };

  const handleDelete = async (file: File) => {
    try {
      // Implement delete logic
      toast.success(`Deleted ${file.name}`);
      refetch();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const handleUploadComplete = () => {
    refetch();
  };

  return (
    <>
      <Head>
        <title>Files - Terabox Storage</title>
      </Head>
      <Layout>
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Files</h1>
            <p className="text-gray-600">Manage your files and folders</p>
          </div>

          <div className="mb-6">
            <FileUploader 
              folderId={currentFolder} 
              onUploadComplete={handleUploadComplete}
            />
          </div>

          {isLoading ? (
            <div className="flex justify-center p-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <FileList
              files={files || []}
              onFileSelect={handleFileSelect}
              onDownload={handleDownload}
              onShare={handleShare}
              onDelete={handleDelete}
            />
          )}
        </div>
      </Layout>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryClient = new QueryClient();
  
  try {
    await queryClient.prefetchQuery(['files'], () => filesApi.getFiles());
  } catch (error) {
    // Handle error
  }

  return {
    props: {
      dehydratedState: dehydrate(queryClient),
    },
  };
};

export default FilesPage;