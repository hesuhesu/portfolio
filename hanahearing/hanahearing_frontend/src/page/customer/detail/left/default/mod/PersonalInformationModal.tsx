import { Modal } from 'react-bootstrap';
import { useModal } from '../../../../../../common/hooks/useModal';
import SignModal from './SignModal';
import { GetCustomerCustomerIdForm } from '../interface';
import PrivacyModal from './PrivacyModal';

const PersonalInformationModal = ({
  data,
}: {
  data: GetCustomerCustomerIdForm;
}) => {
  const { handleModal, resetModal } = useModal();

  // 온라인(문자) 서명
  const handleSignModal = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal modal_bill',
      modalSize: 'md',
      contents: <SignModal data={data} />,
      type: '',
      depth: 2,
    });
  };

  // 오프라인 서명
  const handleSignModal2 = () => {
    handleModal({
      isOpen: true,
      modalSize: 'lg',
      noHeader: true,
      className: 'my_modal my_modal_1000',
      contents: <PrivacyModal item={data} depth={2} />,
      type: '',
      depth: 2,
    });
  };

  const handleClose = () => resetModal(1);

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>개인정보 동의 요청</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="div_consent">
          <div className="consentbox consent1">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_consent1.png'}
              alt=""
            />
            <button
              className="btn btn-warning w-75px btn_sm"
              onClick={handleSignModal}
            >
              문자 발송
            </button>
          </div>
          <div className="consentbox consent2">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_consent2.png'}
              alt=""
            />
            <button
              className="btn btn-primary w-75px btn_sm"
              onClick={handleSignModal2}
            >
              서명하기
            </button>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-primary btn_sm w-60px">확인</button>
        <button
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={handleClose}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
};

export default PersonalInformationModal;
