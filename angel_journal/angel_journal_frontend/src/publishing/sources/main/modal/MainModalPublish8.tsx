import React, { useRef, useState } from 'react';
import MainPublish1 from '../MainPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';

const MainModalPublish8 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='486px'
      >
        <ModalHeader title='구강치아' onClose={handleCloseModal} className='' />

        <div className='modal_body'>
          <div className='tooth_contents_wrap'>
            <button className='selected_btn color1'>선택 완료</button>
            <button className='selected_btn color1'>선택 완료 </button>
            <div className='part_title_wrap'>
              <span className='top_tooth'>상악</span>
              <span className='bottom_tooth'>하악</span>
            </div>
            <div className='tooth_sec'>
              <div className='part_name_wrap'>
                <span className='t-n1'>앞니</span>
                <span className='t-n2'>송곳니</span>
                <span className='t-n3'>제1 작은어금니</span>
                <span className='t-n4'>제2 작은어금니</span>
                <span className='t-n5'>제1 큰어금니</span>
                <span className='t-n6'>제2 큰어금니</span>
                <span className='t-n7'>
                  사랑니
                  <br />
                  [제3대구치]
                </span>
                <span className='t-n8'>제2대구치</span>
                <span className='t-n9 active'>제1대구치</span>
                <span className='t-n10'>제2소구치</span>
                <span className='t-n11'>제1소구치</span>
                <span className='t-n12'>견치</span>
                <span className='t-n13'>측절치</span>
              </div>
              {/* 상악 - button 클래스의 숫자 = 치아 이미지 숫자 */}
              <button className='tooth_selected_btn t-t18'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t17'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t16'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t15'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t14'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t13'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t12'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t11'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t21'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t22'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t23'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t24'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t25'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t26'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t27'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-t28'>
                <div className='circle' />
              </button>

              {/* 하악 */}
              <button className='tooth_selected_btn t-b48'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b47'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b46'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b45'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b44'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b43'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b42'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b41'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b31'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b32'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b33'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b34'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b35'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b36 active'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b37'>
                <div className='circle' />
              </button>
              <button className='tooth_selected_btn t-b38'>
                <div className='circle' />
              </button>
            </div>
          </div>
        </div>
      </ReusableModalPublish>
      <MainPublish1 />
    </>
  );
};

export default MainModalPublish8;
