import { useState, useCallback, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { Audiogram, DefaultAudiogram } from '../../../interface/audiogram';

interface UseAudiogramChartInteractionProps {
  selectedAudiogram?: Audiogram | null;
}

interface UseAudiogramChartInteractionReturn {
  activeTab: 'R' | 'L';
  setActiveTab: (tab: 'R' | 'L') => void;
  isAided: boolean;
  isMasking: boolean;
  currentAudiogramData: Audiogram;

  // 핸들러들
  handleTabChange: (tab: 'R' | 'L') => void;
  handleAidedChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleMaskingChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleChartClick: (
    clickType:
      | 'click'
      | 'shift'
      | 'ctrl'
      | 'ctrl-shift'
      | 'alt'
      | 'alt-shift'
      | 'delete'
      | 'delete-shift'
      | 'delete-ctrl'
      | 'delete-ctrl-shift',
    frequencyIndex: number,
    dbValue: number,
  ) => void;
  getFieldName: (
    type: 'click' | 'shiftClick' | 'uclClick' | 'mclClick',
  ) => string;
  handleResetEarData: () => void;
}

const EMPTY_COMMA_PATTERN = ',,,,,,,,,,';

// FF 모드: click=Unaided(lFf), ctrl+click=Aided(rFf)
const resolveFfFieldByClickType = (
  clickType: 'click' | 'shift' | 'ctrl' | 'ctrl-shift',
): 'rFf' | 'lFf' | null => {
  if (clickType === 'click') return 'lFf';
  if (clickType === 'ctrl') return 'rFf';
  return null;
};

const resolveFfFieldByDeleteType = (
  clickType: 'delete' | 'delete-shift' | 'delete-ctrl' | 'delete-ctrl-shift',
): 'rFf' | 'lFf' | null => {
  if (clickType === 'delete') return 'lFf';
  if (clickType === 'delete-ctrl') return 'rFf';
  return null;
};

export function useAudiogramChartInteraction({
  selectedAudiogram,
}: UseAudiogramChartInteractionProps): UseAudiogramChartInteractionReturn {
  // 상태 관리
  const [activeTab, setActiveTab] = useState<'R' | 'L'>('R');
  const [isAided, setIsAided] = useState(false);
  const [isMasking, setIsMasking] = useState(false);

  const { setValue, watch, getValues } = useFormContext();

  // 탭 변경 핸들러
  const handleTabChange = useCallback((tab: 'R' | 'L') => {
    setActiveTab(tab);
  }, []);

  // FF(Aided) 체크박스 핸들러
  const handleAidedChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const checked = e.target.checked;

      if (checked) {
        setIsMasking(false); // 상호 배타적
      }

      setIsAided(checked);
    },
    [],
  );

  // Masking 체크박스 핸들러
  const handleMaskingChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const checked = e.target.checked;

      if (checked) {
        setIsAided(false); // 상호 배타적
      }

      setIsMasking(checked);
    },
    [],
  );

  // 동적 필드명 생성
  const getFieldName = useCallback(
    (type: 'click' | 'shiftClick' | 'uclClick' | 'mclClick') => {
      const prefix = activeTab.toLowerCase();
      const suffix = isMasking ? 'Masking' : '';

      switch (type) {
        case 'click':
          return `${prefix}Click${suffix}`;
        case 'shiftClick':
          return `${prefix}ShiftClick${suffix}`;
        case 'uclClick':
          return `${prefix}UclClick${suffix}`;
        case 'mclClick':
          return `${prefix}MclClick`;
        default:
          return '';
      }
    },
    [activeTab, isMasking],
  );

  // 차트 렌더링에 필요한 주요 필드만 감시
  const chartData = watch([
    'rClick',
    'rShiftClick',
    'rUclClick',
    'rMclClick',
    'rFf',
    'lClick',
    'lShiftClick',
    'lUclClick',
    'lMclClick',
    'lFf',
    'rClickMasking',
    'rShiftClickMasking',
    'rUclClickMasking',
    'lClickMasking',
    'lShiftClickMasking',
    'lUclClickMasking',
  ]);

  // 현재 폼 데이터를 Audiogram 타입으로 변환
  const currentAudiogramData: Audiogram = useMemo(() => {
    const formValues = getValues();
    return {
      ...DefaultAudiogram,
      ...(selectedAudiogram || {}),
      ...formValues,
    };
  }, [selectedAudiogram, chartData, getValues]);

  // 차트 클릭 핸들러
  const handleChartClick = useCallback(
    (
      clickType:
        | 'click'
        | 'shift'
        | 'ctrl'
        | 'ctrl-shift'
        | 'alt'
        | 'alt-shift'
        | 'delete'
        | 'delete-shift'
        | 'delete-ctrl'
        | 'delete-ctrl-shift',
      frequencyIndex: number,
      dbValue: number,
    ) => {
      const tryDeleteFromField = (targetField: string): boolean => {
        const currentData = getValues(targetField) || '';
        if (!currentData) return false;

        const values = currentData.split(',');
        if (frequencyIndex >= values.length) return false;

        const currentValue = values[frequencyIndex];
        if (!currentValue || currentValue === '') return false;

        const storedValue = parseFloat(currentValue);
        if (isNaN(storedValue) || storedValue !== dbValue) return false;

        values[frequencyIndex] = '';
        setValue(targetField, values.join(','));
        return true;
      };

      // 삭제 모드인 경우
      if (clickType.startsWith('delete')) {
        if (isAided) {
          const ffField = resolveFfFieldByDeleteType(clickType);
          if (ffField) {
            tryDeleteFromField(ffField);
          }
          return;
        }

        let fieldName: string = '';

        if (clickType === 'delete-shift') {
          fieldName = isMasking
            ? `${activeTab.toLowerCase()}ShiftClickMasking`
            : `${activeTab.toLowerCase()}ShiftClick`;
        } else if (clickType === 'delete-ctrl') {
          fieldName = getFieldName('uclClick');
        } else if (clickType === 'delete-ctrl-shift') {
          if (isMasking) return;
          fieldName = getFieldName('mclClick');
        } else {
          fieldName = isMasking
            ? `${activeTab.toLowerCase()}ClickMasking`
            : `${activeTab.toLowerCase()}Click`;
        }

        tryDeleteFromField(fieldName);
        return;
      }

      let fieldName: string;
      let cellValue = dbValue.toString();

      if (isAided) {
        const ffField = resolveFfFieldByClickType(clickType);
        if (!ffField) return;
        fieldName = ffField;
      } else {
        let fieldType: 'click' | 'shiftClick' | 'uclClick' | 'mclClick';
        switch (clickType) {
          case 'click':
            fieldType = 'click';
            break;
          case 'shift':
            fieldType = 'shiftClick';
            break;
          case 'alt':
            fieldType = 'click';
            cellValue = `${dbValue}x`;
            break;
          case 'alt-shift':
            fieldType = 'shiftClick';
            cellValue = `${dbValue}x`;
            break;
          case 'ctrl':
            fieldType = 'uclClick';
            break;
          case 'ctrl-shift':
            if (isMasking) return;
            fieldType = 'mclClick';
            break;
          default:
            return;
        }

        fieldName = getFieldName(fieldType);
      }

      const currentData = getValues(fieldName) || '';
      const values = currentData ? currentData.split(',') : Array(11).fill('');
      values[frequencyIndex] = cellValue;
      setValue(fieldName, values.join(','));
    },
    [activeTab, isMasking, getFieldName, getValues, setValue, isAided],
  );

  // 현재 귀(또는 FF 모드) 순음 데이터만 초기화
  const handleResetEarData = useCallback(() => {
    if (isAided) {
      setValue('rFf', EMPTY_COMMA_PATTERN);
      setValue('lFf', EMPTY_COMMA_PATTERN);
      return;
    }

    const prefix = activeTab.toLowerCase();
    const suffix = isMasking ? 'Masking' : '';

    setValue(`${prefix}Click${suffix}`, EMPTY_COMMA_PATTERN);
    setValue(`${prefix}ShiftClick${suffix}`, EMPTY_COMMA_PATTERN);

    if (!isMasking) {
      setValue(`${prefix}UclClick`, EMPTY_COMMA_PATTERN);
      setValue(`${prefix}MclClick`, EMPTY_COMMA_PATTERN);
    }
  }, [activeTab, isAided, isMasking, setValue]);

  return {
    activeTab,
    setActiveTab,
    isAided,
    isMasking,
    currentAudiogramData,
    handleTabChange,
    handleAidedChange,
    handleMaskingChange,
    handleChartClick,
    getFieldName,
    handleResetEarData,
  };
}

export default useAudiogramChartInteraction;
