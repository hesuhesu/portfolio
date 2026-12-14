import Modal from 'react-bootstrap/Modal';
import React, { useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { useModal } from '../../../../common/hooks/useModal';
import { base64ToBlob } from '../../../../common/utils/base64ToBlob';

interface Props {
  callback: (signatureBase64: any, signatureBlob: any) => any;
  show: boolean;
  handleClose: () => void;
}

export const SignModal = (props: Props) => {
  const { show, handleClose, callback } = props;
  const { handleModal, resetModal } = useModal();
  const signCanvas = useRef<any>(null);

  // 저장 버튼
  const btnSave = () => {
    if (signCanvas.current) {
      if (signCanvas.current.isEmpty()) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: '서명이 없습니다.',
          depth: 2,
        });

        return;
      }

      const base64 = signCanvas.current.toDataURL('image/png');

      callback(base64, base64ToBlob(base64, 'image/png'));
    }
  };
  return (
    <Modal
      className="my_modal modal_bill"
      // @ts-ignore
      size="md"
      show={show}
      onHide={handleClose}
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>서명하기</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="sign_section">
          <SignatureCanvas
            ref={signCanvas}
            canvasProps={{
              style: {
                width: '100%',
                height: '100%',
                background: 'transparent',
              },
            }}
          />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-primary btn_sm w-60px" onClick={btnSave}>
          저장
        </button>
        <button
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={handleClose}
        >
          취소
        </button>
      </Modal.Footer>
    </Modal>
  );
};
