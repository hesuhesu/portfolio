import React from 'react';
import styles from './ProductSelection.module.css';

const ProductSelection = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.title}>상품 선택</span>
        <div className={styles.icon}></div>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.searchResult}>
        <span>검색 결과 18건</span>
      </div>

      <div className={styles.tableContainer}>
        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '140px' }} />
              <col />
              <col style={{ width: '200px' }} />
              <col style={{ width: '125px' }} />
              <col style={{ width: '125px' }} />
              <col style={{ width: '125px' }} />
              <col style={{ width: '125px' }} />
              <col style={{ width: '150px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>발행일자</th>
                <th>과세</th>
                <th>공급받는자 상호</th>
                <th>사업자번호</th>
                <th>대표자</th>
                <th>공급가액(원)</th>
                <th>세액(원)</th>
                <th>합계</th>
                <th>상세보기</th>
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                <tr key={item} className={item == 0 ? 'grey' : ''}>
                  <td className="text-center">{item + 1}</td>
                  <td className="text-center">2023-09-11</td>
                  <td className="text-center">과세</td>
                  <td>상호</td>
                  <td className="text-center">000-00-00000</td>
                  <td className="text-center">김청아</td>
                  <td className="text-end">218,000</td>
                  <td className="text-end">21,800</td>
                  <td className="text-end">239,800</td>
                  <td className="text-center">
                    <button className="btn btn-light w-68px btn_xs px-0 m-auto">
                      상세보기
                    </button>
                  </td>
                </tr>
              ))}
              <tr className="sum">
                <td className="text-center f-semibold f-15" colSpan={6}>
                  합계
                </td>
                <td className="text-end">2,180,000</td>
                <td className="text-end">218,000</td>
                <td className="text-end">2,398,000</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className={styles.bottomDivider}></div>

      <div className="row mt-25px">
        <div className="col-12">
          <div className={styles.paginationContainer}>
            <ul>
              <li className="pg_nav disabled">
                <img
                  src={
                    process.env.PUBLIC_URL +
                    '/assets/icons/pg_first_disabled.png'
                  }
                  alt="First Page"
                />
              </li>
              <li className="pg_nav disabled">
                <img
                  src={
                    process.env.PUBLIC_URL +
                    '/assets/icons/pg_prev_disabled.png'
                  }
                  alt="Previous Page"
                />
              </li>
              <li className="active">1</li>
              <li>2</li>
              <li>3</li>
              <li>4</li>
              <li>5</li>
              <li className="pg_nav">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
                  alt="Next Page"
                />
              </li>
              <li className="pg_nav">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_last.png'}
                  alt="Last Page"
                />
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.selectButtonContainer}>
        <button className={styles.selectButton}>
          <span>선택</span>
        </button>
      </div>
    </div>
  );
};

export default ProductSelection;
