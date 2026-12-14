import TotalBtn from '../../../../common/components/button/TotalBtn';
import { useModal } from '../../../../common/hooks/useModal';
import { useDeleteTest } from '../../../../hooks/test/useDeleteTest';

const Main = () => {
  const { handleModal } = useModal();

  const { mutate: deleteTest } = useDeleteTest();

  const handleReset = () => {
    handleModal({
      isOpen: true,
      contents: `내 계정 정보가 초기화 됩니다. 진행하시겠습니까?`,
      type: 'select',
      depth: 1,
      callback: () => {
        deleteTest();
      },
    });
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '40px 20px',
        textAlign: 'center',
      }}
    >
      <h2 className='mb-24px ft-30px bold fadeInUp-3 font-pretendard'>
        계정 초기화 기능 페이지
      </h2>

      {/* <p className='mb-24px ft-30px bold fadeInUp-5 font-pretendard'>
              상단의 선택지에서 현장을 선택해 주세요!
            </p> */}
      <p className='mb-24px ft-30px bold fadeInUp-5 font-pretendard'>
        계정 초기화 버튼을 누르면 계정 내 정보가 초기화 됩니다.
      </p>
      <TotalBtn
        className='color1 ft-20px p-15px h-50px bold fadeInUp-7 font-pretendard'
        btnText='계정 초기화'
        onClick={handleReset}
      />
    </div>
  );
};

export default Main;
