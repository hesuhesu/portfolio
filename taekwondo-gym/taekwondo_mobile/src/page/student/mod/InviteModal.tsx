import { Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useModal } from '../../../common/hooks/useModal';

function InviteModal({ name, phoneNumber }: { name: String; phoneNumber: string; }) {
    const { resetModal } = useModal();
    const handleClose = () => resetModal(1);
    const handleSend = () => resetModal(1);

    return (

        <Modal.Body>
            <button
                className="btn btn-default p-0 position-absolute end-0 top-0 m-3"
                onClick={handleClose}
            >
                <img
                    alt=""
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/btn_modal_close.png`}
                />
            </button>

            <div className="invite_confirmation_alert_body">
                <h3 className='mb-0'>T-Nect 앱 초대를 하시겠습니까?</h3>
                <p className='mb-0'>등록된 <span className='color_blue'>[{name}]</span> 의 SMS 또는 카카오톡으로 초대  전송됩니다.</p>
                <div className='d-flex align-items-center justify-content-center gap-2'>
                    <button className='all_btn light_blue_btn width_64' onClick={handleClose}>취소</button>
                    <button className='all_btn blue_btn width_78' onClick={handleSend}>보내기</button>
                </div>
            </div>
        </Modal.Body>

    );
}

export default InviteModal;
