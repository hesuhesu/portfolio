import ModalBtnPublish from '../../../../common/components/button/ModalBtnPublish';
import TotalBtnPublish from '../../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../../common/components/modal/CommonModalPublish';
import CustomSelectPublish from '../../../../common/components/selectbox/CustomSelectPublish';
import MoPurchaseRequestPublish from '../MoPurchaseRequestPublish';

const MoPurchaseReqModalPublish5 = () => {
  return (
    <>
      {/* mo-3.구매요청-자재검색1 ~ 3 + 검색결과 없을 때 추가*/}
      <CommonModalPublish
        isPosTop
        title='자재 구매요청'
        modalClass='m_sm pd16'
        children={
          <>
            <p className='rocket_search'>3단계 로켓검색</p>
            <div className='sc_input_wrap mb-14px'>
              <input
                type='text'
                className='my_input search_input'
                placeholder='직접 입력하기'
              />
              <button className='search-btn-icon' />
            </div>

            <div className='my_textarea_wrap mb-14px'>
              <textarea
                className='my_textarea'
                placeholder='요청하실 자재의 
품목, 규격등을 입력하세요.'
                style={{ minHeight: '126px' }}
              ></textarea>
            </div>

            <p className='divider mb-14px'></p>

            <div className='flex_row_between_center mb-10px'>
              <span className='f-18px'>단위</span>
              <input type='text' className='my_input w-213px' />
            </div>
            <div className='flex_row_between_center mb-10px'>
              <span className='f-18px'>단가</span>
              <input
                type='text'
                className='my_input w-213px t-right'
                disabled
              />
            </div>
            <div className='flex_row_between_center'>
              <span className='f-18px'>요청수량</span>
              <input
                type='text'
                className='my_input w-213px'
                placeholder='수량을 입력해주세요.'
              />
            </div>
          </>
        }
        footer={
          <div className='flex_end g-6px'>
            <TotalBtnPublish btnText='취소' className='grey2' />
            <TotalBtnPublish btnText='담기' className='color1' />
          </div>
        }
      />

      <CommonModalPublish
        isPosTop
        title='자재 구매요청'
        modalClass='m_sm pd16'
        children={
          <>
            <p className='rocket_search'>3단계 로켓검색</p>
            <p className='rocket_search no_icon'>
              🙅‍ 바쁘니까 품명, 규격 다 입력하지마세요!
            </p>
            <div className='sc_input_wrap'>
              <input
                type='text'
                className='my_input search_input'
                placeholder='빠르게 한 단어만 입력하세요!'
                value={'없는단어'}
              />
              <button className='search-btn-icon' />
            </div>
            <div className='search_result no_data mt-16px'>
              <p>
                “<span className='t-red'>없는단어</span>” 에 대한 검색 결과가
                없습니다.
              </p>
              <div className='no_data_examp mb-20px'>
                <li>검색어를 한 단어로 줄여보세요.</li>
                <li>
                  검색어가 두 단어 이상인지 확인해보세요.
                  <br />
                  <div className='example'>
                    ex)
                    <span className='t-red'>잘못된 검색 🙅🏻‍♂️ “SUS304”</span>
                    <br />
                    올바른 검색 🙆🏻‍♂️ “SUS”, “304”
                    <br />
                    <span className='t-primary'>
                      한 단어만 입력해도 충분합니다.
                    </span>
                  </div>
                </li>
                <li>직접 입력은 충분히 검색 후, 없을 때만!</li>
              </div>
              <ModalBtnPublish
                btnText='직접 입력해서 요청하기'
                className='line'
              />
            </div>
          </>
        }
      />

      <CommonModalPublish
        isPosTop
        title='자재 구매요청'
        modalClass='m_sm pd16'
        children={
          <>
            <p className='rocket_search'>3단계 로켓검색</p>
            <div className='sc_input_wrap mb-14px'>
              <input type='text' className='my_input search_input' />
              <button className='search-btn-icon' />
            </div>

            <p className='divider mb-14px'></p>

            <CustomSelectPublish
              options={[{ value: 'option1', label: 'PIPE, 파이프' }]}
              // onSelect={handleSelect}
              defaultValue='option1'
              className='mb-10px'
            />
            <CustomSelectPublish
              options={[{ value: 'option1', label: 'STS, SUS, 304, SCH 10S' }]}
              // onSelect={handleSelect}
              defaultValue='option1'
              className='mb-10px'
            />
            <CustomSelectPublish
              options={[{ value: 'option1', label: '80AA팀' }]}
              // onSelect={handleSelect}
              defaultValue='option1'
              className='mb-10px'
            />

            <div className='flex_row_between_center mb-10px'>
              <span className='f-18px'>단위</span>
              <input type='text' className='my_input w-213px' disabled />
            </div>
            <div className='flex_row_between_center mb-10px'>
              <span className='f-18px'>단가</span>
              <input
                type='text'
                className='my_input w-213px t-right'
                disabled
              />
            </div>
            <div className='flex_row_between_center'>
              <span className='f-18px'>요청수량</span>
              <input
                type='text'
                className='my_input w-213px'
                placeholder='수량을 입력해주세요.'
              />
            </div>
          </>
        }
        footer={
          <div className='flex_end g-6px'>
            <TotalBtnPublish btnText='취소' className='grey2' />
            <TotalBtnPublish btnText='담기' className='color1' />
          </div>
        }
      />

      <CommonModalPublish
        isPosTop
        title='구매요청 상세'
        modalClass='m_sm pd16'
        children={
          <>
            <p className='rocket_search'>3단계 로켓검색</p>
            <p className='rocket_search no_icon'>
              🙅‍ 바쁘니까 품명, 규격 다 입력하지마세요!
            </p>
            <div className='sc_input_wrap'>
              <input
                type='text'
                className='my_input search_input'
                placeholder='빠르게 한 단어만 입력하세요!'
              />
              <button className='search-btn-icon' />
            </div>
          </>
        }
      />

      <CommonModalPublish
        isPosTop
        title='자재 구매요청'
        modalClass='m_sm pd16'
        children={
          <>
            <p className='rocket_search'>3단계 로켓검색</p>
            <CustomSelectPublish
              options={[
                { value: 'option1', label: 'PIPE, 파이프' },
                { value: 'option2', label: '배관수로' },
                { value: 'option3', label: '배관' },
                { value: 'option4', label: '배관A' },
                { value: 'option5', label: '배관B' },
                { value: 'option6', label: '+ 직접 입력', isCustomInput: true },
              ]}
              // onSelect={handleSelect}
              defaultValue='option1'
              className=''
            />
          </>
        }
      />

      <MoPurchaseRequestPublish />
    </>
  );
};

export default MoPurchaseReqModalPublish5;
