import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { schoolInfo } from '../../../../common/state';
import { GetStatisticsGradeSearchApiForm } from '../../../../interface/statistics';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetStatisticsGradeSearchApiForm) => void;
}) => {
  const school = useAtomValue(schoolInfo);
  const { goToNavigation } = useGoToNavigation();
  const [activeTab, setActiveTab] = useState<string>('tab2');

  const { register, handleSubmit, control, setValue, watch } =
    useFormContext<GetStatisticsGradeSearchApiForm>();

  const schoolList = school?.mySchoolSubList?.map((item) => ({
    label:
      item === 'K'
        ? '유치원'
        : item === 'E'
          ? '초등학교'
          : item === 'M'
            ? '중학교'
            : item === 'H'
              ? '고등학교'
              : item === 'S'
                ? '특수학교'
                : '사업체',
    value: item,
  }));

  const aggregationBasis = watch('aggregationBasis');

  /** aggregationBasis 변화에 따라 gender / includeWorker 초기화 */
  useEffect(() => {
    // 조건 1: MONTH가 아닐 때 includeWorker 초기화
    if (aggregationBasis !== 'MONTH') {
      setValue('workerInclude', '');
      setValue('externalPersonIncluded', 'false');
    }

    // 조건 2: MONTH, CLASS 둘 다 아닐 때 gender 초기화
    if (aggregationBasis !== 'MONTH' && aggregationBasis !== 'CLASS') {
      setValue('genderFilter', '');
    }

    if (aggregationBasis === 'MONTH' || aggregationBasis === 'CLASS') {
      if (watch('genderFilter') === '') {
        setValue('genderFilter', '');
      }
    }

    if (aggregationBasis === 'MONTH') {
      setValue('workerInclude', 'INCLUDE');
    }

    if (!watch('externalStudentIncluded')) {
      setValue('externalStudentIncluded', 'false');
    }
  }, [aggregationBasis, setValue]);

  const handleNavigate = () => goToNavigation('search-total/tab-1', {}, false);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='tab_contents_wrap mb-15px'>
        <Tabs
          defaultActiveKey='tab2'
          className='my_main_tabs'
          activeKey={activeTab}
          onSelect={(key) => {
            if (key === 'tab1') {
              handleNavigate();
            }
          }}
        >
          <Tab eventKey='tab1' title='전체계통집계'></Tab>
          <Tab eventKey='tab2' title='학년, 반, 월 집계'>
            <section className='flex_row_center_wrap g-15px pt-5px'>
              <div className='filter_contents line'>
                <span className='filter_text'>대상</span>
                <SelectBox
                  control={control}
                  className='filter_select w-150px'
                  name='schoolSub'
                  list={schoolList || []}
                />
              </div>
              <div className='filter_contents line'>
                <span className='filter_text'>성별</span>
                <div className='radio_wrap'>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='genderY'
                      value={'true'}
                      {...register('genderIncluded')}
                    />
                    <label htmlFor='genderY'>사용</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='genderN'
                      value={'false'}
                      {...register('genderIncluded')}
                    />
                    <label htmlFor='genderN'>미사용</label>
                  </div>
                </div>
              </div>
              <div className='filter_contents line'>
                <span className='filter_text'>기준</span>
                <div className='radio_wrap'>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='aggregationBasisY'
                      value={'GRADE'}
                      {...register('aggregationBasis')}
                    />
                    <label htmlFor='aggregationBasisY'>학년별</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='aggregationBasisB'
                      value={'CLASS'}
                      {...register('aggregationBasis')}
                    />
                    <label htmlFor='aggregationBasisB'>반별</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='aggregationBasisM'
                      value={'MONTH'}
                      {...register('aggregationBasis')}
                    />
                    <label htmlFor='aggregationBasisM'>월별</label>
                  </div>
                </div>
              </div>
              {/* {watch('aggregationBasis') === 'MONTH' ||
              watch('aggregationBasis') === 'CLASS' ? (
                <div className='filter_contents line'>
                  <span className='filter_text mr-20px'>성별</span>
                  <div className='radio_wrap'>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='genderSelectAll'
                        value={'ALL'}
                        {...register('genderFilter')}
                      />
                      <label htmlFor='genderSelectAll'>전체</label>
                    </div>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='genderSelectMan'
                        value={'M'}
                        {...register('genderFilter')}
                      />
                      <label htmlFor='genderSelectMan'>남성</label>
                    </div>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='genderSelectWoman'
                        value={'F'}
                        {...register('genderFilter')}
                      />
                      <label htmlFor='genderSelectWoman'>여성</label>
                    </div>
                  </div>
                </div>
              ) : null} */}
              {watch('aggregationBasis') === 'MONTH' ? (
                <div className='filter_contents line'>
                  <span className='filter_text mr-20px'>교직원</span>
                  <div className='radio_wrap'>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='includeWorkerY'
                        value={'INCLUDE'}
                        {...register('workerInclude')}
                      />
                      <label htmlFor='includeWorkerY'>포함</label>
                    </div>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='includeWorkerN'
                        value={'EXCLUDE'}
                        {...register('workerInclude')}
                      />
                      <label htmlFor='includeWorkerN'>미포함</label>
                    </div>
                  </div>
                </div>
              ) : null}
              {watch('aggregationBasis') === 'GRADE' ||
              watch('aggregationBasis') === 'CLASS' ||
              watch('aggregationBasis') === 'MONTH' ? (
                <div className='filter_contents line'>
                  <span className='filter_text mr-20px'>외부학생</span>
                  <div className='radio_wrap'>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='externalStudentIncludedY'
                        value={'true'}
                        {...register('externalStudentIncluded')}
                      />
                      <label htmlFor='externalStudentIncludedY'>포함</label>
                    </div>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='externalStudentIncludedN'
                        value={'false'}
                        {...register('externalStudentIncluded')}
                      />
                      <label htmlFor='externalStudentIncludedN'>미포함</label>
                    </div>
                  </div>
                </div>
              ) : null}
              {watch('aggregationBasis') === 'MONTH' ? (
                <div className='filter_contents line'>
                  <span className='filter_text mr-20px'>기타외부인</span>
                  <div className='radio_wrap'>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='externalPersonIncludedY'
                        value={'true'}
                        {...register('externalPersonIncluded')}
                      />
                      <label htmlFor='externalPersonIncludedY'>포함</label>
                    </div>
                    <div className='radio_group'>
                      <input
                        type='radio'
                        id='externalPersonIncludedN'
                        value={'false'}
                        {...register('externalPersonIncluded')}
                      />
                      <label htmlFor='externalPersonIncludedN'>미포함</label>
                    </div>
                  </div>
                </div>
              ) : null}
              <div className='filter_contents'>
                <DynamicDatepicker />
                <TotalBtn
                  btnText='검색'
                  className='color2 w-70px filter_btn'
                  onClick={handleSubmit(onSubmit)}
                />
              </div>
            </section>
          </Tab>
        </Tabs>
      </section>
    </form>
  );
};

export default Filter;
