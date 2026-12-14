const PaginationPublish = () => {
  return (
    <>
      <div className='pagination-container'>
        <ul>
          <li className='pg_nav first disabled' />
          <li className='pg_nav prev disabled' />
          <li className='active'>1</li>
          <li className=''>2</li>
          <li className=''>3</li>
          <li className=''>4</li>
          <li className=''>5</li>
          <li className='pg_nav next' />
          <li className='pg_nav last' />
        </ul>
      </div>
    </>
  );
};

export default PaginationPublish;
