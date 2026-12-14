import React from 'react';
import styles from './ProductSelection.module.css';

const ProductSelection = () => {
  return (
    <div
      className={styles.container}
      style={{ width: '1077px', height: '799px' }}
    >
      {/* Background */}
      <div className={styles.background}></div>

      {/* Header */}
      <div className={styles.header}>
        <span className={styles.title}>상품 선택</span>
        <div className={styles.closeButton}>
          <div className={styles.closeIcon}></div>
        </div>
      </div>

      {/* Divider */}
      <div className={styles.divider}></div>

      {/* Search Results */}
      <div className={styles.searchResults}>검색 결과 18건</div>

      {/* Table Divider */}
      <div className={styles.tableDivider}></div>

      {/* Pagination */}
      <div className={styles.pagination}>
        <button className={styles.paginationButton}>
          <span className={styles.paginationIcon}>&lt;&lt;</span>
        </button>
        <button className={styles.paginationButton}>
          <span className={styles.paginationIcon}>&lt;</span>
        </button>
        <button className={`${styles.pageButton} ${styles.active}`}>1</button>
        <button className={styles.pageButton}>2</button>
        <button className={styles.pageButton}>3</button>
        <button className={styles.pageButton}>4</button>
        <button className={styles.pageButton}>5</button>
        <button className={styles.paginationButton}>
          <span className={styles.paginationIcon}>&gt;</span>
        </button>
        <button className={styles.paginationButton}>
          <span className={styles.paginationIcon}>&gt;&gt;</span>
        </button>
      </div>

      {/* Bottom Divider */}
      <div className={styles.bottomDivider}></div>

      {/* Select Button */}
      <button className={styles.selectButton}>
        <span className={styles.selectButtonText}>선택</span>
      </button>
    </div>
  );
};

export default ProductSelection;
