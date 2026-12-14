import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import PurchaseRequestPublish from '../PurchaseRequestPublish';

const PurchaseRequestModalPublish3 = () => {
  return (
    <>
      {/* 구매요청 - 구매요청(자재요청과 동일, 문구만 변경) */}
      <CommonModalPublish
        title='자재 구매요청'
        modalClass='m_lg'
        children={
          <>
            <div className='flex_row_between_center  mb-15px'>
              <h3 className='title'>
                담은 요청 자재<span className='point'>12</span>건
              </h3>
              <TotalBtnPublish btnText='추가' className='color3 h-36px ' />
            </div>
            <div className='table_wrap mb-20px' style={{ maxHeight: '300px' }}>
              <table className='my_table modal_table pd4_6'>
                <colgroup>
                  <col style={{ width: '70px' }} />
                  <col />
                  <col style={{ width: '180px' }} />
                  <col style={{ width: '130px' }} />
                  <col style={{ width: '130px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>품목</th>
                    <th>단가</th>
                    <th>수량</th>
                    <th>삭제</th>
                  </tr>
                </thead>
                <tbody>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                    <tr>
                      <td>{item + 1}</td>
                      <td className='t-left'>예시 품목 1</td>
                      <td className='t-right'>50,000</td>
                      <td>
                        <div className='input_group text'>
                          <input type='text' className='my_input text2' />
                          <span className='right'>(단위)</span>
                        </div>
                      </td>
                      <td>
                        <TotalBtnPublish
                          btnText='삭제'
                          className='red m-auto'
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className='my_textarea_wrap'>
              <textarea
                className='my_textarea mod'
                placeholder='사용처나 도착지 등 기타메모를 남겨주세요.'
                style={{ minHeight: '100px' }}
              ></textarea>
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish btnText='요청하기' className='color1 h-36px' />
          </div>
        }
      />

      <PurchaseRequestPublish />
    </>
  );
};

export default PurchaseRequestModalPublish3;
