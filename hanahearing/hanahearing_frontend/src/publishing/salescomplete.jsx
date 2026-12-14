import React from 'react';
import styles from './SalesInquiry.module.css';

const SalesInquiry = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span
          className={styles.title}
          style={{ color: 'rgba(0, 119, 194, 1)' }}
        >
          판매 조회
        </span>
        <div className={styles.iconGroup}>
          {/* Icon group implementation */}
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTitle}>기본정보</span>
          <div className={styles.iconGroup}>
            {/* Icon group implementation */}
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <div className={styles.tableRow}>
            <div className={styles.tableHeaderCell}>판매번호</div>
            <div className={styles.tableCell}>A110-0101</div>
            <div className={styles.tableHeaderCell}>고객명</div>
            <div className={styles.tableCell}>강지라</div>
          </div>
          <div className={styles.tableRow}>
            <div className={styles.tableHeaderCell}>상태</div>
            <div className={styles.tableCell}>판매 완료</div>
            <div className={styles.tableHeaderCell}>담당자</div>
            <div className={styles.tableCell}>홍길동</div>
          </div>
          <div className={styles.tableRow}>
            <div className={styles.tableHeaderCell}>센터명</div>
            <div className={styles.tableCell}>하나헤어링 강남점</div>
            <div className={styles.tableHeaderCell}>휴대폰 번호</div>
            <div className={styles.tableCell}>010-1234-5678</div>
          </div>
          <div className={styles.tableRow}>
            <div className={styles.tableHeaderCell}>판매일</div>
            <div className={styles.tableCell}>2024.10.14</div>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTitle}>판매목록</span>
          <div className={styles.iconGroup}>
            {/* Icon group implementation */}
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <div className={styles.tableHeaderRow}>
            <div className={styles.tableHeaderCell}>상품코드</div>
            <div className={styles.tableHeaderCell}>제조사</div>
            <div className={styles.tableHeaderCell}>분류</div>
            <div className={styles.tableHeaderCell}>상품명</div>
            <div className={styles.tableHeaderCell}>시리얼 번호</div>
            <div className={styles.tableHeaderCell}>방향</div>
            <div className={styles.tableHeaderCell}>판매가(원)</div>
            <div className={styles.tableHeaderCell}>판매 수량</div>
            <div className={styles.tableHeaderCell}>판매 금액(원)</div>
          </div>

          {/* Table rows with data */}
          <div className={styles.tableRow}>
            <div className={styles.tableCell}>SK1029</div>
            <div className={styles.tableCell}>Starkey</div>
            <div className={styles.tableCell}>보청기</div>
            <div className={styles.tableCell}>Starkey 3 Series 1</div>
            <div className={styles.tableCell}>SK0025</div>
            <div className={styles.tableCell}>Lt</div>
            <div className={styles.tableCell}>150,000</div>
            <div className={styles.tableCell}>2</div>
            <div className={styles.tableCell}>150,000</div>
          </div>

          {/* More rows... */}

          <div className={styles.tableFooterRow}>
            <div className={styles.tableFooterCell} colSpan="6">
              합계
            </div>
            <div className={styles.tableFooterCell}>6</div>
            <div className={styles.tableFooterCell}>900,000</div>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTitle}>결제 정보</span>
          <div className={styles.iconGroup}>
            {/* Icon group implementation */}
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <div className={styles.tableRow}>
            <div className={styles.tableHeaderCell}>결제 금액</div>
            <div className={styles.tableCell}>700,000원</div>
            <div className={styles.tableHeaderCell}>결제 수단</div>
            <div className={styles.tableCell}>신용카드</div>
          </div>
          <div className={styles.tableRow}>
            <div className={styles.tableHeaderCell}>결제 상태</div>
            <div className={styles.tableCell}>결제 완료</div>
            <div className={styles.tableHeaderCell}>결제 일시</div>
            <div className={styles.tableCell}>2024.10.04 11:22:34</div>
          </div>
        </div>

        <div className={styles.buttonGroup}>
          <button className={styles.listButton}>목록</button>
          <button className={styles.cancelButton}>판매취소</button>
        </div>
      </div>
    </div>
  );
};

export default SalesInquiry;
