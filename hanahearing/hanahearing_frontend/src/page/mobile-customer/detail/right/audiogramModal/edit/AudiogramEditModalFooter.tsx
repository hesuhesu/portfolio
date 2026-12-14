import Modal from 'react-bootstrap/Modal';
import { useFormContext } from 'react-hook-form';
import { Audiogram } from '../../../interface/audiogram';

interface Props {
  entryMode: 'chart' | 'add';
  onCancel: () => void;
  handleSaveAudiogram: (data: Audiogram) => any;
}

export default function AudiogramEditModalFooter(props: Props) {
  const { onCancel, handleSaveAudiogram } = props;
  const { handleSubmit } = useFormContext<Audiogram>();

  return (
    <Modal.Footer className="flex-center-between">
      <div className="d-flex m-0"></div>
      <div className="d-flex m-0">
        <button
          className="btn btn-primary color-3 w-60px btn_sm"
          onClick={handleSubmit(handleSaveAudiogram)}
        >
          저장
        </button>
        <button
          className="btn btn-light color-4 w-60px btn_sm ms-5px"
          onClick={onCancel}
        >
          취소
        </button>
      </div>
    </Modal.Footer>
  );
}
