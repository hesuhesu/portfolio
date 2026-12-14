/**
 * @file 앱 전역 my_table 컬럼 리사이즈 활성화
 */

import { useEffect } from 'react';
import { enableGlobalMyTableColumnResize } from '../components/table/attachColumnResize';
import '../components/table/my-table-enhance.scss';

/** App 셸에서 1회 호출 — 모든 `.my_table` 헤더 컬럼 드래그 리사이즈 */
export const useGlobalMyTableColumnResize = () => {
  useEffect(() => enableGlobalMyTableColumnResize(), []);
};
