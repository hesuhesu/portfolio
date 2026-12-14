import {
  buildStyles,
  CircularProgressbarWithChildren,
} from 'react-circular-progressbar';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { memo, useEffect } from 'react';
import EmptyTr from '../../../../common/component/EmptyTr';
import dayjs from 'dayjs';
import { FormProvider, useForm } from 'react-hook-form';
import InputNumberUc from '../../../../common/component/fields/number/InputNumberUc';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import { usePutFittingOrderManagementDocument } from '../../hooks/usePutFittingOrderManagementDocument';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../../common/state';
import useGetFittingOrderManagementCustomerId, {
  CustomerProductItem,
} from '../../hooks/useGetFittingOrderManagementCustomerId';
import { useModal } from '../../../../common/hooks/useModal';
import InputTextUc from '../../../../common/component/fields/text/InputTextUc';

interface CustomerProductSelectProps {
  customerId: number;
  rowIndex: number;
  setValue: any;
  register: any;
}

const CustomerProductSelect = memo(
  ({
    customerId,
    rowIndex,
    setValue,
    register,
  }: CustomerProductSelectProps) => {
    const { data: productData, isLoading } =
      useGetFittingOrderManagementCustomerId(customerId);

    if (isLoading) return <span>로딩중...</span>;
    if (!productData || productData.length === 0) return <span>-</span>;

    return (
      <select
        className="form-select"
        {...register(`list.${rowIndex}.productId`, { valueAsNumber: true })}
        onChange={(e) => {
          const selectedId = Number(e.target.value);
          setValue(`list.${rowIndex}.productId`, selectedId);

          const selectedProduct = productData.find(
            (item) => item.productId === selectedId,
          );
          if (selectedProduct) {
            setValue(`list.${rowIndex}.buyDt`, selectedProduct.buyDt);
            setValue(`list.${rowIndex}.saleId`, selectedProduct.saleId);
            setValue(
              `list.${rowIndex}.manufacturerId`,
              selectedProduct.manufacturerId,
            );
          }
        }}
      >
        <option value={0}>선택</option>
        {productData.map((item: CustomerProductItem) => (
          <option key={item.productId} value={item.productId}>
            {item.productName}
          </option>
        ))}
      </select>
    );
  },
  (prevProps, nextProps) => {
    // customerId와 rowIndex만 비교하여 불필요한 리렌더링 방지
    return (
      prevProps.customerId === nextProps.customerId &&
      prevProps.rowIndex === nextProps.rowIndex
    );
  },
);

interface ListProps {
  data: any;
  setListMode: (mode: number) => void;
}
const ListModify = ({ data, setListMode }: ListProps) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { mutate: putFittingOrderManagementDocument } =
    usePutFittingOrderManagementDocument();

  const { handleModal, resetModal } = useModal();

  const formMethods = useForm({
    defaultValues: {
      list: data?.list ?? [],
    },
  });
  const { control, handleSubmit, register, setValue, watch } = formMethods;

  // submitChecked 변경 시 공통 핸들러
  const handleSubmitCheckedChange =
    (index: number, num: 1 | 2 | 3 | 4) =>
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const value = e.target.value;
      register(`list.${index}.submitChecked${num}`).onChange(e);
      if (value === 'N') {
        setValue(`list.${index}.submitDt${num}`, null);
      } else if (value === 'Y') {
        setValue(`list.${index}.submitDt${num}`, dayjs().format('YYYY-MM-DD'));
      }
    };

  const onSubmit = (formData: any) => {
    if (formData.list.length === 0) {
      handleModal({
        isOpen: true,
        title: '수정',
        contents: '수정할 목록을 체크해주세요',
        type: 'warning',
      });
      return;
    }

    // submitChecked가 "N"이면 해당 submitDt를 null로 정리
    const cleanedList = formData.list.map((item: any) => {
      const cleaned = { ...item };
      if (cleaned.submitChecked1 === 'N') {
        cleaned.submitDt1 = null;
      }
      if (cleaned.submitChecked2 === 'N') {
        cleaned.submitDt2 = null;
      }
      if (cleaned.submitChecked3 === 'N') {
        cleaned.submitDt3 = null;
      }
      if (cleaned.submitChecked4 === 'N') {
        cleaned.submitDt4 = null;
      }
      return cleaned;
    });

    putFittingOrderManagementDocument(cleanedList, {
      onSuccess: () => {
        setListMode(1);
      },
    });
  };

  return (
    <FormProvider {...formMethods}>
      <form className="card mycard" onSubmit={handleSubmit(onSubmit)}>
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading mb-20px">건강보험 급여관리 목록</h3>
          </div>
          <div className="table_stats">
            검색 결과 <span>{data?.totalCount}</span>건
          </div>

          <div className="table_scroll mb-25px" style={{ maxWidth: '1583px' }}>
            <table
              className="table table-bordered my_table"
              style={{ width: '3160px' }}
            >
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '110px' }} />

                <col style={{ width: '70px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '110px' }} />
                <col style={{ width: '80px' }} />

                <col style={{ width: '110px' }} />
                <col style={{ width: '85px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '189px' }} />

                <col style={{ width: '140px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '140px' }} />

                <col style={{ width: '140px' }} />
                <col style={{ width: '130px' }} />
                <col style={{ width: '130px' }} />
                <col style={{ width: '118px' }} />

                <col style={{ width: '118px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />

                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th rowSpan={2}>No.</th>
                  <th rowSpan={2}>진행률</th>
                  <th rowSpan={2}>센터명</th>
                  <th colSpan={2}>내구연한</th>
                  <th rowSpan={2}>구매날짜</th>
                  <th rowSpan={2}>이름</th>
                  <th rowSpan={2}>생년월일</th>
                  <th rowSpan={2}>
                    수급자
                    <br />
                    여부
                  </th>
                  <th rowSpan={2}>
                    위임/
                    <br />
                    본인
                  </th>
                  <th rowSpan={2}>제품</th>
                  <th rowSpan={2}>금액(원)</th>
                  <th rowSpan={2}>본인부담금(원)</th>
                  <th rowSpan={2}>위임액(원)</th>

                  <th rowSpan={2}>처방전</th>
                  <th rowSpan={2}>검수확인서</th>
                  <th rowSpan={2}>청구일</th>
                  <th rowSpan={2}>신분증 보유</th>
                  <th rowSpan={2}>작성완료</th>
                  <th rowSpan={2}>
                    위임액
                    <br />
                    입금확인
                  </th>
                  <th colSpan={2}>1차 후기</th>
                  <th colSpan={2}>2차 후기</th>
                  <th colSpan={2}>3차 후기</th>
                  <th colSpan={2}>4차 후기</th>
                </tr>
                <tr>
                  <th>월</th>
                  <th>일</th>
                  <th>제출</th>
                  <th>입금</th>
                  <th>제출</th>
                  <th>입금</th>
                  <th>제출</th>
                  <th>입금</th>
                  <th>제출</th>
                  <th>입금</th>
                </tr>
              </thead>
              <tbody>
                {(data?.list?.length ?? 0) > 0 ? (
                  data?.list.map((item: any, index: number) => {
                    const price = watch(`list.${index}.price`) ?? 0;
                    const myCharge = watch(`list.${index}.myCharge`) ?? 0;

                    useEffect(() => {
                      const calculated = price - myCharge;
                      setValue(
                        `list.${index}.delegateAmount`,
                        calculated >= 0 ? calculated : 0,
                      );
                    }, [price, myCharge, index, setValue]);

                    return (
                      <tr>
                        <td className="text-center">{index + 1}</td>
                        <td>
                          {(() => {
                            const progress = item.progress ?? 0;
                            const progressPercent = (progress / 4) * 100;

                            return (
                              <div className="circle_progress_outer">
                                <CircularProgressbarWithChildren
                                  value={progressPercent}
                                  text={progressPercent.toString() + '%'}
                                  styles={buildStyles({
                                    textSize: '30px',
                                    pathColor: '#005F88',
                                    textColor: '#222',
                                    trailColor: '#D6D6D6',
                                    backgroundColor: '#f00',
                                  })}
                                />
                              </div>
                            );
                          })()}
                        </td>
                        <td className="text-center">{item.centerName}</td>
                        <td className="text-center">{item.ddayM ?? '-'}</td>
                        <td className="text-center">{item.ddayD ?? '-'}</td>
                        <td className="text-center">
                          {dayjs(item.saleDate).format('YYYY.MM.DD')}
                        </td>
                        <td className="text-center px-5px">
                          {item.customerAlias || item.customerName}
                        </td>
                        <td className="text-center">
                          {item.customerBirth
                            ? dayjs(item.customerBirth).format('YYYY.MM.DD')
                            : '-'}
                        </td>
                        <td className="text-center">
                          <select
                            className="form-select px-5px"
                            {...register(
                              `list.${index}.isBeneficiary` as const,
                              {
                                setValueAs: (value) => {
                                  if (value === 'true') return true;
                                  if (value === 'false') return false;
                                  return null;
                                },
                              },
                            )}
                          >
                            <option value="">선택</option>
                            <option value="true">예</option>
                            <option value="false">아니오</option>
                          </select>
                        </td>
                        <td className="text-center px-5px">
                          <select
                            className="form-select px-5px"
                            {...register(`list.${index}.delegate` as const)}
                          >
                            <option value="M">위임</option>
                            <option value="D">본인</option>
                          </select>
                        </td>
                        <td className="px-5px">
                          <CustomerProductSelect
                            customerId={item.customerId}
                            rowIndex={index}
                            setValue={setValue}
                            register={register}
                          />
                        </td>
                        <td className="text-end px-5px">
                          <InputNumberUc
                            control={control}
                            name={`list.${index}.price`}
                          />
                        </td>
                        <td className="text-end px-5px">
                          <InputNumberUc
                            control={control}
                            name={`list.${index}.myCharge`}
                          />
                        </td>

                        <td className="text-end px-5px">
                          <InputNumberUc
                            control={control}
                            name={`list.${index}.delegateAmount`}
                            disabled
                            key={watch(`list.${index}.delegateAmount`)}
                          />
                        </td>
                        <td className="text-center px-5px">
                          <select
                            className="form-select"
                            {...register(`list.${index}.prescription` as const)}
                          >
                            <option value="C">센터</option>
                            <option value="M">본인</option>
                          </select>
                        </td>
                        <td className="text-center px-5px">
                          <select
                            className="form-select px-5px"
                            {...register(`list.${index}.inspection` as const)}
                          >
                            <option value="C">센터</option>
                            <option value="M">본인</option>
                          </select>
                        </td>
                        <td className="text-end px-5px">
                          <SingleDatepicker
                            format={'date'}
                            value={watch(`list.${index}.chargeDt`) ?? undefined}
                            onChange={(date) =>
                              setValue(`list.${index}.chargeDt`, date)
                            }
                          />
                        </td>
                        <td className="text-end px-5px">
                          <InputTextUc
                            control={control}
                            name={`list.${index}.hasIdCard`}
                          />
                        </td>
                        <td className="text-center px-5px">
                          <select
                            className="form-select px-5px"
                            {...register(`list.${index}.finished` as const)}
                          >
                            <option value="Y">완료</option>
                            <option value="N">미완료</option>
                          </select>
                        </td>
                        <td className="text-center px-5px">
                          <InputTextUc
                            control={control}
                            name={`list.${index}.delegateChecked`}
                          />
                        </td>
                        <td className="text-center px-5px">
                          <SingleDatepicker
                            format={'date'}
                            value={
                              watch(`list.${index}.submitDt1`) ?? undefined
                            }
                            onChange={(date) =>
                              setValue(`list.${index}.submitDt1`, date ?? null)
                            }
                          />
                        </td>
                        <td className="text-center px-5px">
                          <select
                            className="form-select px-5px"
                            {...register(
                              `list.${index}.submitChecked1` as const,
                            )}
                            onChange={handleSubmitCheckedChange(index, 1)}
                          >
                            <option value="Y">완료</option>
                            <option value="N">미완료</option>
                          </select>
                        </td>
                        <td className="text-center px-5px">
                          <SingleDatepicker
                            format={'date'}
                            value={
                              watch(`list.${index}.submitDt2`) ?? undefined
                            }
                            onChange={(date) =>
                              setValue(`list.${index}.submitDt2`, date ?? null)
                            }
                          />
                        </td>
                        <td className="text-center px-5px">
                          <select
                            className="form-select px-5px"
                            {...register(
                              `list.${index}.submitChecked2` as const,
                            )}
                            onChange={handleSubmitCheckedChange(index, 2)}
                          >
                            <option value="Y">완료</option>
                            <option value="N">미완료</option>
                          </select>
                        </td>
                        <td className="text-center px-5px">
                          <SingleDatepicker
                            format={'date'}
                            value={
                              watch(`list.${index}.submitDt3`) ?? undefined
                            }
                            onChange={(date) =>
                              setValue(`list.${index}.submitDt3`, date ?? null)
                            }
                          />
                        </td>
                        <td className="text-center px-5px">
                          <select
                            className="form-select px-5px"
                            {...register(
                              `list.${index}.submitChecked3` as const,
                            )}
                            onChange={handleSubmitCheckedChange(index, 3)}
                          >
                            <option value="Y">완료</option>
                            <option value="N">미완료</option>
                          </select>
                        </td>
                        <td className="text-center px-5px">
                          <SingleDatepicker
                            format={'date'}
                            value={
                              watch(`list.${index}.submitDt4`) ?? undefined
                            }
                            onChange={(date) =>
                              setValue(`list.${index}.submitDt4`, date ?? null)
                            }
                          />
                        </td>
                        <td className="text-center px-5px">
                          <select
                            className="form-select px-5px"
                            {...register(
                              `list.${index}.submitChecked4` as const,
                            )}
                            onChange={handleSubmitCheckedChange(index, 4)}
                          >
                            <option value="Y">완료</option>
                            <option value="N">미완료</option>
                          </select>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <EmptyTr />
                )}
              </tbody>
            </table>
          </div>

          <div className="row mt-25px">
            <div className="col-2"></div>
            <div className="col-8">
              <PaginationMain totalCount={data?.list?.length ?? 0} />
            </div>
            <div className="col-2 d-flex align-items-center justify-content-end">
              <button className="btn btn-light color-2 w-90px btn_md ms-5px">
                저장
              </button>
              <button
                className="btn btn-danger w-90px btn_md ms-5px"
                onClick={() => {
                  setListMode(1);
                }}
              >
                취소
              </button>
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default ListModify;
