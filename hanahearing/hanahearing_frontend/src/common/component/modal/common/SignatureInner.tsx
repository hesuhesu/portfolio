import Modal from 'react-bootstrap/Modal';
import { useModal } from '../../../hooks/useModal';
import SignatureCanvas from 'react-signature-canvas';
import { useRef } from 'react';
import { base64ToBlob } from '../../../utils/base64ToBlob';

interface Props {
  callback: (signatureBase64: any, signatureBlob: any) => any;
  depth?: number;
  backgroundColor?: string;
}

/**
 * callback: 서명 png 파일 리턴<br/>
 * backgroundColor: 서명 png 파일 배경색상(default: 투명)
 */
export default function SignatureInner({
  callback,
  depth = 1,
  backgroundColor = 'transparent',
}: Props) {
  const { handleModal, resetModal } = useModal();
  const signCanvas = useRef<any>(null);

  // 비우기 버튼
  const btnClear = () => {
    if (signCanvas.current) {
      signCanvas.current.clear();
    }
  };

  // 저장 버튼
  const btnSave = () => {
    if (signCanvas.current) {
      if (signCanvas.current.isEmpty()) {
        handleModal({
          isOpen: true,
          type: 'alert',
          contents: '서명이 없습니다.',
          depth: depth + 1,
        });

        return;
      }

      const base64 = signCanvas.current.toDataURL('image/png');

      callback(base64, base64ToBlob(base64, 'image/png'));
    }
  };

  // 취소 버튼
  const btnCancel = () => {
    if (signCanvas.current) {
      signCanvas.current.clear();
    }
    resetModal(depth);
  };

  return (
    <>
      <Modal.Body>
        <div className="sign_section">
          <SignatureCanvas
            ref={signCanvas}
            canvasProps={{
              style: {
                width: '100%',
                height: '100%',
                background: backgroundColor,
              },
            }}
          />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="d-flex justify-content-between w-100">
          <button
            className="btn btn-light color-2 btn_sm w-60px"
            onClick={btnClear}
          >
            비우기
          </button>
          <div className="d-flex">
            <button className="btn btn-primary btn_sm w-60px" onClick={btnSave}>
              저장
            </button>
            <button
              className="btn btn-light color-4 btn_sm w-60px ms-5px"
              onClick={btnCancel}
            >
              취소
            </button>
          </div>
        </div>
      </Modal.Footer>
    </>
  );
}
