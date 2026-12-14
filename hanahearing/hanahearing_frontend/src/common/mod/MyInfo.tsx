import { Modal } from 'react-bootstrap';
import { useModal } from '../hooks/useModal';
import { jwtInfo } from '../state';
import { useAtomValue } from 'jotai';
import SignatureInner from '../component/modal/common/SignatureInner';
import UserInfoModifyModal from './UserInfoModifyModal';
import { usePostUserSignFileUserId } from '../hooks/usePostUserSignFileUserId';
import { useGetUserSignFileUserId } from '../hooks/useGetUserSignFileUserId';
import SignPicture from './SignPicture';
import { useEffect, useState } from 'react';
import { usePostSignature } from '../hooks/useSignature';

// className: my_modal modal_alarm
// title: 내 알림

const MyInfo = () => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal, resetModal } = useModal();
  const { data: getUserSignFileUserId } = useGetUserSignFileUserId(
    Number(jwt?.userId),
  );
  const { mutate: postSignature } = usePostSignature();
  const { mutate: postUserSignFileUserId } = usePostUserSignFileUserId();

  const [img, setImg] = useState<string>('');

  useEffect(() => {
    if (!getUserSignFileUserId) return;
    console.log(getUserSignFileUserId);
    setImg(
      `${process.env.REACT_APP_FILE_SERVER_URL}/user/${getUserSignFileUserId?.fileKey}`,
    );
  }, [getUserSignFileUserId]);

  const handleRegisterModify = () => {
    // 회원 정보 수정
    handleModal({
      isOpen: true,
      type: '',
      className: 'my_modal',
      title: '회원 정보 수정',
      modalSize: 'md',
      depth: 4,
      contents: <UserInfoModifyModal />,
    });
  };

  const handleShowSign = () => {
    // 있으니 서명 확인하고 수정하러 가기

    handleModal({
      isOpen: true,
      type: '',
      depth: 4,
      modalSize: 'md',
      contents: <SignPicture img={img} />,
      title: '서명 확인',
      className: 'my_modal',
    });
  };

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
    //   depth: 4,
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
    //                 resetModal(4);
    //               }
    //             },
    //           },
    //         );
    //       }}
    //       depth={4}
    //     />
    //   ),
    //   title: '서명하기',
    //   className: 'modal_bill',
    //   modalSize: 'md',
    // });
  };

  const mobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  return (
    <>
      <Modal.Body className="pe-5px">
        <div className="row_profile">
          <div>
            <img
              className="me-10px"
              src={process.env.PUBLIC_URL + '/assets/icons/ico_profile.svg'}
              alt=""
            />
          </div>
          <div>
            <div className="line1">{jwt?.email}</div>
            <div className="line2">
              <span>{jwt?.name}</span>님 안녕하세요.
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        {getUserSignFileUserId && (
          <button
            className="btn btn-primary w-120px btn_sm"
            onClick={handleShowSign}
          >
            서명 확인하기
          </button>
        )}
        {!getUserSignFileUserId && !mobile && (
          <button className="btn btn-primary w-75px btn_sm" onClick={btnSign}>
            서명하기
          </button>
        )}

        <button
          className="btn btn-light color-2 w-120px btn_sm ms-5px"
          onClick={handleRegisterModify}
        >
          회원정보수정
        </button>
      </Modal.Footer>
    </>
  );
};

export default MyInfo;
