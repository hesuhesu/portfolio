import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CustomSelectPublish from '../../../common/components/selectbox/CustomSelectPublish';

const MoWorksiteManagePublish1 = () => {
  return (
    <>
      <section className='mo_filter_sec mb-14px'>
        <div className='flex_row_center g-10px'>
          <CustomSelectPublish
            options={[
              { value: 'option1', label: '전체' },
              { value: 'option2', label: '활성' },
              { value: 'option3', label: '비활성' },
            ]}
            // onSelect={handleSelect}
            defaultValue='option1'
            className='w-106px'
          />

          <div className='sc_input_wrap w-auto'>
            <input
              type='text'
              className='my_input search_input '
              placeholder='현장명/ 현장코드/ 대표 관리자'
            />
            <button className='search-btn-icon' />
          </div>
        </div>
      </section>
      <p className='divider mb-14px' />
      <section className='main_contents_sec'>
        <div className='flex_row_between_center'>
          <h3 className='title'>
            현장 목록<span className='point'>12</span>건
          </h3>
          <TotalBtnPublish btnText='현장 추가' className='color3' />
        </div>
        <ul className='my_list_wrap uld'>
          <li>
            <div className='li_top_contents'>
              <p className='long_text'>
                파주 LGD P10 CR7F AP4 Infra 보완 투자 CR&UT공사
              </p>
              <p className='flex_row_center'>
                <span className='team'>SI_251013001</span>
                <span>홍길동</span>
                <span className='m-0 status b'>비활성</span>
              </p>
              <p className='flex_row_center'>
                <span className='f-16px'>010-1234-5678</span>
                <span>
                  <b>관리자</b>14
                </span>
                <span>
                  <b>팀원</b>112
                </span>
              </p>
            </div>
          </li>
          {Array.from({ length: 16 }, (_, i) => (
            <li>
              <div className='li_top_contents'>
                <p className='long_text'>
                  파주 LGD P10 CR7F AP4 Infra 보완 투자 CR&UT공사
                </p>
                <p className='flex_row_center'>
                  <span className='team'>SI_251013001</span>
                  <span>홍길동</span>
                  <span className='m-0 status a'>활성</span>
                </p>
                <p className='flex_row_center'>
                  <span className='f-16px'>010-1234-5678</span>
                  <span>
                    <b>관리자</b>14
                  </span>
                  <span>
                    <b>팀원</b>112
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default MoWorksiteManagePublish1;
