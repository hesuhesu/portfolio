import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { usePostSmsTemplatesListFranchiseId } from '../../sms/detail/hooks/usePostSmsTemplatesListFranchiseId';
import {
  PostSmsTemplatesListFranchiseIdApiForm,
  PostSmsTemplatesListFranchiseIdForm,
} from '../../sms/interface/index';
import { useForm } from 'react-hook-form';
import { useModal } from '../../../common/hooks/useModal';

/** 자동발송·고객 SMS에서 저장문구를 고르는 모달 */
const SavedMention = ({
  franchiseId,
  setSelectMention,
  type = 'R',
  depth = 2,
}: {
  franchiseId: number | null;
  setSelectMention: (data: PostSmsTemplatesListFranchiseIdForm) => void;
  type?: string;
  depth?: number;
}) => {
  const { handleModal, resetModal } = useModal();

  const [searchParams, setSearchParams] =
    useState<PostSmsTemplatesListFranchiseIdApiForm>({
      franchiseId: franchiseId,
      smsType: type,
      keyword: '',
    });

  const { register, handleSubmit, watch, setValue } =
    useForm<PostSmsTemplatesListFranchiseIdApiForm>({
      defaultValues: {
        franchiseId: franchiseId,
        smsType: type,
        keyword: '',
      },
    });

  // prop franchiseId/type 변경 시 조회 조건 동기화 (검색 시 franchiseId 유실 방지)
  useEffect(() => {
    setSearchParams((prev) => ({
      ...prev,
      franchiseId,
      smsType: type,
      keyword: prev.keyword ?? '',
    }));
    setValue('franchiseId', franchiseId);
    setValue('smsType', type);
  }, [franchiseId, type, setValue]);

  const { data: postSmsTemplatesListFranchiseId } =
    usePostSmsTemplatesListFranchiseId(searchParams);

  const [selectedTemplateId, setSelectedTemplateId] =
    useState<PostSmsTemplatesListFranchiseIdForm | null>(null);

  // 유형 변경·검색: franchiseId·keyword를 반드시 유지 (register 필드만 제출되면 body 깨짐)
  const onSubmit = (data: PostSmsTemplatesListFranchiseIdApiForm) => {
    setSearchParams({
      franchiseId: franchiseId ?? data.franchiseId ?? null,
      smsType: data.smsType || type,
      keyword: data.keyword ?? '',
    });
  };

  useEffect(() => {
    const smsType = watch('smsType');
    setSearchParams((prev) => ({
      ...prev,
      franchiseId: franchiseId ?? prev.franchiseId,
      smsType,
      keyword: prev.keyword ?? '',
    }));
  }, [watch('smsType'), franchiseId]);

  const handleGoToSmsManagement = () => {
    handleModal({
      isOpen: true,
      title: 'SMS 문구 관리',
      contents: 'SMS 문구 수정 페이지로 넘어가겠습니까?',
      type: 'warning',
      depth: depth + 1,
      callback: () => {
        const query = new URLSearchParams({
          franchiseId: String(searchParams?.franchiseId ?? ''),
          smsType: searchParams?.smsType ?? '',
        }).toString();
        window.open(`${process.env.PUBLIC_URL}/sms/detail?${query}`, '_blank');
      },
    });
  };

  const chunkedTemplates = [];
  for (let i = 0; i < postSmsTemplatesListFranchiseId?.length; i += 2) {
    chunkedTemplates.push(postSmsTemplatesListFranchiseId.slice(i, i + 2));
  }

  const handleSelectTemplate = (
    template: PostSmsTemplatesListFranchiseIdForm,
  ) => setSelectedTemplateId(template);

  const handleSaveMention = () => {
    const selected = postSmsTemplatesListFranchiseId?.find(
      (t: PostSmsTemplatesListFranchiseIdForm) => t === selectedTemplateId,
    );

    if (!selected) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '문구를 선택해 주세요!',
        type: 'error',
        depth: depth + 1,
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '저장된 문구 선택',
      contents: selected?.content,
      type: 'warning',
      callback: () => {
        if (selected) {
          setSelectMention(selected);
        }
        resetModal(depth + 1);
        resetModal(depth);
      },
      depth: depth + 1,
    });
  };

  return (
    <>
      <Modal.Header closeButton>
        <Modal.Title>저장된 문구</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="row">
          <div className="col-md-6 col-12">
            <div className="frm_row">
              <label className="form-label frm_label">유형</label>
              <select
                className="form-select w-180px"
                value={watch('smsType')}
                {...register('smsType')}
              >
                <option value="R">예약 확인</option>
                <option value="D">하루 사용 확인</option>
                <option value="C">기기 점검 안내</option>
                <option value="W">보증 만료 안내</option>
                <option value="N">신규 상담 예약</option>
                <option value="B">생일 문자</option>
                <option value="S">만족도 조사</option>
                <option value="E">T 기간 만료 안내</option>
              </select>
            </div>
          </div>
          <div className="col-md-6 col-12">
            <div className="frm_row d-flex justify-content-end">
              <button
                className="btn btn-success color-2 w-80px btn_sm ms-20px"
                onClick={handleSubmit(onSubmit)}
              >
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'}
                  alt=""
                />
                검색
              </button>
            </div>
          </div>
        </div>

        <div className="divider my-15px" />

        {chunkedTemplates?.map((group, idx) => (
          <div
            className={`svdphrases_wrap ${
              chunkedTemplates.length >= 2 && idx >= 1 ? 'mt-15px' : ''
            }`}
            key={`group-${idx}`}
          >
            {group.map(
              (
                template: PostSmsTemplatesListFranchiseIdForm,
                subIdx: number,
              ) => (
                <div
                  className="svdphrases_section"
                  key={`template-${template.smsTemplatesId || `${idx}-${subIdx}`}`}
                  onClick={() => handleSelectTemplate(template)}
                >
                  <div className="svdphrases_header">
                    <div className="svdphrases_title">{template.title}</div>
                    <div className="svdphrases_toolbar">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectedTemplateId === template}
                          id={`flexCheck-${template.smsTemplatesId || `${idx}-${subIdx}`}`}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`flexCheck-${template.smsTemplatesId || `${idx}-${subIdx}`}`}
                        >
                          선택
                        </label>
                      </div>
                      <button
                        className="btn btn-default p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleGoToSmsManagement();
                        }}
                      >
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_gear.png'
                          }
                          alt=""
                        />
                      </button>
                    </div>
                  </div>
                  <div className="svdphrases_content">
                    <div className="svdphrases_body">
                      {template.content
                        .split('\n')
                        .map((line: string, lineIdx: number) => (
                          <span key={lineIdx}>
                            {line}
                            <br />
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        ))}
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-primary w-60px btn_sm"
          onClick={handleSaveMention}
        >
          확인
        </button>
      </Modal.Footer>
    </>
  );
};

export default SavedMention;
