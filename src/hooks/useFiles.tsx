import { useQuery, useMutation, useQueryClient } from 'react-query';
import { filesApi } from '@/lib/api';
import { File } from '@/types';

interface UseFilesOptions {
  folderId?: string;
  limit?: number;
}

export const useFiles = (options: UseFilesOptions = {}) => {
  return useQuery<File[]>(
    ['files', options.folderId, options.limit],
    () => filesApi.getFiles(options)
  );
};

export const useUploadFile = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    (file: File) => filesApi.uploadFile(file),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('files');
      },
    }
  );
};

export const useDeleteFile = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    (fileId: string) => filesApi.deleteFile(fileId),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('files');
      },
    }
  );
};