import useGoToNavigation from '../../hooks/useGoToNavigation';

const PublicTitle = ({
  className,
  publicTitle,
}: {
  className?: string;
  publicTitle?: string;
}) => {
  const { goToNavigation } = useGoToNavigation();

  return (
    <div
      className={`login_logo_Wrap mb-40px ${className} pointer`}
      onClick={() => goToNavigation('login', {}, true)}
    >
      <img
        alt='logo'
        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo.svg`}
        className='straumann logo'
      />
      <h2 className='login_title'>{publicTitle}</h2>
    </div>
  );
};

export default PublicTitle;
