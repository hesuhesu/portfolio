import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../App';
import PrivateLayout from '../common/layout/PrivateLayout';
import PublicLayout from '../common/layout/PublicLayout';
import NotFound from '../page/NotFound';
import Account from '../page/account/Account';
import Bill from '../page/bill/Bill';
import Board from '../page/board/Board';
import Customer from '../page/customer/Customer';
import Dashboard from '../page/dashboard/Dashboard';
import Deposit from '../page/deposit/Deposit';
import Franchise from '../page/franchise/Franchise';
import Incoming from '../page/incoming/Incomming';
import Insurance from '../page/insurance/Insurance';
import Inventory from '../page/inventory/Inventory';
import Login from '../page/login/Login';
import Order from '../page/order/Order';
import Policy from '../page/policy/Policy';
import Product from '../page/product/Product';
import Revenues from '../page/revenues/Revenues';
import Sales from '../page/sales/Sales';
import Schedule from '../page/schedule/Schedule';
import Setup from '../page/setup/Setup';
import SMS from '../page/sms/SMS';
import Statistics from '../page/statistics/Statistics';
import AppManagement from '../page/app-management/AppManagement';
import Tax from '../page/tax/Tax';
import { AccountAcceptanceManagePublish } from '../publishing/AccountAcceptanceManagePublish';
import { AffiliateContractManagePublish } from '../publishing/AffiliateContractManagePublish';
import { AffiliateManagePublish } from '../publishing/AffiliateManagePublish';
import { AffiliateManagePublish2 } from '../publishing/AffiliateManagePublish2';
import { AffiliateRegisterPublish } from '../publishing/AffiliateRegisterPublish';
import { AlertsPublish } from '../publishing/AlertsPublish';
import { AnnouncementDetailsPublish } from '../publishing/AnnouncementDetailsPublish';
import { AnnouncementsPublish } from '../publishing/AnnouncementsPublish';
import { BillInquiryPublish } from '../publishing/BillInquiryPublish';
import { BillManagePublish } from '../publishing/BillManagePublish';
import { BillManagePublish2 } from '../publishing/BillManagePublish2';
import { CustomerInquiryPublish } from '../publishing/CustomerInquiryPublish';
import { CustomerInquiryPublish2 } from '../publishing/CustomerInquiryPublish2';
import { CustomerInquiryPublish3 } from '../publishing/CustomerInquiryPublish3';
import { CustomerInquiryPublish4 } from '../publishing/CustomerInquiryPublish4';
import { CustomerManagePublish } from '../publishing/CustomerManagePublish';
import { DashboardPublish } from '../publishing/DashboardPublish';
import { DepositFollowupPublish } from '../publishing/DepositFollowupPublish';
import { DepositFollowupPublish2 } from '../publishing/DepositFollowupPublish2';
import { DepositFollowupPublish3 } from '../publishing/DepositFollowupPublish3';
import { DepositInquiryPublish } from '../publishing/DepositInquiryPublish';
import { DepositInquiryPublish2 } from '../publishing/DepositInquiryPublish2';
import { DepositInquiryPublish3 } from '../publishing/DepositInquiryPublish3';
import { FindIdPublish } from '../publishing/FindIdPublish';
import { FindIdPublish2 } from '../publishing/FindIdPublish2';
import { FindIdPublish3 } from '../publishing/FindIdPublish3';
import { FindPasswordPublish } from '../publishing/FindPasswordPublish';
import { FindPasswordPublish2 } from '../publishing/FindPasswordPublish2';
import { IncentiveInquiryPublish } from '../publishing/IncentiveInquiryPublish';
import { IncentiveViewPublish } from '../publishing/IncentiveViewPublish';
import { IncomingManageDetailPublish } from '../publishing/IncomingManageDetailPublish';
import { IncomingManagePublish } from '../publishing/IncomingManagePublish';
import { InventoryManagePublish } from '../publishing/InventoryManagePublish';
import { LoginPublish } from '../publishing/LoginPublish';
import { MedicalBenefitsPublish } from '../publishing/MedicalBenefitsPublish';
import { MedicalDeviceClaimFilePublish } from '../publishing/MedicalDeviceClaimFilePublish';
import { MedicalDeviceClaimFormPublish } from '../publishing/MedicalDeviceClaimFormPublish';
import { MedicalHearingAidClaimFilePublish } from '../publishing/MedicalHearingAidClaimFilePublish';
import { MedicalHearingAidClaimFormPublish } from '../publishing/MedicalHearingAidClaimFormPublish';
import { MedicalHearingAidManagePublish } from '../publishing/MedicalHearingAidManagePublish';
import { MemberTermsPublish } from '../publishing/MemberTermsPublish';
import { MembershipSignupPublish } from '../publishing/MembershipSignupPublish';
import { MergeDuplicateCustomersPublish } from '../publishing/MergeDuplicateCustomersPublish';
import { NoticeDetailsPublish } from '../publishing/NoticeDetailsPublish';
import { NoticeboardPublish } from '../publishing/NoticeboardPublish';
import { OneOneListPublish } from '../publishing/OneOneListPublish';
import { OrderCancelPublish } from '../publishing/OrderCancelPublish';
import { OrderCompletedPublish } from '../publishing/OrderCompletedPublish';
import { OrderListPublish } from '../publishing/OrderListPublish';
import { OrderRegistrationPublish } from '../publishing/OrderRegistrationPublish';
import { OrderRegistrationPublish2 } from '../publishing/OrderRegistrationPublish2';
import { OrderRegistrationPublish3 } from '../publishing/OrderRegistrationPublish3';
import { OrderRegistrationPublish4 } from '../publishing/OrderRegistrationPublish4';
import { OrdersDetailsPublish } from '../publishing/OrdersDetailsPublish';
import { OrdersDetailsPublish2 } from '../publishing/OrdersDetailsPublish2';
import { OrdersDetailsPublish3 } from '../publishing/OrdersDetailsPublish3';
import { OrdersManagePublish } from '../publishing/OrdersManagePublish';
import { PostDetailsPublish } from '../publishing/PostDetailsPublish';
import { PostEditPublish } from '../publishing/PostEditPublish';
import { PostViewCommentPublish } from '../publishing/PostViewCommentPublish';
import { ProductClassificationPublish } from '../publishing/ProductClassificationPublish';
import { ProductClassificationPublish2 } from '../publishing/ProductClassificationPublish2';
import { ProductDetailsPublish } from '../publishing/ProductDetailsPublish';
import { ProductManageModal1 } from '../publishing/ProductManageModal1';
import { ProductManageModal2 } from '../publishing/ProductManageModal2';
import { ProductManagePublish } from '../publishing/ProductManagePublish';
import { ProductRegisterPublish } from '../publishing/ProductRegisterPublish';
import ProductSelection from '../publishing/ProductSelection';
import { RegisterForDeliveryPublish } from '../publishing/RegisterForDeliveryPublish';
import { RegisterForDeliveryPublish2 } from '../publishing/RegisterForDeliveryPublish2';
import { RegisterForDeliveryPublish3 } from '../publishing/RegisterForDeliveryPublish3';
import { RepairInquiryPublish } from '../publishing/RepairInquiryPublish';
import { RepairManagePublish } from '../publishing/RepairManagePublish';
import { ReturnInquiryPublish } from '../publishing/ReturnInquiryPublish';
import { ReturnManagePublish } from '../publishing/ReturnManagePublish';
import { SMSManagePublish } from '../publishing/SMSManagePublish';
import { SMSManagePublish2 } from '../publishing/SMSManagePublish2';
import { SalesAndIncomeEditPublish } from '../publishing/SalesAndIncomeEditPublish';
import { SalesAndIncomeManagePublish } from '../publishing/SalesAndIncomeManagePublish';
import { SalesInquiryManagePublish } from '../publishing/SalesInquiryManagePublish';
import { SalesManagePublish } from '../publishing/SalesManagePublish';
import { SalesRegisterPublish } from '../publishing/SalesRegisterPublish';
import { SalesStatusPublish } from '../publishing/SalesStatusPublish';
import { SalesStatusPublish2 } from '../publishing/SalesStatusPublish2';
import { SalesViewPublish } from '../publishing/SalesViewPublish';
import { SettingEditPublish } from '../publishing/SettingEditPublish';
import { SettingViewPublish } from '../publishing/SettingViewPublish';
import { StatisticsDetailPublish } from '../publishing/StatisticsDetailPublish';
import { StatisticsManagePublish } from '../publishing/StatisticsManagePublish';
import { NewPostPublish } from '../publishing/SubmitNewPostPublish';
import { SurveyInputPublish } from '../publishing/SurveyInputPublish';
import { SurveyManageListPublish } from '../publishing/SurveyManageListPublish';
import { SurveyRegistrationPublish } from '../publishing/SurveyRegistrationPublish';
import { SurveyResultPublish } from '../publishing/SurveyResultPublish';
import { TaxInvoiceDetailsPublish } from '../publishing/TaxInvoiceDetailsPublish';
import { TaxInvoiceListPublish } from '../publishing/TaxInvoiceListPublish';
import { TermsPrivacyPublish } from '../publishing/TermsPrivacyPublish';
import { TrialWearManagePublish } from '../publishing/TrailWearManagePublish';
import { UploadCustomerDataPublish } from '../publishing/UploadCustomerDataPublish';
import { VerificationNumberPublish } from '../publishing/VerificationNumberPublish';
import { Welcome } from '../publishing/Welcome';

import InquiryPrivacy from '../common/layout/InquiryPrivacy';
import MobileLayout from '../common/layout/MobileLayout';
import Experience from '../page/experience/Experience';
import HqInvoice from '../page/hq_invoice/HqInvoice';
import HqProcessing from '../page/hq_processing/HqProcessing';
import ServiceJourneyRollbackHq from '../page/service-journey-rollback/ServiceJourneyRollbackHq';
import Incentive from '../page/incentive/Incentive';
import MemberTermDetail from '../page/login/sign_up/features/MemberTermDetail';
import MobileBill from '../page/mobile-bill/MobileBill';
import MobileCustomer from '../page/mobile-customer/MobileCustomer';
import MobileCustomerPaymentResult from '../page/mobile-customer/detail/middle/mobilePayment/MobileCustomerPaymentResult';
import MobileDashboard from '../page/mobile-dashboard/MobileDashboard';
import MobileOrder from '../page/mobile-order/MobileOrder';
import Repair from '../page/repair/Repair';
import Returns from '../page/returns/Returns';
import { AiAdviceTypingEffectPublish } from '../publishing/AiAdviceTypingEffectPublish';
import { AudiogramPrintPublish } from '../publishing/AudiogramPrintPublish';
import { BillManagePublish3 } from '../publishing/BillManagePublish3';
import { CustomerInquiryPrivacyModalPublish } from '../publishing/CustomerInquiryPrivacyModalPublish';
import { CustomerInquiryPublish5 } from '../publishing/CustomerInquiryPublish5';
import { CustomerInquiryPublish6 } from '../publishing/CustomerInquiryPublish6';
import { CustomerInquiryPublish7 } from '../publishing/CustomerInquiryPublish7';
import { CustomerInquiryPublish8 } from '../publishing/CustomerInquiryPublish8';
import { DashboardPublish2 } from '../publishing/DashboardPublish2';
import { DashboardPublish3 } from '../publishing/DashboardPublish3';
import { DashboardPublish4 } from '../publishing/DashboardPublish4';
import { HeadquarterProcessingPublish } from '../publishing/HeadquarterProcessingPublish';
import { OrdersDetailsPublish4 } from '../publishing/OrdersDetailsPublish4';
import { SalesChartPublish1 } from '../publishing/SalesChartPublish1';
import { SalesChartPublish2 } from '../publishing/SalesChartPublish2';
import { SalesChartPublish3 } from '../publishing/SalesChartPublish3';
import { SalesChartPublish4 } from '../publishing/SalesChartPublish4';
import { ScheduleManagePublish } from '../publishing/ScheduleManagePublish';
import { StatisticsNewModalPublish } from '../publishing/StatisticsNewModalPublish';
import { StatisticsNewPublish } from '../publishing/StatisticsNewPublish';
import { TermsModalPublish } from '../publishing/TermsModalPublish';
import { BillInquiryPublishMobile } from '../publishing/mobile/BillInquiryPublishMobile';
import { CustmorDetailPublishMobile } from '../publishing/mobile/CustmorDetailPublishMobile';
import { CustomerInquiryPrivacyModalPublishMobile } from '../publishing/mobile/CustomerInquiryPrivacyModalPublishMobile';
import { DashboardPublishMobile } from '../publishing/mobile/DashboardPublishMobile';
import { OrdersDetailsPublishMobile } from '../publishing/mobile/OrdersDetailsPublishMobile';
import { OrdersManagePublishMobile } from '../publishing/mobile/OrdersManagePublishMobile';
import { StatisticsNewPublish2 } from '../publishing/StatisticsNewPublish2';

const publishWithMenuRouteList = [
  {
    // TODO: If another element is added to this list, please delete this element.
    path: 'example',
    element: <>example</>,
  },
];

const publishWithoutMenuRouteList = [
  {
    path: 'welcome',
    element: <Welcome />,
  },
  {
    path: 'alerts',
    element: <AlertsPublish />,
  },
  {
    path: 'login',
    element: <LoginPublish />,
  },
  {
    path: 'product_manage',
    element: <ProductManagePublish />,
  },
  {
    path: 'product_register',
    element: <ProductRegisterPublish />,
  },
  {
    path: 'sales_inquiry',
    element: <SalesInquiryManagePublish />,
  },
  {
    path: 'product_modal1',
    element: <ProductManageModal1 />,
  },
  {
    path: 'product_modal2',
    element: <ProductManageModal2 />,
  },
  {
    path: 'product_details',
    element: <ProductDetailsPublish />,
  },
  {
    path: 'member_terms',
    element: <MemberTermsPublish />,
  },
  {
    path: 'member_signup',
    element: <MembershipSignupPublish />,
  },
  {
    path: 'findid',
    element: <FindIdPublish />,
  },
  {
    path: 'verify_num',
    element: <VerificationNumberPublish />,
  },
  {
    path: 'findid_2',
    element: <FindIdPublish2 />,
  },
  {
    path: 'findid_3',
    element: <FindIdPublish3 />,
  },
  {
    path: 'findpassword',
    element: <FindPasswordPublish />,
  },
  {
    path: 'findpassword_2',
    element: <FindPasswordPublish2 />,
  },
  {
    path: 'product_class',
    element: <ProductClassificationPublish />,
  },
  {
    path: 'product_class2',
    element: <ProductClassificationPublish2 />,
  },
  {
    path: 'affiliate_manage',
    element: <AffiliateManagePublish />,
  },
  {
    path: 'affiliate_manage2',
    element: <AffiliateManagePublish2 />,
  },
  {
    path: 'affiliate_contract',
    element: <AffiliateContractManagePublish />,
  },
  {
    path: 'affiliate_register',
    element: <AffiliateRegisterPublish />,
  },
  {
    path: 'orders_manage',
    element: <OrdersManagePublish />,
  },
  {
    path: 'order_detail',
    element: <OrdersDetailsPublish />,
  },
  {
    path: 'order_detail2',
    element: <OrdersDetailsPublish2 />,
  },
  {
    path: 'order_detail3',
    element: <OrdersDetailsPublish3 />,
  },
  {
    path: 'order_detail4',
    element: <OrdersDetailsPublish4 />,
  },
  {
    path: 'order_register',
    element: <OrderRegistrationPublish />,
  },
  {
    path: 'inventory_manage',
    element: <InventoryManagePublish />,
  },
  {
    path: 'order_register2',
    element: <OrderRegistrationPublish2 />,
  },
  {
    path: 'order_register3',
    element: <OrderRegistrationPublish3 />,
  },
  {
    path: 'order_register4',
    element: <OrderRegistrationPublish4 />,
  },
  {
    path: 'order_completed',
    element: <OrderCompletedPublish />,
  },
  {
    path: 'order_cancel',
    element: <OrderCancelPublish />,
  },
  {
    path: 'incoming_manage',
    element: <IncomingManagePublish />,
  },
  {
    path: 'incoming_manage_detail',
    element: <IncomingManageDetailPublish />,
  },
  {
    path: 'register_delivery',
    element: <RegisterForDeliveryPublish />,
  },
  {
    path: 'register_delivery2',
    element: <RegisterForDeliveryPublish2 />,
  },
  {
    path: 'order_list',
    element: <OrderListPublish />,
  },
  {
    path: 'register_delivery3',
    element: <RegisterForDeliveryPublish3 />,
  },
  {
    path: 'deposit_inquiry',
    element: <DepositInquiryPublish />,
  },
  {
    path: 'deposit_inquiry2',
    element: <DepositInquiryPublish2 />,
  },
  {
    path: 'deposit_inquiry3',
    element: <DepositInquiryPublish3 />,
  },
  {
    path: 'deposit_followup',
    element: <DepositFollowupPublish />,
  },
  {
    path: 'deposit_followup2',
    element: <DepositFollowupPublish2 />,
  },
  {
    path: 'deposit_followup3',
    element: <DepositFollowupPublish3 />,
  },
  {
    path: 'sales_income_manage',
    element: <SalesAndIncomeManagePublish />,
  },
  {
    path: 'sales_income_edit',
    element: <SalesAndIncomeEditPublish />,
  },
  {
    path: 'sales_status',
    element: <SalesStatusPublish />,
  },
  {
    path: 'sales_status2',
    element: <SalesStatusPublish2 />,
  },
  {
    path: 'bills_inquiry',
    element: <BillInquiryPublish />,
  },
  {
    path: 'noticeboard',
    element: <NoticeboardPublish />,
  },
  {
    path: 'notice_details',
    element: <NoticeDetailsPublish />,
  },
  {
    path: 'oneone_list',
    element: <OneOneListPublish />,
  },
  {
    path: 'post_details',
    element: <PostDetailsPublish />,
  },
  {
    path: 'post_edit',
    element: <PostEditPublish />,
  },
  {
    path: 'new_post',
    element: <NewPostPublish />,
  },
  {
    path: 'post_view_comment',
    element: <PostViewCommentPublish />,
  },
  {
    path: 'announcements',
    element: <AnnouncementsPublish />,
  },
  {
    path: 'announcement_detail',
    element: <AnnouncementDetailsPublish />,
  },
  {
    path: 'sms_list',
    element: <SMSManagePublish />,
  },
  {
    path: 'sms_list2',
    element: <SMSManagePublish2 />,
  },
  {
    path: 'survey_list',
    element: <SurveyManageListPublish />,
  },
  {
    path: 'survey_register',
    element: <SurveyRegistrationPublish />,
  },
  {
    path: 'survey_input',
    element: <SurveyInputPublish />,
  },
  {
    path: 'survey_result',
    element: <SurveyResultPublish />,
  },
  {
    path: 'tax_invoice',
    element: <TaxInvoiceListPublish />,
  },
  {
    path: 'tax_invoice_detail',
    element: <TaxInvoiceDetailsPublish />,
  },
  {
    path: 'bills_manage',
    element: <BillManagePublish />,
  },
  {
    path: 'bills_manage2',
    element: <BillManagePublish2 />,
  },
  {
    path: 'bills_manage3',
    element: <BillManagePublish3 />,
  },
  {
    path: 'account_acceptance',
    element: <AccountAcceptanceManagePublish />,
  },
  {
    path: 'setting_view',
    element: <SettingViewPublish />,
  },
  {
    path: 'setting_edit',
    element: <SettingEditPublish />,
  },
  {
    path: 'stats_manage',
    element: <StatisticsManagePublish />,
  },
  {
    path: 'stats_detail',
    element: <StatisticsDetailPublish />,
  },
  // 통계 페이지 리뉴얼
  {
    path: 'stats_new',
    element: <StatisticsNewPublish />,
  },
  {
    path: 'stats_new2',
    element: <StatisticsNewPublish2 />,
  },
  {
    path: 'stats_new_modal',
    element: <StatisticsNewModalPublish />,
  },
  {
    path: 'productselection',
    element: <ProductSelection />,
  },
  {
    path: 'sales_manage',
    element: <SalesManagePublish />,
  },
  {
    path: 'sales_view',
    element: <SalesViewPublish />,
  },
  {
    path: 'sales_register',
    element: <SalesRegisterPublish />,
  },
  {
    path: 'repair_manage',
    element: <RepairManagePublish />,
  },
  {
    path: 'repair_inquiry',
    element: <RepairInquiryPublish />,
  },
  {
    path: 'customer_manage',
    element: <CustomerManagePublish />,
  },
  {
    path: 'upload_customer_data',
    element: <UploadCustomerDataPublish />,
  },
  {
    path: 'merge_duplicate',
    element: <MergeDuplicateCustomersPublish />,
  },
  {
    path: 'customer_inquiry',
    element: <CustomerInquiryPublish />,
  },
  {
    path: 'customer_inquiry2',
    element: <CustomerInquiryPublish2 />,
  },
  {
    path: 'customer_inquiry3',
    element: <CustomerInquiryPublish3 />,
  },
  {
    path: 'customer_inquiry4',
    element: <CustomerInquiryPublish4 />,
  },
  {
    path: 'customer_inquiry5',
    element: <CustomerInquiryPublish5 />,
  },
  {
    path: 'customer_inquiry6',
    element: <CustomerInquiryPublish6 />,
  },
  {
    path: 'customer_inquiry7',
    element: <CustomerInquiryPublish7 />,
  },
  {
    path: 'customer_inquiry8',
    element: <CustomerInquiryPublish8 />,
  },
  {
    path: 'customer_inquiry_privacy_modal',
    element: <CustomerInquiryPrivacyModalPublish />,
  },
  {
    path: 'audiogram_print',
    element: <AudiogramPrintPublish />,
  },
  {
    path: 'terms_privacy',
    element: <TermsPrivacyPublish />,
  },
  {
    path: 'incentive_inquiry',
    element: <IncentiveInquiryPublish />,
  },
  {
    path: 'incentive_view',
    element: <IncentiveViewPublish />,
  },
  {
    path: 'return_manage',
    element: <ReturnManagePublish />,
  },
  {
    path: 'return_inquiry',
    element: <ReturnInquiryPublish />,
  },
  {
    path: 'medical_benefit',
    element: <MedicalBenefitsPublish />,
  },
  {
    path: 'medical_benefit_claimform',
    element: <MedicalDeviceClaimFormPublish />,
  },
  {
    path: 'medical_benefit_claimfile',
    element: <MedicalDeviceClaimFilePublish />,
  },
  {
    path: 'medical_hearingaid_manage',
    element: <MedicalHearingAidManagePublish />,
  },
  {
    path: 'medical_hearingaid_claimform',
    element: <MedicalHearingAidClaimFormPublish />,
  },
  {
    path: 'medical_hearingaid_claimfile',
    element: <MedicalHearingAidClaimFilePublish />,
  },
  {
    path: 'trail_wear_manage',
    element: <TrialWearManagePublish />,
  },
  {
    path: 'schedule_manage',
    element: <ScheduleManagePublish />,
  },
  {
    path: 'dashboard',
    element: <DashboardPublish />,
  },
  {
    path: 'dashboard2',
    element: <DashboardPublish2 />,
  },
  {
    path: 'dashboard3',
    element: <DashboardPublish3 />,
  },
  {
    path: 'dashboard4',
    element: <DashboardPublish4 />,
  },
  {
    path: 'headquarter_processing',
    element: <HeadquarterProcessingPublish />,
  },
  {
    path: 'ai_advice_typing_effect',
    element: <AiAdviceTypingEffectPublish />,
  },
  {
    path: 'sales_chart1',
    element: <SalesChartPublish1 />,
  },
  {
    path: 'sales_chart2',
    element: <SalesChartPublish2 />,
  },
  {
    path: 'sales_chart3',
    element: <SalesChartPublish3 />,
  },
  {
    path: 'sales_chart4',
    element: <SalesChartPublish4 />,
  },
  {
    path: 'terms_modal',
    element: <TermsModalPublish />,
  },
  {
    path: 'mobile_bill_inquiry',
    element: <BillInquiryPublishMobile />,
  },
  {
    path: 'mobile_orders_manage',
    element: <OrdersManagePublishMobile />,
  },
  {
    path: 'mobile_orders_detail',
    element: <OrdersDetailsPublishMobile />,
  },
  {
    path: 'mobile_dashboard',
    element: <DashboardPublishMobile />,
  },
  {
    path: 'mobile_customer_inquiry_privacy',
    element: <CustomerInquiryPrivacyModalPublishMobile />,
  },
  {
    path: 'mobile_customer_detail',
    element: <CustmorDetailPublishMobile />,
  },
];

const path = process.env['REACT_APP_URL_PATH'] ?? '/';

const RouterConfig = createBrowserRouter([
  {
    path: path,
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        element: (
          // TODO: guard
          // <>{accessToken ? <Navigate to="dashboard" replace/> : <Navigate to="login" replace/>}</>
          <Navigate to="login" replace />
        ),
        index: true,
      },
      {
        path: 'mobile/payment/result/:saleId',
        element: <MobileCustomerPaymentResult />,
      },
      {
        children: [
          {
            element: <MobileLayout />,
            children: [
              {
                path: 'mobile/dashboard/*',
                element: <MobileDashboard />,
              },
              {
                path: 'mobile/bill/*',
                element: <MobileBill />,
              },
              {
                path: 'mobile/order/*',
                element: <MobileOrder />,
              },
              {
                path: 'mobile/customer/*',
                element: <MobileCustomer />,
              },
            ],
          },
          {
            element: <PublicLayout />,
            children: [
              {
                path: 'login/*',
                element: <Login />,
              },
              {
                path: 'member_term/:id',
                element: <MemberTermDetail />,
              },
              {
                path: 'publish',
                children: [...publishWithoutMenuRouteList],
              },
              {
                path: 'inquiry_privacy/:id',
                element: <InquiryPrivacy />,
              },
            ],
          },
          {
            element: <PrivateLayout />,
            children: [
              {
                path: 'dashboard/*',
                element: <Dashboard />,
              },
              {
                path: 'customer/*',
                element: <Customer />,
              },
              {
                path: 'schedule/*',
                element: <Schedule />,
              },
              {
                path: 'order/*',
                element: <Order />,
              },
              {
                path: 'inventory/*',
                element: <Inventory />,
              },
              {
                path: 'product/*',
                element: <Product />,
              },
              {
                path: 'incoming/*',
                element: <Incoming />,
              },
              {
                path: 'franchise/*',
                element: <Franchise />,
              },
              {
                path: 'repair/*',
                element: <Repair />,
              },
              {
                path: 'bill/*',
                element: <Bill />,
              },
              {
                path: 'account/*',
                element: <Account />,
              },
              {
                path: 'tax/*',
                element: <Tax />,
              },
              {
                path: 'sms/*',
                element: <SMS />,
              },
              {
                path: 'deposit/*',
                element: <Deposit />,
              },
              {
                path: 'statistics/*',
                element: <Statistics />,
              },
              {
                path: 'setup/*',
                element: <Setup />,
              },
              {
                path: 'revenues/*',
                element: <Revenues />,
              },
              {
                path: 'board/*',
                element: <Board />,
              },
              {
                path: 'policy/*',
                element: <Policy />,
              },
              {
                path: 'sales/*',
                element: <Sales />,
              },
              {
                path: 'insurance/*',
                element: <Insurance />,
              },
              {
                path: 'returns/*',
                element: <Returns />,
              },
              {
                path: 'trial/*',
                element: <Experience />,
              },
              {
                path: 'hq_invoice/*',
                element: <HqInvoice />,
              },
              {
                path: 'hq_processing/*',
                element: <HqProcessing />,
              },
              {
                path: 'service-journey-rollback',
                element: <ServiceJourneyRollbackHq />,
              },
              {
                path: 'incentive/*',
                element: <Incentive />,
              },
              {
                path: 'app/*',
                element: <AppManagement />,
              },
              {
                path: 'publish',
                children: [...publishWithMenuRouteList],
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default RouterConfig;
