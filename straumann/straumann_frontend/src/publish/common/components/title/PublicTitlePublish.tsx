const PublicTitlePublish = ({
  className,
  publicTitle,
}: {
  className?: string;
  publicTitle?: string;
}) => {
  return (
    <div className={`login_logo_Wrap mb-40px ${className}`}>
      <img
        alt='logo'
        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo.svg`}
        className='straumann logo'
      />
      <h2 className='login_title'>{publicTitle}</h2>
    </div>
  );
};

export default PublicTitlePublish;
