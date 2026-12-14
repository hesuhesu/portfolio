// components/ToastGlobal.tsx
import { useAtom } from 'jotai';
import ToastBs from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';
import { toastAtom } from '../../state';

const url = import.meta.env.VITE_URL_PATH;

const Toast = () => {
  const [toast, setToast] = useAtom(toastAtom);

  const handleClose = () => setToast({ ...toast, show: false });

  return (
    <ToastContainer position='top-end'>
      <ToastBs
        className={`mytoast md`}
        onClose={handleClose}
        autohide
        delay={toast.delay}
        show={toast.show}
        bg='secondary'
        style={{
          width: '400px',
          position: 'fixed',
          top: '90px',
          right: '20px',
        }}
      >
        <ToastBs.Body>
          <div className='d-flex align-items-center color_fff w-autox'>
            <img
              className='me-20px'
              src={
                toast.type === 0
                  ? `${url}/assets/icons/toast_icon_success.png`
                  : `${url}/assets/icons/toast_icon_danger.png`
              }
              alt=''
              width={20}
              height={20}
            />
            {toast.string}
          </div>
        </ToastBs.Body>
      </ToastBs>
    </ToastContainer>
  );
};

export default Toast;
