import BarChartPublish1 from '../../common/components/charts/BarChartPublish1';
import BannerSlide from '../../common/components/slide/BannerSlide';

const DashboardPublish1 = () => {
  const banners = [
    {
      imageUrl: `${import.meta.env.VITE_URL_PATH}/assets/images/banner1.png`,
      linkUrl: 'https://shop.straumann.com/kr/ko_kr',
      target: '_blank',
    },
    {
      imageUrl: `${import.meta.env.VITE_URL_PATH}/assets/images/banner2.png`,
      linkUrl: 'https://shop.straumann.com/kr/ko_kr',
      target: '_blank',
    },
  ];

  return (
    <>
      <h3 className='title web'>대시보드</h3>
      <div className='dashoboard_sec mb-20px'>
        <section className='main_contents dash'>
          <div className='flex_row_between'>
            <span className='top_title'>매출금액</span>
            <div className='top_right_wrap'>
              <div className='top_icon icon1' />
              <span className='data_text up'>1,000,000원</span>
            </div>
          </div>
          <p className='amount_text'>
            1,235,000<span>원</span>
          </p>
        </section>
        <section className='main_contents dash'>
          <div className='flex_row_between'>
            <span className='top_title'>주문금액</span>
            <div className='top_right_wrap'>
              <div className='top_icon icon2' />
              <span className='data_text down'>500,000원</span>
            </div>
          </div>
          <p className='amount_text'>
            1,420,000<span>원</span>
          </p>
        </section>
        <section className='main_contents dash'>
          <div className='flex_row_between'>
            <span className='top_title'>입금금액</span>
            <div className='top_right_wrap'>
              <div className='top_icon icon3' />
              <span className='data_text down'>500,000원</span>
            </div>
          </div>
          <p className='amount_text'>
            1,050,000<span>원</span>
          </p>
        </section>

        <BannerSlide
          banners={banners}
          width={605}
          height={132}
          autoSlideInterval={5000}
          showDots={true}
        />
      </div>
      <section className='main_contents mb-20px'>
        <h5 className='sub_title'>자주 구매한 제품 Top 10</h5>
        <div className='flex_row align-items-end g-20px'>
          <BarChartPublish1 />
          <div className='table_wrap w-50'>
            <table className='my_table minw-700px'>
              <colgroup>
                <col style={{ width: '70px' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>NO.</th>
                  <th>제품명</th>
                  <th>제품분류</th>
                  <th>단가</th>
                  <th>구매수량</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className='pd-0px'>
                    <div className='num-icon no-1' />
                  </td>
                  <td className='t-left'>BLT Surgical Kit</td>
                  <td className='t-left'>수술 키트</td>
                  <td className='t-right'>1,200,000</td>
                  <td className='t-right'>312</td>
                </tr>
                <tr>
                  <td className='pd-0px'>
                    <div className='num-icon no-2' />
                  </td>
                  <td className='t-left'>RC Cover Screw 4.5 </td>
                  <td className='t-left'>수술용 부속품</td>
                  <td className='t-right'>150,000</td>
                  <td className='t-right'>249</td>
                </tr>
                <tr>
                  <td className='pd-0px'>
                    <div className='num-icon no-3' />
                  </td>
                  <td className='t-left'>TL Ø4.1×10</td>
                  <td className='t-left'>픽스처 (Tissue Level)</td>
                  <td className='t-right'>340,000</td>
                  <td className='t-right'>200</td>
                </tr>
                {[0, 1, 2, 3, 4, 5, 6].map((item) => (
                  <tr key={item}>
                    <td className='pd-0px'>{item + 4}</td>
                    <td className='t-left'>RC Ti-Base</td>
                    <td className='t-left'>어버트먼트 (Abutment)</td>
                    <td className='t-right'>85,000</td>
                    <td className='t-right'>150</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <div className='dashoboard_sec'>
        <section className='main_contents'>
          <h5 className='sub_title'>최근 거래 내역</h5>
          <table className='my_table'>
            <colgroup>
              <col style={{ width: '13%' }} />
              <col style={{ width: '17%' }} />
              <col />
              <col style={{ width: '10%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>거래일</th>
                <th>거래처명</th>
                <th>품목</th>
                <th>수량</th>
                <th>단가</th>
                <th>금액</th>
                <th>미리보기</th>
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2, 3, 4].map((item) => (
                <tr key={item}>
                  <td>2025.10.17</td>
                  <td>서울 스마일 치과</td>
                  <td>임플란트 픽스처 Ø4.0</td>
                  <td className='t-right'>20</td>
                  <td className='t-right'>150,000</td>
                  <td className='t-right'>3,000,000</td>
                  <td>
                    {(item === 0 || item === 4) && (
                      <span className='status blue'>납부완료</span>
                    )}
                    {item === 1 && (
                      <span className='status yellow'>입금대기</span>
                    )}
                    {item === 2 && <span className='status red'>반품요청</span>}
                    {item === 3 && (
                      <span className='status green'>입금완료</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className='main_contents'>
          <h5 className='sub_title'>계약 목록</h5>
          <table className='my_table'>
            <colgroup>
              <col style={{ width: '13%' }} />
              <col style={{ width: '17%' }} />
              <col />
              <col style={{ width: '18%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>거래일</th>
                <th>거래처명</th>
                <th>계약기간</th>
                <th>계약금액</th>
                <th>담당자</th>
                <th>계약상태</th>
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2, 3, 4].map((item) => (
                <tr key={item}>
                  <td>2025.10.17</td>
                  <td>서울 스마일 치과</td>
                  <td>2025.10.17 ~ 2025.11.17</td>
                  <td className='t-right'>180,000,000</td>
                  <td>김도현</td>
                  <td>
                    {(item === 0 || item === 4) && (
                      <span className='status blue'>진행중</span>
                    )}
                    {(item === 1 || item === 3) && (
                      <span className='status orange'>종료예정</span>
                    )}
                    {item === 2 && <span className='status grey'>종료</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
};

export default DashboardPublish1;
