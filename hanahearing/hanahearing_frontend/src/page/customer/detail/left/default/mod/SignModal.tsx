import { Modal } from 'react-bootstrap';
import { useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../../common/hooks/useModal';
import { usePostSmsSend } from '../../../../management/hooks/usePostSmsSend';
import { useEffect, useState } from 'react';
import { GetCustomerCustomerIdForm } from '../interface';
import { usePostSmsSenderNumbersListFranchiseIdSmsType } from '../../../../../sms/management/hooks/usePostSmsSenderNumbersListFranchiseIdSmsType';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom } from '../../../../../../common/state';
import { formatPhoneNumber } from '../../../../../../common/utils/formatPhoneNumber';
import OutgoingNumberListBody from '../../../../../sms/mod/OutgoingNumberListBody';

const SignModal = ({ data }: { data: GetCustomerCustomerIdForm }) => {
  const qc = useQueryClient();
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal, resetModal } = useModal();
  const journeyCustomerId = data?.customerInfo?.customerId ?? 0;

  const [selectOutgoingtNumber, setSelectOutgoingtNumber] =
    useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');

  const { mutate: postSmsSend } = usePostSmsSend(
    journeyCustomerId > 0
      ? () => {
          qc.invalidateQueries({
            queryKey: ['serviceJourney'],
          });
        }
      : undefined,
  );
  const { data: postSmsSenderNumbersListFranchiseIdSmsTypeApiForm } =
    usePostSmsSenderNumbersListFranchiseIdSmsType({
      data: {
        franchiseId: franchiseId,
        limit: 10,
        pageNo: 1,
      },
      smsType: 'R',
    });

  useEffect(() => {
    if (postSmsSenderNumbersListFranchiseIdSmsTypeApiForm) {
      setSelectOutgoingtNumber(
        postSmsSenderNumbersListFranchiseIdSmsTypeApiForm?.senderNumbersDataList?.find(
          (item: any) => item.defaultFlag === true,
        )?.phoneNumber || '',
      );
    }
  }, [postSmsSenderNumbersListFranchiseIdSmsTypeApiForm]);

  const handleSignModalConfirm = () => {
    if (!phoneNumber) {
      handleModal({
        isOpen: true,
        title: '전화 번호 입력',
        contents: '전화번호를 입력해 주세요.',
        type: 'error',
        depth: 3,
      });
      return;
    }

    const encoded = btoa(
      unescape(
        encodeURIComponent(
          data?.customerInfo?.customerId.toString() +
            '-' +
            phoneNumber +
            '-' +
            data?.customerInfo?.name,
        ),
      ),
    );

    postSmsSend({
      data: {
        franchiseId: data.customerInfo.franchiseId,
        sender: selectOutgoingtNumber,
        receiverList: [phoneNumber],
        msg: `정보 동의 서명 요청 링크 : ${process.env.REACT_APP_SERVER_URL}/inquiry_privacy/${encoded}`,
        title: '정보 동의 서명 요청',
      },
      image1: null,
      image2: null,
      image3: null,
    });
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setSelectOutgoingtNumber(formatted);
  };

  const handleOutgoingNumberList = () => {
    franchiseId &&
      handleModal({
        isOpen: true,
        title: '발신번호 목록 조회',
        className: 'my_modal',
        modalSize: 'lg',
        contents: (
          <OutgoingNumberListBody
            franchiseId={franchiseId}
            smsType={'R'}
            setSelectOutgoingNumber={setSelectOutgoingtNumber}
            flagMode={false}
            depth={3}
          />
        ),
        type: '',
        depth: 3,
      });
  };

  const handleClose = () => resetModal(2);

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>서명하기</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="alert_top">
          <img
            className="icon_malert"
            src={
              process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
            }
            alt=""
          />
          <p className="p_malert">
            개인정보 수집 및 이용동의할 번호를 선택해주세요.
            <br />
            선택된 번호로 동의요청 링크를 받을 수 있습니다.
          </p>
          <div className="div_btn_phone">
            <label className="form-label m-0 p-0 d-flex align-items-center text-nowrap">
              <i className="icon_call"></i>발신번호
            </label>
            <div className="btn_phone_field">
              <input
                type="text"
                className="form-control txt_phone"
                style={{ fontSize: '16px' }}
                value={selectOutgoingtNumber}
                onChange={handlePhoneNumberChange}
              />
              <button
                className="btn btn-default p-0 ms-8px"
                onClick={handleOutgoingNumberList}
              >
                <img
                  className="m-0"
                  src={
                    process.env.PUBLIC_URL + '/assets/icons/icon_edit_phone.png'
                  }
                  alt=""
                />
              </button>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                수신번호
              </label>
              <div className="d-flex">
                <select
                  className="form-select w-120px"
                  onChange={(e) => {
                    const selected = data?.customerPhoneNumberList?.find(
                      (phone) => phone.number === e.target.value,
                    );
                    if (selected) {
                      setPhoneNumber(selected.number);
                    } else if (e.target.value === '') {
                      setPhoneNumber(''); // 선택 해제 시 빈 문자열로 설정
                    }
                  }}
                >
                  <option value="">번호 선택</option>
                  {data?.customerPhoneNumberList?.map((phone, index) => (
                    <option key={index} value={phone.number}>
                      {phone.phoneType}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  className="form-control w-232px ms-5px"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)} // 자유 수정 가능
                />
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary btn_sm w-60px"
          onClick={handleSignModalConfirm}
        >
          전송
        </button>
        <button
          className="btn btn-light color-4 btn_sm w-60px ms-5px"
          onClick={handleClose}
        >
          취소
        </button>
      </Modal.Footer>
    </>
  );
};

export default SignModal;
