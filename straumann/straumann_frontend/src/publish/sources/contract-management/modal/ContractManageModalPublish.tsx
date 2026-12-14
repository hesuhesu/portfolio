import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import ContractManagePublish1 from '../ContractManagePublish1';

const ContractManageModalPublish = () => {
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
            <TotalBtnPublish
              btnText='이미지 다운로드'
              className='color1 download'
            />
          </div>
        }
      />

      <ContractManagePublish1 />
    </>
  );
};

export default ContractManageModalPublish;
