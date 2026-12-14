const EmptyTable = ({
  msg,
  className,
}: {
  msg?: string;
  className?: string;
}) => {
  return (
    <>
      <div className={`nodata_sec ${className ?? ''}`}>
        <p className='nodata_text'>{msg ?? ''}</p>
      </div>
    </>
  );
};

export default EmptyTable;
