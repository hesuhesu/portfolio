import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const ContractInquiryPublish = () => {
  return (
    <>
      <h3 className='title web'>계약 조회</h3>
      <section className='main_contents'>
        <div className='sub_title_sec'>
          <h5 className='sub_title'>목록</h5>
          <p className='total mb-10px'>
            검색기록 <b className='point'>20</b>건
          </p>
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
                <tr key={item}>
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

        {/* Mobile Table */}
        <table className='my_table col_table mo_table line_bottom'>
          <colgroup>
            <col style={{ width: '100px' }} />
          </colgroup>
          {[
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
          ].map((item) => (
            <tbody key={item}>
              <tr>
                <th>계약일자 </th>
                <td>2025.05.15</td>
              </tr>
              <tr>
                <th>패키지 종류</th>
                <td>5,090,830</td>
              </tr>
              <tr>
                <th className='ptb-0px'>
                  <div className='th_flex3'>
                    계약 금액{' '}
                    <span className='mini_t'>(세금계산서 발행액)</span>
                  </div>
                </th>
                <td>19,570,647</td>
              </tr>
              <tr>
                <th>출고 가능금액</th>
                <td>5,090,830</td>
              </tr>

              <tr>
                <th>총 사용금액</th>
                <td>19,570,647</td>
              </tr>
              <tr>
                <th>남은 잔액</th>
                <td>0</td>
              </tr>
              <tr>
                <th>계약 확인</th>
                <td>
                  <TotalBtnPublish
                    btnText='확인'
                    className='color1 w-48px h-28px f-14px'
                  />
                </td>
              </tr>
            </tbody>
          ))}

          <tfoot>
            <tr>
              <th colSpan={2} className='th2'>
                총 합계
              </th>
            </tr>
            <tr>
              <th>계약 금액</th>
              <td>80,500,000</td>
            </tr>
            <tr>
              <th>출고 가능금액</th>
              <td>1,307,757</td>
            </tr>
            <tr>
              <th>총 사용금액</th>
              <td>1,000,546</td>
            </tr>
            <tr>
              <th>남은 잔액</th>
              <td>1,000,000</td>
            </tr>
          </tfoot>
        </table>
      </section>
    </>
  );
};

export default ContractInquiryPublish;
