import ScrollButton from '../../../common/component/scrollButton/ScrollButton';
import DetailLeft from './left/DetailLeft';

const Register = () => {
  return (
    <>
      <ScrollButton />
      <h3 className="page_title mb-20px">고객 등록</h3>
      <div className="custinq_wrapper">
        <DetailLeft />
      </div>
    </>
  );
};

export default Register;
