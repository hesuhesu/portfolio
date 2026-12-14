import ModalBtnPublish from '../../../../common/components/button/ModalBtnPublish';
import TotalBtnPublish from '../../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../../common/components/modal/CommonModalPublish';
import MoPurchaseRequestPublish from '../MoPurchaseRequestPublish';

const MoPurchaseReqModalPublish4 = () => {
  return (
    <>
      {/* mo-3.구매요청-지급요청 */}
      <CommonModalPublish
        title='자재 구매요청'
        modalClass='m_sm'
        children={
          <>
            <div className='flex_row_between_center mb-2px'>
              <h3 className='title '>
                담은 요청 자재
                <span className='point'>12</span>건
              </h3>
              <TotalBtnPublish btnText='추가' className='color3' />
            </div>
            <ul className='my_list_wrap uld mb-16px'>
              {Array.from({ length: 12 }, (_, i) => (
                <li>
                  <div className='li_top_contents'>
                    <p className='flex_row_center'>
                      <span>예시 품목1</span>
                    </p>
                    <p className='flex_row_center_wrap'>
                      <span>50,000</span>
                      <span>
                        <div className='input_group text w-120px'>
                          <input type='text' className='my_input text2' />
                          <span className='right'>(단위)</span>
                        </div>
                      </span>
                      <span>
                        <TotalBtnPublish btnText='삭제' className='red' />
                      </span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className='my_textarea_wrap mb-4px'>
              <textarea
                className='my_textarea'
                style={{ minHeight: '134px' }}
                placeholder='사용처나 도착지 등 기타메모를 
남겨주세요.'
              ></textarea>
            </div>
          </>
        }
        footer={<ModalBtnPublish btnText='요청하기' className='color1' />}
      />

      <MoPurchaseRequestPublish />
    </>
  );
};

export default MoPurchaseReqModalPublish4;
