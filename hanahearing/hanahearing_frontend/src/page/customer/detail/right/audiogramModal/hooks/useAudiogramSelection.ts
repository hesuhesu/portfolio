import { useState, useEffect, useCallback, useMemo } from 'react';
import { Audiogram } from '../../../interface/audiogram';

interface UseAudiogramSelectionProps {
  data: Audiogram[] | undefined;
  entryMode: 'chart' | 'add';
  setEditMode: (mode: 'view' | 'edit') => void;
  initialAudiogramId?: number;
}

interface UseAudiogramSelectionReturn {
  selectedIndices: number[];
  setSelectedIndices: (indices: number[]) => void;
  savedAudiogramId: number | null;
  setSavedAudiogramId: (id: number | null) => void;
  selectedAudiograms: Audiogram[];

  // 조회모드에서 그래프 클릭 시 핸들러 (토글 방식)
  handleSelectAudiogramInView: (index: number) => void;

  // 단일 선택 핸들러 (차트 클릭시 사용)
  handleSingleSelectAudiogram: (index: number) => void;

  // audiogramId로 배열에서 인덱스 찾기
  findAudiogramIndexById: (audiogramId: number) => number;
}

export function useAudiogramSelection({
  data,
  entryMode,
  setEditMode,
  initialAudiogramId,
}: UseAudiogramSelectionProps): UseAudiogramSelectionReturn {
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [savedAudiogramId, setSavedAudiogramId] = useState<number | null>(
    initialAudiogramId ?? null,
  );

  // audiogramId로 배열에서 인덱스 찾기
  const findAudiogramIndexById = useCallback(
    (audiogramId: number) => {
      if (!data || !Array.isArray(data)) return -1;
      return data.findIndex(
        (audiogram) => audiogram.audiogramId === audiogramId,
      );
    },
    [data],
  );

  // 체크박스 클릭 시 - 토글 방식으로 선택/해제
  const handleSelectAudiogramInView = useCallback(
    (index: number) => {
      setSelectedIndices((prev) => {
        if (prev.includes(index)) {
          // 해제: 최소 1개는 유지
          if (prev.length > 1) {
            return prev.filter((i) => i !== index);
          }
          return prev; // 마지막 하나는 해제하지 않음
        } else {
          // 추가: 최대 3개까지
          if (prev.length < 3) {
            return [...prev, index];
          }
          return prev; // 3개 이상은 추가하지 않음
        }
      });
      setEditMode('view');
    },
    [setEditMode],
  );

  // 차트 클릭 시 - 단일 선택으로 변경
  const handleSingleSelectAudiogram = useCallback(
    (index: number) => {
      setSelectedIndices([index]);
      setEditMode('view');
    },
    [setEditMode],
  );

  // 선택된 Audiogram 데이터들 계산
  const selectedAudiograms: Audiogram[] = useMemo(() => {
    if (!data || !Array.isArray(data)) {
      return [];
    }
    return selectedIndices
      .filter((index) => index >= 0 && index < data.length)
      .map((index) => data[index]);
  }, [data, selectedIndices]);

  // 통합된 인덱스 관리 로직
  useEffect(() => {
    if (!data || !Array.isArray(data) || data.length === 0) {
      setSelectedIndices([]);
      return;
    }

    // 1. 저장된 audiogramId가 있으면 우선 처리
    if (savedAudiogramId) {
      const foundIndex = findAudiogramIndexById(savedAudiogramId);
      if (foundIndex !== -1) {
        setSelectedIndices([foundIndex]);
        setSavedAudiogramId(null); // 선택 완료 후 초기화
        return;
      }
    }

    // 2. 현재 선택된 audiogram들이 있고, 데이터 순서가 바뀐 경우 인덱스 보정
    setSelectedIndices((prevIndices) => {
      if (prevIndices.length === 0 && !savedAudiogramId) {
        // 3. 초기 상태: 첫 번째 항목 선택
        return [0];
      }

      if (prevIndices.length > 0) {
        const correctedIndices: number[] = [];

        prevIndices.forEach((index) => {
          if (index >= 0 && index < data.length && data[index]?.audiogramId) {
            const audiogramId = data[index].audiogramId;
            if (audiogramId !== undefined) {
              const correctIndex = findAudiogramIndexById(audiogramId);
              if (correctIndex !== -1) {
                correctedIndices.push(correctIndex);
              }
            }
          }
        });

        // 인덱스가 변경되었거나 유효하지 않은 선택이 있는 경우 업데이트
        if (
          correctedIndices.length !== prevIndices.length ||
          !correctedIndices.every((index) => prevIndices.includes(index))
        ) {
          return correctedIndices.length > 0 ? correctedIndices : [0];
        }
      }

      return prevIndices;
    });
  }, [data, savedAudiogramId, findAudiogramIndexById]);

  return {
    selectedIndices,
    setSelectedIndices,
    savedAudiogramId,
    setSavedAudiogramId,
    selectedAudiograms,
    handleSelectAudiogramInView,
    handleSingleSelectAudiogram,
    findAudiogramIndexById,
  };
}

export default useAudiogramSelection;
