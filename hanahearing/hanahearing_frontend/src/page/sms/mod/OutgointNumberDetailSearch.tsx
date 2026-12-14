import { Modal } from 'react-bootstrap';
import { usePutSmsSenderNumbersFranchiseIdSenderNumbersId } from '../management/hooks/usePutSmsSenderNumbersFranchiseIdSenderNumbersId';
import { useModal } from '../../../common/hooks/useModal';
import { useState } from 'react';
import { formatPhoneNumber } from '../../../common/utils/formatPhoneNumber';

const OutgoingNumberDetailSearchBody = ({
  franchiseId,
  senderNumbersId,
  phoneNumberProps,
}: {
  franchiseId: number;
  senderNumbersId: number;
  phoneNumberProps: string;
}) => {
  const { handleModal } = useModal();
  const [phoneNumber, setPhoneNumber] = useState<string>(phoneNumberProps);
  const { mutate: putSmsSenderNumbersFranchiseIdSenderNumbersId } =
    usePutSmsSenderNumbersFranchiseIdSenderNumbersId(3);
  const handleModify = () => {
    if (phoneNumber === '') {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '번호를 입력하세요!',
        type: 'error',
        depth: 4,
      });
    }
    putSmsSenderNumbersFranchiseIdSenderNumbersId({
      franchiseId,
      senderNumbersId,
      phoneNumber,
    });
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  return (
    <>
      <Modal.Body>
        <div className="row">
          <div className="col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                발신번호
              </label>
              <input
                className="form-control"
                value={phoneNumber}
                onChange={handlePhoneNumberChange}
              />
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-light color-2 btn_sm w-115px"
          onClick={handleModify}
        >
          발신번호 수정
        </button>
      </Modal.Footer>
    </>
  );
};

export default OutgoingNumberDetailSearchBody;
