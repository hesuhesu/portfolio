import React from 'react';
import styles from './ProductSelection.module.css';

const ProductSelection = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.title}>상품 선택</span>
        <div className={styles.closeButton}>
          <div className={styles.closeIcon}></div>
        </div>
      </div>
      <div className={styles.divider}></div>

      <div className={styles.searchResult}>검색 결과 18건</div>
      <div className={styles.tableDivider}></div>

      {/* Table would go here */}

      <div className={styles.pagination}>
        <div className={styles.paginationItem}>
          <div className={styles.paginationIcon}>&lt;&lt;</div>
        </div>
        <div className={styles.paginationItem}>
          <div className={styles.paginationIcon}>&lt;</div>
        </div>
        <div className={`${styles.paginationItem} ${styles.active}`}>
          <span>1</span>
        </div>
        <div className={styles.paginationItem}>
          <span>2</span>
        </div>
        <div className={styles.paginationItem}>
          <span>3</span>
        </div>
        <div className={styles.paginationItem}>
          <span>4</span>
        </div>
        <div className={styles.paginationItem}>
          <span>5</span>
        </div>
        <div className={styles.paginationItem}>
          <div className={styles.paginationIcon}>&gt;</div>
        </div>
        <div className={styles.paginationItem}>
          <div className={styles.paginationIcon}>&gt;&gt;</div>
        </div>
      </div>

      <div className={styles.bottomDivider}></div>

      <button className={styles.selectButton}>
        <span>선택</span>
      </button>
    </div>
  );
};

export default ProductSelection;
