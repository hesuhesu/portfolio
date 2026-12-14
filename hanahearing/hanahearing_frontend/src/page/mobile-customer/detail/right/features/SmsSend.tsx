import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { usePostSmsSend } from '../../../management/hooks/usePostSmsSend';
import { PostSmsTemplatesListFranchiseIdForm } from '../../../../sms/interface/index';
import { useModal } from '../../../../../common/hooks/useModal';
import { formatPhoneNumber } from '../../../../../common/utils/formatPhoneNumber';
import { GetCustomerCustomerIdForm } from '../../left/default/interface';
import dayjs from 'dayjs';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { usePostSmsRemainCash } from '../../../../sms/management/hooks/usePostSmsRemainCash';
import SavedMention from '../../../../sms/mod/SavedMention';
import OutgoingNumberListBody from '../../../../sms/mod/OutgoingNumberListBody';
import { usePostSmsSenderNumbersListFranchiseIdSmsType } from '../../../../sms/management/hooks/usePostSmsSenderNumbersListFranchiseIdSmsType';
import { franchiseIdAtom } from '../../../../../common/state';
import { useAtomValue } from 'jotai';

const SmsSend = ({ data }: { data: GetCustomerCustomerIdForm }) => {
  const qc = useQueryClient();
  const franchiseId = useAtomValue(franchiseIdAtom);
  const journeyCustomerId = data?.customerInfo?.customerId ?? 0;

  const { handleModal, resetModal } = useModal();
  const [selectOutgoingtNumber, setSelectOutgoingtNumber] =
    useState<string>('');
  const [selectMention, setSelectMention] =
    useState<PostSmsTemplatesListFranchiseIdForm | null>(null);
  const { data: postSmsRemainCash } = usePostSmsRemainCash(
    data?.customerInfo?.franchiseId,
  );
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

  const handleChangeMention = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSelectMention((prev) => ({
      smsTemplatesId: prev?.smsTemplatesId ?? 0,
      smsType: prev?.smsType ?? '', // 현재 선택된 smsType을 기본값으로
      title: prev?.title ?? '',
      content: e.target.value, // 새 입력값 반영
    }));
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setSelectOutgoingtNumber(formatted);
  };

  const handleOutgoingNumberList = () => {
    handleModal({
      isOpen: true,
      title: '발신번호 목록 조회',
      className: 'my_modal',
      modalSize: 'lg',
      contents: (
        <OutgoingNumberListBody
          franchiseId={franchiseId ?? data?.customerInfo?.franchiseId ?? 0}
          smsType={'R'}
          setSelectOutgoingNumber={setSelectOutgoingtNumber}
          flagMode={false}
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
          franchiseId={franchiseId ?? data?.customerInfo?.franchiseId ?? null}
          setSelectMention={setSelectMention}
          depth={1}
        />
      ),
      type: '',
      depth: 1,
    });
  };

  const handleSmsSend = () => {
    const defaultPhone = data?.customerPhoneNumberList?.find(
      (item) => item.defaultFlag,
    )?.number;

    if (!defaultPhone) {
      handleModal({
        isOpen: true,
        title: '문자 발송 오류',
        contents: '기본 발신 대상 번호가 없습니다.',
        type: 'error',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '문자 발송',
      contents: '문자를 발송하시겠습니까?',
      type: 'warning',
      callback: () => {
        resetModal(1);

        console.log('all : ', {
          data: {
            sender: selectOutgoingtNumber,
            receiverList: defaultPhone,
            msg: selectMention?.content,
            // msg_type: 'SMS',
            title: selectMention?.title,
            destination: defaultPhone + '|' + data?.customerInfo?.name,
            rdate: dayjs().format('YYYYMMDD'),
            rtime: dayjs().format('HHmm'),
            testmode_yn: 'N',
          },
          image1: null,
          image2: null,
          image3: null,
        });
        postSmsSend({
          data: {
            franchiseId: data.customerInfo.franchiseId,
            sender: selectOutgoingtNumber,
            receiverList: [defaultPhone],
            msg: selectMention?.content ?? '',
            destination: defaultPhone + '|' + data?.customerInfo?.name,
            // msg_type: 'LMS',
            title: selectMention?.title,
            // rdate: dayjs().format('YYYYMMDD'),
            // rtime: dayjs().format('HHmm'),
            // testmode_yn: 'N',
          },
          image1: null,
          image2: null,
          image3: null,
        });
      },
    });
  };

  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <div className="card_heading">문자 발송</div>
          <div className="myaccordion_toolbar">
            {/* <button className="btn btn-default p-0 ms-10px">
              <img
                className="m-0"
                src={
                  process.env.PUBLIC_URL +
                  '/assets/icons/myaccordion_btn_up.png'
                }
                alt=""
              />
            </button> */}
          </div>
        </div>
        <div className="myaccordion_content light">
          <div className="myaccordion_upr">
            <div
              className="title"
              style={{ fontFamily: 'Pretendard', fontWeight: 600 }}
            >
              전송 내용
            </div>
            <button
              className="btn btn-light color-3 w-80px"
              onClick={handleSavedMention}
            >
              불러오기
            </button>
          </div>
          <div className="myaccordion_outline_content">
            <div className="scroller">
              <textarea
                className="form-control custom-textarea"
                value={selectMention?.content ?? ''}
                onChange={handleChangeMention}
              />
            </div>
          </div>
          <div className="div_btn_phone mb-0">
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

          <div className="current_items_wrap mt-30px">
            <div className="current_item_title">현재 발송 가능한 건수</div>
            <div
              className="current_items_list fs-12px"
              style={{ fontSize: '12px' }}
            >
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
        <hr />
        <div
          className="myaccordion_toolbar"
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignContent: 'center',
            marginBottom: '15px',
            marginRight: '10px',
          }}
        >
          <button
            className="btn btn-warning btn_sm w-90px"
            onClick={handleSmsSend}
          >
            문자 발송
          </button>
        </div>
      </div>
    </>
  );
};

export default SmsSend;
