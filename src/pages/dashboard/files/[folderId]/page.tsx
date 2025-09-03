import React from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import FileUploader from '@/components/files/FileUploader';
import FileList from '@/components/files/FileList';
import { useFiles } from '@/hooks/useFiles';
import { File } from '@/types';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiFolder } from 'react-icons/fi';

const FolderPage: React.FC = () => {
  const router = useRouter();
  const { folderId } = router.query;
  const { data: files, isLoading, refetch } = useFiles({ folderId: folderId as string });
  const { data: allFiles } = useFiles();

  const currentFolder = allFiles?.find(file => file.id === folderId);
  const parentFolder = allFiles?.find(file => file.id === currentFolder?.parent_id);

  const handleFileSelect = (file: File) => {
    if (file.is_folder) {
      router.push(`/files/${file.id}`);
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

  const handleBack = () => {
    if (parentFolder) {
      router.push(`/files/${parentFolder.id}`);
    } else {
      router.push('/files');
    }
  };

  return (
    <>
      <Head>
        <title>{currentFolder?.name || 'Folder'} - Terabox Storage</title>
      </Head>
      <Layout>
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center mb-6">
            {parentFolder && (
              <button
                onClick={handleBack}
                className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
              >
                <FiArrowLeft className="h-5 w-5 mr-1" />
                Back
              </button>
            )}
            <div className="flex items-center">
              <FiFolder className="h-6 w-6 text-blue-500 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">
                {currentFolder?.name || 'Folder'}
              </h1>
            </div>
          </div>

          <div className="mb-6">
            <FileUploader 
              folderId={folderId as string}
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
  const { folderId } = context.params!;
  
  // You can prefetch folder data here if needed
  return {
    props: {
      folderId,
    },
  };
};

export default FolderPage;