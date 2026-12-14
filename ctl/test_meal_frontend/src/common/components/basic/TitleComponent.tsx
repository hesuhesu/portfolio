const TitleComponent = ({ title }: { title: string }) => {
  return (
    <>
      <h3 className='title g-10px'>
        {title}
        <div className='share_btn_wrap'>
          <button className='share_btn' aria-label='페이지 공유' />
        </div>
      </h3>
    </>
  );
};

export default TitleComponent;
