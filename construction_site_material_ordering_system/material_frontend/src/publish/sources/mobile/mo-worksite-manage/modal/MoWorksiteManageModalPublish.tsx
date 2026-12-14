import TotalBtnPublish from '../../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../../common/components/modal/CommonModalPublish';
import MoWorksiteManagePublish2 from '../MoWorksiteManagePublish2';

const MoWorksiteManageModalPublish = () => {
  return (
    <>
      {/* mo-8.멤버관리-모달1 ~ 4 - WEB과 동일*/}
      <CommonModalPublish
        title='팀 검색'
        modalClass='m_sm'
        children={
          <>
            <div className='flex_row_between_center pb_10px'>
              <h3 className='title'>
                팀 목록
                <span className='point'>12</span>건
              </h3>
              <TotalBtnPublish btnText='추가' className='color3' />
            </div>

            <ul className='my_list_wrap ulc'>
              {Array.from({ length: 16 }, (_, i) => (
                <li>
                  <div className='li_top_contents'>
                    <span>{i + 1}</span>
                    <p>AAA팀</p>
                  </div>

                  <div className='li_bottom_contents mb-10px'>
                    <p>
                      비고내용 비고내용 비고내용 비고내용 비고내용비고내용
                      비고내용 비고내용 비고내용 비고내용 비고내용 비고내용
                      비고내용 비고내용 비고내용
                    </p>
                  </div>
                  <TotalBtnPublish btnText='수정' className='grey1 w-100' />
                </li>
              ))}
            </ul>
          </>
        }
      />

      <CommonModalPublish
        title='팀 추가'
        modalClass='m_sm'
        children={
          <>
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='팀명을 입력해주세요.'
            />
            <div className='my_textarea_wrap'>
              <textarea
                className='my_textarea mod'
                placeholder='비고'
                style={{ minHeight: '100px' }}
              ></textarea>
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish btnText='추가하기' className='color3' />
          </div>
        }
      />
      <CommonModalPublish
        title='팀 수정'
        modalClass='m_sm'
        children={
          <>
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='팀명을 입력해주세요.'
            />
            <div className='my_textarea_wrap'>
              <textarea
                className='my_textarea mod'
                placeholder='비고'
                style={{ minHeight: '100px' }}
              ></textarea>
            </div>
          </>
        }
        footer={
          <div className='flex_end g-8px'>
            <TotalBtnPublish btnText='삭제' className='red' />
            <TotalBtnPublish btnText='수정하기' className='grey1' />
          </div>
        }
      />

      {/* <CommonModalPublish
        title='멤버 권한 수정'
        modalClass='m_sm'
        children={
          <>
            <input type='text' className='my_input mb-12px' />
            <input type='text' className='my_input mb-12px' />
            <CustomSelectPublish
              options={[{ value: 'option1', label: '관리자' }]}
              // onSelect={handleSelect}
              defaultValue='option1'
              className='mb-12px'
            />
            <input type='text' className='my_input' />
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish btnText='수정하기' className='grey1' />
          </div>
        }
      /> */}

      {/* 1215 멤버 권한 수정 모달을 거래처정보 모달로 변경 */}
      <CommonModalPublish
        title='거래처 정보'
        modalClass='m_sm'
        children={
          <>
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='거래처명을 입력해주세요.'
            />
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='대표자명을 입력해주세요.'
            />
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='담당자명을 입력해주세요.'
            />
            <input
              type='text'
              className='my_input mb-12px'
              placeholder='담당 연락처를 입력해주세요.'
            />
            <input
              type='email'
              className='my_input'
              placeholder='담당 이메일을 입력해주세요.'
            />
          </>
        }
        footer={
          <div className='flex_end g-8px'>
            <TotalBtnPublish btnText='삭제' className='red' />
            <TotalBtnPublish btnText='수정하기' className='grey1' />
          </div>
        }
      />

      <MoWorksiteManagePublish2 />
    </>
  );
};

export default MoWorksiteManageModalPublish;
