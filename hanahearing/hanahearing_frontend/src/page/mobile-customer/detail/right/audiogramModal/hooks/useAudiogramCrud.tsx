import React, { useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import moment from 'moment';
import { useAtom } from 'jotai';
import usePostAudiogram from './usePostAudiogram';
import usePutAudiogram from './usePutAudiogram';
import useDeleteAudiogram from './useDeleteAudiogram';
import { Audiogram, DefaultAudiogram } from '../../../interface/audiogram';
import AudiogramPrint from '../AudiogramPrint';
import { useModal } from '../../../../../../common/hooks/useModal';
import {
  franchiseNameAtom,
  franchiseIdAtom,
} from '../../../../../../common/state';
import { useGetCustomerCustomerId } from '../../../left/default/hooks/useGetCustomerCustomerId';
import { useGetFranchiseFranchiseId } from '../../../../../franchise/main/hooks/useGetFranchiseFranchiseId';

const MOBILE_SPEECH_FIELDS: (keyof Audiogram)[] = [
  'rWrsSpeechLv',
  'lWrsSpeechLv',
  'rWrsSpeechScore',
  'lWrsSpeechScore',
  'rWrsNoiseLv',
  'lWrsNoiseLv',
  'rWrsNoiseScore',
  'lWrsNoiseScore',
  'rSrs',
  'lSrs',
  'rSrsNoiseLv',
  'lSrsNoiseLv',
  'rSrsNoiseScore',
  'lSrsNoiseScore',
];

function normalizeMobileSpeechFields(data: Audiogram): Audiogram {
  const next = { ...data };
  for (const key of MOBILE_SPEECH_FIELDS) {
    const v = next[key] as unknown;
    if (v === '' || v === null || v === undefined) {
      (next as Record<string, unknown>)[key] = null;
    } else {
      const n = Number(v);
      (next as Record<string, unknown>)[key] = Number.isNaN(n) ? null : n;
    }
  }
  return next;
}

interface UseAudiogramCrudProps {
  customerId?: string;
  setSavedAudiogramId: (id: number | null) => void;
  setEditMode: (mode: 'view' | 'edit') => void;
  setEntryMode?: (mode: 'chart' | 'add') => void;
  selectedAudiogram: Audiogram | null;
  entryMode: 'chart' | 'add';
  hasExistingAudiograms?: boolean;
  customerName?: string;
  customerGender?: string;
  selectedAudiograms?: Audiogram[];
}

interface UseAudiogramCrudReturn {
  // 폼 메서드들
  methods: ReturnType<typeof useForm<Audiogram>>;

  // CRUD 작업 핸들러들
  handleSaveAudiogram: (data: Audiogram) => void;
  handleDeleteAudiogram: () => void;
  handleAddNew: () => void;
  handleCancel: () => void;
  handlePrint: () => void;
}

export function useAudiogramCrud({
  customerId,
  setSavedAudiogramId,
  setEditMode,
  setEntryMode,
  selectedAudiogram,
  entryMode,
  hasExistingAudiograms = false,
  customerName,
  customerGender,
  selectedAudiograms,
}: UseAudiogramCrudProps): UseAudiogramCrudReturn {
  const { handleModal, resetModal } = useModal();
  const { mutate: saveAudiogram } = usePostAudiogram();
  const { mutate: updateAudiogram } = usePutAudiogram();
  const { mutate: deleteAudiogram } = useDeleteAudiogram();

  // 가맹점 정보 가져오기
  const [franchiseName] = useAtom(franchiseNameAtom);
  const [franchiseId] = useAtom(franchiseIdAtom);

  // 고객 정보 가져오기
  const { data: customerData } = useGetCustomerCustomerId(Number(customerId));

  // 가맹점 상세 정보 가져오기
  const { data: franchiseData } = useGetFranchiseFranchiseId(franchiseId || 0);

  // 폼 관리
  const methods = useForm<Audiogram>({
    defaultValues: {
      ...DefaultAudiogram,
      inspectDt: moment().format('YYYY-MM-DD'),
    },
  });

  useEffect(() => {
    if (entryMode === 'add') {
      methods.reset({
        ...DefaultAudiogram,
        inspectDt: moment().format('YYYY-MM-DD'),
      });
    } else if (selectedAudiogram) {
      methods.reset(selectedAudiogram);
    }
  }, [selectedAudiogram, entryMode, methods]);

  const handleAddNew = useCallback(() => {
    setEntryMode?.('add');
    setEditMode('edit');
    methods.reset({
      ...DefaultAudiogram,
      inspectDt: moment().format('YYYY-MM-DD'),
    });
  }, [setEntryMode, setEditMode, methods]);

  const handleCancel = useCallback(() => {
    if (entryMode === 'add' && !hasExistingAudiograms) {
      resetModal(1);
      return;
    }
    setEntryMode?.('chart');
    setEditMode('view');
  }, [entryMode, hasExistingAudiograms, resetModal, setEntryMode, setEditMode]);

  const goToViewAfterSave = useCallback(
    (audiogramId?: number | null) => {
      if (audiogramId) {
        setSavedAudiogramId(audiogramId);
      }
      setEntryMode?.('chart');
      setEditMode('view');
    },
    [setSavedAudiogramId, setEntryMode, setEditMode],
  );

  const handleSaveAudiogram = useCallback(
    (data: Audiogram) => {
      const payload = normalizeMobileSpeechFields(data);
      if (customerId && data.audiogramId) {
        updateAudiogram(
          { customerId, audiogramId: data.audiogramId, data: payload },
          {
            onSuccess: () => {
              goToViewAfterSave(data.audiogramId);
            },
          },
        );
      } else if (customerId) {
        saveAudiogram(
          { customerId: customerId, data: payload },
          {
            onSuccess: (response) => {
              const newAudiogramId = response?.data?.result;
              goToViewAfterSave(newAudiogramId ?? null);
            },
          },
        );
      }
    },
    [customerId, saveAudiogram, updateAudiogram, goToViewAfterSave],
  );

  const handleDeleteAudiogram = useCallback(() => {
    if (!customerId || !selectedAudiogram) return;

    handleModal({
      isOpen: true,
      contents: '오디오그램을 삭제하시겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () =>
        deleteAudiogram({
          customerId,
          audiogramId: selectedAudiogram.audiogramId!,
        }),
    });
  }, [customerId, selectedAudiogram, deleteAudiogram]);

  const handlePrint = useCallback(() => {
    // 실제 데이터에서 필요한 정보들 추출
    const actualCustomerName: string =
      customerData?.customerInfo?.name || customerName || '';
    const actualCustomerGender: string =
      customerData?.customerInfo?.gender || customerGender || '';
    const actualFranchiseName: string = (franchiseName as string) || '';
    const actualAddress: string =
      franchiseData?.address1 + ' ' + franchiseData?.address2 || '';
    const actualTelNo: string = franchiseData?.telNo || '1577-5086';

    handleModal({
      isOpen: true,
      contents: (
        <AudiogramPrint
          customerName={actualCustomerName}
          customerGender={actualCustomerGender}
          selectedAudiograms={selectedAudiograms || []}
          franchiseName={actualFranchiseName}
          address={actualAddress}
          telNo={actualTelNo}
        />
      ),
      type: '',
      depth: 2,
      modalSize: 'lg',
    });
  }, [
    customerData,
    franchiseName,
    franchiseData,
    customerName,
    customerGender,
    selectedAudiograms,
  ]);
  console.log(franchiseData, 'franchiseData');
  return {
    methods,
    handleSaveAudiogram,
    handleDeleteAudiogram,
    handleAddNew,
    handleCancel,
    handlePrint,
  };
}

export default useAudiogramCrud;
