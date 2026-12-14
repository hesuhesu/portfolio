import { useAtomValue } from 'jotai';
import { Modal } from 'react-bootstrap';
import { jwtInfo } from '../state';
import { useModal } from '../hooks/useModal';
import SignatureInner from '../component/modal/common/SignatureInner';
import { usePostUserSignFileUserId } from '../hooks/usePostUserSignFileUserId';
import { usePostSignature } from '../hooks/useSignature';

const SignPicture = ({ img }: { img: string }) => {
  const jwt = useAtomValue(jwtInfo);

  const mobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  const { handleModal, resetModal } = useModal();

  const { mutate: postSignature } = usePostSignature();
  const { mutate: postUserSignFileUserId } = usePostUserSignFileUserId();

  const handleClose = () => resetModal(4);

  const btnSign = () => {
    postSignature({
      callback: (signatureBase64, signatureBlob) => {
        console.log('signatureBlob', signatureBlob);
        const file = new File([signatureBlob], 'signature.png', {
          type: 'image/png',
        });
        postUserSignFileUserId(
          { userId: Number(jwt?.userId), file },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000') {
                resetModal(5);
                resetModal(4);
              }
            },
          },
        );
      },
    });

    // handleModal({
    //   isOpen: true,
    //   type: '',
    //   depth: 5,
    //   contents: (
    //     <SignatureInner
    //       callback={(signatureBase64, signatureBlob) => {
    //         console.log('signatureBlob', signatureBlob);
    //         const file = new File([signatureBlob], 'signature.png', {
    //           type: 'image/png',
    //         });
    //         postUserSignFileUserId(
    //           { userId: Number(jwt?.userId), file },
    //           {
    //             onSuccess: (res) => {
    //               if (String(res?.data?.code) === '0000') {
    //                 resetModal(5);
    //                 resetModal(4);
    //               }
    //             },
    //           },
    //         );
    //       }}
    //       depth={5}
    //     />
    //   ),
    //   title: '서명하기',
    //   className: 'modal_bill',
    //   modalSize: 'md',
    // });
  };

  return (
    <>
      <Modal.Body>
        <div
          className="d-flex"
          style={{
            display: 'flex',
            alignContent: 'center',
            justifyContent: 'center',
            border: '1px solid #ddd',
          }}
        >
          <img src={img} />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="d-flex align-items-center m-0">
          {!mobile && (
            <button
              className="btn btn-primary w-120px btn_sm"
              onClick={btnSign}
            >
              서명 수정하기
            </button>
          )}
          <button
            className="btn btn-light color-4 w-60px btn_sm ms-5px"
            onClick={handleClose}
          >
            취소
          </button>
        </div>
      </Modal.Footer>
    </>
  );
};

export default SignPicture;
