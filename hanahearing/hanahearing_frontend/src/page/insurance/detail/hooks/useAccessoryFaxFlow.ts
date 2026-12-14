import { useEffect, useMemo, useRef, useState } from 'react';
import { FaxReq } from '../../../../api/insurance/device';
import { FILE_FIELD_TO_PARAM_MAP, InsuranceAccessoryDetailRes } from '../model';
import {
  InsuranceIdFranchiseIdFaxRes,
  useGetInsuranceIdFranchiseIdFax,
} from './useGetInsuranceIdFranchiseIdFax';

type FileUploadTabKey = keyof typeof FILE_FIELD_TO_PARAM_MAP;

interface SendFaxMutationResponse {
  data?: {
    result?: string;
  };
}

interface FaxApiError {
  data?: {
    code?: string;
  };
}

interface ModalOptions {
  isOpen: boolean;
  title: string;
  contents: string;
  type: 'warning' | 'confirm' | 'alert' | 'error';
  callback?: () => void;
}

interface UseAccessoryFaxFlowParams {
  tabkey: FileUploadTabKey;
  checkedFileKeys: string[];
  insuranceDetail?: InsuranceAccessoryDetailRes;
  postInsuranceIdFranchiseId: (
    data: FaxReq,
    options?: { onSuccess?: (res: SendFaxMutationResponse) => void },
  ) => void;
  handleModal: (options: ModalOptions) => void;
}

const MAX_POLLING_ATTEMPTS = 10;

// 액세서리 팩스 전송 및 폴링 상태를 관리한다.
export const useAccessoryFaxFlow = ({
  tabkey,
  checkedFileKeys,
  insuranceDetail,
  postInsuranceIdFranchiseId,
  handleModal,
}: UseAccessoryFaxFlowParams) => {
  const [sendKey, setSendKey] = useState<string | null>(null);
  const [pollingCount, setPollingCount] = useState(0);
  const [isPolling, setIsPolling] = useState(false);
  const [faxSending, setFaxSending] = useState(false);

  const {
    data: faxList,
    refetch,
    error: faxFetchError,
    isFetching: faxIsFetching,
  } = useGetInsuranceIdFranchiseIdFax(sendKey ?? '', isPolling);

  const handleModalRef = useRef(handleModal);
  useEffect(() => {
    handleModalRef.current = handleModal;
  }, [handleModal]);

  const refetchRef = useRef(refetch);
  useEffect(() => {
    refetchRef.current = refetch;
  }, [refetch]);

  const faxListLength = Array.isArray(faxList) ? faxList.length : 0;
  const faxCompleted = useMemo(
    () =>
      faxListLength > 0 ||
      (faxList != null &&
        !Array.isArray(faxList) &&
        (faxList as InsuranceIdFranchiseIdFaxRes).status === 'COMPLETED'),
    [faxList, faxListLength],
  );

  const resetPolling = () => {
    setIsPolling(false);
    setPollingCount(0);
    setFaxSending(false);
    setSendKey(null);
  };

  // 선택된 파일이 없으면 현재 탭 파일을 자동 선택해 전송 대상으로 만든다.
  const resolveTargetFileKeys = (): string[] => {
    if (checkedFileKeys.length > 0) {
      return checkedFileKeys;
    }

    const currentFiles = insuranceDetail?.[tabkey];
    if (Array.isArray(currentFiles)) {
      return currentFiles
        .map((file) => file?.fileKey)
        .filter((fileKey): fileKey is string => !!fileKey);
    }
    const currentFileKey =
      currentFiles &&
      typeof currentFiles === 'object' &&
      'fileKey' in currentFiles
        ? (currentFiles as { fileKey?: string }).fileKey
        : undefined;
    return currentFileKey ? [currentFileKey] : [];
  };

  const triggerSendFax = () => {
    const fileKeysToSend = resolveTargetFileKeys();
    if (fileKeysToSend.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '전송할 파일이 없습니다.',
        type: 'warning',
      });
      return;
    }

    const faxData: FaxReq = {
      fileKeys: fileKeysToSend,
      insuranceType: 'ACCESSORY',
      resendReason: '',
    };

    handleModal({
      isOpen: true,
      title: '확인',
      contents: `${fileKeysToSend?.length > 10 ? '첨부 파일이 10개를 초과하는 경우\n10개 단위로 나누어 전송됩니다.\n\n' : ''}팩스를 보내시겠습니까?`,
      type: 'warning',
      callback: () => {
        postInsuranceIdFranchiseId(faxData, {
          onSuccess: (res) => {
            const key = res.data?.result ?? null;
            setSendKey(key);
            setPollingCount(0);
            setIsPolling(true);
            setFaxSending(true);
          },
        });
      },
    });
  };

  // 팩스 전송 결과를 500ms 간격으로 확인하고 상태를 종료/알림 처리한다.
  useEffect(() => {
    if (!sendKey || !isPolling) return;

    if (faxIsFetching) {
      return;
    }

    const currentErrorCode =
      (faxFetchError as FaxApiError | null)?.data?.code ?? null;

    if (faxCompleted) {
      resetPolling();
      handleModalRef.current({
        isOpen: true,
        title: '팩스 전송 완료',
        contents: '팩스가 성공적으로 전송되었습니다.',
        type: 'confirm',
      });
      return;
    }

    if (pollingCount >= MAX_POLLING_ATTEMPTS) {
      if (currentErrorCode === 'E940011') {
        resetPolling();
        handleModalRef.current({
          isOpen: true,
          title: '팩스 전송 요청 완료',
          contents: '팩스 전송 요청이 정상 접수되었습니다.',
          type: 'confirm',
        });
      } else {
        resetPolling();
        handleModalRef.current({
          isOpen: true,
          title: '팩스 상태 확인 불가',
          contents:
            '팩스 전송 상태를 확인할 수 없습니다. 나중에 다시 확인해주세요.',
          type: 'alert',
        });
      }
      return;
    }

    if (currentErrorCode === 'E940011' || currentErrorCode === null) {
      const timer = setTimeout(() => {
        setPollingCount((prev) => prev + 1);
        refetchRef.current();
      }, 500);
      return () => clearTimeout(timer);
    }

    resetPolling();
    handleModalRef.current({
      isOpen: true,
      title: '팩스 전송 실패',
      contents: '팩스 전송에 실패했습니다. 다시 시도해주세요.',
      type: 'error',
    });
  }, [
    faxCompleted,
    faxFetchError,
    faxIsFetching,
    isPolling,
    pollingCount,
    sendKey,
  ]);

  return {
    faxSending,
    triggerSendFax,
  };
};
