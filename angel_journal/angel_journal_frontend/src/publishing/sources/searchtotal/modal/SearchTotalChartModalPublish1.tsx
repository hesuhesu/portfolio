import React, { useState } from 'react';
import SearchTotalPublish1 from '../SearchTotalPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import { Tab, Tabs } from 'react-bootstrap';
import SelectBoxPublish from '../../../common/components/selectbox/SelectBoxPublish';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import ModalPieChartPublish from '../../../common/components/chart/ModalPieChartPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import ModalBarChartPublish from '../../../common/components/chart/ModalBarChartPublish';
import ModalLineChartPublish from '../../../common/components/chart/ModalLineChartPublish';

const SearchTotalChartModalPublish1 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('tab1');

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='fit-content'
        // width='1500px'
      >
        <ModalHeader
          title='원형 그래프'
          // title={
          //   <>
          //     건강관리 및 상담카드 상세보기
          //     <div className='modal_num'>
          //       <span>NO:</span>
          //     </div>
          //   </>
          // }
          onClose={handleCloseModal}
        />

        <div className='modal_body'>
          <div
            className={` ${activeTab !== 'tab1' ? 'flex_row_between_center_wrap' : ''}`}
          >
            <Tabs
              defaultActiveKey='tab1'
              className='my_mini_tabs mb-20px max-338'
              activeKey={activeTab}
              onSelect={(tabKey) => setActiveTab(tabKey || 'tab1')}
            >
              <Tab eventKey='tab1' title='원형 그래프'></Tab>
              <Tab eventKey='tab2' title='막대 그래프'></Tab>
              <Tab eventKey='tab3' title='꺾은선 그래프'></Tab>
            </Tabs>

            <div className='flex_row_center g-15px mb-15px'>
              <div className='filter_contents line'>
                <span className='filter_text mr-20px'>기간</span>
                <div className='input_btn_group g-8px'>
                  <div className='flex_row'>
                    <div className='input_date_group'>
                      <span className='date_icon' />
                      <SingleDatepicker
                        className='my_input w-150px h-44px custom-input-form'
                        placeholder='날짜 선택'
                        // value={form.watch('startDate')}
                        // onChange={(date) => form.setValue('startDate', date)}
                      />
                    </div>
                  </div>
                  <span className=''>-</span>
                  <div className='flex_row'>
                    <div className='input_date_group'>
                      <span className='date_icon' />
                      <SingleDatepicker
                        className='my_input w-150px h-44px custom-input-form'
                        placeholder='날짜 선택'
                        // value={form.watch('endDate')}
                        // onChange={(date) => form.setValue('endDate', date)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className='filter_contents'>
                <span className='filter_text  mr-20px'>계통</span>
                <SelectBoxPublish className='filter_select w-120px' />
              </div>
            </div>
          </div>

          {/* 탭별 컨텐츠 */}
          {activeTab === 'tab1' && (
            <div className='modal_chart_wrap mb-20px type1'>
              <ModalPieChartPublish />
            </div>
          )}

          {activeTab === 'tab2' && (
            <div className='modal_chart_wrap mb-20px type2'>
              <ModalBarChartPublish />
            </div>
          )}

          {activeTab === 'tab3' && (
            <div className='modal_chart_wrap mb-20px type3'>
              <ModalLineChartPublish />
            </div>
          )}

          <div className='flex_end'>
            <TotalBtnPublish btnText='종료' className='line w-92px h-46px' />
          </div>
        </div>
      </ReusableModalPublish>
      <SearchTotalPublish1 />
    </>
  );
};

export default SearchTotalChartModalPublish1;
