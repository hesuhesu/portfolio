import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../common/components/modal/BasicModalPublish';

const ContractManagePublish3 = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='해당 계약을 삭제하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />

      <h3 className='title'>계약 상세</h3>
      <section className='main_contents'>
        <h5 className='sub_title'>기본정보</h5>
        <table className='my_table col_table mb-20px'>
          <colgroup>
            <col style={{ width: '180px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                계약일자<span className='required'>*</span>
              </th>
              <td className='t-left'>2025-03-15</td>
            </tr>
            <tr>
              <th>
                패키지 종류<span className='required'>*</span>
              </th>
              <td className='t-left'>뉴 패키지</td>
            </tr>
            <tr>
              <th className='ptb-0px'>
                계약 금액<span className='required'>*</span>
                <br />
                <span className='mini_t2'>(세금계산서 발행액)</span>
              </th>
              <td className='t-left'>3,500,000</td>
            </tr>
            <tr>
              <th>계약서 이미지</th>
              <td className='t-left'>
                <div className='contract_img_wrap in-table'>
                  <img
                    alt='contract'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/contract_img.png`}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div className='flex_row_between_center'>
          <TotalBtnPublish btnText='목록' className='color2' />
          <div className='flex_row_center g-8px'>
            <TotalBtnPublish btnText='삭제' className='grey1' />
            <TotalBtnPublish btnText='수정 ' className='grey3' />
            <TotalBtnPublish
              btnText='이미지 다운로드'
              className='color1 download'
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default ContractManagePublish3;
