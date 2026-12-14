import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import SingleDatepicker from '../../common/components/datepicker/SingleDatepicker';
import BasicModalPublish from '../../common/components/modal/BasicModalPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';

const ContractManagePublish4 = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='해당 계약을 수정하시겠습니까? '
        showOneBtn={false}
        showTwoBtns
      />

      <h3 className='title'>계약 수정</h3>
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
              <td className='t-left'>
                <SingleDatepicker />
              </td>
            </tr>
            <tr>
              <th>
                패키지 종류<span className='required'>*</span>
              </th>
              <td className='t-left'>
                <CustomSelectPublish
                  options={[
                    { value: 'option1', label: '뉴 패키지' },
                    { value: 'option2', label: '총액 패키지' },
                  ]}
                  // onSelect={handleSelect}
                  defaultValue='option1'
                  className='w-193px h-34px'
                />
              </td>
            </tr>
            <tr>
              <th className='ptb-0px'>
                계약 금액<span className='required'>*</span>
                <br />
                <span className='mini_t2'>(세금계산서 발행액)</span>
              </th>
              <td className='t-left'>
                <input
                  type='text'
                  className='my_input f-15px w-250px'
                  placeholder='계약 금액을 입력해 주세요.'
                />
              </td>
            </tr>
            <tr>
              <th>계약서 이미지</th>
              <td className='t-left'>
                <div className='contract_img_wrap in-table'>
                  <button className='file_del_btn' />
                  <img
                    alt='contract'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/contract_img.png`}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div className='flex_end g-8px'>
          <TotalBtnPublish btnText='취소' className='grey1' />
          <TotalBtnPublish btnText='저장 ' className='color1' />
        </div>
      </section>
    </>
  );
};

export default ContractManagePublish4;
