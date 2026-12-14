import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useForm } from 'react-hook-form';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { jwtInfo, schoolInfo } from '../../../../common/state';
import { useGetMedicineRequest } from '../../../../hooks/medicine/useGetMedicineRequest';
import { usePostMedicineRequest } from '../../../../hooks/medicine/usePostMedicineRequest';
import {
  defaultPostMedicineRequestApiForm,
  GetMedicineRequestForm,
  PostMedicineRequestApiForm,
} from '../../../../interface/medicine';

const MedicineRegisterRequestDetail = () => {
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);
  const { data: getMedicineRequest } = useGetMedicineRequest(
    {
      schoolOid: school?.oid ?? null,
      limit: 10000,
      pageNo: 1,
    },
    '의약품 등록 요청',
  );
  const { mutate: postMedicineRequest } = usePostMedicineRequest();

  const form = useForm<PostMedicineRequestApiForm>({
    defaultValues: {
      ...defaultPostMedicineRequestApiForm,
      memberOid: jwt?.['1004IlgUserOid'],
    },
  });

  const onSubmit = (data: PostMedicineRequestApiForm) => {
    postMedicineRequest(data, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000' && res?.status === 200) {
          form.reset();
          return;
        }
      },
    });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className='modal_body'>
        <div className='flex_row g-15px'>
          <div className='input_group w-fit flex_col'>
            <span>약품명</span>
            <input
              type='text'
              className='my_input h-44px w-400px'
              {...form.register('name')}
            />
          </div>
          <div className='input_group w-fit flex_col'>
            <span>제조사</span>
            <input
              type='text'
              className='my_input h-44px w-214px'
              {...form.register('company')}
            />
          </div>
          <div className='input_group w-fit flex_col'>
            <span>포장단위(규격)</span>
            <input
              type='text'
              className='my_input h-44px w-155px'
              {...form.register('packageUnit')}
            />
          </div>
        </div>
        <div className='flex_row'>
          <div className='input_group mb-0px'>
            <span>확인한 사이트 또는 약국명</span>
            <div className='flex_row_between g-8px'>
              <input
                type='text'
                className='my_input h-44px'
                {...form.register('link')}
              />
              <TotalBtn
                btnText='등록 요청'
                className='color1 w-92px h-44px'
                onClick={form.handleSubmit(onSubmit)}
              />
            </div>
          </div>
        </div>
        <hr className='line' />
        <h3 className='title mb-20px f-18px'>
          의약품 등록 이력
          <div className='result_count'>
            <span className='point'>{getMedicineRequest?.length ?? 0}</span>건
          </div>
        </h3>
        <div className='my_table_wrap popup_table'>
          <table className='my_table basic_table pd-0'>
            <colgroup>
              <col style={{ width: '50px' }} />
              <col style={{ width: '120px' }} />
              <col />
              <col style={{ width: '100px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '60px' }} />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>제조사</th>
                <th>약품명</th>
                <th>요청날짜</th>
                <th>요청자</th>
                <th>요청한 학교명</th>
                <th>진행사항</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              {getMedicineRequest?.length > 0 ? (
                getMedicineRequest.map(
                  (item: GetMedicineRequestForm, index: number) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{item.company}</td>
                      <td>{item.name}</td>
                      <td>{dayjs(item.registDt).format('YYYY.MM.DD')}</td>
                      <td>
                        <div className='flex_center m-auto'>
                          {item.memberName}
                          <a href='' target='_blank' className='link_icon'></a>
                        </div>
                      </td>
                      <td>{item.schoolName}</td>
                      <td
                        className={
                          item.state === 3
                            ? 't-red'
                            : item.state === 0
                              ? 't-green'
                              : item.state === 1
                                ? 't-blue'
                                : ''
                        }
                      >
                        {item.state === 3
                          ? '반려'
                          : item.state === 0
                            ? '접수'
                            : item.state === 1
                              ? '확인중'
                              : '등록완료'}
                      </td>
                      <td className='t-left pe-14px'>{item.note}</td>
                    </tr>
                  ),
                )
              ) : (
                <EmptyTr colSpan={8} />
              )}
            </tbody>
          </table>
        </div>
      </div>
    </form>
  );
};

export default MedicineRegisterRequestDetail;
