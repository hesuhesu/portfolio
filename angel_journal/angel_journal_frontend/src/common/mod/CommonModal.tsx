import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useModal } from '../hooks/useModal';
import { useTranslation } from 'react-i18next';

//  handleModal({
//             isOpen: true,
//             noHeader: true,
//             className: 'invite_confirmation_alert',
//             modalSize: 'md',
//             contents: <CommonModal
//                 title= {"제목"}
//                 content= {"내용"}
//                 callback={() => {
//                     setGlobalLoading(true);
//                     setGlobalLoading(false);
//                 }} />,
//             type: ''
//         })

interface CommonModalProps {
  title: string;
  content: string;
  depth?: number;
  callback?: () => void;
  oneButton?: boolean;
  oneButtonText?: string;
  twoButton?: boolean;
  twoButtonText?: string;
}

const CommonModal = ({
  title,
  content,
  depth = 1,
  callback,
  oneButton = false,
  oneButtonText,
  twoButton = false,
  twoButtonText,
}: CommonModalProps) => {
  const { t } = useTranslation();
  const { resetModal } = useModal();

  const handleClose = () => resetModal(depth);
  const handleCallback = () => {
    if (callback) {
      callback();
      resetModal(depth);
    }
  };

  return (
    <Modal.Body>
      <button
        className='btn btn-default p-0 position-absolute end-0 top-0 m-3'
        onClick={handleClose}
      >
        <img
          alt=''
          src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
        />
      </button>

      <div className='invite_confirmation_alert_body'>
        <h3 className='mb-0'>{title}</h3>
        <p className='mb-0'>{content}</p>
        <div className='d-flex align-items-center justify-content-center gap-2'>
          {!oneButton ? (
            <>
              <button
                className={`all_btn ${callback ? 'light_blue_btn' : 'blue_btn'} width_64`}
                onClick={handleClose}
              >
                {callback ? t('cancelButt') : t('confirmButt')}
              </button>
              {callback && (
                <button
                  className='all_btn blue_btn width_78'
                  onClick={handleCallback}
                >
                  {twoButtonText || t('confirmButt')}
                </button>
              )}
            </>
          ) : (
            <button
              className='all_btn blue_btn width_92'
              onClick={handleCallback}
            >
              {oneButtonText || t('confirmButt')}
            </button>
          )}
        </div>
      </div>
    </Modal.Body>
  );
};

export default CommonModal;
