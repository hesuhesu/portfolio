import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CustomInputSelectPublish from '../../common/components/selectbox/CustomInputSelectPublish';

const ContractManagePublish1 = () => {
  return (
    <>
      <h3 className='title web'>계약 관리</h3>
      <section className='main_filter'>
        <div className='flex_row_center g-8px'>
          <CustomInputSelectPublish
            options={[
              { value: 'option1', label: '전체' },
              { value: 'option2', label: '[abcde123]스트라우만' },
            ]}
            // onSelect={handleSelect}
            // defaultValue='option1'
            className='w-260px'
            selectLabel='거래처'
          />
          <TotalBtnPublish btnText='검색' className='color1 search_btn' />
        </div>
      </section>

      <section className='main_contents'>
        <div className='flex_row_between'>
          <div className='sub_title_sec'>
            <h5 className='sub_title'>목록</h5>
            <p className='total mb-10px'>
              검색기록 <b className='point'>20</b>건
            </p>
          </div>
          <TotalBtnPublish className='black' btnText='+ 계약 내용 등록' />
        </div>

        <div className='table_wrap web'>
          <table className='my_table'>
            <colgroup>
              <col />
              <col />
              <col />
              <col />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>계약일자</th>
                <th>패키지 종류</th>
                <th>
                  <div className='th_flex'>
                    계약 금액{' '}
                    <span className='mini_t'>(세금계산서 발행액)</span>
                  </div>
                </th>
                <th>출고 가능금액</th>
                <th>총 사용금액</th>
                <th>남은 잔액</th>
                <th>계약 확인 </th>
              </tr>
            </thead>
            <tbody>
              {[
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18,
              ].map((item) => (
                <tr className='pointer' key={item}>
                  <td>2025.05.15</td>
                  <td>뉴 패키지</td>
                  <td className='t-right'>9,904,059</td>
                  <td className='t-right'>4,155,663</td>
                  <td className='t-right'>178,786,50</td>
                  <td className='t-right'>1,018,859</td>
                  <td className='pd-0px'>
                    <TotalBtnPublish
                      btnText='확인'
                      className='color1 w-48px h-28px f-14px m-auto'
                    />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan={2}></th>
                <th className='t-right'>80,500,000</th>
                <th className='t-right'>1,307,757</th>
                <th className='t-right'>21,000,546</th>
                <th className='t-right'>1,000,000</th>
                <th></th>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </>
  );
};

export default ContractManagePublish1;
