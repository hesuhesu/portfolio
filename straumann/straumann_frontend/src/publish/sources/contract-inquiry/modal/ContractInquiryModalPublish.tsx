import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import ContractInquiryPublish from '../ContractInquiryPublish';

const ContractInquiryModalPublish = () => {
  return (
    <>
      <CommonModalPublish
        title='계약 확인'
        className='m_lg'
        children={
          <>
            <div className='contract_img_wrap'>
              <img
                alt='contract'
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/contract_img.png`}
              />
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            {/* web에서는 이미지 다운로드 버튼, mobile에서는 확인 버튼 */}
            <TotalBtnPublish
              btnText='이미지 다운로드'
              className='color1 download web'
            />
            <TotalBtnPublish
              btnText='확인'
              className='color1 f-14px w-48px h-28px mo'
            />
          </div>
        }
      />

      <ContractInquiryPublish />
    </>
  );
};

export default ContractInquiryModalPublish;
