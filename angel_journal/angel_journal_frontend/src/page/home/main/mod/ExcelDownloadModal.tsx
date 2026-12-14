import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useEffect, useId } from 'react';
import { useForm } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { schoolInfo } from '../../../../common/state';
import { month, schoolTypeMap, semester } from '../../../../common/types';
import {
  defaultGetDiaryLogExcelApiForm,
  GetDiaryLogExcelApiForm,
} from '../../../../interface/diary';
import { useModal } from '../../../../common/hooks/useModal';
import { yearChanging } from '../../../../common/utils/yearChanging';
import { useGetMemberMainExcelOption } from '../../../../hooks/member/useGetMemberMainExcelOption';
import { usePatchMemberMainExcelOption } from '../../../../hooks/member/usePatchMemberMainExcelOption';

const currentYear = Number(yearChanging(dayjs().format('YYYY-MM-DD')));
const years = Array.from({ length: 5 }, (_, i) => {
  const year = currentYear - i;
  return { label: `${year}학년도`, value: year.toString() };
});
const semesterList = [
  { label: '1학기', value: '1' },
  { label: '2학기', value: '2' },
];

const ExcelDownloadModal = () => {
  const { handleModal } = useModal();
  const idPrefix = useId(); // ✅ 각 모달마다 고유한 id prefix 생성
  const school = useAtomValue(schoolInfo);

  const { watch, setValue, control, register, handleSubmit, reset, getValues } =
    useForm<GetDiaryLogExcelApiForm>({
      defaultValues: {
        ...defaultGetDiaryLogExcelApiForm,
      },
    });

  const periodType = watch('periodType');
  const periodValue = watch('periodValue');
  const approvalFinalYn = watch('approvalFinalYn');

  // 엑셀출력 옵션
  const { data: getMemberMainExcelOption } = useGetMemberMainExcelOption();
  useEffect(() => {
    if (getMemberMainExcelOption) {
      reset({
        ...getValues(),
        customYn:
          getMemberMainExcelOption?.personnel === 'CUSTOM'
            ? 'Y'
            : getMemberMainExcelOption?.personnel,
        entryTimeYn: getMemberMainExcelOption?.entryTimeYn,
        treaterYn: getMemberMainExcelOption?.treaterYn,
        workerYn: getMemberMainExcelOption?.workerYn,
        approvalCount: getMemberMainExcelOption?.approvalCount,
        approvalFirst: getMemberMainExcelOption?.approvalFirst,
        approvalSecond: getMemberMainExcelOption?.approvalSecond,
        approvalThird: getMemberMainExcelOption?.approvalThird,
      });
    }
  }, [getMemberMainExcelOption, reset]);

  // 엑셀출력 옵션 수정
  const { mutate: patchMemberMainExcelOption } =
    usePatchMemberMainExcelOption();

  const { mutate: getDiaryLogExcel } = useExcelDownload({
    apiName: 'getDiaryLogExcelApi',
    depth: 2,
    name: '보건일지',
  });

  // ✅ 전결 체크 시 approvalCount 비활성화
  const isApprovalDisabled = approvalFinalYn === 'Y';

  const approvalCount = watch('approvalCount');

  const schoolSubList = school?.mySchoolSubList || [];

  // ✅ 출력 대상 자동 선택 및 비활성화 처리
  useEffect(() => {
    if (school?.type === 'A') {
      const list = school?.mySchoolSubList || [];
      if (list.length === 1) {
        setValue('schoolSub', list[0]);
      } else if (list.length >= 2 && !watch('schoolSub')) {
        setValue('schoolSub', list[0]);
      }
    } else {
      const list = school?.mySchoolSubList || [];
      setValue('schoolSub', list[0]);
    }
  }, [school]);

  const getSchoolYear = (date: dayjs.Dayjs) => {
    const month = date.month() + 1;
    return month >= 3 ? date.year() : date.year() - 1;
  };

  const getCurrentSemester = (date: dayjs.Dayjs) => {
    const month = date.month() + 1;
    return month >= 3 && month <= 8 ? '1' : '2';
  };

  useEffect(() => {
    if (!periodType) return;

    const now = dayjs();
    const schoolYear = getSchoolYear(now);

    if (periodType === '월별') {
      const month = String(now.month() + 1).padStart(2, '0');
      setValue('periodValue', month);
      updateDates('월별', month);
      return;
    }

    if (periodType === '학기별') {
      const semester = getCurrentSemester(now);
      setValue('periodValue', semester);
      updateDates('학기별', semester);
      return;
    }

    if (periodType === '학년도') {
      setValue('periodValue', String(schoolYear));
      updateDates('학년도', String(schoolYear));
    }
  }, [periodType]);

  // ✅ periodValue가 변경될 때 날짜 갱신
  useEffect(() => {
    if (!periodType || !periodValue) return;
    updateDates(periodType, periodValue);
  }, [periodValue]);

  useEffect(() => {
    if (!approvalCount) return;

    if (approvalCount === '0') {
      setValue('approvalFinalYn', 'Y');
      return;
    }
    setValue('approvalFinalYn', 'N');
  }, [approvalCount]);

  // ✅ 날짜 계산 로직
  const updateDates = (type: string, value: string) => {
    // 학년도
    if (type === '학년도') {
      const selectedYear = Number(value); // ⭐ 선택한 학년도 사용
      const end = dayjs(`${selectedYear + 1}-02-01`).endOf('month');

      setValue('startDate', `${selectedYear}-03-01`);
      setValue('endDate', end.format('YYYY-MM-DD'));
      return;
    }

    const now = dayjs();
    const schoolYear = getSchoolYear(now);

    // 월별
    if (type === '월별') {
      const selectedMonth = Number(value);
      const currentMonth = now.month() + 1;
      const currentYear = now.year();
      const year = selectedMonth > currentMonth ? currentYear - 1 : currentYear;

      const start = dayjs(`${year}-${selectedMonth}-01`);
      const end = start.endOf('month');

      setValue('startDate', start.format('YYYY-MM-DD'));
      setValue('endDate', end.format('YYYY-MM-DD'));
      return;
    }

    // 학기별
    if (type === '학기별') {
      if (value === '1') {
        setValue('startDate', `${schoolYear}-03-01`);
        setValue('endDate', `${schoolYear}-08-31`);
      } else {
        const end = dayjs(`${schoolYear + 1}-02-01`).endOf('month');
        setValue('startDate', `${schoolYear}-09-01`);
        setValue('endDate', end.format('YYYY-MM-DD'));
      }
    }
  };

  const patchMemberMainExcelOptionFunc = (data: GetDiaryLogExcelApiForm) =>
    patchMemberMainExcelOption({
      personnel: data.customYn === 'Y' ? 'CUSTOM' : data.customYn,
      entryTimeYn: data.entryTimeYn,
      treaterYn: data.treaterYn,
      workerYn: data.workerYn,
      approvalCount: data.approvalCount,
      approvalFirst: data?.approvalFirst || '',
      approvalSecond: data?.approvalSecond || '',
      approvalThird: data?.approvalThird || '',
    });

  const onSubmit = (data: GetDiaryLogExcelApiForm) => {
    // 결재란 입력 정보 체크
    // if (data.approvalFinalYn !== '0') {
    //   if (
    //     (data.approvalCount === '1' && !data.approvalFirst) ||
    //     (data.approvalCount === '2' &&
    //       !data.approvalFirst &&
    //       !data.approvalSecond) ||
    //     (data.approvalCount === '3' &&
    //       !data.approvalFirst &&
    //       !data.approvalSecond &&
    //       !data.approvalThird)
    //   ) {
    //     handleModal({
    //       isOpen: true,
    //       contents: '결재자 정보를 입력해주세요.',
    //       type: 'alert',
    //       depth: 2,
    //     });
    //     return;
    //   }
    // }

    patchMemberMainExcelOptionFunc(data);

    getDiaryLogExcel({
      ...data,
      customYn: data.customYn === 'Y' ? 'Y' : 'N',
      printCount: data.customYn === 'Y' ? null : data.customYn,
      schoolOid: Number(school?.oid),
    });
  };

  useEffect(() => {
    return () => patchMemberMainExcelOptionFunc(getValues());
  }, []);

  return (
    <>
      <div className='modal_body'>
        {school?.type === 'A' && (
          <div className='input_group'>
            <span>출력 대상</span>
            <SelectBox
              control={control}
              name={'schoolSub'}
              className='w-150px'
              list={(school?.mySchoolSubList || []).map((code: string) => ({
                label: schoolTypeMap[code] || '알수없음',
                value: code,
              }))}
              disabled={schoolSubList.length === 1} // ✅ 옵션이 1개면 비활성화
            />
          </div>
        )}
        <div className='flex_row'>
          <div className='input_group w-fit'>
            <span>기간</span>
            <div className='flex_row'>
              <SelectBox
                control={control}
                name={'periodType'}
                className='w-120px mr-10px'
                list={[
                  { label: '월별', value: '월별' },
                  { label: '학기별', value: '학기별' },
                  { label: '학년도', value: '학년도' },
                ]}
              />
              <SelectBox
                control={control}
                name={'periodValue'}
                list={
                  watch('periodType') === '월별'
                    ? month
                    : watch('periodType') === '학기별'
                      ? semesterList
                      : years
                }
                className='w-140px'
              />
            </div>
          </div>
          <div className='input_group me-10px'>
            <span>날짜</span>
            <div className='flex_row_center'>
              <div className='flex_row'>
                <div className='input_date_group'>
                  <span className='date_icon' />
                  <SingleDatepicker
                    className='my_input w-150px h-44px custom-input-form'
                    placeholder='날짜 선택'
                    value={watch('startDate')}
                    onChange={(date) => {
                      const nextStartDate = date
                        ? dayjs(date).format('YYYY-MM-DD')
                        : '';
                      const currentEndDate = watch('endDate');

                      if (
                        currentEndDate &&
                        dayjs(nextStartDate).isAfter(dayjs(currentEndDate))
                      ) {
                        setValue('startDate', nextStartDate);
                        setValue('endDate', nextStartDate);
                        return;
                      }

                      setValue('startDate', nextStartDate);
                    }}
                  />
                </div>
              </div>
              <span className='my-5px'>-</span>
              <div className='flex_row'>
                <div className='input_date_group'>
                  <span className='date_icon' />
                  <SingleDatepicker
                    className='my_input w-150px h-44px custom-input-form'
                    placeholder='날짜 선택'
                    value={watch('endDate')}
                    onChange={(date) => {
                      const nextEndDate = date
                        ? dayjs(date).format('YYYY-MM-DD')
                        : '';
                      const currentStartDate = watch('startDate');

                      if (
                        currentStartDate &&
                        dayjs(nextEndDate).isBefore(dayjs(currentStartDate))
                      ) {
                        setValue('endDate', nextEndDate);
                        setValue('startDate', nextEndDate);
                        return;
                      }

                      setValue('endDate', nextEndDate);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='flex_row'>
          <div className='input_group'>
            <span>출력 속성</span>
            <div className='flex_row_center'>
              <SelectBox
                className='mr-10px'
                control={control}
                name={'customYn'}
                list={[
                  {
                    label: '인원 맞춤 출력',
                    value: 'Y',
                  },
                  // {
                  //   label: '인원 맞춤 미출력',
                  //   value: 'N',
                  // },
                  {
                    label: '60명',
                    value: '60',
                  },
                  {
                    label: '30명',
                    value: '30',
                  },
                  {
                    label: '20명',
                    value: '20',
                  },
                ]}
              />
              <SelectBox
                className=''
                control={control}
                name={'entryTimeYn'}
                list={[
                  {
                    label: '입실시간 표시',
                    value: 'Y',
                  },
                  {
                    label: '입실시간 미표시',
                    value: 'N',
                  },
                ]}
              />
              <div className='checkbox_wrap mt-0px me-15px'>
                <div className='checkbox_group '>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id={`${idPrefix}-treater`}
                    checked={watch('treaterYn') === 'Y' ? true : false}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setValue('treaterYn', 'Y');
                      } else {
                        setValue('treaterYn', 'N');
                      }
                    }}
                  />
                  <label
                    htmlFor={`${idPrefix}-treater`}
                    className='login_label'
                  >
                    처치자 표시
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id={`${idPrefix}-worker`}
                    checked={watch('workerYn') === 'Y' ? true : false}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setValue('workerYn', 'Y');
                      } else {
                        setValue('workerYn', 'N');
                      }
                    }}
                  />
                  <label htmlFor={`${idPrefix}-worker`} className='login_label'>
                    교직원 포함
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='input_group'>
          {/* <span>결재</span> */}
          <div className='flex_row'>
            <SelectBox
              control={control}
              name={'approvalCount'}
              list={[
                { label: '결재란 없음', value: '0' },
                { label: '2칸', value: '2' },
                { label: '3칸', value: '3' },
              ]}
              className='w-150px mr-10px'
              // disabled={isApprovalDisabled} // ✅ 전결 시 비활성화
            />
            {watch('approvalCount') === '1' && (
              <input
                type='text'
                className='my_input w-150px h-44px mr-10px'
                {...register('approvalFirst')}
              />
            )}
            {watch('approvalCount') === '2' && (
              <>
                <input
                  type='text'
                  className='my_input w-150px h-44px mr-10px'
                  {...register('approvalFirst')}
                />
                <input
                  type='text'
                  className='my_input w-150px h-44px mr-10px'
                  {...register('approvalSecond')}
                />
              </>
            )}
            {watch('approvalCount') === '3' && (
              <>
                <input
                  type='text'
                  className='my_input w-150px h-44px mr-10px'
                  {...register('approvalFirst')}
                />
                <input
                  type='text'
                  className='my_input w-150px h-44px mr-10px'
                  {...register('approvalSecond')}
                />
                <input
                  type='text'
                  className='my_input w-150px h-44px mr-10px'
                  {...register('approvalThird')}
                />
              </>
            )}
          </div>

          {/* 전결 체크 */}
          <div className='checkbox_group mt-18px'>
            <input
              type='checkbox'
              className='my_checkbox'
              id={`${idPrefix}-final`}
              checked={watch('approvalFinalYn') === 'Y' ? true : false}
              onChange={(e) => {
                if (e.target.checked) {
                  setValue('approvalFinalYn', 'Y');
                  setValue('approvalCount', '0');
                } else {
                  setValue('approvalFinalYn', 'N');
                  setValue('approvalCount', '0');
                }
              }}
            />
            <label htmlFor={`${idPrefix}-final`} className='login_label'>
              전결
            </label>
          </div>
        </div>
      </div>

      <div className='modal_footer'>
        <div className='flex_row_between'>
          <div className='guide_text_wrap mb-28px'>
            <div className='guide_icon'></div>
            <p>
              1. 결재 기안 서류로 사용할 수 있습니다.
              <br />
              2. 학교 상황에 맞게 옵션을 설정하여 엑셀 파일로 다운 받을 수
              있습니다.
            </p>
          </div>
          <TotalBtn
            btnText='엑셀 다운로드'
            className='excel w-123px h-46px'
            onClick={handleSubmit(onSubmit)}
          />
        </div>
      </div>
    </>
  );
};

export default ExcelDownloadModal;
