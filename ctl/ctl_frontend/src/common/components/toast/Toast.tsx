// components/ToastGlobal.tsx
import { useAtom } from 'jotai';
import ToastBs from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';
import { toastAtom } from '../../state';

const Toast = () => {
  const [toast, setToast] = useAtom(toastAtom);
  const isError = toast.type === 1;
  const accent = isError ? '#ef4444' : '#2563eb';
  const bg = '#ffffff';
  const border = isError ? '#fecaca' : '#bfdbfe';
  const subText = isError ? '#7f1d1d' : '#1e3a8a';
  const title = toast.title || (isError ? '오류' : '알림');
  const message = toast.string || '';

  const handleClose = () => setToast({ ...toast, show: false });
  const truncate = (text: string, max = 32) =>
    text.length > max ? `${text.slice(0, max)}...` : text;

  return (
    <ToastContainer
      position='bottom-end'
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        zIndex: 12000,
      }}
    >
      <ToastBs
        className={`mytoast md`}
        onClose={handleClose}
        autohide
        delay={toast.delay}
        show={toast.show}
        style={{
          width: '360px',
          maxWidth: 'calc(100vw - 28px)',
          border: `1px solid ${border}`,
          borderRadius: '12px',
          boxShadow: '0 14px 30px rgba(15, 23, 42, 0.18)',
          overflow: 'hidden',
          backgroundColor: bg,
          opacity: 1,
        }}
      >
        <div
          style={{
            height: '4px',
            width: '100%',
            background: `linear-gradient(90deg, ${accent} 0%, ${
              isError ? '#fca5a5' : '#93c5fd'
            } 100%)`,
          }}
        />
        <ToastBs.Body
          style={{
            padding: '14px 16px',
          }}
        >
          <div
            className='w-autox'
            style={{
              wordBreak: 'break-word',
              whiteSpace: 'normal',
              color: '#111827',
              fontSize: '13px',
              lineHeight: '1.45',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span
                style={{
                  minWidth: '56px',
                  color: '#6b7280',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.2px',
                }}
              >
                보낸사람
              </span>
              <span
                style={{
                  color: accent,
                  fontSize: '13px',
                  fontWeight: 700,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {title}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span
                style={{
                  minWidth: '56px',
                  color: '#6b7280',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.2px',
                }}
              >
                보낸메세지
              </span>
              <span
                style={{
                  color: subText,
                  fontSize: '13px',
                  fontWeight: 500,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {truncate(message, 28)}
              </span>
            </div>
          </div>
        </ToastBs.Body>
      </ToastBs>
    </ToastContainer>
  );
};

export default Toast;
