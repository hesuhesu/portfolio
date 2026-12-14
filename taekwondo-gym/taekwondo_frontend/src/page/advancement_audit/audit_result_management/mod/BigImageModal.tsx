import { Modal } from "react-bootstrap";

const BigImageModal = ({ path, allPath }: { path: string; allPath: string[] }) => {
    return <>
        <Modal.Body className='custom_popup'>
            <img
                alt="img"
                src={path}
                style={{ width: '100%', height: '100%' }}
            />
        </Modal.Body>
    </>
}

export default BigImageModal;