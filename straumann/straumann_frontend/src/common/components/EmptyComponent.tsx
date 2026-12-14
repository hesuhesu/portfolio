import useGoToNavigation from '../hooks/useGoToNavigation';
import TotalBtn from './button/TotalBtn';

const EmptyComponent = ({
  title,
  description,
  buttonText,
}: {
  title?: string;
  description?: string;
  buttonText?: string;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const handleExcelUpload = () => {
    goToNavigation('login', {}, true);
  };

  return (
    <div className='empty-container fadeIn-1'>
      <div className='empty-icon'>📭</div>

      <h3 className='empty-title'>{title ?? '등록된 거래처가 없습니다'}</h3>

      <p className='empty-desc'>
        {description ??
          '거래처가 등록되지 않아 조회가 불가능합니다.\n통합관리자에게 문의해주세요.'}
      </p>

      {/* <TotalBtn
        btnText={buttonText ?? '관리자 문의'}
        className='grey2 upload mt-20px'
        onClick={handleExcelUpload}
      /> */}
    </div>
  );
};

export default EmptyComponent;
