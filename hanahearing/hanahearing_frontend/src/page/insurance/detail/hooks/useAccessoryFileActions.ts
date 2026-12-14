import { useCallback } from 'react';
import { FILE_FIELD_TO_PARAM_MAP } from '../model';

type FileUploadTabKey = keyof typeof FILE_FIELD_TO_PARAM_MAP;

interface UseAccessoryFileActionsParams {
  tabkey: FileUploadTabKey;
  uploadFileMutate: (data: {
    fileType: (typeof FILE_FIELD_TO_PARAM_MAP)[FileUploadTabKey];
    files: File[];
  }) => void;
  uploadReplaceFileMutate: (data: {
    fileType: (typeof FILE_FIELD_TO_PARAM_MAP)[FileUploadTabKey];
    files: File[];
  }) => void;
  deleteUploadFileMutate: (data: {
    fileType: (typeof FILE_FIELD_TO_PARAM_MAP)[FileUploadTabKey];
    fileKey?: string;
  }) => void;
}

// 업로드/교체/삭제 액션을 현재 탭 기준으로 고정해 제공한다.
export const useAccessoryFileActions = ({
  tabkey,
  uploadFileMutate,
  uploadReplaceFileMutate,
  deleteUploadFileMutate,
}: UseAccessoryFileActionsParams) => {
  const fileType = FILE_FIELD_TO_PARAM_MAP[tabkey];

  const handleDeleteFile = useCallback(
    (fileKey?: string) => {
      deleteUploadFileMutate({ fileType, fileKey });
    },
    [deleteUploadFileMutate, fileType],
  );

  const handleUploadFile = useCallback(
    (files: File[]) => {
      if (files.length === 0) return;
      uploadFileMutate({ fileType, files });
    },
    [fileType, uploadFileMutate],
  );

  const handleReplaceFile = useCallback(
    (files: File[]) => {
      if (files.length === 0) return;
      uploadReplaceFileMutate({ fileType, files });
    },
    [fileType, uploadReplaceFileMutate],
  );

  return {
    handleDeleteFile,
    handleUploadFile,
    handleReplaceFile,
  };
};
