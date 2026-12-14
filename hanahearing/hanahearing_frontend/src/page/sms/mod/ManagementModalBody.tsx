import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../common/hooks/useModal';
import SavedMention from '../../sms/mod/SavedMention';
import {
  GetSmsScheduledApiForm,
  PostSmsTemplatesListFranchiseIdForm,
} from '../interface/index';
import { useGetSmsScheduledForm } from '../management/hooks/useGetSmsScheduledForm';
import { usePostSmsScheduledForm } from '../management/hooks/usePostSmsScheduledForm';
import Tip from '../component/Tip';

interface Data {
  franchiseId: number | null;
  type: string;
  title: string;
  content: string;
}

const ManagementModalBody = ({
  searchParams,
}: {
  searchParams: GetSmsScheduledApiForm;
}) => {
  // const [selectOutgoingNumber, setSelectOutgointNumber] = useState<string>('');
  const [selectMention, setSelectMention] =
    useState<PostSmsTemplatesListFranchiseIdForm | null>(null);
  const { handleModal } = useModal();

  const { data: getSmsScheduledForm } = useGetSmsScheduledForm({
    franchiseId: searchParams?.franchiseId,
    type: searchParams?.type,
  });
  const { mutate: postSmsScheduledForm } = usePostSmsScheduledForm(); // 예약 문구 편집

  const { register, handleSubmit, reset } = useForm<Data>({
    defaultValues: {
      franchiseId: searchParams?.franchiseId,
      type: searchParams?.type || 'R',
      title: '',
      content: '',
    },
  });

  useEffect(() => {
    if (getSmsScheduledForm) {
      reset({
        franchiseId: searchParams?.franchiseId,
        type: searchParams?.type || 'R',
        title: getSmsScheduledForm?.title,
        content: getSmsScheduledForm?.content,
      });
    }
  }, [getSmsScheduledForm]);

  useEffect(() => {
    if (selectMention) {
      reset({
        franchiseId: searchParams?.franchiseId,
        type: searchParams?.type || 'R',
        title: selectMention.title,
        content: selectMention.content,
      });
    }
  }, [selectMention, reset, searchParams]);

  // useEffect(() => {
  //   setValue('phoneNumber', selectOutgoingNumber);
  // }, [selectOutgoingNumber]);

  const handleLoad = () => {
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal modal_845px',
      modalSize: 'xl',
      contents: (
        <SavedMention
          franchiseId={searchParams?.franchiseId}
          setSelectMention={setSelectMention}
          type={searchParams?.type || 'R'}
        />
      ),
      type: '',
      depth: 2,
    });
  };

  // const handleOutgoingNumberList = () => {
  //   handleModal({
  //     isOpen: true,
  //     title: '발신번호 목록 조회',
  //     className: 'my_modal',
  //     modalSize: 'lg',
  //     contents: (
  //       <OutgoingNumberListBody
  //         franchiseId={searchParams?.franchiseId ?? 0}
  //         smsType={searchParams?.type}
  //         setSelectOutgointNumber={setSelectOutgointNumber}
  //       />
  //     ),
  //     type: '',
  //     depth: 2,
  //   });
  // };

  // const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const formatted = formatPhoneNumber(e.target.value);
  //   setValue('phoneNumber', formatted);
  // };

  const onSubmit = (data: Data) => {
    // console.log(data);
    postSmsScheduledForm(data);
  };

  return (
    <>
      <Modal.Body>
        <div className="box_send_consult">
          <div>
            {searchParams?.type === 'R'
              ? '예약확인'
              : searchParams?.type === 'D'
                ? '하루 사용 확인'
                : searchParams?.type === 'C'
                  ? '기기 점검 안내'
                  : searchParams?.type === 'W'
                    ? '보증 만료 안내'
                    : searchParams?.type === 'N'
                      ? '신규 상담 예약'
                      : searchParams?.type === 'B'
                        ? '생일 문자'
                        : searchParams?.type === 'S'
                          ? '만족도 조사'
                          : searchParams?.type === 'E'
                            ? 'T 기간 만료 안내'
                            : '-'}{' '}
            자동발송
          </div>
          <div>
            {searchParams?.type === 'R'
              ? '방문 24시간전'
              : searchParams?.type === 'D'
                ? '착용 방문 상담 혹은 착용 예약 24시간 후'
                : searchParams?.type === 'C'
                  ? '기기 구매 후 6개월 반복'
                  : searchParams?.type === 'W'
                    ? '보증 만료 60일 전'
                    : searchParams?.type === 'N'
                      ? '방문 24시간 전'
                      : searchParams?.type === 'B'
                        ? '당일 오전 11시'
                        : searchParams?.type === 'S'
                          ? '직영·착용 방문확인 다음날 오전 11시'
                          : searchParams?.type === 'E'
                            ? ''
                            : '-'}
          </div>
        </div>

        <div className="row" style={{ marginBottom: '15px' }}>
          <div className="col-12">
            <div className="frm_row">
              <label className="form-label frm_label">제목</label>
              <input
                type="text"
                className="form-control"
                placeholder="문구 제목을 입력하세요"
                {...register('title')}
              />
            </div>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-between mb-15px">
          <div className="f-15 color-000">전송 내용</div>
          <button
            className="btn btn-light color-3 w-80px btn_xs"
            onClick={handleLoad}
          >
            불러오기
          </button>
        </div>

        <Tip />

        <div className="modal_text_section h-340px">
          <textarea
            className="form-control custom-textarea"
            {...register('content')}
          />
        </div>

        {/* <div className="div_btn_phone">
          <label className="form-label m-0 p-0 d-flex align-items-center text-nowrap">
            <i className="icon_call"></i>발신번호
          </label>
          <div className="btn_phone_field">
            <input
              type="text"
              className="form-control txt_phone"
              {...register('phoneNumber')}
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
        </div> */}
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-success color-2 btn_sm w-60px"
          onClick={handleSubmit(onSubmit)}
        >
          설정
        </button>
      </Modal.Footer>
    </>
  );
};

export default ManagementModalBody;
