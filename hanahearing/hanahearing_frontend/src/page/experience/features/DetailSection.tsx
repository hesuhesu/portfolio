import dayjs from 'dayjs';
import {
  defaultExperience,
  ExperienceRequestType,
  ExperienceType,
} from '../interface';
import CardExperience from '../../customer/detail/middle/features/cards/CardExperience';
import { FormProvider, useForm } from 'react-hook-form';
import useExperience from '../../customer/detail/middle/hooks/funtions/useExperience';
import Experience from '../../customer/detail/middle/features/Experience';
import { useEffect, useState } from 'react';
import ExperienceDetail from './ExperienceDetail';
import { useModal } from '../../../common/hooks/useModal';
import usePrintExperienceContract from '../hooks/usePrintExperienceContract';
import usePrintExperienceDeliver from '../hooks/usePrintExperienceDeliver';
import usePostExperienceDeliverCancel from '../../customer/detail/middle/hooks/usePostExperienceDeliverCancel';

export const DetailSection = ({
  getExperienceId,
  setSearchParams,
}: {
  getExperienceId: any;
  setSearchParams?: React.Dispatch<React.SetStateAction<ExperienceRequestType>>;
}) => {
  const { handleModal } = useModal();
  const { mutate: mutatePrintContract } = usePrintExperienceContract();
  const { mutate: mutatePrintDeliver } = usePrintExperienceDeliver();
  const { mutate: mutatePostExperienceDeliverCancel } =
    usePostExperienceDeliverCancel();
  // T 등록/수정 데이터
  const ExperienceEditDataForm = useForm<ExperienceType>({
    defaultValues: defaultExperience,
  });
  // T callback hook
  const {
    btnExperienceModify: resetExperienceModifyForm,
    btnExperienceSave,
    btnExperienceDelete,
    btnExperienceRetrieve,
    btnExperienceRetrieveCancel,
  } = useExperience(ExperienceEditDataForm, undefined, 'trial');
  const [modifyForm, setModifyForm] = useState(false);
  // useExperience의 hideSide 보정 로직 재사용 (Sale btnSaleModify와 동일)
  const btnExperienceModify = (card: ExperienceType) => {
    setModifyForm(true);
    resetExperienceModifyForm(card);
  };
  // 판매 등록/수정 폼 취소
  const btnExperienceCancel = () => {
    setModifyForm(false);
  };

  useEffect(() => {
    setModifyForm(false);
  }, [getExperienceId]);
  return (
    <>
      {getExperienceId && (
        <div className="col-12 col-md-6">
          <div className="bluebar_top">
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/user_icon_sm.png'}
              alt=""
            />
            <div>
              {getExperienceId?.customerAlias || getExperienceId?.customerName}
              님<span></span>
              {dayjs(getExperienceId?.experienceStartAt).format(
                'YYYY년 MM월 DD일',
              )}{' '}
              ~{' '}
              {dayjs(getExperienceId?.experienceEndAt).format(
                'YYYY년 MM월 DD일',
              )}
            </div>
          </div>
          {modifyForm ? (
            <FormProvider {...ExperienceEditDataForm}>
              <Experience
                btnSave={btnExperienceSave}
                btnCancel={btnExperienceCancel}
              />
            </FormProvider>
          ) : (
            <ExperienceDetail data={getExperienceId} />
          )}

          <CardExperience
            card={getExperienceId}
            btnModify={btnExperienceModify}
            btnDelete={btnExperienceDelete}
            btnRetrieve={btnExperienceRetrieve}
            btnRetrieveCancel={btnExperienceRetrieveCancel}
            hideDetailButton
          />

          <div className="d-flex align-items-start justify-content-between mt-20px">
            <div className="w-100 d-flex align-items-center justify-content-end">
              {getExperienceId?.saleAt && (
                <>
                  {getExperienceId?.isDelivered && (
                    <>
                      <button
                        className="btn btn-success w-125px btn_md"
                        onClick={() =>
                          mutatePrintContract({
                            experienceId: getExperienceId.experienceId,
                            customerId: getExperienceId.customerId,
                            customerName: getExperienceId.customerName,
                            deliveredAt: getExperienceId.deliveredAt,
                          })
                        }
                      >
                        구매계약서 출력
                      </button>
                      <button
                        className="btn btn-primary w-125px btn_md ms-5px"
                        onClick={() =>
                          mutatePrintDeliver({
                            experienceId: getExperienceId.experienceId,
                            customerId: getExperienceId.customerId,
                            customerName: getExperienceId.customerName,
                            deliveredAt: getExperienceId.deliveredAt,
                          })
                        }
                      >
                        인도완료증 출력
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
