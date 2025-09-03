import React, { useState, useCallback, useRef, useEffect } from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useInfiniteQuery } from 'react-query';
import toast from 'react-hot-toast';
import {
  FiGrid,
  FiList,
  FiSearch,
  FiFilter,
  FiCalendar,
  FiImage,
  FiFile,
  FiVideo,
  FiMusic,
  FiDownload,
  FiShare2,
  FiTrash2,
  FiAlertTriangle,
  FiChevronDown,
  FiChevronUp
} from 'react-icons';
import { format, parseISO, isSameMonth, isSameYear } from 'date-fns';
import Layout from '../../components/layout/Layout';
import { useAuth } from '../../hooks/useAuth';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedFileTypes, setSelectedFileTypes] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null,
  });
  const [activeMonth, setActiveMonth] = useState<string>('');

  const observer = useRef<IntersectionObserver>();
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Infinite scroll query
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery(
    ['files', searchQuery, selectedFileTypes, dateRange],
    ({ pageParam = 1 }) => 
      filesApi.getFiles({ 
        page: pageParam, 
        limit: 20, 
        search: searchQuery,
        fileTypes: selectedFileTypes,
        dateFrom: dateRange.start?.toISOString(),
        dateTo: dateRange.end?.toISOString(),
      }),
    {
      getNextPageParam: (lastPage, pages) => {
        if (lastPage.length < 20) return undefined;
        return pages.length + 1;
      },
    }
  );

  const files = data?.pages.flat() || [];

  // Group files by month and year
  const filesByMonth = files.reduce((acc, file) => {
    const date = parseISO(file.created_at);
    const monthYear = format(date, 'MMMM yyyy');
    
    if (!acc[monthYear]) {
      acc[monthYear] = [];
    }
    
    acc[monthYear].push(file);
    return acc;
  }, {} as Record<string, File[]>);

  const months = Object.keys(filesByMonth);

  // Set up intersection observer for infinite scroll
  useEffect(() => {
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });
    
    if (loadMoreRef.current) observer.current.observe(loadMoreRef.current);
    
    return () => observer.current?.disconnect();
  }, [fetchNextPage, hasNextPage]);

  // Scroll spy for timeline
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[data-month-section]');
      
      sections.forEach(section => {
        const element = section as HTMLElement;
        const rect = element.getBoundingClientRect();
        
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveMonth(element.dataset.monthSection || '');
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [files]);

  const handleShare = async (file: File) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: file.name,
          text: `Check out this file: ${file.name}`,
          url: window.location.href, // In a real app, this would be a shareable link
        });
      } else {
        // Fallback for desktop
        navigator.clipboard.writeText(window.location.href);
        toast.success('Link copied to clipboard');
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleCleanStorage = () => {
    toast.success('Storage cleanup initiated');
    // Implement storage cleanup logic
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return <FiImage className="h-6 w-6 text-blue-500" />;
    if (mimeType.startsWith('video/')) return <FiVideo className="h-6 w-6 text-red-500" />;
    if (mimeType.startsWith('audio/')) return <FiMusic className="h-6 w-6 text-purple-500" />;
    return <FiFile className="h-6 w-6 text-gray-500" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const storagePercentage = user ? (user.storage_used / user.storage_limit) * 100 : 0;
  const isStorageCritical = storagePercentage > 80;

  // Calculate statistics
  const stats = {
    images: files.filter(f => f.mime_type.startsWith('image/')).length,
    videos: files.filter(f => f.mime_type.startsWith('video/')).length,
    documents: files.filter(f => 
      f.mime_type.includes('pdf') || 
      f.mime_type.includes('word') || 
      f.mime_type.includes('excel')
    ).length,
    audio: files.filter(f => f.mime_type.startsWith('audio/')).length,
  };

  const scrollToMonth = (month: string) => {
    const element = document.querySelector(`[data-month-section="${month}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Head>
        <title>Dashboard - Terabox Storage</title>
      </Head>
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.email}
            </h1>
            <p className="text-gray-600">Here's what's happening with your files today</p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <FiFile className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Files</p>
                  <p className="text-xl font-semibold text-gray-900">{files.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <FiImage className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Images</p>
                  <p className="text-xl font-semibold text-gray-900">{stats.images}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <FiVideo className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Videos</p>
                  <p className="text-xl font-semibold text-gray-900">{stats.videos}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <FiMusic className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Audio</p>
                  <p className="text-xl font-semibold text-gray-900">{stats.audio}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {user?.tier?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Plan</p>
                  <p className="text-xl font-semibold text-gray-900 capitalize">{user?.tier}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Storage Warning */}
          {isStorageCritical && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <FiAlertTriangle className="h-6 w-6 text-red-600 mr-3" />
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-red-800">Storage Almost Full</h3>
                  <p className="text-sm text-red-700">
                    You've used {storagePercentage.toFixed(0)}% of your storage. 
                    Consider upgrading your plan or cleaning up unused files.
                  </p>
                </div>
                <button
                  onClick={handleCleanStorage}
                  className="ml-4 px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700"
                >
                  Clean Up
                </button>
              </div>
            </div>
          )}

          {/* Storage Progress */}
          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Storage Usage</h3>
              <span className="text-sm text-gray-600">
                {formatFileSize(user?.storage_used || 0)} of {formatFileSize(user?.storage_limit || 0)} used
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${storagePercentage}%` }}
              />
            </div>
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={handleCleanStorage}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Free up space
              </button>
              <span className="text-sm text-gray-600">
                {storagePercentage.toFixed(0)}% used
              </span>
            </div>
          </div>

          {/* Filters and Controls */}
          <div className="bg-white p-4 rounded-lg shadow mb-6 sticky top-16 z-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md ${
                    viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <FiGrid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md ${
                    viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <FiList className="h-5 w-5" />
                </button>

                <div className="relative">
                  <button
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                    className="flex items-center px-3 py-2 bg-gray-100 rounded-md text-gray-700 hover:bg-gray-200"
                  >
                    <FiSearch className="h-4 w-4 mr-2" />
                    AI Search
                    {isSearchOpen ? (
                      <FiChevronUp className="h-4 w-4 ml-2" />
                    ) : (
                      <FiChevronDown className="h-4 w-4 ml-2" />
                    )}
                  </button>

                  {isSearchOpen && (
                    <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-md shadow-lg z-20 p-4">
                      <input
                        type="text"
                        placeholder="Search with natural language..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        Try: "photos from last summer" or "videos of mountains"
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <FiFilter className="h-4 w-4 text-gray-500" />
                  <select
                    value={selectedFileTypes.join(',')}
                    onChange={(e) => setSelectedFileTypes(e.target.value ? e.target.value.split(',') : [])}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All file types</option>
                    <option value="image">Images</option>
                    <option value="video">Videos</option>
                    <option value="audio">Audio</option>
                    <option value="document">Documents</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <FiCalendar className="h-4 w-4 text-gray-500" />
                  <input
                    type="date"
                    placeholder="From"
                    onChange={(e) => setDateRange({ ...dateRange, start: e.target.value ? new Date(e.target.value) : null })}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm w-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-500">to</span>
                  <input
                    type="date"
                    placeholder="To"
                    onChange={(e) => setDateRange({ ...dateRange, end: e.target.value ? new Date(e.target.value) : null })}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm w-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Timeline Sidebar */}
            <div className="lg:w-64 flex-shrink-0">
              <div className="bg-white p-4 rounded-lg shadow sticky top-32">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Timeline</h3>
                <div className="space-y-2">
                  {months.map((month) => (
                    <button
                      key={month}
                      onClick={() => scrollToMonth(month)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                        activeMonth === month
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {month}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Files Content */}
            <div className="flex-1">
              {isLoading && files.length === 0 ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
              ) : error ? (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                  <p className="text-red-700">Error loading files. Please try again.</p>
                </div>
              ) : files.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <FiFile className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-4 text-lg font-medium text-gray-900">No files found</h3>
                  <p className="mt-2 text-gray-500">
                    {searchQuery || selectedFileTypes.length > 0 || dateRange.start
                      ? 'Try adjusting your search or filters'
                      : 'Upload your first file to get started'}
                  </p>
                </div>
              ) : (
                <>
                  {months.map((month) => (
                    <div
                      key={month}
                      data-month-section={month}
                      className="mb-8 scroll-mt-24"
                    >
                      <h2 className="text-xl font-semibold text-gray-900 mb-4 sticky top-32 bg-white py-2 z-10">
                        {month}
                      </h2>

                      {viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {filesByMonth[month].map((file) => (
                            <div
                              key={file.id}
                              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                            >
                              <div className="aspect-w-16 aspect-h-9 bg-gray-100 relative">
                                {file.mime_type.startsWith('image/') ? (
                                  <img
                                    src={`/api/files/${file.id}/thumbnail`}
                                    alt={file.name}
                                    className="w-full h-48 object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-48 flex items-center justify-center">
                                    {getFileIcon(file.mime_type)}
                                  </div>
                                )}
                              </div>
                              <div className="p-3">
                                <h3 className="text-sm font-medium text-gray-900 truncate mb-1">
                                  {file.name}
                                </h3>
                                <p className="text-xs text-gray-500 mb-2">
                                  {formatFileSize(file.size)} • {format(parseISO(file.created_at), 'MMM d, yyyy')}
                                </p>
                                <div className="flex justify-between items-center">
                                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                                    {file.mime_type.split('/')[1] || 'file'}
                                  </span>
                                  <div className="flex space-x-2">
                                    <button
                                      onClick={() => handleShare(file)}
                                      className="text-gray-400 hover:text-gray-600"
                                      title="Share"
                                    >
                                      <FiShare2 className="h-4 w-4" />
                                    </button>
                                    <button
                                      onClick={() => window.open(`/api/files/${file.id}/download`, '_blank')}
                                      className="text-gray-400 hover:text-gray-600"
                                      title="Download"
                                    >
                                      <FiDownload className="h-4 w-4" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                          {filesByMonth[month].map((file) => (
                            <div
                              key={file.id}
                              className="flex items-center p-4 border-b border-gray-100 hover:bg-gray-50"
                            >
                              <div className="flex-shrink-0 mr-4">
                                {file.mime_type.startsWith('image/') ? (
                                  <img
                                    src={`/api/files/${file.id}/thumbnail`}
                                    alt={file.name}
                                    className="w-12 h-12 object-cover rounded"
                                  />
                                ) : (
                                  <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded">
                                    {getFileIcon(file.mime_type)}
                                  </div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-medium text-gray-900 truncate">
                                  {file.name}
                                </h3>
                                <p className="text-xs text-gray-500">
                                  {formatFileSize(file.size)} • {format(parseISO(file.created_at), 'MMM d, yyyy')}
                                </p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                                  {file.mime_type.split('/')[1] || 'file'}
                                </span>
                                <button
                                  onClick={() => handleShare(file)}
                                  className="text-gray-400 hover:text-gray-600"
                                  title="Share"
                                >
                                  <FiShare2 className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => window.open(`/api/files/${file.id}/download`, '_blank')}
                                  className="text-gray-400 hover:text-gray-600"
                                  title="Download"
                                >
                                  <FiDownload className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Infinite scroll loader */}
                  <div ref={loadMoreRef} className="h-10 flex items-center justify-center">
                    {isFetchingNextPage && (
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
                    )}
                    {!hasNextPage && files.length > 0 && (
                      <p className="text-gray-500 text-sm">You've reached the end</p>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // You can prefetch data here if needed
  return {
    props: {},
  };
};

export default DashboardPage;