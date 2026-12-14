const Spinner = ({ fullscreen = false }: { fullscreen?: boolean }) => {
  return (
    <div className={fullscreen ? 'spinner-overlay' : 'spinner-inline'}>
      <div className='spinner-circle' />
    </div>
  );
};

export default Spinner;
