import React, { useEffect, useState } from 'react';
import { FormProvider } from 'react-hook-form';
import AudiogramViewModalFooter from './view/AudiogramViewModalFooter';
import AudiogramViewModalBody from './view/AudiogramViewModalBody';
import AudiogramEditModalFooter from './edit/AudiogramEditModalFooter';
import AudiogramEditModalBody from './edit/AudiogramEditModalBody';
import useGetAudiograms from './hooks/useGetAudiograms';
import useAudiogramModal from './hooks/useAudiogramModal';
import useAudiogramSelection from './hooks/useAudiogramSelection';
import useAudiogramCrud from './hooks/useAudiogramCrud';

interface Props {
  mode: 'view' | 'edit';
  entryMode: 'chart' | 'add';
  customerId?: string;
  initialAudiogramId?: number;
}

export default function AudiogramModalInner(props: Props) {
  const {
    mode = 'view',
    entryMode = 'chart',
    customerId,
    initialAudiogramId,
  } = props;

  // prop entryMode는 최초 진입만 — 저장/추가 후 내부에서 chart로 전환 (add 고정 시 수정 불가 버그 방지)
  const [activeEntryMode, setActiveEntryMode] = useState(entryMode);
  useEffect(() => {
    setActiveEntryMode(entryMode);
  }, [entryMode]);

  const { editMode, setEditMode, handleEditInViewFooter } = useAudiogramModal({
    mode,
    entryMode: activeEntryMode,
  });

  const { data } = useGetAudiograms({ customerId });

  const {
    selectedIndices,
    selectedAudiograms,
    handleSelectAudiogramInView,
    handleSingleSelectAudiogram,
    setSavedAudiogramId,
  } = useAudiogramSelection({
    data,
    entryMode: activeEntryMode,
    setEditMode,
    initialAudiogramId,
  });

  const {
    methods,
    handleSaveAudiogram,
    handleDeleteAudiogram,
    handleAddNew,
    handleCancel,
    handlePrint,
  } = useAudiogramCrud({
    customerId,
    setSavedAudiogramId,
    setEditMode,
    setEntryMode: setActiveEntryMode,
    selectedAudiogram: selectedAudiograms[0] || null,
    entryMode: activeEntryMode,
    hasExistingAudiograms: (data?.length ?? 0) > 0,
    selectedAudiograms: selectedAudiograms,
  });

  return (
    <FormProvider {...methods}>
      {editMode === 'view' ? (
        <>
          <AudiogramViewModalBody
            data={data || []}
            selectedIndices={selectedIndices}
            selectedAudiograms={selectedAudiograms}
            onSelectAudiogram={handleSelectAudiogramInView}
            onChartClick={handleSingleSelectAudiogram}
          />
          <AudiogramViewModalFooter
            handleEditButton={handleEditInViewFooter}
            handleDeleteButton={handleDeleteAudiogram}
            handleAddButton={handleAddNew}
            handlePrint={handlePrint}
            isMultipleSelected={selectedIndices.length > 1}
          />
        </>
      ) : (
        <>
          <AudiogramEditModalBody
            selectedAudiogram={selectedAudiograms[0] || null}
          />
          <AudiogramEditModalFooter
            entryMode={activeEntryMode}
            onCancel={handleCancel}
            handleSaveAudiogram={handleSaveAudiogram}
          />
        </>
      )}
    </FormProvider>
  );
}
