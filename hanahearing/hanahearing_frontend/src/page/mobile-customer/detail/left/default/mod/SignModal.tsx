import { Modal } from 'react-bootstrap';
import { useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../../../common/hooks/useModal';
import { usePostSmsSend } from '../../../../management/hooks/usePostSmsSend';
import { useState } from 'react';
import { GetCustomerCustomerIdForm } from '../interface';

const SignModal = ({ data }: { data: GetCustomerCustomerIdForm }) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  const journeyCustomerId = data?.customerInfo?.customerId ?? 0;
  const { mutate: postSmsSend } = usePostSmsSend(
    journeyCustomerId > 0
      ? () => {
          qc.invalidateQueries({
            queryKey: ['serviceJourney'],
          });
        }
      : undefined,
  );

  const [phoneNumber, setPhoneNumber] = useState<string>('');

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
    // console.log('Encoded Customer ID:', encoded, {
    //   sender: '01026156947', // 발신번호는 일단 고정. 차후에 수정해야 함
    //   receiverList: [phoneNumber],
    //   msg: `정보 동의 서명 요청 링크 : ${process.env.REACT_APP_SERVER_URL}/inquiry_privacy/${encoded}`,
    //   title: '정보 동의 서명 요청',
    // });
    postSmsSend({
      data: {
        franchiseId: data.customerInfo.franchiseId,
        sender: '01026156947', // 발신번호는 일단 고정. 차후에 수정해야 함
        receiverList: [phoneNumber],
        msg: `정보 동의 서명 요청 링크 : ${process.env.REACT_APP_SERVER_URL}/inquiry_privacy/${encoded}`,
        title: '정보 동의 서명 요청',
      },
      image1: null,
      image2: null,
      image3: null,
    });

    // postSmsSend({ phoneNumber, link: `/inquiry-privacy/${encoded}` }) 이런 식으로 전송할 수 있음
    // handleModal({
    //   isOpen: true,
    //   noHeader: true,
    //   className: 'modal_alert',
    //   title: '개인정보 동의 요청 링크 전송',
    //   contents: '링크가 전송되었습니다.',
    //   type: 'confirm',
    //   depth: 3,
    // });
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
        </div>
        <div className="row">
          <div className="col-12">
            <div className="frm_row">
              <label htmlFor="" className="form-label frm_label">
                관계
              </label>
              <div className="d-flex">
                <select
                  className="form-select w-135px"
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
                  className="form-control w-190px ms-5px"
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
