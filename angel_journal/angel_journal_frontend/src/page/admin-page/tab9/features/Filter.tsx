import TotalBtn from '../../../../common/components/basic/TotalBtn';

const Filter = () => {
  return (
    <>
      <section className='filter_wrap'>
        <div className='filter_contents'>
          <span className='filter_text'>검색</span>
          <input
            type='text'
            className='my_input w-300px'
            placeholder='검색어를 입력해주세요.'
          />
          <TotalBtn btnText='검색' className='color2 w-70px filter_btn' />
        </div>
      </section>
    </>
  );
};

export default Filter;
