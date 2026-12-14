import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import CustomSelectPublish from '../../../common/components/selectbox/CustomSelectPublish';
import MaterialRequestPublish from '../MaterialRequestPublish';

const MaterialRequestModalPublish1 = () => {
  const options = [
    { value: 'option1', label: '지급 완료' },
    { value: 'option2', label: '반려' },
    { value: 'option3', label: '요청 취소' },
    { value: 'option4', label: '재요청' },
  ];

  const handleSelect = (selectedValue: string) => {};

  return (
    <>
      {/* 자재요청 - 요청상세 모달 */}
      <CommonModalPublish
        title='지급요청 상세'
        modalClass='m_lg'
        children={
          <>
            <div className='table_wrap mb-16px'>
              <table className='my_table col_table modal_table'>
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '170px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '170px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '95px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>요청일자</th>
                    <td>
                      <input type='text' className='my_input' disabled />
                    </td>
                    <th>최근이력</th>
                    <td>
                      <input type='text' className='my_input' disabled />
                    </td>
                    <th>상태</th>
                    <td>
                      <input type='text' className='my_input' />
                    </td>
                    <th></th>
                    <td></td>
                  </tr>
                  <tr>
                    <th>요청팀</th>
                    <td>
                      <input type='text' className='my_input' disabled />
                    </td>
                    <th>요청자</th>
                    <td>
                      <input type='text' className='my_input' disabled />
                    </td>
                    <th>수량(단위)</th>
                    <td>
                      <input type='text' className='my_input' />
                    </td>
                    <th>금액</th>
                    <td>
                      <input type='text' className='my_input t-right' />
                    </td>
                  </tr>
                  <tr>
                    <th>품목</th>
                    <td colSpan={7}>
                      <div className='flex_row_center g-10px'>
                        <input type='text' className='my_input' disabled />
                        <TotalBtnPublish
                          btnText='품목 변경'
                          className='color1 w-90px h-42px'
                        />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>거래처</th>
                    <td colSpan={7}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>메모</th>
                    <td colSpan={7}>
                      <input
                        type='text'
                        className='my_input'
                        placeholder='사용처,도착지,기타메모를 남겨주세요'
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className='divider mb-20px' />
            <h3 className='title mb-15px'>
              요청상태 변경 이력<span className='point'>12</span>건
            </h3>
            <div className='table_wrap mb-16px' style={{ maxHeight: '300px' }}>
              <table className='my_table modal_table'>
                <colgroup>
                  <col style={{ width: '70px' }} />
                  <col style={{ width: '180px' }} />
                  <col style={{ width: '180px' }} />
                  <col style={{ width: '130px' }} />
                  <col style={{ width: '' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>변경날짜</th>
                    <th>상태처리자</th>
                    <th>상태</th>
                    <th>코멘트</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>2025.08.25</td>
                    <td>관리자A</td>
                    <td>
                      <span className='status a'>요청</span>
                    </td>
                    <td className='t-left'>품목 수정 재요청</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>2025.08.25</td>
                    <td>관리자A</td>
                    <td>
                      <span className='status d'>반려</span>
                    </td>
                    <td className='t-left'>잘못된 품목입니다.</td>
                  </tr>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                    <tr>
                      <td>{item + 2}</td>
                      <td>2025.08.25</td>
                      <td>관리자A</td>
                      <td>
                        <span className='status c'>지급완료</span>
                      </td>
                      <td className='t-left'>확인완료</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className='flex_end g-10px'>
              <CustomSelectPublish
                options={options}
                onSelect={handleSelect}
                placeholder='상태변경'
                className='w-116px h-32px'
              />
              <TotalBtnPublish btnText='변경 완료' className='color3' />
            </div>
          </>
        }
      />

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
                placeholder='상태 변경에 따른 코멘트가 있다면 입력해주세요.'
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

      <MaterialRequestPublish />
    </>
  );
};

export default MaterialRequestModalPublish1;
