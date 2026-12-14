import { Modal, Tab, Tabs } from 'react-bootstrap';
import { useModal } from '../../../../../common/hooks/useModal';
import { useDeleteCustomerFileCustomerFileId } from '../hooks/useDeleteCustomerFileCustomerFileId';

// my_modal modal_bill
// md

interface PictureStructure {
  fileName: File;
  customerFileId: number;
}

const DeleteModal = ({
  data,
  type,
}: {
  data: PictureStructure;
  type: string;
}) => {
  const { handleModal, resetModal } = useModal();
  const { mutate: deleteCustomerFileCustomerFileId } =
    useDeleteCustomerFileCustomerFileId();
  const imageUrl = URL.createObjectURL(data.fileName);

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      title: '첨부파일 삭제',
      contents: '첨부파일을 삭제하시겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () => {
        // 여기에 삭제 로직을 추가하세요.
        deleteCustomerFileCustomerFileId(data.customerFileId);
        resetModal(2);
        resetModal(1);
      },
    });
  };
  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>
          {type === '2'
            ? '오디오그램'
            : type === '3'
              ? '이경사진 L'
              : type === '4'
                ? '이경사진 R'
                : type === '5'
                  ? '사진'
                  : ''}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* <Tabs defaultActiveKey="R" className="my_tabs mb-15px">
          <Tab eventKey="R" title="R"></Tab>
          <Tab eventKey="L" title="L"></Tab>
        </Tabs> */}
        <div>
          <img
            src={imageUrl}
            alt=""
            style={{
              maxWidth: '100%',
              maxHeight: '80vh', // 모달 창 높이 대비 적당한 최대 높이
              objectFit: 'contain', // 비율 유지하며 빈 공간 허용
              display: 'block',
              margin: '0 auto',
            }}
          />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-danger btn_sm w-60px" onClick={handleDelete}>
          삭제
        </button>
      </Modal.Footer>
    </>
  );
};

export default DeleteModal;
