const Pagination = () => {
  return (
    <>
      <div className='pagination-container'>
        <ul>
          <li className='pg_nav first' />
          <li className='pg_nav prev' />
          <li className='active'>1</li>
          <li className=''>2</li>
          <li className=''>3</li>
          <li className=''>4</li>
          <li className=''>5</li>
          <li className='pg_nav next disabled' />
          <li className='pg_nav last disabled' />
        </ul>
      </div>
    </>
  );
};

export default Pagination;
