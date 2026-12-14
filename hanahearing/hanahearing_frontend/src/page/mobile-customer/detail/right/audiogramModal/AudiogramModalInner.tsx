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
}

export default function AudiogramModalInner(props: Props) {
  const { mode = 'view', entryMode = 'chart', customerId } = props;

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
