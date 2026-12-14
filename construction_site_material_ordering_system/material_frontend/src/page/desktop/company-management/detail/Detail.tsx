import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useDaumPostcode } from '../../../../common/hooks/useDaumPostCode';
import { useModal } from '../../../../common/hooks/useModal';
import { useRole } from '../../../../common/hooks/useRole';
import { formatPhoneNumber } from '../../../../common/utils/formatPhoneNumber';
import { useDeleteAdmCompanyId } from '../../../../hooks/adm/useDeleteAdmCompanyId';
import { useGetCompanyId } from '../../../../hooks/company/useGetCompanyId';
import { usePutCompanyId } from '../../../../hooks/company/usePutCompanyId';
import {
  defaultPutCompanyIdApiForm,
  GetCompanyIdForm,
  PutCompanyIdApiForm,
} from '../../../../interface/company';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';

const Detail = () => {
  const jwt = useAtomValue(jwtInfo);
  const { id } = useParams<{ id: string }>();
  const { role } = useRole();

  const { handleModal } = useModal();

  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  const { register, handleSubmit, reset, control, watch } =
    useForm<PutCompanyIdApiForm>({
      defaultValues: defaultPutCompanyIdApiForm,
    });

  const openPostcode = useDaumPostcode({
    control,
    fieldMap: {
      postCode: 'zipcode', // 원하는 폼 이름
      address: 'address', // 원하는 폼 이름
    },
  });

  const { data: getCompanyId } = useGetCompanyId(Number(id));
  const { mutate: putCompanyId } = usePutCompanyId();
  const { mutate: deleteAdmCompanyId } = useDeleteAdmCompanyId();

  const data = getCompanyId as GetCompanyIdForm;

  useEffect(() => {
    if (!getCompanyId) return;
    reset({ ...getCompanyId, id: getCompanyId?.companyId });
  }, [getCompanyId]);

  const handleEditToggle = () => {
    setIsEditMode(!isEditMode);
  };

  const handleModifyStatus = (gubun: string) => {
    handleModal({
      isOpen: true,
      contents: `회사를 ${gubun === '1' ? '활성화' : '비활성화'} 하시겠습니까?`,
      type: 'select',
      callback: () => {
        deleteAdmCompanyId({
          id: Number(id),
          status: gubun,
        });
      },
    });
  };

  const onSubmit = (formData: PutCompanyIdApiForm) => {
    if (!formData?.companyName?.trim()) {
      handleModal({
        isOpen: true,
        contents: '회사 이름을 입력해주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    if (!formData?.ceoName?.trim()) {
      handleModal({
        isOpen: true,
        contents: '대표자 이름을 입력해주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    putCompanyId(formData, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000' && res?.status === 200) {
          setIsEditMode(false);
        }
      },
    });
  };
  return (
    <>
      <div
        className={`main_contents_sec ${jwt?.hasCompany === false ? 'disable-layer' : ''}`}
      >
        <section className='main_contents'>
          <h3 className='title mb-20px mt-5px'>기본 정보</h3>
          <div className='table_wrap mb-16px'>
            <table
              className='my_table web_table col_table c-left'
              style={{ minWidth: '100%' }}
            >
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    회사명<span className='required'>*</span>
                  </th>
                  <td>
                    {isEditMode ? (
                      <input
                        type='text'
                        className='my_input'
                        {...register('companyName')}
                      />
                    ) : (
                      <span>{data?.companyName}</span>
                    )}
                  </td>
                  <th>상태</th>
                  <td>
                    {data?.status === '1' ? (
                      <span className='status m-0 a'>활성</span>
                    ) : data?.status === '2' ? (
                      <span className='status m-0 d'>비활성</span>
                    ) : (
                      '-'
                    )}
                  </td>
                </tr>
                <tr>
                  <th>회사코드</th>
                  <td>
                    <span>{data?.companyCode}</span>
                  </td>
                  <th>등록일</th>
                  <td>
                    {data?.createdAt
                      ? dayjs(data.createdAt).format('YYYY.MM.DD')
                      : '-'}
                  </td>
                </tr>
                <tr>
                  <th>
                    대표자<span className='required'>*</span>
                  </th>
                  <td>
                    {isEditMode ? (
                      <input
                        type='text'
                        className='my_input'
                        {...register('ceoName')}
                      />
                    ) : (
                      <span>{data?.ceoName ? data?.ceoName : '-'}</span>
                    )}
                  </td>
                  <th>연락처</th>
                  <td>
                    {isEditMode ? (
                      <input
                        type='text'
                        className='my_input'
                        maxLength={11}
                        inputMode='numeric'
                        {...register('phone')}
                        onInput={(e) => {
                          const target = e.currentTarget;
                          target.value = target.value
                            .replace(/\D/g, '')
                            .slice(0, 11);
                        }}
                      />
                    ) : (
                      <span>
                        {data?.phone ? formatPhoneNumber(data?.phone) : '-'}
                      </span>
                    )}
                  </td>
                </tr>
                <tr>
                  <th>사업자 등록번호</th>
                  <td>
                    {isEditMode ? (
                      <input
                        type='text'
                        className='my_input'
                        {...register('bizNumber')}
                      />
                    ) : (
                      <span>{data?.bizNumber}</span>
                    )}
                  </td>
                  <th>이메일</th>
                  <td>
                    {isEditMode ? (
                      <input
                        type='text'
                        className='my_input'
                        {...register('email')}
                      />
                    ) : (
                      <span>{data?.email}</span>
                    )}
                  </td>
                </tr>
                <tr>
                  <th rowSpan={2}>주소</th>
                  <td colSpan={3}>
                    <div className='flex_row_center g-10px'>
                      {isEditMode ? (
                        <>
                          <span>
                            <input
                              type='text'
                              className='my_input w-88px'
                              {...register('zipcode')}
                              disabled
                            />
                          </span>
                          <TotalBtn
                            btnText='주소 찾기'
                            className='color1 h-36px'
                            onClick={openPostcode}
                          />
                          <input
                            type='text'
                            className='my_input'
                            value={watch('address')}
                            disabled
                          />
                        </>
                      ) : (
                        <>
                          <span>
                            {data?.zipcode ? data?.zipcode : '우편번호 없음'}
                          </span>
                          <TotalBtn
                            btnText='주소 찾기'
                            className='color1 h-36px'
                            disabled
                          />
                          <p>{data?.address ? data?.address : '주소 없음'}</p>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={3}>
                    {isEditMode ? (
                      <input
                        type='text'
                        className='my_input'
                        {...register('addressDetail')}
                      />
                    ) : (
                      <span>
                        {data?.addressDetail
                          ? data?.addressDetail
                          : '상세주소 없음'}
                      </span>
                    )}
                  </td>
                </tr>
                <tr>
                  <th>비고</th>
                  <td colSpan={3}>
                    {isEditMode ? (
                      <input
                        type='text'
                        className='my_input'
                        {...register('description')}
                      />
                    ) : (
                      <span>{data?.description}</span>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end g-8px'>
            {isEditMode ? (
              <>
                <TotalBtn
                  btnText='취소'
                  className='grey1'
                  onClick={handleEditToggle}
                />
                <TotalBtn
                  btnText='저장'
                  className='color1'
                  onClick={handleSubmit(onSubmit)}
                />
              </>
            ) : (
              <>
                {role === 1 && (
                  <>
                    {data?.status === '2' ? (
                      <TotalBtn
                        btnText='활성화'
                        className='color3 w-88px'
                        onClick={() => handleModifyStatus('1')}
                      />
                    ) : data?.status === '1' ? (
                      <TotalBtn
                        btnText='비활성화'
                        className='grey2 w-88px'
                        onClick={() => handleModifyStatus('2')}
                      />
                    ) : null}
                  </>
                )}
                {role === 2 && (
                  <TotalBtn
                    btnText='수정'
                    className='grey1'
                    onClick={handleEditToggle}
                  />
                )}
              </>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default Detail;
