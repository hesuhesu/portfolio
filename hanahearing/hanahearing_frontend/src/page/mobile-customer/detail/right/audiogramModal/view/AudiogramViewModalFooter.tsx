import Modal from 'react-bootstrap/Modal';

interface Props {
  handleEditButton: () => any;
  handleDeleteButton: () => any;
  handleAddButton: () => any;
  handlePrint: () => any;
  isMultipleSelected?: boolean;
}

export default function AudiogramViewModalFooter(props: Props) {
  const {
    handleEditButton,
    handleDeleteButton,
    handleAddButton,
    handlePrint,
    isMultipleSelected = false,
  } = props;

  return (
    <Modal.Footer className="flex-center-between">
      <div className="d-flex m-0">
        <button
          className="btn btn-light color-3  btn_sm w-120px"
          onClick={handleAddButton}
        >
          오디오그램 추가
        </button>
        <button
          className="btn btn-success btn_sm w-54px ms-5px"
          onClick={handlePrint}
        >
          인쇄
        </button>
      </div>
      <div className="d-flex m-0">
        {!isMultipleSelected && (
          <>
            <button
              className="btn btn-light color-2 btn_sm w-54px"
              onClick={handleEditButton}
            >
              수정
            </button>
            <button
              className="btn btn-danger btn_sm w-54px ms-5px"
              onClick={handleDeleteButton}
            >
              삭제
            </button>
          </>
        )}
      </div>
    </Modal.Footer>
  );
}
