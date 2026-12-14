import React from 'react';
import styles from './ProductSelection.module.css';

const ProductSelection = () => {
  return (
    <div className={styles.container} style={{ width: '1077px' }}>
      <div className={styles.header}>
        <span className={styles.title}>상품 선택</span>
        <div className={styles.closeButton}>
          <div className={styles.closeIcon}></div>
        </div>
      </div>
      
      <div className={styles.divider}></div>
      
      <div className={styles.searchResult}>검색 결과 18건</div>
      
      <div className={styles.tableDivider}></div>
      
      <div className={styles.pagination}>
        <div className={styles.paginationItem}>
          <div className={styles.paginationFirst}></div>
        </div>
        <div className={styles.paginationItem}>
          <div className={styles.paginationPrev}></div>
        </div>
        <div className={`${styles.paginationItem} ${styles.active}`}>1</div>
        <div className={styles.paginationItem}>2</div>
        <div className={styles.paginationItem}>3</div>
        <div className={styles.paginationItem}>4</div>
        <div className={styles.paginationItem}>5</div>
        <div className={styles.paginationItem}>
          <div className={styles.paginationNext}></div>
        </div>
        <div className={styles.paginationItem}>
          <div className={styles.paginationLast}></div>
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