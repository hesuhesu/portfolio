import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useInView } from 'react-intersection-observer';
import TotalBtn from '../../../common/components/basic/TotalBtn';
import { useModal } from '../../../common/hooks/useModal';
import { useGetAuthOriginRequireCheck } from '../../../hooks/auth/useGetAuthOriginRequireCheck';
import { useGetSchoolSearch } from '../../../hooks/school/useGetSchoolSearch';
import { usePostSchoolSelect } from '../../../hooks/school/usePostSchoolSelect';
import {
  defaultGetSchoolSearchApiForm,
  GetSchoolSearchApiForm,
  GetSchoolSearchForm,
} from '../../../interface/school';

const FindSchoolModal = ({
  select,
  schoolName,
  setValue,
  id = '',
  password = '',
}: {
  select: (school: any, flag?: string) => void;
  schoolName: string;
  setValue: any;
  id?: string;
  password?: string;
}) => {
  const { handleModal } = useModal();
  const { register, handleSubmit } = useForm<GetSchoolSearchApiForm>({
    defaultValues: {
      ...defaultGetSchoolSearchApiForm,
      keyword: schoolName,
    },
  });

  // ✅ 검색 파라미터 / 페이지 / 데이터 관리
  const [searchParams, setSearchParams] = useState<GetSchoolSearchApiForm>({
    ...defaultGetSchoolSearchApiForm,
    keyword: schoolName,
  });
  const [page, setPage] = useState(1);
  const [schoolList, setSchoolList] = useState<GetSchoolSearchForm[]>([]);
  const [isLastPage, setIsLastPage] = useState(false);
  const [selectedOid, setSelectedOid] = useState<GetSchoolSearchForm | null>(
    null,
  );

  // ✅ API 호출
  const { data: getSchoolSearch, isFetching } = useGetSchoolSearch({
    ...searchParams,
    pageNo: page,
  });
  // 학교 선택 관련 처리
  const { mutate: postSchoolSelect } = usePostSchoolSelect(setValue);
  // 인증 모드일 때
  const { mutate: getAuthOriginRequireCheck } = useGetAuthOriginRequireCheck();

  // ✅ IntersectionObserver 감지 ref
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  // ✅ 데이터 병합 + 중복 제거
  useEffect(() => {
    if (!getSchoolSearch) return;

    setSchoolList((prev) => {
      const merged =
        page === 1 ? getSchoolSearch : [...prev, ...getSchoolSearch];
      const unique = merged.filter(
        (item: any, index: any, self: any) =>
          index === self.findIndex((t: any) => t.oid === item.oid),
      );
      return unique;
    });

    // ✅ 마지막 페이지 감지
    if (getSchoolSearch.length === 0) setIsLastPage(true);
  }, [getSchoolSearch]);

  // ✅ 검색 시 초기화
  const onSubmit = (data: GetSchoolSearchApiForm) => {
    setIsLastPage(false);
    setPage(1);
    setSchoolList([]);
    setSearchParams(data);
  };

  // ✅ 스크롤 감지되면 다음 페이지 자동 로드
  useEffect(() => {
    if (inView && !isFetching && !isLastPage) {
      setPage((prev) => prev + 1);
    }
  }, [inView, isFetching, isLastPage]);

  const handleSelectRow = (item: GetSchoolSearchForm) => {
    setSelectedOid(item);
  };

  const handleSelectSchool = () => {
    if (!selectedOid) {
      handleModal({
        isOpen: true,
        contents: '학교를 선택해주세요.',
        type: 'alert',
        depth: 2,
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '현재 근무 중인 학교가 맞나요?',
      contents: `1) ${selectedOid?.schoolName}\n2) ${selectedOid?.addr1}`,
      type: 'select',
      bodyClassName: 'text-left w-320px ft-18px',
      btnText: '맞아요!',
      btnText2: '학교 변경하기',
      width: '400px',
      depth: 2,
      callback: () => {
        if (id !== '' && password !== '') {
          getAuthOriginRequireCheck(selectedOid?.oid, {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                // 선택한 학교의 사업자번호가 없으면, 서버로 별도 처리 요청
                // if (!selectedOid?.businessNum) {
                //   postSchoolSelect(
                //     {
                //       schoolOid: selectedOid?.oid,
                //     },
                //     {
                //       onSuccess: (res2) => {
                //         if (
                //           String(res2?.data?.code) === '0000' &&
                //           res2?.status === 200
                //         ) {
                //           select(
                //             {
                //               ...selectedOid,
                //               businessNum: res?.data?.result?.businessNum,
                //             },
                //             res?.data?.result?.isRequire,
                //           );
                //           setValue(
                //             'businessNumber',
                //             res2?.data?.result?.businessNum,
                //           );
                //           return;
                //         }
                //       },
                //     },
                //   );
                //   return;
                // }
                select(selectedOid, res?.data?.result?.isRequire);
              }
            },
          });
          return;
        }

        // 선택한 학교의 사업자번호가 없으면, 서버로 별도 처리 요청
        // if (!selectedOid?.businessNum) {
        //   postSchoolSelect(
        //     {
        //       schoolOid: selectedOid?.oid,
        //     },
        //     {
        //       onSuccess: (res) => {
        //         if (String(res?.data?.code) === '0000' && res?.status === 200) {
        //           select({
        //             ...selectedOid,
        //             businessNum: res?.data?.result?.businessNum,
        //           });
        //           setValue('businessNumber', res?.data?.result?.businessNum);
        //         }
        //       },
        //     },
        //   );
        //   return;
        // }
        select(selectedOid);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='modal_body'>
        <div className='input_row_wrap'>
          <span>학교명</span>
          <div className='input_btn_group'>
            <input
              type='text'
              className='my_input'
              placeholder='학교명을 검색해주세요.'
              {...register('keyword')}
            />
            <button type='submit' className='input_btn color2 h-46px'>
              검색
            </button>
          </div>
        </div>

        <div
          className='my_table_wrap popup_table mb-25px'
          style={{ maxHeight: 300, overflowY: 'auto' }}
        >
          <table className='my_table basic_table'>
            <colgroup>
              <col style={{ width: '35.14%' }} />
              <col style={{ width: '64.86%' }} />
            </colgroup>
            <thead>
              <tr>
                <th>학교명</th>
                <th>주소</th>
              </tr>
            </thead>
            <tbody>
              {schoolList.map((item) => (
                <tr
                  key={item.oid}
                  className={`pointer ${
                    selectedOid?.oid === item.oid ? 'bg-grey' : ''
                  }`}
                  onClick={() => handleSelectRow(item)}
                >
                  <td>{item.schoolName || '-'}</td>
                  <td className='t-left pe-14px'>
                    {item.addr1 + ' ' + item.addr2}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* ✅ 감지용 요소 (보이지 않아도 됨) */}
          {!isLastPage && <div ref={ref} style={{ height: 1 }} />}

          {isFetching && (
            <div className='text-center py-2 text-gray'>불러오는 중...</div>
          )}
          {isLastPage && (
            <div className='text-center py-2 text-gray mt-5px font-bold'>
              모든 결과를 불러왔습니다.
            </div>
          )}
        </div>

        <div className='flex_end'>
          <TotalBtn
            btnText='선택'
            className='color1 w-92px h-44px'
            onClick={handleSelectSchool}
          />
        </div>
      </div>
    </form>
  );
};

export default FindSchoolModal;
