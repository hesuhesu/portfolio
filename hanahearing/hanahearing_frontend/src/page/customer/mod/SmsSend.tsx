import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import CustomerSearch from './CustomerSearch';
import { usePostSmsRemainCash } from '../../sms/management/hooks/usePostSmsRemainCash';
import DisplayNumber from '../../../common/component/fields/number/DisplayNumber';
import { useEffect, useRef, useState } from 'react';
import { formatPhoneNumber } from '../../../common/utils/formatPhoneNumber';
import { usePostSmsSend } from '../management/hooks/usePostSmsSend';
import {
  GetSmsCustomerListFranchiseIdFormItem,
  PostSmsTemplatesListFranchiseIdForm,
} from '../../sms/interface/index';
import dayjs from 'dayjs';
import SavedMention from '../../sms/mod/SavedMention';
import OutgoingNumberListBody from '../../sms/mod/OutgoingNumberListBody';
import { usePostSmsSenderNumbersListFranchiseIdSmsType } from '../../sms/management/hooks/usePostSmsSenderNumbersListFranchiseIdSmsType';

const SmsSend = ({
  franchiseId,
  selectData,
}: {
  franchiseId: number | null;
  selectData: any[];
}) => {
  const { handleModal, resetModal } = useModal();
  const [smsType, setSmsType] = useState<string>('R');
  const [selectOutgoingNumber, setSelectOutgoingNumber] = useState<string>('');
  const [selectCustomer, setSelectCustomer] = useState<
    GetSmsCustomerListFranchiseIdFormItem[]
  >([]);
  const [selectMention, setSelectMention] =
    useState<PostSmsTemplatesListFranchiseIdForm | null>(null);

  const { data: postSmsRemainCash } = usePostSmsRemainCash(franchiseId);

  const fileRef = useRef<HTMLInputElement | null>(null);
  const [smsImageList, setSmsImageList] = useState<
    { file: File; url: string }[]
  >([]);

  const addImage = () => {
    fileRef.current?.click();
  };

  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);

    // 확장자/타입 체크
    const invalidFile = fileArray.find(
      (file) => !allowedTypes.includes(file.type),
    );
    if (invalidFile) {
      handleModal({
        isOpen: true,
        contents: 'JPEG, PNG, GIF 파일만 업로드 가능합니다.',
        type: 'alert',
      });
      e.target.value = '';
      return;
    }

    // 개수 체크
    if (smsImageList.length + fileArray.length > 3) {
      handleModal({
        isOpen: true,
        contents: '이미지는 최대 3개까지 첨부할 수 있습니다.',
        type: 'alert',
      });
      e.target.value = '';
      return;
    }

    const newImages = Array.from(files).map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    setSmsImageList((prev) => [...prev, ...newImages]);

    e.target.value = '';
  };

  const removeImage = (idx: number) => {
    URL.revokeObjectURL(smsImageList[idx].url);
    setSmsImageList(smsImageList.filter((_, i) => i !== idx));
  };

  const clearImages = () => {
    setSmsImageList((prev) => {
      prev.forEach((img) => URL.revokeObjectURL(img.url));
      return [];
    });
  };

  const { mutate: postSmsSend } = usePostSmsSend(clearImages);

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
      setSelectOutgoingNumber(
        postSmsSenderNumbersListFranchiseIdSmsTypeApiForm?.senderNumbersDataList?.find(
          (item: any) => item.defaultFlag === true,
        )?.phoneNumber || '',
      );
    }
  }, [postSmsSenderNumbersListFranchiseIdSmsTypeApiForm]);

  useEffect(() => {
    if (!selectData) return;
    setSelectCustomer([...selectData]); // 배열 그대로 설정
  }, [selectData]);

  const handleAddCustomer = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <CustomerSearch
          franchiseId={franchiseId}
          selectCustomer={selectCustomer}
          setSelectCustomer={setSelectCustomer}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const handleSavedMention = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal modal_845px',
      modalSize: 'xl',
      contents: (
        <SavedMention
          franchiseId={franchiseId}
          setSelectMention={setSelectMention}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const handleOutgoingNumberList = () => {
    handleModal({
      isOpen: true,
      title: '발신번호 목록 조회',
      className: 'my_modal',
      modalSize: 'lg',
      contents: (
        <OutgoingNumberListBody
          franchiseId={Number(franchiseId)}
          smsType={smsType}
          setSelectOutgoingNumber={setSelectOutgoingNumber}
          flagMode={false}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setSelectOutgoingNumber(formatted);
  };

  const handleChangeMention = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSelectMention((prev) => ({
      smsTemplatesId: prev?.smsTemplatesId ?? 0,
      smsType: prev?.smsType ?? smsType, // 현재 선택된 smsType을 기본값으로
      title: prev?.title ?? '',
      content: e.target.value, // 새 입력값 반영
    }));
  };

  const handleSmsSend = () => {
    if (selectCustomer.length === 0) {
      handleModal({
        isOpen: true,
        title: '고객 선택',
        contents: '문자를 보낼 고객을 선택해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }
    if (!selectOutgoingNumber) {
      handleModal({
        isOpen: true,
        title: '발신번호 입력',
        contents: '문자를 보낼 발신번호를 입력해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }

    if (!selectMention || selectMention?.content === '') {
      handleModal({
        isOpen: true,
        title: '문자 발송 오류',
        contents: '전송할 문자 내용을 입력해주세요.',
        type: 'error',
        depth: 2,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '문자 발송',
      contents: '문자를 발송하시겠습니까?',
      type: 'warning',
      depth: 2,
      callback: () => {
        resetModal(2); // postSmsSend 정립되면 없애야함
        resetModal(1);
        const receiverList = selectCustomer
          ?.map((customer) => customer.defaultNumber?.replace(/-/g, ''))
          .filter((number): number is string => !!number); // null/undefined 제거

        const destination = selectCustomer
          ?.filter((customer) => !!customer.defaultNumber) // 번호 없는 경우 제외
          .map((customer) => {
            const number = customer.defaultNumber!.replace(/-/g, ''); // 하이픈 제거
            return `${number}|${customer.name}`;
          })
          .join(','); // 콤마로 연결

        console.log('destination:', destination);

        console.log('all : ', {
          data: {
            sender: selectOutgoingNumber,
            receiverList: receiverList,
            msg: selectMention?.content,
            // msg_type: 'SMS',
            title: selectMention?.title,
            destination: destination,
            rdate: dayjs().format('YYYYMMDD'),
            rtime: dayjs().format('HHmm'),
            testmode_yn: 'N',
          },
          image1: smsImageList[0]?.file || null,
          image2: smsImageList[1]?.file || null,
          image3: smsImageList[2]?.file || null,
        });
        postSmsSend({
          data: {
            franchiseId: franchiseId,
            sender: selectOutgoingNumber,
            receiverList: receiverList,
            msg: selectMention?.content ?? '',
            // msg_type: 'LMS',
            title: selectMention?.title,
            destination: destination,
            // rdate: dayjs().format('YYYYMMDD'),
            // rtime: dayjs().format('HHmm'),
            // testmode_yn: 'N',
          },
          image1: smsImageList[0]?.file || null,
          image2: smsImageList[1]?.file || null,
          image3: smsImageList[2]?.file || null,
        });
      },
    });
  };

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>문자 발송</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="send_text_content">
          <div>
            <div className="flex-center-between">
              <div className="send_heading">
                전송 대상 <span>{selectCustomer?.length}</span>명
              </div>
              <button
                className="btn btn-light color-3 w-54px btn_xs"
                onClick={handleAddCustomer}
              >
                추가
              </button>
            </div>
            <div className="list_phones_wrapper">
              <ul>
                {selectCustomer?.map((item, index) => (
                  <li key={index}>
                    <div>
                      {item.alias || item.name}{' '}
                      <span>{item.defaultNumber ?? '-'}</span>
                    </div>
                    <button
                      className="btn btn-default p-0"
                      onClick={() =>
                        setSelectCustomer(
                          selectCustomer?.filter(
                            (c) => c.customerId !== item.customerId,
                          ),
                        )
                      }
                    >
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/btn_del_phone.png'
                        }
                        alt=""
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="div_btn_phone">
              <label className="form-label m-0 p-0 d-flex align-items-center text-nowrap">
                <i className="icon_call"></i>발신번호
              </label>
              <div className="btn_phone_field">
                <input
                  type="text"
                  className="form-control txt_phone"
                  style={{ fontSize: '16px' }}
                  value={selectOutgoingNumber}
                  onChange={handlePhoneNumberChange}
                />
                <button
                  className="btn btn-default p-0 ms-8px"
                  onClick={handleOutgoingNumberList}
                >
                  <img
                    className="m-0"
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_edit_phone.png'
                    }
                    alt=""
                  />
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="myaccordion_upr">
              <div
                className="title"
                style={{ fontFamily: 'Pretendard', fontWeight: 600 }}
              >
                전송 내용
              </div>
              <button
                className="btn btn-light color-3 w-80px btn_xs ms-5px"
                onClick={handleSavedMention}
              >
                불러오기
              </button>
            </div>

            <div className="send_content px-5px">
              <textarea
                className="form-control custom-textarea"
                value={selectMention?.content ?? ''} // null/undefined → 빈 문자열
                onChange={handleChangeMention}
              />
            </div>

            <div className="myaccordion_upr">
              <div
                className="title"
                style={{ fontFamily: 'Pretendard', fontWeight: 600 }}
              >
                첨부 이미지
              </div>
              <button className="btn btn-danger w-80px" onClick={clearImages}>
                이미지 삭제
              </button>
            </div>

            <div className="sms-upload-wrapper mb-15px">
              {/* 첨부 이미지 있는 칸 */}
              {smsImageList.map((smsImage, idx) => (
                <div className="sms-upload-box" key={idx}>
                  <button
                    type="button"
                    className="sms-upload-remove-btn"
                    onClick={() => removeImage(idx)}
                  >
                    ✕
                  </button>

                  <img
                    src={smsImage.url}
                    alt="upload"
                    className="sms-upload-img"
                  />
                </div>
              ))}

              {/* 첨부 이미지 없는 칸 */}
              {Array.from({ length: 3 - smsImageList.length }).map((_, idx) => (
                <div
                  className="sms-upload-box pointer"
                  key={idx}
                  onClick={addImage}
                >
                  <span className="sms-upload-plus">+</span>
                </div>
              ))}

              <input
                type="file"
                accept="image/jpeg,image/png,image/gif"
                multiple
                ref={fileRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
            </div>

            <div className="current_items_wrap">
              <div className="current_item_title">현재 발송 가능한 건수</div>
              <div className="current_items_list">
                <div>
                  단문
                  <div>
                    <span>
                      <DisplayNumber value={postSmsRemainCash?.smsCnt} />
                    </span>
                    건
                  </div>
                </div>
                <div>
                  장문
                  <div>
                    <span>
                      <DisplayNumber value={postSmsRemainCash?.lmsCnt} />
                    </span>
                    건
                  </div>
                </div>
                <div>
                  그림
                  <div>
                    <span>
                      <DisplayNumber value={postSmsRemainCash?.mmsCnt} />
                    </span>
                    건
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-warning btn_sm w-90px"
          onClick={handleSmsSend}
        >
          문자 발송
        </button>
      </Modal.Footer>
    </>
  );
};

export default SmsSend;
