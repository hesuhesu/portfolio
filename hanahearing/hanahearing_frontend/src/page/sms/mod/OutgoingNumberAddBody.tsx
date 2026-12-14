import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import { useState } from 'react';
import { usePostSmsSenderNumbersFranchiseIdSmsType } from '../management/hooks/usePostSmsSenderNumbersFranchiseIdSmsType';
import { formatPhoneNumber } from '../../../common/utils/formatPhoneNumber';

const OutgoingNumberAddBody = ({
  franchiseId,
  smsType,
}: {
  franchiseId: number;
  smsType: string;
}) => {
  const { handleModal } = useModal();
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [numberName, setNumberName] = useState<string>('');
  const { mutate: postSmsSenderNumbersFranchiseIdSmsType } =
    usePostSmsSenderNumbersFranchiseIdSmsType();

  const handleAdd = () => {
    if (phoneNumber.trim() === '') {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '번호를 입력하세요!',
        type: 'error',
        depth: 4,
      });
      return;
    }
    postSmsSenderNumbersFranchiseIdSmsType({
      franchiseId,
      smsType,
      phoneNumber: phoneNumber.replaceAll('-', ''),
      numberName: numberName,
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
            <div className="frm_row mt-15px">
              <label htmlFor="" className="form-label frm_label">
                번호명
              </label>
              <input
                className="form-control"
                value={numberName}
                onChange={(e) => setNumberName(e.target.value)}
              />
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-light color-3 btn_sm w-115px"
          onClick={() => {
            handleAdd();
          }}
        >
          발신번호 추가
        </button>
      </Modal.Footer>
    </>
  );
};

export default OutgoingNumberAddBody;
