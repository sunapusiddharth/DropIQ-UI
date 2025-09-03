import React, { useState } from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Layout from '@/components/layout/Layout';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { sharesApi } from '@/lib/api';
import { Share } from '@/types';
import toast from 'react-hot-toast';
import { FiShare2, FiCopy, FiTrash2, FiEye, FiDownload, FiClock } from 'react-icons/fi';

const SharesPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [selectedShare, setSelectedShare] = useState<Share | null>(null);
  
  const { data: shares, isLoading } = useQuery('shares', sharesApi.getShares);
  
  const deleteShareMutation = useMutation(
    (shareId: string) => sharesApi.deleteShare(shareId),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('shares');
        toast.success('Share deleted successfully');
      },
      onError: () => {
        toast.error('Failed to delete share');
      },
    }
  );

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const handleDeleteShare = (share: Share) => {
    if (confirm('Are you sure you want to delete this share?')) {
      deleteShareMutation.mutate(share.id);
    }
  };

  const getShareUrl = (share: Share) => {
    return `${window.location.origin}/s/${share.token}`;
  };

  const getShareTypeIcon = (type: string) => {
    switch (type) {
      case 'link':
        return <FiShare2 className="h-5 w-5 text-blue-500" />;
      case 'email':
        return <FiEye className="h-5 w-5 text-green-500" />;
      case 'social':
        return <FiDownload className="h-5 w-5 text-purple-500" />;
      default:
        return <FiShare2 className="h-5 w-5 text-gray-500" />;
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Head>
        <title>Shares - Terabox Storage</title>
      </Head>
      <Layout>
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Shared Files</h1>
            <p className="text-gray-600">Manage your shared files and links</p>
          </div>

          {shares && shares.length > 0 ? (
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {shares.map((share: Share) => (
                  <li key={share.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          {getShareTypeIcon(share.share_type)}
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">
                              {share.file_id} {/* You might want to display the actual file name */}
                            </p>
                            <p className="text-sm text-gray-500">
                              Shared via {share.share_type} • {share.download_count} downloads
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {share.expires_at && (
                            <div className="flex items-center text-sm text-gray-500">
                              <FiClock className="h-4 w-4 mr-1" />
                              Expires {new Date(share.expires_at).toLocaleDateString()}
                            </div>
                          )}
                          
                          <button
                            onClick={() => copyToClipboard(getShareUrl(share))}
                            className="text-gray-400 hover:text-gray-600"
                            title="Copy link"
                          >
                            <FiCopy className="h-5 w-5" />
                          </button>
                          
                          <button
                            onClick={() => handleDeleteShare(share)}
                            className="text-gray-400 hover:text-red-600"
                            title="Delete share"
                          >
                            <FiTrash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="mt-2">
                        <div className="flex items-center">
                          <input
                            type="text"
                            readOnly
                            value={getShareUrl(share)}
                            className="flex-1 px-3 py-1 border border-gray-300 rounded-l-md text-sm"
                          />
                          <button
                            onClick={() => copyToClipboard(getShareUrl(share))}
                            className="px-3 py-1 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 text-sm"
                          >
                            Copy
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="bg-white shadow rounded-lg p-8 text-center">
              <FiShare2 className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No shared files</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by sharing a file from your files.</p>
              <div className="mt-6">
                <button
                  onClick={() => window.location.href = '/files'}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Go to Files
                </button>
              </div>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Add any server-side data fetching if needed
  return {
    props: {},
  };
};

export default SharesPage;