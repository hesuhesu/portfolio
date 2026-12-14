import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import BalanceCheckPublish1 from './balance-check/BalanceCheckPublish1';
import BalanceCheckPublish2 from './balance-check/BalanceCheckPublish2';
import BalanceCheckPublish3 from './balance-check/BalanceCheckPublish3';
import TableNoDataPublish from './balance-check/TableNoDataPublish';
import BalanceCheckModalPublish from './balance-check/modal/BalanceCheckModalPublish';
import BannerPublish1 from './banner/BannerPublish1';
import BannerPublish2 from './banner/BannerPublish2';
import BannerPublish3 from './banner/BannerPublish3';
import BoardPublish1 from './board/BoardPublish1';
import BoardPublish2 from './board/BoardPublish2';
import BoardPublish3 from './board/BoardPublish3';
import BoardPublish4 from './board/BoardPublish4';
import BoardPublish5 from './board/BoardPublish5';
import BoardPublish6 from './board/BoardPublish6';
import ContractInquiryPublish from './contract-inquiry/ContractInquiryPublish';
import ContractInquiryPublish2 from './contract-inquiry/ContractInquiryPublish2';
import ContractInquiryModalPublish from './contract-inquiry/modal/ContractInquiryModalPublish';
import ContractManagePublish1 from './contract-management/ContractManagePublish1';
import ContractManagePublish2 from './contract-management/ContractManagePublish2';
import ContractManagePublish3 from './contract-management/ContractManagePublish3';
import ContractManagePublish4 from './contract-management/ContractManagePublish4';
import ContractManageModalPublish from './contract-management/modal/ContractManageModalPublish';
import DashboardPublish1 from './dashboard/DashboardPublish1';
import DashboardPublish2 from './dashboard/DashboardPublish2';
import PwChangeModalPublish from './dashboard/modal/PwChangeModalPublish';
import TaxInvoicePublish1 from './tax-invoice/TaxInvoicePublish1';
import TaxInvoicePublish2 from './tax-invoice/TaxInvoicePublish2';
import TaxInvoiceModalPublish from './tax-invoice/modal/TaxInvoiceModalPublish';
import TransactionHistoryPublish1 from './transaction-history/TransactionHistoryPublish1';
import TransactionHistoryPublish2 from './transaction-history/TransactionHistoryPublish2';
import TransactionHistoryPublish3 from './transaction-history/TransactionHistoryPublish3';
import TransactionHistoryModalPublish from './transaction-history/modal/TransactionHistoryModalPublish';
import UserConnectionPublish from './user-connection/UserConnectionPublish';
import UserManagePublish from './user-management/UserManagePublish';
import UserManageModalPublish1 from './user-management/modal/UserManageModalPublish1';
import UserManageModalPublish2 from './user-management/modal/UserManageModalPublish2';
import UserManageModalPublish3 from './user-management/modal/UserManageModalPublish3';
import UserManageModalPublish4 from './user-management/modal/UserManageModalPublish4';

const PublicPublishRouter: React.FC = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 대시보드 */}
      <Route key={key} path={'/dashboard1'} element={<DashboardPublish1 />} />
      <Route key={key} path={'/dashboard2'} element={<DashboardPublish2 />} />
      <Route
        key={key}
        path={'/pw_change_modal'}
        element={<PwChangeModalPublish />}
      />

      {/* 거래 잔액 확인 */}
      <Route
        key={key}
        path={'/balance_check1'}
        element={<BalanceCheckPublish1 />}
      />
      <Route
        key={key}
        path={'/balance_check2'}
        element={<BalanceCheckPublish2 />}
      />
      <Route
        key={key}
        path={'/balance_check3'}
        element={<BalanceCheckPublish3 />}
      />
      <Route
        key={key}
        path={'/table_nodata'}
        element={<TableNoDataPublish />}
      />
      <Route
        key={key}
        path={'/balance_check_modal'}
        element={<BalanceCheckModalPublish />}
      />

      {/* 거래 내역 조회 */}
      <Route
        key={key}
        path={'/transaction_history1'}
        element={<TransactionHistoryPublish1 />}
      />
      <Route
        key={key}
        path={'/transaction_history2'}
        element={<TransactionHistoryPublish2 />}
      />
      <Route
        key={key}
        path={'/transaction_history3'}
        element={<TransactionHistoryPublish3 />}
      />
      <Route
        key={key}
        path={'/transaction_history_modal'}
        element={<TransactionHistoryModalPublish />}
      />

      {/* 세금계산서 내역 조회 */}
      <Route
        key={key}
        path={'/tax_invoice1'}
        element={<TaxInvoicePublish1 />}
      />
      <Route
        key={key}
        path={'/tax_invoice2'}
        element={<TaxInvoicePublish2 />}
      />
      <Route
        key={key}
        path={'/tax_invoice_modal'}
        element={<TaxInvoiceModalPublish />}
      />

      {/* 계약 조회 */}
      <Route
        key={key}
        path={'/contract_inquiry'}
        element={<ContractInquiryPublish />}
      />
      <Route
        key={key}
        path={'/contract_inquiry_modal'}
        element={<ContractInquiryModalPublish />}
      />
      <Route
        key={key}
        path={'/contract_inquiry2_mo'}
        element={<ContractInquiryPublish2 />}
      />

      {/* 계약 관리 - 영업담당자/통합관리자 */}
      <Route
        key={key}
        path={'/contract_manage1'}
        element={<ContractManagePublish1 />}
      />
      <Route
        key={key}
        path={'/contract_manage_modal'}
        element={<ContractManageModalPublish />}
      />

      <Route
        key={key}
        path={'/contract_register'}
        element={<ContractManagePublish2 />}
      />
      <Route
        key={key}
        path={'/contract_detail'}
        element={<ContractManagePublish3 />}
      />
      <Route
        key={key}
        path={'/contract_modify'}
        element={<ContractManagePublish4 />}
      />

      {/* 게시판 */}
      <Route key={key} path={'/board_list'} element={<BoardPublish1 />} />
      <Route key={key} path={'/board_detail'} element={<BoardPublish2 />} />

      {/* 게시판 - 통합관리자 */}
      <Route key={key} path={'/board_list2'} element={<BoardPublish3 />} />
      <Route key={key} path={'/board_register'} element={<BoardPublish4 />} />
      <Route key={key} path={'/board_detail2'} element={<BoardPublish5 />} />
      <Route key={key} path={'/board_modify'} element={<BoardPublish6 />} />

      {/* 사용자 계정 관리 */}
      <Route key={key} path={'/user_manage'} element={<UserManagePublish />} />
      <Route
        key={key}
        path={'/user_manage_modal1'}
        element={<UserManageModalPublish1 />}
      />
      <Route
        key={key}
        path={'/user_manage_modal2'}
        element={<UserManageModalPublish2 />}
      />
      <Route
        key={key}
        path={'/user_manage_modal3'}
        element={<UserManageModalPublish3 />}
      />
      <Route
        key={key}
        path={'/user_manage_modal4'}
        element={<UserManageModalPublish4 />}
      />

      {/* 사용자 접속/이용 통계 */}
      <Route
        key={key}
        path={'/user_connection'}
        element={<UserConnectionPublish />}
      />

      {/* 배너 관리 */}
      <Route key={key} path={'/banner_list'} element={<BannerPublish1 />} />
      <Route key={key} path={'/banner_register'} element={<BannerPublish2 />} />
      <Route key={key} path={'/banner_modify'} element={<BannerPublish3 />} />
    </Routes>
  );
};

export default PublicPublishRouter;
