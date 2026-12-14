import CustomSelectPublish from '../../../common/components/selectbox/CustomSelectPublish';

const MoContactPublish1 = () => {
  return (
    <>
      <section className='mo_filter_sec mb-14px'>
        <CustomSelectPublish
          options={[
            { value: 'option1', label: '전체' },
            { value: 'option2', label: '대기' },
            { value: 'option3', label: '완료' },
          ]}
          // onSelect={handleSelect}
          defaultValue='option1'
          className='w-106px'
        />
      </section>
      <p className='divider mb-14px' />
      <section className='main_contents_sec'>
        <h3 className='title'>
          문의 목록<span className='point'>12</span>건
        </h3>

        <ul className='my_list_wrap uld'>
          {Array.from({ length: 16 }, (_, i) => (
            <li>
              <div className='li_top_contents mb-8px'>
                <p className='flex_row_center'>
                  <span>{i + 1}</span>
                  <span>홍길동</span>
                  <span>010-1234-5678</span>
                  <span className='m-0 status b'>대기</span>
                </p>
                <p className='flex_row_center'>
                  <span className='f-16px'>honghil@naver.com</span>
                </p>
              </div>
              <div className='li_bottom_contents'>
                <p className='mb-8px'>
                  <span className='t-75'>2025.10.27</span>
                </p>
                <p className='long_text'>
                  신청 견적 문의 신청 견적 문의신청 견적 문의신청 견적 문의 신청
                  견적 문의 신청 견적 문의신청 견적 문의신청 견적 문의신청 견적
                  문의 신청 견적 문의신청 견적 문의신청 견적 문의신청 견적 문의
                  신청 견적 문의신청 견적 문의신청 견적 문의신청 견적 문의 신청
                  견적 문의신청 견적 문의신청 견적 문의
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default MoContactPublish1;
