import dayjs from 'dayjs';
import { useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { useDaumPostcode } from '../../../../../common/hooks/useDaumPostCode';
import { useModal } from '../../../../../common/hooks/useModal';
import { useRole } from '../../../../../common/hooks/useRole';
import { siteInfo, siteListInfo } from '../../../../../common/state';
import { useDeleteSiteId } from '../../../../../hooks/site/useDeleteSiteId';
import { useGetSiteId } from '../../../../../hooks/site/useGetSiteId';
import { usePutSiteId } from '../../../../../hooks/site/usePutSiteId';
import {
  defaultPutSiteIdApiForm,
  GetSiteIdForm,
  PutSiteIdApiForm,
} from '../../../../../interface/site';
import { formatNumberComma } from '../../../../../common/utils/formatNumberComma';

const List = () => {
  const setSite = useSetAtom(siteInfo);
  const setSiteList = useSetAtom(siteListInfo);
  const { id } = useParams<{ id: string }>();

  const { role } = useRole();

  const { handleModal } = useModal();

  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  const { register, handleSubmit, reset, control, watch } =
    useForm<PutSiteIdApiForm>({
      defaultValues: defaultPutSiteIdApiForm,
    });

  const openPostcode = useDaumPostcode({
    control,
    fieldMap: {
      postCode: 'zipcode', // 원하는 폼 이름
      address: 'address', // 원하는 폼 이름
    },
  });

  const { data: getSiteId } = useGetSiteId(Number(id));
  const { mutate: putSiteId } = usePutSiteId();
  const { mutate: deleteSiteId } = useDeleteSiteId();

  const data = getSiteId as GetSiteIdForm;

  useEffect(() => {
    if (!getSiteId) return;
    reset({ ...getSiteId, id: getSiteId?.siteId });
  }, [getSiteId]);

  const handleEditToggle = () => {
    setIsEditMode(!isEditMode);
  };

  const handleModifyStatus = (gubun: string) => {
    handleModal({
      isOpen: true,
      contents:
        gubun === '1' ? '활성화 하시겠습니까?' : '비활성화 하시겠습니까?',
      type: 'select',
      callback: () => {
        deleteSiteId(
          { id: Number(id), status: gubun },
          {
            onSuccess: (res) => {
              if (
                String(res?.data?.code) === '0000' &&
                res?.status === 200 &&
                gubun === '2'
              ) {
                setSite(null);
                setSiteList([]);
              }
            },
          },
        );
      },
    });
  };

  const onSubmit = (formData: PutSiteIdApiForm) => {
    if (!formData?.siteName.trim()) {
      handleModal({
        isOpen: true,
        contents: '현장명을 입력해주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    putSiteId(formData, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000' && res?.status === 200) {
          setIsEditMode(false);
        }
      },
    });
  };

  return (
    <>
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
                  현장명<span className='required'>*</span>
                </th>
                <td>
                  {isEditMode ? (
                    <input
                      type='text'
                      className='my_input'
                      {...register('siteName')}
                    />
                  ) : (
                    <span>{data?.siteName}</span>
                  )}
                </td>
                <th>상태</th>
                <td>
                  {data?.status === '1' ? (
                    <span className='status m-0 a'>활성</span>
                  ) : data?.status === '2' ? (
                    <span className='status m-0 b'>비활성</span>
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
              <tr>
                <th>현장코드</th>
                <td>
                  {/* {isEditMode ? (
                    <input
                      type='text'
                      className='my_input'
                      {...register('siteCode')}
                    />
                  ) : (
                    <span>{data?.siteCode}</span>
                  )} */}
                  <span>{data?.siteCode}</span>
                </td>
                <th>등록일</th>
                <td>
                  {data?.createdAt
                    ? dayjs(data?.createdAt).format('YYYY.MM.DD')
                    : '-'}
                </td>
              </tr>
              <tr>
                <th>
                  {/* 대표 관리자<span className='required'>*</span> */}
                  대표 관리자
                </th>
                <td colSpan={3}>
                  <span>
                    {data?.managers
                      ? data.managers +
                        `${data.lv3UserCount > 1 ? ` 외 ${formatNumberComma(data.lv3UserCount - 1)}명` : ''}`
                      : '-'}
                  </span>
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
                            value={watch('zipcode')}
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
                          disabled={true}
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
            (role === 2 || role === 3) && (
              <>
                {role === 2 && (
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
                <TotalBtn
                  btnText='수정'
                  className='grey1'
                  onClick={handleEditToggle}
                />
              </>
            )
          )}
        </div>
      </section>
    </>
  );
};

export default List;
