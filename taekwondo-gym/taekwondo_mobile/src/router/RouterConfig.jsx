// import { createBrowserRouter, Navigate } from 'react-router-dom';
// import App from '../App';
// import { Welcome } from '../publishing/Welcome';
// import { AlertsPublish } from '../publishing/AlertsPublish';
// import { LoginPublish } from '../publishing/LoginPublish';
// import NotFound from '../page/NotFound';
// import PublicLayout from '../common/layout/PublicLayout';
// import Login from '../page/login/Login';
// import Dashboard from '../page/dashboard/Dashboard';
// import Customer from '../page/customer/Customer';
// import Schedule from '../page/schedule/Schedule';
// import Order from '../page/order/Order';
// import Product from '../page/product/Product';
// import Franchise from '../page/franchise/Franchise';
// import Account from '../page/account/Account';
// import PrivateLayout from '../common/layout/PrivateLayout';
// import { ProductManagePublish } from '../publishing/ProductManagePublish';
// import { ProductManageModal1 } from '../publishing/ProductManageModal1';
// import { ProductManageModal2 } from '../publishing/ProductManageModal2';
// import { ProductDetailsPublish } from '../publishing/ProductDetailsPublish';
// import { MemberTermsPublish } from '../publishing/MemberTermsPublish';
// import { MembershipSignupPublish } from '../publishing/MembershipSignupPublish';
// import { FindIdPublish } from '../publishing/FindIdPublish';
// import { VerificationNumberPublish } from '../publishing/VerificationNumberPublish';
// import { FindIdPublish2 } from '../publishing/FindIdPublish2';
// import { FindIdPublish3 } from '../publishing/FindIdPublish3';
// import { FindPasswordPublish } from '../publishing/FindPasswordPublish';
// import { FindPasswordPublish2 } from '../publishing/FindPasswordPublish2';
// import { ProductClassificationPublish } from '../publishing/ProductClassificationPublish';
// import { ProductClassificationPublish2 } from '../publishing/ProductClassificationPublish2';
// import { SalesInquiryManagePublish } from '../publishing/SalesInquiryManagePublish';
// import { ProductRegisterPublish } from '../publishing/ProductRegisterPublish';
// import { AffiliateManagePublish } from '../publishing/AffiliateManagePublish';
// import { AffiliateRegisterPublish } from '../publishing/AffiliateRegisterPublish';
// import { AffiliateManagePublish2 } from '../publishing/AffiliateManagePublish2';
// import { OrdersManagePublish } from '../publishing/OrdersManagePublish';
// import { OrdersDetailsPublish } from '../publishing/OrdersDetailsPublish';
// import { OrdersDetailsPublish2 } from '../publishing/OrdersDetailsPublish2';
// import { OrderRegistrationPublish } from '../publishing/OrderRegistrationPublish';
// import { InventoryManagePublish } from '../publishing/InventoryManagePublish';
// import { OrderRegistrationPublish2 } from '../publishing/OrderRegistrationPublish2';
// import { OrderRegistrationPublish3 } from '../publishing/OrderRegistrationPublish3';
// import { OrderRegistrationPublish4 } from '../publishing/OrderRegistrationPublish4';
// import { OrderCompletedPublish } from '../publishing/OrderCompletedPublish';
// import { OrderCancelPublish } from '../publishing/OrderCancelPublish';
// import { IncomingManagePublish } from '../publishing/IncomingManagePublish';
// import { RegisterForDeliveryPublish } from '../publishing/RegisterForDeliveryPublish';
// import { RegisterForDeliveryPublish2 } from '../publishing/RegisterForDeliveryPublish2';
// import { OrderListPublish } from '../publishing/OrderListPublish';
// import { RegisterForDeliveryPublish3 } from '../publishing/RegisterForDeliveryPublish3';
// import { DepositInquiryPublish } from '../publishing/DepositInquiryPublish';
// import { DepositInquiryPublish2 } from '../publishing/DepositInquiryPublish2';
// import { DepositInquiryPublish3 } from '../publishing/DepositInquiryPublish3';
// import { DepositFollowupPublish } from '../publishing/DepositFollowupPublish';
// import { DepositFollowupPublish2 } from '../publishing/DepositFollowupPublish2';
// import { DepositFollowupPublish3 } from '../publishing/DepositFollowupPublish3';
// import { SalesAndIncomeManagePublish } from '../publishing/SalesAndIncomeManagePublish';
// import { SalesAndIncomeEditPublish } from '../publishing/SalesAndIncomeEditPublish';
// import { SalesStatusPublish } from '../publishing/SalesStatusPublish';
// import { SalesStatusPublish2 } from '../publishing/SalesStatusPublish2';
// import { BillInquiryPublish } from '../publishing/BillInquiryPublish';
// import { NoticeboardPublish } from '../publishing/NoticeboardPublish';
// import { NoticeDetailsPublish } from '../publishing/NoticeDetailsPublish';
// import { OneOneListPublish } from '../publishing/OneOneListPublish';
// import { PostDetailsPublish } from '../publishing/PostDetailsPublish';
// import { PostEditPublish } from '../publishing/PostEditPublish';
// import { NewPostPublish } from '../publishing/SubmitNewPostPublish';
// import { PostViewCommentPublish } from '../publishing/PostViewCommentPublish';
// import { AnnouncementsPublish } from '../publishing/AnnouncementsPublish';
// import { AnnouncementDetailsPublish } from '../publishing/AnnouncementDetailsPublish';
// import { SMSManagePublish } from '../publishing/SMSManagePublish';
// import { SMSManagePublish2 } from '../publishing/SMSManagePublish2';
// import { SurveyManageListPublish } from '../publishing/SurveyManageListPublish';
// import { SurveyRegistrationPublish } from '../publishing/SurveyRegistrationPublish';
// import { SurveyInputPublish } from '../publishing/SurveyInputPublish';
// import { SurveyResultPublish } from '../publishing/SurveyResultPublish';
// import Incoming from '../page/incoming/Incomming';
// import { TaxInvoiceListPublish } from '../publishing/TaxInvoiceListPublish';
// import { TaxInvoiceDetailsPublish } from '../publishing/TaxInvoiceDetailsPublish';
// import { BillManagePublish } from '../publishing/BillManagePublish';
// import { BillManagePublish2 } from '../publishing/BillManagePublish2';
// import { AccountAcceptanceManagePublish } from '../publishing/AccountAcceptanceManagePublish';
// import { SettingViewPublish } from '../publishing/SettingViewPublish';
// import { SettingEditPublish } from '../publishing/SettingEditPublish';
// import { AffiliateContractManagePublish } from '../publishing/AffiliateContractManagePublish';
// import { OrdersDetailsPublish3 } from '../publishing/OrdersDetailsPublish3';
// import { StatisticsManagePublish } from '../publishing/StatisticsManagePublish';
// import { StatisticsDetailPublish } from '../publishing/StatisticsDetailPublish';
// import Setup from '../page/setup/Setup';
// import Tax from '../page/tax/Tax';
// import Statistics from '../page/statistics/Statistics';
// import Bill from '../page/bill/Bill';
// import SMS from '../page/sms/SMS';
// import ProductSelection from '../publishing/ProductSelection';
// import { IncomingManageDetailPublish } from '../publishing/IncomingManageDetailPublish';
// import { SalesManagePublish } from '../publishing/SalesManagePublish';
// import { SalesViewPublish } from '../publishing/SalesViewPublish';
// import { SalesRegisterPublish } from '../publishing/SalesRegisterPublish';
// import { RepairManagePublish } from '../publishing/RepairManagePublish';
// import { RepairInquiryPublish } from '../publishing/RepairInquiryPublish';
// import { CustomerManagePublish } from '../publishing/CustomerManagePublish';
// import Deposit from '../page/deposit/Deposit';
// import { UploadCustomerDataPublish } from '../publishing/UploadCustomerDataPublish';
// import { MergeDuplicateCustomersPublish } from '../publishing/MergeDuplicateCustomersPublish';
// import Revenues from '../page/revenues/Revenues';
// import { CustomerInquiryPublish } from '../publishing/CustomerInquiryPublish';
// import Board from '../page/board/Board';

// const publishWithMenuRouteList = [
//   {
//     // TODO: If another element is added to this list, please delete this element.
//     path: 'example',
//     element: <>example</>,
//   },
// ];

// const publishWithoutMenuRouteList = [
//   {
//     path: 'welcome',
//     element: <Welcome />,
//   },
//   {
//     path: 'alerts',
//     element: <AlertsPublish />,
//   },
//   {
//     path: 'login',
//     element: <LoginPublish />,
//   },
//   {
//     path: 'product_manage',
//     element: <ProductManagePublish />,
//   },
//   {
//     path: 'product_register',
//     element: <ProductRegisterPublish />,
//   },
//   {
//     path: 'sales_inquiry',
//     element: <SalesInquiryManagePublish />,
//   },
//   {
//     path: 'product_modal1',
//     element: <ProductManageModal1 />,
//   },
//   {
//     path: 'product_modal2',
//     element: <ProductManageModal2 />,
//   },
//   {
//     path: 'product_details',
//     element: <ProductDetailsPublish />,
//   },
//   {
//     path: 'member_terms',
//     element: <MemberTermsPublish />,
//   },
//   {
//     path: 'member_signup',
//     element: <MembershipSignupPublish />,
//   },
//   {
//     path: 'findid',
//     element: <FindIdPublish />,
//   },
//   {
//     path: 'verify_num',
//     element: <VerificationNumberPublish />,
//   },
//   {
//     path: 'findid_2',
//     element: <FindIdPublish2 />,
//   },
//   {
//     path: 'findid_3',
//     element: <FindIdPublish3 />,
//   },
//   {
//     path: 'findpassword',
//     element: <FindPasswordPublish />,
//   },
//   {
//     path: 'findpassword_2',
//     element: <FindPasswordPublish2 />,
//   },
//   {
//     path: 'product_class',
//     element: <ProductClassificationPublish />,
//   },
//   {
//     path: 'product_class2',
//     element: <ProductClassificationPublish2 />,
//   },
//   {
//     path: 'affiliate_manage',
//     element: <AffiliateManagePublish />,
//   },
//   {
//     path: 'affiliate_manage2',
//     element: <AffiliateManagePublish2 />,
//   },
//   {
//     path: 'affiliate_contract',
//     element: <AffiliateContractManagePublish />,
//   },
//   {
//     path: 'affiliate_register',
//     element: <AffiliateRegisterPublish />,
//   },
//   {
//     path: 'orders_manage',
//     element: <OrdersManagePublish />,
//   },
//   {
//     path: 'order_detail',
//     element: <OrdersDetailsPublish />,
//   },
//   {
//     path: 'order_detail2',
//     element: <OrdersDetailsPublish2 />,
//   },
//   {
//     path: 'order_detail3',
//     element: <OrdersDetailsPublish3 />,
//   },
//   {
//     path: 'order_register',
//     element: <OrderRegistrationPublish />,
//   },
//   {
//     path: 'inventory_manage',
//     element: <InventoryManagePublish />,
//   },
//   {
//     path: 'order_register2',
//     element: <OrderRegistrationPublish2 />,
//   },
//   {
//     path: 'order_register3',
//     element: <OrderRegistrationPublish3 />,
//   },
//   {
//     path: 'order_register4',
//     element: <OrderRegistrationPublish4 />,
//   },
//   {
//     path: 'order_completed',
//     element: <OrderCompletedPublish />,
//   },
//   {
//     path: 'order_cancel',
//     element: <OrderCancelPublish />,
//   },
//   {
//     path: 'incoming_manage',
//     element: <IncomingManagePublish />,
//   },
//   {
//     path: 'incoming_manage_detail',
//     element: <IncomingManageDetailPublish />,
//   },
//   {
//     path: 'register_delivery',
//     element: <RegisterForDeliveryPublish />,
//   },
//   {
//     path: 'register_delivery2',
//     element: <RegisterForDeliveryPublish2 />,
//   },
//   {
//     path: 'order_list',
//     element: <OrderListPublish />,
//   },
//   {
//     path: 'register_delivery3',
//     element: <RegisterForDeliveryPublish3 />,
//   },
//   {
//     path: 'deposit_inquiry',
//     element: <DepositInquiryPublish />,
//   },
//   {
//     path: 'deposit_inquiry2',
//     element: <DepositInquiryPublish2 />,
//   },
//   {
//     path: 'deposit_inquiry3',
//     element: <DepositInquiryPublish3 />,
//   },
//   {
//     path: 'deposit_followup',
//     element: <DepositFollowupPublish />,
//   },
//   {
//     path: 'deposit_followup2',
//     element: <DepositFollowupPublish2 />,
//   },
//   {
//     path: 'deposit_followup3',
//     element: <DepositFollowupPublish3 />,
//   },
//   {
//     path: 'sales_income_manage',
//     element: <SalesAndIncomeManagePublish />,
//   },
//   {
//     path: 'sales_income_edit',
//     element: <SalesAndIncomeEditPublish />,
//   },
//   {
//     path: 'sales_status',
//     element: <SalesStatusPublish />,
//   },
//   {
//     path: 'sales_status2',
//     element: <SalesStatusPublish2 />,
//   },
//   {
//     path: 'bills_inquiry',
//     element: <BillInquiryPublish />,
//   },
//   {
//     path: 'noticeboard',
//     element: <NoticeboardPublish />,
//   },
//   {
//     path: 'notice_details',
//     element: <NoticeDetailsPublish />,
//   },
//   {
//     path: 'oneone_list',
//     element: <OneOneListPublish />,
//   },
//   {
//     path: 'post_details',
//     element: <PostDetailsPublish />,
//   },
//   {
//     path: 'post_edit',
//     element: <PostEditPublish />,
//   },
//   {
//     path: 'new_post',
//     element: <NewPostPublish />,
//   },
//   {
//     path: 'post_view_comment',
//     element: <PostViewCommentPublish />,
//   },
//   {
//     path: 'announcements',
//     element: <AnnouncementsPublish />,
//   },
//   {
//     path: 'announcement_detail',
//     element: <AnnouncementDetailsPublish />,
//   },
//   {
//     path: 'sms_list',
//     element: <SMSManagePublish />,
//   },
//   {
//     path: 'sms_list2',
//     element: <SMSManagePublish2 />,
//   },
//   {
//     path: 'survey_list',
//     element: <SurveyManageListPublish />,
//   },
//   {
//     path: 'survey_register',
//     element: <SurveyRegistrationPublish />,
//   },
//   {
//     path: 'survey_input',
//     element: <SurveyInputPublish />,
//   },
//   {
//     path: 'survey_result',
//     element: <SurveyResultPublish />,
//   },
//   {
//     path: 'tax_invoice',
//     element: <TaxInvoiceListPublish />,
//   },
//   {
//     path: 'tax_invoice_detail',
//     element: <TaxInvoiceDetailsPublish />,
//   },
//   {
//     path: 'bills_manage',
//     element: <BillManagePublish />,
//   },
//   {
//     path: 'bills_manage2',
//     element: <BillManagePublish2 />,
//   },
//   {
//     path: 'account_acceptance',
//     element: <AccountAcceptanceManagePublish />,
//   },
//   {
//     path: 'setting_view',
//     element: <SettingViewPublish />,
//   },
//   {
//     path: 'setting_edit',
//     element: <SettingEditPublish />,
//   },
//   {
//     path: 'stats_manage',
//     element: <StatisticsManagePublish />,
//   },
//   {
//     path: 'stats_detail',
//     element: <StatisticsDetailPublish />,
//   },
//   {
//     path: 'productselection',
//     element: <ProductSelection />,
//   },
//   {
//     path: 'sales_manage',
//     element: <SalesManagePublish />,
//   },
//   {
//     path: 'sales_view',
//     element: <SalesViewPublish />,
//   },
//   {
//     path: 'sales_register',
//     element: <SalesRegisterPublish />,
//   },
//   {
//     path: 'repair_manage',
//     element: <RepairManagePublish />,
//   },
//   {
//     path: 'repair_inquiry',
//     element: <RepairInquiryPublish />,
//   },
//   {
//     path: 'customer_manage',
//     element: <CustomerManagePublish />,
//   },
//   {
//     path: 'upload_customer_data',
//     element: <UploadCustomerDataPublish />,
//   },
//   {
//     path: 'merge_duplicate',
//     element: <MergeDuplicateCustomersPublish />,
//   },
//   {
//     path: 'customer_inquiry',
//     element: <CustomerInquiryPublish />,
//   },
// ];

// const path = process.env['REACT_APP_URL_PATH'] ?? '/';

// const RouterConfig = createBrowserRouter([
//   {
//     path: path,
//     element: <App />,
//     errorElement: <NotFound />,
//     children: [
//       {
//         element: (
//           // TODO: guard
//           // <>{accessToken ? <Navigate to="dashboard" replace/> : <Navigate to="login" replace/>}</>
//           <Navigate to="login" replace />
//         ),
//         index: true,
//       },
//       {
//         children: [
//           {
//             element: <PublicLayout />,
//             children: [
//               {
//                 path: 'login/*',
//                 element: <Login />,
//               },
//               {
//                 path: 'publish',
//                 children: [...publishWithoutMenuRouteList],
//               },
//             ],
//           },
//           {
//             element: <PrivateLayout />,
//             children: [
//               {
//                 path: 'dashboard/*',
//                 element: <Dashboard />,
//               },
//               {
//                 path: 'customer/*',
//                 element: <Customer />,
//               },
//               {
//                 path: 'schedule/*',
//                 element: <Schedule />,
//               },
//               {
//                 path: 'order/*',
//                 element: <Order />,
//               },
//               {
//                 path: 'product/*',
//                 element: <Product />,
//               },
//               {
//                 path: 'incoming/*',
//                 element: <Incoming />,
//               },
//               {
//                 path: 'franchise/*',
//                 element: <Franchise />,
//               },
//               {
//                 path: 'bill/*',
//                 element: <Bill />,
//               },
//               {
//                 path: 'account/*',
//                 element: <Account />,
//               },
//               {
//                 path: 'tax/*',
//                 element: <Tax />,
//               },
//               {
//                 path: 'sms/*',
//                 element: <SMS />,
//               },
//               {
//                 path: 'deposit/*',
//                 element: <Deposit />,
//               },
//               {
//                 path: 'statistics/*',
//                 element: <Statistics />,
//               },
//               {
//                 path: 'setup/*',
//                 element: <Setup />,
//               },
//               {
//                 path: 'revenues/*',
//                 element: <Revenues />,
//               },
//               {
//                 path: 'board/*',
//                 element: <Board />,
//               },
//               {
//                 path: 'publish',
//                 children: [...publishWithMenuRouteList],
//               },
//             ],
//           },
//         ],
//       },
//     ],
//   },
// ]);

// export default RouterConfig;
