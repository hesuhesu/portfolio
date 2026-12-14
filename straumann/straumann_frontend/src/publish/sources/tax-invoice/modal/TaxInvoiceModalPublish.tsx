import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import TaxInvoicePublish1 from '../TaxInvoicePublish1';

const TaxInvoiceModalPublish = () => {
  return (
    <>
      <CommonModalPublish
        title='세금계산서 상세보기'
        children={
          <>
            <div className='viewer_wrap'>
              <img
                alt='tax invoice'
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/tax-example.jpg`}
              />
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish
              btnText='확인'
              className='color1 f-14px w-48px h-28px'
            />
          </div>
        }
      />
      <TaxInvoicePublish1 />
    </>
  );
};

export default TaxInvoiceModalPublish;
