import { Tab, Tabs } from 'react-bootstrap';
import { DynamicDatepicker } from '../../../../common/components/datepicker/DynamicDatepicker';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import SelectBox from '../../../../common/components/basic/SelectBox';
import { useState } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { schoolInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { useFormContext } from 'react-hook-form';
import { GetStatisticsAllSearchApiForm } from '../../../../interface/statistics';

const Filter = ({
  onSubmit,
}: {
  onSubmit: (data: GetStatisticsAllSearchApiForm) => void;
}) => {
  const school = useAtomValue(schoolInfo);
  const { goToNavigation } = useGoToNavigation();
  const [activeTab, setActiveTab] = useState('tab1');

  const { register, handleSubmit, control } =
    useFormContext<GetStatisticsAllSearchApiForm>();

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

  const handleNavigate = () => goToNavigation('search-total/tab-2', {}, false);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='tab_contents_wrap mb-15px'>
        <Tabs
          defaultActiveKey='tab1'
          className='my_main_tabs'
          activeKey={activeTab}
          onSelect={(key) => {
            if (key === 'tab2') {
              handleNavigate();
            }
          }}
        >
          <Tab eventKey='tab1' title='전체계통집계'>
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
                <span className='filter_text'>교직원</span>
                <div className='radio_wrap'>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='workerY'
                      value={'true'}
                      {...register('workerIncluded')}
                    />
                    <label htmlFor='workerY'>포함</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='workerN'
                      value={'false'}
                      {...register('workerIncluded')}
                    />
                    <label htmlFor='workerN'>미포함</label>
                  </div>
                </div>
              </div>
              <div className='filter_contents line'>
                <span className='filter_text'>외부학생</span>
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
              <div className='filter_contents line'>
                <span className='filter_text'>기타외부인</span>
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
              <div className='filter_contents'>
                <DynamicDatepicker
                  format='month'
                  startDateName='startYearMonth'
                  endDateName='endYearMonth'
                />
                <TotalBtn
                  btnText='검색'
                  className='color2 w-70px filter_btn'
                  type='submit'
                  onClick={handleSubmit(onSubmit)}
                />
              </div>
            </section>
          </Tab>
          <Tab eventKey='tab2' title='학년도, 반, 월 집계'></Tab>
        </Tabs>
      </section>
    </form>
  );
};

export default Filter;
