import TotalBtnPublish from '../../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../../common/components/modal/CommonModalPublish';
import MoMaterialRequestPublish from '../MoMaterialRequestPublish';

const MoMaterialReqModalPublish2 = () => {
  return (
    <>
      {/* mo-3.자재요청-자재 요청 상세2 ~ 5 기존 web 모달과 동일 */}

      <BasicModalPublish
        modalTitle='확인'
        modalText={
          <>
            지급수량이 요청수량보다 적습니다.
            <br />
            나머지 수량 <span className='point'>2</span>(단위)은 구매요청으로
            처리할까요?
            <span className='t-mini mt-20px'>
              아니오 선택시 입력한 수량으로 완료처리 됩니다.
            </span>
          </>
        }
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='네'
      />

      <BasicModalPublish
        modalTitle='❗️신규 품목을 선택하셨습니다.'
        modalText={
          <>
            지급 대상 여부를 선택해야 합니다.
            <br />
            자재 data 페이지로 이동하시겠습니까?
          </>
        }
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='취소'
        TwoBtnsText2='이동'
      />

      <CommonModalPublish
        title='지급완료를 선택하였습니다.'
        modalClass='m_sm'
        children={
          <>
            <div className='my_textarea_wrap'>
              <textarea
                className='my_textarea mod'
                placeholder='코멘트를 입력해주세요.'
                style={{ minHeight: '180px' }}
              ></textarea>
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish btnText='변경하기' className='color1' />
          </div>
        }
      />

      <CommonModalPublish
        title='지급 수량을 입력해주세요.'
        modalClass='m_sm'
        children={
          <>
            <div className='input_group text mb-12px disabled'>
              <span className='left'>요청수량</span>
              <input type='text' className='my_input t-right' disabled />
              <span className='right'>(단위)</span>
            </div>
            <div className='input_group text'>
              <span className='left'>지급수량</span>
              <input type='text' className='my_input t-right' />
              <span className='right'>(단위)</span>
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish btnText='지급완료' className='color1' />
          </div>
        }
      />

      <MoMaterialRequestPublish />
    </>
  );
};

export default MoMaterialReqModalPublish2;
