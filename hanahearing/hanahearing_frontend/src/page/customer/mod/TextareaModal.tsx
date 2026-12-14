import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { usePatchCallHistoryIdMemo } from '../detail/middle/hooks/usePatchCallHistoryIdMemo';
import { useModal } from '../../../common/hooks/useModal';

// handleModal({
//       isOpen: true,
//       title: '메모 수정',
//       className: 'my_modal modal_alarm',
//       contents: <TextareaModal data={data} />,
//       type: '',
//     });

export default function TextareaModal({
  data,
  mode,
}: {
  data: any;
  mode: string;
}) {
  const { handleModal, resetModal } = useModal();
  const [text, setText] = useState(data?.memo || '');
  const { mutate: patchCallHistoryIdMemo } = usePatchCallHistoryIdMemo(1, mode);

  const handleClose = () => resetModal(1);

  const handleSave = () => {
    if (text.trim() === '') {
      handleModal({
        isOpen: true,
        title: '메모 수정',
        contents: '메모 내용을 입력해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }
    patchCallHistoryIdMemo({
      id: data?.callHistoryId,
      memo: text,
    });
  };

  return (
    <>
      <Modal.Body className="pe-5px">
        <textarea
          className="form-control"
          rows={5}
          placeholder="내용을 입력하세요"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-primary w-75px btn_sm" onClick={handleSave}>
          확인
        </button>
        <button
          className="btn btn-light color-2 w-75px btn_sm ms-5px"
          onClick={handleClose}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
}
