import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import React, { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { z } from 'zod';
import SingleDatepicker from '../../../../common/component/datepicker/SingleDatepicker';
import DaumPostUc from '../../../../common/component/daumpost/DaumPostUc';
import { useModal } from '../../../../common/hooks/useModal';
import { formatPhoneNumber } from '../../../../common/utils/formatPhoneNumber';
import { FranchiseForm, GetFranchiseBankCodeForm } from '../../interface/main';
import BaroBill from '../../mod/BaroBill';
import TaxModal from '../../mod/TaxModal';
import { usePutFranchiseFranchiseId } from '../hooks/usePutFranchiseFranchiseId';
import InputTextUc from '../../../../common/component/fields/text/InputTextUc';
import AligoModal from '../../mod/AligoModal';
import SttKeyModal from '../../mod/SttKeyModal';
import InputRadioC from '../../../../common/component/fields/radio/InputRadioC';
import InputNumberUc from '../../../../common/component/fields/number/InputNumberUc';

const ffSchema = z.object({
  centerName: z.string().trim().min(1, '센터명을 입력하세요.'),
  documentCenterName: z.string().trim().min(1, '서류 상호명을 입력하세요.'),
  name: z.string().trim().min(1, '이름을 입력하세요.'),
  phone: z.string().trim().min(1, '휴대전화를 입력하세요.'),
  email: z.string().trim().min(1, '이메일을 입력하세요.'),
});

declare global {
  interface Window {
    daum: any;
  }
}

const Tab1Modify = ({
  data,
  setEditTab1Mode,
  getFranchiseBankCode,
}: {
  data: any;
  setEditTab1Mode: (value: number) => void;
  getFranchiseBankCode: GetFranchiseBankCodeForm[];
}) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const methods = useForm<FranchiseForm>({
    defaultValues: {
      ...data,
      franchiseId: data?.franchiseId,
      authorityList:
        data?.authorityList?.map((item: any) => item.authorityName) || [],
      franchiseTel:
        typeof data?.franchiseTel === 'string' && data?.franchiseTel
          ? data?.franchiseTel
              ?.split('|')
              .filter((tel: any) => tel.trim() !== '')
          : [], // 문자열을 '|' 기준으로 분리, 빈 값 제거
    },
  });
  const { watch, register, handleSubmit, setValue, getValues, reset, control } =
    methods;

  const contractStatus = watch('contractStatus');
  const rawFranchiseTel = watch('franchiseTel');
  const franchiseTelList: string[] = Array.isArray(rawFranchiseTel)
    ? rawFranchiseTel
    : [];

  const handleFranchiseBankChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const raw = e.target.value.replace(/\D/g, ''); // 숫자만 추출
    const trimmed = raw.slice(0, 14); // 최대 14자리 제한
    setValue('franchiseBank', trimmed);
  };

  const handleFranchiseRefundBankChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const raw = e.target.value.replace(/\D/g, ''); // 숫자만 추출
    const trimmed = raw.slice(0, 16); // 최대 16자리 제한
    setValue('refundBank', trimmed);
  };

  useEffect(() => {
    if (data) {
      reset({
        ...data,
        franchiseId: data?.franchiseId,
        authorityList:
          data?.authorityList?.map((item: any) => item.authorityName) || [],
        franchiseTel:
          typeof data?.franchiseTel === 'string' && data.franchiseTel
            ? data.franchiseTel
                .split('|')
                .filter((tel: any) => tel.trim() !== '')
            : Array.isArray(data?.franchiseTel)
              ? data.franchiseTel
              : [],
      });
    }
  }, [data, reset]);

  const { mutate: updateFranchise } = usePutFranchiseFranchiseId();

  const handleAligoModal = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_600',
      modalSize: 'md',
      title: '알리고 계정 관리',
      contents: <AligoModal franchiseId={data?.franchiseId} />,
      type: '',
    });
  };

  const handleTaxModal = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_600',
      modalSize: 'md',
      title: '명세서 정보 관리',
      contents: <TaxModal />,
      type: '',
    });
  };

  const handleBaroBill = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_600',
      modalSize: 'md',
      title: '바로빌 정보 관리',
      contents: <BaroBill franchiseId={data?.franchiseId} />,
      type: '',
    });
  };

  const handleSttKeyModal = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_860',
      modalSize: 'md',
      title: 'STT 키 관리',
      contents: <SttKeyModal franchiseId={data?.franchiseId} />,
      type: '',
    });
  };
  const handleCancel = () => setEditTab1Mode(1);

  const onSubmit = (data: FranchiseForm) => {
    const { success, error } = ffSchema.safeParse(getValues());

    if (!success) {
      const message = Object.values(error.flatten().fieldErrors)[0]?.[0];
      handleModal({
        isOpen: true,
        title: '입력 오류',
        contents: message,
        type: 'error',
      });
      return;
    }

    if (getValues('bankCode') !== '') {
      // 입금 은행 코드가 입력되있는 상태
      if (
        getValues('franchiseBank')?.length !== 14 ||
        getValues('franchiseBank') === ''
      ) {
        handleModal({
          isOpen: true,
          title: '입력 오류',
          contents:
            '예치금 가상계좌 입력 양식 확인 필요 [- 없이 14자리 숫자 입력]',
          type: 'error',
        });
        return;
      }
    }

    if (getValues('refundBankCode') !== '') {
      // 환불 은행 코드가 입력되있는 상태
      if (
        (getValues('refundBank')?.length ?? 0) < 10 ||
        (getValues('refundBank')?.length ?? 0) > 16 ||
        getValues('refundBank') === ''
      ) {
        handleModal({
          isOpen: true,
          title: '입력 오류',
          contents:
            '예치금 환불계좌 입력 양식 확인 필요 [- 없이 10~16자리 숫자 입력]',
          type: 'error',
        });
        return;
      }
    }

    updateFranchise(
      { ...data },
      {
        onSuccess: (res) => {
          if (res?.data?.code === '0000') {
            qc.invalidateQueries({
              queryKey: ['getFranchiseContract'],
            });
            if (data?.franchiseId) {
              qc.invalidateQueries({
                queryKey: [
                  'getFranchiseFranchiseId',
                  Number(data?.franchiseId),
                ],
              });
            }
            handleModal({
              isOpen: true,
              title: '수정 성공',
              contents: '가맹점 정보 수정에 성공하였습니다!',
              type: 'confirm',
            });
            setEditTab1Mode(1);
            return;
          }
          handleModal({
            isOpen: true,
            title: '수정 실패',
            contents:
              res?.data?.message ?? '가맹점 정보 수정에 실패하였습니다.',
            type: 'error',
          });
        },
        onError: () => {
          handleModal({
            isOpen: true,
            title: '수정 실패',
            contents: '가맹점 정보 수정에 실패하였습니다.',
            type: 'error',
          });
        },
      },
    );
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setValue('phone', formatted);
  };

  const handleAddTel = () => {
    const telList = getValues('franchiseTel') || []; // ✅ 기본값
    const newTel = getValues('franchiseTelName');

    if (!newTel || newTel.trim() === '') return; // 빈 문자열 방지

    // ✅ telList가 문자열일 경우 split 처리
    const parsedList = Array.isArray(telList) ? telList : [];

    setValue('franchiseTel', [...parsedList, newTel]);
    setValue('franchiseTelName', '');
  };

  return (
    <FormProvider {...methods}>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-8px mb-15px">
            <h3 className="card_heading mb-0">기본정보</h3>
            <div className="d-flex align-items-center flex-wrap gap-5px">
              <button
                type="button"
                className="btn btn-outline-blue btn_sm px-15px"
                onClick={handleAligoModal}
              >
                알리고 계정 관리
              </button>
              {data?.franchiseId === 9999 && (
                <button
                  type="button"
                  className="btn btn-success color-2 btn_sm px-15px"
                  onClick={handleTaxModal}
                >
                  명세서 정보 관리
                </button>
              )}
              <button
                type="button"
                className="btn btn-outline-blue btn_sm px-15px"
                onClick={handleBaroBill}
              >
                바로빌 정보 관리
              </button>
              <button
                type="button"
                className="btn btn-outline-blue btn_sm px-15px"
                onClick={handleSttKeyModal}
              >
                STT 키 관리
              </button>
            </div>
          </div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '20%' }} />
                <col style={{ width: '30%' }} />
                <col style={{ width: '20%' }} />
                <col style={{ width: '30%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    센터명<span className="required">*</span>
                  </th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('centerName')}
                    />
                  </td>
                  <th>
                    서류 상호명<span className="required">*</span>
                  </th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('documentCenterName')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    가맹점 구분<span className="required">*</span>
                  </th>
                  <td className="px-5px">
                    <select
                      className="form-select"
                      {...register('franchiseCode')}
                    >
                      <option value="HH">HH</option>
                      <option value="G">G</option>
                      <option value="S">S</option>
                      <option value="SP1">메디치</option>
                      <option value="PH">PH</option>
                      <option value="SP2">SP2</option>
                    </select>
                  </td>
                  <th>
                    대표자<span className="required">*</span>
                  </th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('name')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>
                    휴대전화<span className="required">*</span>
                  </th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('phone')}
                      onChange={handlePhoneNumberChange}
                    />
                  </td>
                  <th>
                    이메일<span className="required">*</span>
                  </th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('email')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>가맹계약서 작성상태</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <select
                        className={
                          Number(contractStatus) === 3
                            ? 'form-select w-50'
                            : 'form-select'
                        }
                        {...register('contractStatus')}
                      >
                        <option value={1}>작성중</option>
                        <option value={2}>아직불가</option>
                        <option value={3}>작성완료</option>
                      </select>
                      {Number(contractStatus) === 3 && (
                        <div className="w-50">
                          <SingleDatepicker
                            className="form-control"
                            format="date"
                            value={getValues('contractDate')}
                            onChange={(date: string) =>
                              setValue('contractDate', date)
                            }
                          />
                        </div>
                      )}
                    </div>
                  </td>
                  <th>가맹점 갱신일자</th>
                  <td className="px-5px">
                    <SingleDatepicker
                      className="form-control"
                      format={'date'}
                      value={getValues('birthDate')}
                      onChange={(date: string) => setValue('birthDate', date)}
                    />
                  </td>
                </tr>
                <tr>
                  <th>사업자 등록번호</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('registrationNumber')}
                    />
                  </td>
                  <th>
                    예치금 가상계좌<span className="required">*</span>
                  </th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <select
                        className="form-select"
                        {...register('bankCode')}
                        style={{ width: '40%', marginRight: '5px' }}
                      >
                        <option value="">선택</option>
                        {getFranchiseBankCode?.map((bank) => (
                          <option key={bank.bankCodeId} value={bank.code}>
                            {bank.name}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        className="form-control"
                        {...register('franchiseBank')}
                        onChange={handleFranchiseBankChange}
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>예치금 환불계좌</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <select
                        className="form-select"
                        {...register('refundBankCode')}
                        style={{ width: '40%', marginRight: '5px' }}
                      >
                        <option value="">선택</option>
                        {getFranchiseBankCode?.map((bank) => (
                          <option key={bank.bankCodeId} value={bank.code}>
                            {bank.name}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        className="form-control"
                        {...register('refundBank')}
                        onChange={handleFranchiseRefundBankChange}
                      />
                    </div>
                  </td>
                  <th>가맹점 인쇄 권한</th>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      {['PDF', 'EXCEL'].map((authority) => {
                        const watchedAuthorityList =
                          watch('authorityList') || [];
                        const isChecked =
                          watchedAuthorityList.includes(authority);

                        return (
                          <>
                            <input
                              id={`authority-${authority}`} // 고유 id
                              type="checkbox"
                              className="form-check-input"
                              value={authority}
                              checked={isChecked}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                if (checked) {
                                  setValue(
                                    'authorityList',
                                    [...watchedAuthorityList, authority],
                                    { shouldValidate: true, shouldDirty: true },
                                  );
                                } else {
                                  setValue(
                                    'authorityList',
                                    watchedAuthorityList.filter(
                                      (v: string) => v !== authority,
                                    ),
                                    { shouldValidate: true, shouldDirty: true },
                                  );
                                }
                              }}
                            />
                            <label
                              htmlFor={`authority-${authority}`} // input과 연결
                              key={authority}
                              className="d-flex align-items-center pointer"
                              style={{ padding: 0 }}
                            >
                              {authority}
                            </label>
                          </>
                        );
                      })}
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>가맹점 CAT ID</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('catId')}
                    />
                  </td>
                  <th>가맹구분</th>
                  <td>
                    <div className="d-flex gap-20px">
                      <InputRadioC
                        options={[
                          {
                            label: '하나히어링',
                            id: 'franchiseBrandHana',
                            value: 'HANA',
                            checked: watch('franchiseBrand') !== 'CARE',
                            clickHandler: () =>
                              setValue('franchiseBrand', 'HANA', {
                                shouldDirty: true,
                              }),
                          },
                          {
                            label: '케어히어링',
                            id: 'franchiseBrandCare',
                            value: 'CARE',
                            checked: watch('franchiseBrand') === 'CARE',
                            clickHandler: () =>
                              setValue('franchiseBrand', 'CARE', {
                                shouldDirty: true,
                              }),
                          },
                        ]}
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>전화번호 목록</th>
                  <td className="px-5px" colSpan={3}>
                    <div className="d-flex align-items-center">
                      <InputTextUc
                        className={'w-150px me-5px'}
                        control={control}
                        name={'franchiseTelName'}
                      />
                      <button
                        className="btn btn_xs w-54px h-34px btn-light color-3 px-0 me-5px"
                        onClick={handleAddTel}
                      >
                        추가
                      </button>
                      <div className="tokens_outer">
                        <ul className="tokens_list">
                          {franchiseTelList?.length > 0 &&
                            franchiseTelList?.map((el, idx) => (
                              <li>
                                <div>{el}</div>
                                <button
                                  className="btn btn-default p-0"
                                  onClick={() =>
                                    setValue(
                                      'franchiseTel',
                                      franchiseTelList.filter(
                                        (_, i) => i !== idx,
                                      ),
                                    )
                                  }
                                >
                                  <img
                                    className="m-0"
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/btn_del_send2.png'
                                    }
                                    alt=""
                                  />
                                </button>
                              </li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr className="h-85px">
                  <th>주소</th>
                  <td className="px-5px" colSpan={3}>
                    <div className="d-flex mb-8px">
                      <input
                        type="text"
                        className="form-control"
                        {...register('zipcode')}
                        value={watch('zipcode')}
                        readOnly={true}
                      />
                      <DaumPostUc
                        control={control}
                        zipcodeKeyName={'zipcode'}
                        addressKeyName={'address1'}
                      />
                      <input
                        type="text"
                        className="form-control ms-5px"
                        {...register('address1')}
                        value={watch('address1')}
                        readOnly={true}
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="상세 주소"
                      className="form-control w-100"
                      {...register('address2')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>비고</th>
                  <td className="px-5px" colSpan={3}>
                    <input
                      type="text"
                      className="form-control w-100"
                      {...register('remark')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <h3 className="card_heading mb-20px">보청기 로열티</h3>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '33.7%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>로열티 적용 여부</th>
                  <td>
                    <div className="d-flex gap-20px">
                      <InputRadioC
                        options={[
                          {
                            label: '미적용',
                            id: 'flexCheckDefault1',
                            value: false,
                            checked: !watch('hearingAidRoyaltyAccept'),
                            clickHandler: (value) =>
                              setValue('hearingAidRoyaltyAccept', value),
                          },
                          {
                            label: '적용',
                            id: 'flexCheckDefault2',
                            value: true,
                            checked: watch('hearingAidRoyaltyAccept'),
                            clickHandler: (value) =>
                              setValue('hearingAidRoyaltyAccept', value),
                          },
                        ]}
                      />
                    </div>
                  </td>
                  <th>로열티</th>
                  <td className="text-end">
                    <div className="d-flex align-items-center">
                      <InputNumberUc
                        control={control}
                        name={'hearingAidRoyalty'}
                      />
                      <span className="td_unit">원</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <h3 className="card_heading mb-20px">정보 공개서 등 열람일</h3>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '33.7%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>가맹계약서 열람일</th>
                  <td className="px-5px">
                    {/* <input type="date" className="form-control" /> */}
                    <SingleDatepicker
                      className="form-control"
                      format={'date'}
                      value={getValues('contractOpenDate')}
                      onChange={(date: string) => {
                        setValue('contractOpenDate', date);

                        // 날짜가 유효하면 14일 후로 contractWritableDate 설정
                        if (dayjs(date).isValid()) {
                          const writableDate = dayjs(date)
                            .add(15, 'day')
                            .format('YYYY-MM-DD');
                          console.log(writableDate);
                          setValue('contractWritableDate', writableDate);
                          setValue('infoOpenDate', date);
                          setValue('currentStatusOpenDate', date);
                        } else {
                          setValue('contractWritableDate', '');
                          setValue('infoOpenDate', date);
                          setValue('currentStatusOpenDate', date);
                        }
                      }}
                    />
                  </td>
                  <th>정보공개서 열람일</th>
                  <td className="px-5px">
                    <SingleDatepicker
                      format={'date'}
                      value={watch('infoOpenDate')}
                      onChange={(date: string) =>
                        setValue('infoOpenDate', date)
                      }
                    />
                  </td>
                </tr>
                <tr>
                  <th>가맹계약서 작성 가능일자</th>
                  <td className="px-5px">
                    <SingleDatepicker
                      className="form-control"
                      format={'date'}
                      value={watch('contractWritableDate')}
                      onChange={(date: string) =>
                        setValue('contractWritableDate', date)
                      }
                    />
                  </td>
                  <th>인근 가맹점 현황문서 열람일</th>
                  <td className="px-5px">
                    <SingleDatepicker
                      className="form-control"
                      format={'date'}
                      value={watch('currentStatusOpenDate')}
                      onChange={(date: string) =>
                        setValue('currentStatusOpenDate', date)
                      }
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {watch('franchiseCode') !== 'H' && watch('franchiseCode') !== 'HH' && (
        <div className="card mycard mb-20px">
          <div className="card-body">
            <h3 className="card_heading mb-20px">CMS 등록</h3>
            <div className="table_scroll">
              <table className="table table-bordered my_table table_detail">
                <colgroup>
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '16.7%' }} />
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '16.7%' }} />
                  <col style={{ width: '200px' }} />
                  <col />
                </colgroup>
                <tbody>
                  <tr>
                    <th>광고비</th>
                    <td className="px-5px">
                      <div className="d-flex align-items-center">
                        <input
                          type="text"
                          className="form-control text-end me-3px"
                          {...register('adFee')}
                        />
                        <span className="td_unit">원</span>
                      </div>
                    </td>
                    <th>등록일자</th>
                    <td className="px-5px">
                      <SingleDatepicker
                        className="form-control"
                        format={'date'}
                        value={getValues('adFeeRegDate')}
                        onChange={(date: string) =>
                          setValue('adFeeRegDate', date)
                        }
                      />
                    </td>
                    <th>마감일자</th>
                    <td className="px-5px">
                      <SingleDatepicker
                        className="form-control"
                        format={'date'}
                        value={getValues('adFeeEndDate')}
                        onChange={(date: string) =>
                          setValue('adFeeEndDate', date)
                        }
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>로열티</th>
                    <td className="px-5px">
                      <div className="d-flex align-items-center">
                        <input
                          type="text"
                          className="form-control text-end me-3px"
                          {...register('royaltyFee')}
                        />
                        <span className="td_unit">원</span>
                      </div>
                    </td>
                    <th>등록일자</th>
                    <td className="px-5px">
                      <SingleDatepicker
                        className="form-control"
                        format={'date'}
                        value={getValues('royaltyFeeRegDate')}
                        onChange={(date: string) =>
                          setValue('royaltyFeeRegDate', date)
                        }
                      />
                    </td>
                    <th>마감일자</th>
                    <td className="px-5px">
                      <SingleDatepicker
                        className="form-control"
                        format={'date'}
                        value={getValues('royaltyFeeEndDate')}
                        onChange={(date: string) =>
                          setValue('royaltyFeeEndDate', date)
                        }
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>ERP관리비</th>
                    <td className="px-5px">
                      <div className="d-flex align-items-center">
                        <input
                          type="text"
                          className="form-control text-end me-3px"
                          {...register('erpFee')}
                        />
                        <span className="td_unit">원</span>
                      </div>
                    </td>
                    <th>등록일자</th>
                    <td className="px-5px">
                      <SingleDatepicker
                        className="form-control"
                        format={'date'}
                        value={getValues('erpFeeRegDate')}
                        onChange={(date: string) =>
                          setValue('erpFeeRegDate', date)
                        }
                      />
                    </td>
                    <th>마감일자</th>
                    <td className="px-5px">
                      <SingleDatepicker
                        className="form-control"
                        format={'date'}
                        value={getValues('erpFeeEndDate')}
                        onChange={(date: string) =>
                          setValue('erpFeeEndDate', date)
                        }
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>기타</th>
                    <td className="px-5px">
                      <div className="d-flex align-items-center">
                        <input
                          type="text"
                          className="form-control text-end me-3px"
                          {...register('etcFee')}
                        />
                        <span className="td_unit">원</span>
                      </div>
                    </td>
                    <th>등록일자</th>
                    <td className="px-5px">
                      <SingleDatepicker
                        className="form-control"
                        format={'date'}
                        value={getValues('etcFeeRegDate')}
                        onChange={(date: string) =>
                          setValue('etcFeeRegDate', date)
                        }
                      />
                    </td>
                    <th>마감일자</th>
                    <td className="px-5px">
                      <SingleDatepicker
                        className="form-control"
                        format={'date'}
                        value={getValues('etcFeeEndDate')}
                        onChange={(date: string) =>
                          setValue('etcFeeEndDate', date)
                        }
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <div className="card mycard mb-20px">
        <div className="card-body">
          <h3 className="card_heading mb-20px">비용 관리</h3>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '33.7%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>계약이행보증금</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <input
                        type="text"
                        className="form-control text-end me-3px"
                        {...register('contractDeposit')}
                      />
                      <span className="td_unit">원</span>
                    </div>
                  </td>
                  <th>3D도면</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <input
                        type="text"
                        className="form-control text-end me-3px"
                        {...register('drawing3dFee')}
                      />
                      <span className="td_unit">원</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>방음부스</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <input
                        type="text"
                        className="form-control text-end me-3px"
                        {...register('soundproofBoothFee')}
                      />
                      <span className="td_unit">원</span>
                    </div>
                  </td>
                  <th>청력검사기</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <input
                        type="text"
                        className="form-control text-end me-3px"
                        {...register('hearingTesterFee')}
                      />
                      <span className="td_unit">원</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>360음향스피커</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <input
                        type="text"
                        className="form-control text-end me-3px"
                        {...register('speaker360Fee')}
                      />
                      <span className="td_unit">원</span>
                    </div>
                  </td>
                  <th>하이프로노아링크</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <input
                        type="text"
                        className="form-control text-end me-3px"
                        {...register('hiproAirlinkFee')}
                      />
                      <span className="td_unit">원</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>3D스캐너</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center">
                      <input
                        type="text"
                        className="form-control text-end me-3px"
                        {...register('scanner3dFee')}
                      />
                      <span className="td_unit">원</span>
                    </div>
                  </td>
                  <th></th>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card mycard mb-20px">
        <div className="card-body">
          <h3 className="card_heading mb-20px">자격증</h3>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '33.7%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>자격증1</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('certificate1')}
                    />
                  </td>
                  <th>자격증2</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('certificate2')}
                    />
                  </td>
                </tr>
                <tr>
                  <th>수료증1</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('license1')}
                    />
                  </td>
                  <th>수료증2</th>
                  <td className="px-5px">
                    <input
                      type="text"
                      className="form-control"
                      {...register('license2')}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="row gx-20px mb-20px">
        <div className="col-6 d-flex align-items-stretch">
          <div className="card mycard">
            <div className="card-body">
              <h3 className="card_heading mb-20px">수리장비</h3>
              <div className="table_scroll">
                <table className="table table-bordered my_table table_detail mw-unset">
                  <colgroup>
                    <col style={{ width: '200px' }} />
                    <col />
                  </colgroup>
                  <tbody>
                    <tr>
                      <th>대금수령</th>
                      <td className="px-5px">
                        <select
                          className="form-select"
                          {...register('repairPayment')}
                        >
                          <option value="">선택</option>
                          <option value="Y">완료</option>
                          <option value="N">미완료</option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <th>납품완료</th>
                      <td className="px-5px">
                        <select
                          className="form-select"
                          {...register('repairDelivery')}
                        >
                          <option value="">선택</option>
                          <option value="Y">완료</option>
                          <option value="N">미완료</option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <th>교육완료</th>
                      <td className="px-5px">
                        <select
                          className="form-select"
                          {...register('repairTraining')}
                        >
                          <option value="">선택</option>
                          <option value="Y">완료</option>
                          <option value="N">미완료</option>
                        </select>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 d-flex align-items-stretch">
          <div className="card mycard">
            <div className="card-body">
              <h3 className="card_heading mb-20px">방음부스</h3>
              <div className="table_scroll">
                <table className="table table-bordered my_table table_detail mw-unset">
                  <colgroup>
                    <col style={{ width: '200px' }} />
                    <col />
                  </colgroup>
                  <tbody>
                    <tr>
                      <th>대금수령</th>
                      <td className="px-5px">
                        <select
                          className="form-select"
                          {...register('boothPayment')}
                        >
                          <option value="">선택</option>
                          <option value="Y">완료</option>
                          <option value="N">미완료</option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <th>납품완료</th>
                      <td className="px-5px">
                        <select
                          className="form-select"
                          {...register('boothDelivery')}
                        >
                          <option value="">선택</option>
                          <option value="Y">완료</option>
                          <option value="N">미완료</option>
                        </select>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12 d-flex align-items-center justify-content-end">
          <button
            type="button"
            className="btn btn-primary color-3 w-90px btn_md"
            onClick={handleSubmit(onSubmit)}
          >
            저장
          </button>
          <button
            type="button"
            className="btn btn-light color-4 w-90px btn_md ms-5px"
            onClick={handleCancel}
          >
            취소
          </button>
        </div>
      </div>
    </FormProvider>
  );
};

export default Tab1Modify;
