import { Modal } from 'react-bootstrap';
import { useModal } from '../../../common/hooks/useModal';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useGetFranchiseUserIdFranchise } from '../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../common/state';
import { usePostSmsTemplatesFranchiseId } from '../detail/hooks/usePostSmsTemplatesFranchiseId';
import Tip from '../component/Tip';
import InputTextareaUc from '../../../common/component/fields/textarea/InputTextareaUc';

interface List {
  smsTemplatesId: number;
  smsType: string;
  content: string;
  title: string;
}

const CreateModalBody = ({
  franchiseId,
  smsType,
}: {
  franchiseId: number | null;
  smsType: string;
}) => {
  const { handleModal, resetModal } = useModal();
  const { mutate: postSmsTemplatesFranchiseId } =
    usePostSmsTemplatesFranchiseId();
  const [selectFranchiseId, setSelectFranchiseId] = useState<number | null>(
    franchiseId,
  );
  const jwt = useAtomValue(jwtInfo);
  const { register, handleSubmit, setValue, watch, control } = useForm<List>({
    defaultValues: {
      smsTemplatesId: 0,
      smsType: smsType,
      content: '',
      title: '',
    },
  });

  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );

  const onSubmit = (data: List) => {
    if (data?.content?.trim() === '') {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '문구 내용을 입력하세요!',
        type: 'error',
        depth: 2,
      });
      return;
    }

    postSmsTemplatesFranchiseId({
      franchiseId: selectFranchiseId,
      smsType: data.smsType,
      content: data.content,
      title: data.title,
    });
  };

  return (
    <>
      <Modal.Body>
        <div className="filter_wrap filter_modal mh-unset">
          <div className="row">
            <div className="col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  센터명
                </label>
                <select
                  className="form-select"
                  value={selectFranchiseId || ''}
                  disabled={true}
                >
                  {getFranchiseUserIdFranchise?.map(
                    (item: { franchiseId: number; centerName: string }) => (
                      <option key={item.franchiseId} value={item.franchiseId}>
                        {item.centerName}
                      </option>
                    ),
                  )}
                </select>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  유형
                </label>
                <select
                  className="form-select"
                  value={watch('smsType')}
                  {...register('smsType')}
                  disabled
                >
                  <option value={'R'}>예약 확인</option>
                  <option value={'D'}>하루 사용 확인</option>
                  <option value={'C'}>기기 점검 안내</option>
                  <option value={'W'}>보증 만료 안내</option>
                  <option value={'N'}>신규 상담 예약</option>
                  <option value={'B'}>생일 문자</option>
                  <option value={'S'}>만족도 조사</option>
                  <option value={'E'}>T 기간 만료 안내</option>
                </select>
                {/*
              <button className="btn btn-success color-2 btn_sm w-80px ms-5px">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
                  alt=""
                />
                검색
              </button>
              * */}
              </div>
            </div>
          </div>
          <div className="row">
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
        </div>

        <div className="divider_modal" />

        <Tip />

        <div className="table_stats">문구 내용</div>

        <div
          className="modal_text_section with_hdr"
          data-title={watch('title')}
        >
          {/* <textarea className="form-control" {...register('content')} /> */}
          <InputTextareaUc
            control={control} // useForm에서 가져온 control 전달
            name="content" // 필드명
            rows={5} // textarea 높이
            placeholder="문구 내용을 입력하세요"
          />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary color-3 btn_sm w-60px ms-5px"
          onClick={handleSubmit(onSubmit)}
        >
          저장
        </button>
      </Modal.Footer>
    </>
  );
};

export default CreateModalBody;
