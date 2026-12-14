import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { isLoading_atom } from './common/state';
import { useSetAtom } from 'jotai';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layout/Layout';
import Signup from './publishing/signup';
import Signupcomplete from './publishing/signupcomplete';
import ForgotAccount from './publishing/forgotaccount';
import './App.css';
import './nice-select.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './common_responsive.css';
import './Common.css';
import './Custom.css';
import './Spinner.css';
import RegisterStampPublish from './publishing/prior2/RegisterStampPublish';
import RegisterStampPublish2 from './publishing/prior2/RegisterStampPublish2';
import RegisterStampPublish3 from './publishing/prior2/RegisterStampPublish3';
import RegisterStampPublish4 from './publishing/prior2/RegisterStampPublish4';
import RegisterStampPublish5 from './publishing/prior2/RegisterStampPublish5';
import RegisterStampPublish6 from './publishing/prior2/RegisterStampPublish6';
import RegisterStampPublish7 from './publishing/prior2/RegisterStampPublish7';
import RegisterStampPublish8 from './publishing/prior2/RegisterStampPublish8';
import RegisterStampPublish9 from './publishing/prior2/RegisterStampPublish9';
import RegisterStampPublish10 from './publishing/prior2/RegisterStampPublish10';
import RegisterJodoPublish1 from './publishing/prior2/RegisterJodoPublish1';
import SalesDashboardPublish from './publishing/prior2/SalesDashboardPublish';
import SalesDashboardPublish2 from './publishing/prior2/SalesDashboardPublish2';
import InitialStampSetting from './publishing/raheel/InitialStampSetting';

import TraineeList from './publishing/raheel/TraineeList';
import UserInformation from './publishing/raheel/my_profile_information/UserInformation';

import SalesDashboardPublish3 from './publishing/prior2/SalesDashboardPublish3';
import SalesDashboardPublish4 from './publishing/prior2/SalesDashboardPublish4';

import ManagementCardView from './publishing/raheel/promotion_management/ManagementCardView';

import NocticesAndAnnouncementsPublish from './publishing/prior2/NocticesAndAnnouncementsPublish';
import NocticesAndAnnouncementsPublish3 from './publishing/prior2/NocticesAndAnnouncementsPublish3';
import NocticesAndAnnouncementsPublish2 from './publishing/prior2/NocticesAndAnnouncementsPublish2';

import './responsive.css';
import TraineeRegistrationFailureList from './publishing/raheel/TraineeRegistrationFailureList';
import PromotionSystemManagementEditor from './publishing/raheel/promotion_management/PromotionSystemManagementEditor';
import PromotionManagementColorSetting from './publishing/raheel/promotion_management/PromotionManagementColorSetting';
import PromotionManagementSuccessToast from './publishing/raheel/promotion_management/PromotionManagementSuccessToast';

import PromotionManagementEditingSystem from './publishing/raheel/promotion_management/PromotionManagementEditingSystem';

import Signup2 from './publishing/signup2';
import Signup3 from './publishing/signup3';

import PromotionManagementSystemDeletion from './publishing/raheel/promotion_management/PromotionManagementSystemDeletion';
import PromotionManagementNoSystem from './publishing/raheel/promotion_management/PromotionManagementNoSystem';
import PromotionManagementDeletionPopup from './publishing/raheel/promotion_management/PromotionManagementDeletionPopup';

import ListCandidatesPublish from './publishing/prior3/ListCandidatesPublish';

import DetailedSettingsMain from './publishing/raheel/promotion_management/detail_setting/DetailedSettingsMain';
import DetailedSettingsExpandGrade from './publishing/raheel/promotion_management/detail_setting/DetailedSettingsExpandGrade';
import DetailedSettingsSelect from './publishing/raheel/promotion_management/detail_setting/DetailedSettingsSelect';
import DetailedSettingsSaveToastPopup from './publishing/raheel/promotion_management/detail_setting/DetailedSettingsSaveToastPopup';
import DetailedSettingsModifyingItem from './publishing/raheel/promotion_management/detail_setting/DetailedSettingsModifyingItem';
import SettingScoringCriteriaPopup from './publishing/raheel/promotion_management/detail_setting/SettingScoringCriteriaPopup';
import SettingSetScoringCriteriaPopup from './publishing/raheel/promotion_management/detail_setting/SettingSetScoringCriteriaPopup';
import ListCandidatesPublish2 from './publishing/prior3/ListCandidatesPublish2';
import ListCandidatesPublish3 from './publishing/prior3/ListCandidatesPublish3';
import ListCandidatesPublish4 from './publishing/prior3/ListCandidatesPublish4';
import ListCandidatesPublish5 from './publishing/prior3/ListCandidatesPublish5';
import ListCandidatesPublish6 from './publishing/prior3/ListCandidatesPublish6';
import ListCandidatesPublish7 from './publishing/prior3/ListCandidatesPublish7';
import ListCandidatesPublish8 from './publishing/prior3/ListCandidatesPublish8';
import NocticesAndAnnouncementsPublish1a from './publishing/prior2/NocticesAndAnnouncementsPublish1a';
import NocticesAndAnnouncementsPublish1b from './publishing/prior2/NocticesAndAnnouncementsPublish1b';
import NocticesAndAnnouncementsPublish1c from './publishing/prior2/NocticesAndAnnouncementsPublish1c';
import NocticesAndAnnouncementsPublish1d from './publishing/prior2/NocticesAndAnnouncementsPublish1d';
import NocticesAndAnnouncementsPublish1e from './publishing/prior2/NocticesAndAnnouncementsPublish1e';
import NocticesAndAnnouncementsPublish1f from './publishing/prior2/NocticesAndAnnouncementsPublish1f';
import NocticesAndAnnouncementsPublish1g from './publishing/prior2/NocticesAndAnnouncementsPublish1g';

import DashboardScreen from './publishing/raheel/dashboard_screen/DashboardScreen';
import DashboardScreenPopup from './publishing/raheel/dashboard_screen/DashboardScreenPopup';
import PromotionSearchFilterCandidates from './publishing/raheel/promotion_management/PromotionSearchFilterCandidates';
import PromotionScheduleManagementScreen from './publishing/raheel/promotion_management/schedule_management_screen/PromotionScheduleManagementScreen';

import ViewDetailsMonthly from './publishing/raheel/promotion_management/schedule_management_screen/ViewDetailsMonthly';
import ListScreen from './publishing/raheel/management_screen/ListScreen';

import ListScreenToastPopupCollection from './publishing/raheel/management_screen/ListScreenToastPopupCollection';
import ListScreenBatchIssuanceToast from './publishing/raheel/management_screen/ListScreenBatchIssuanceToast';
import ListScreenFailedToast from './publishing/raheel/management_screen/ListScreenFailedToast';
import ListScreenModifyingFailedApplicantsPopup from './publishing/raheel/management_screen/ListScreenModifyingFailedApplicantsPopup';
import ListScreenManagingResultsNoOne from './publishing/raheel/management_screen/ListScreenManagingResultsNoOne';
import ManagementScreenRegisterPopup from './publishing/raheel/promotion_management/schedule_management_screen/ManagementScreenRegisterPopup';
import ManagementScreenDeletePopup from './publishing/raheel/promotion_management/schedule_management_screen/ManagementScreenDeletePopup';
import ListScreenManagingResultsSelected from './publishing/raheel/management_screen/ListScreenManagingResultsSelected';
import ElectronicPromotionCertificates from './publishing/raheel/management_screen/management_screen_popups/ElectronicPromotionCertificates';
import UploadVideoImagePromotionCertificate from './publishing/raheel/management_screen/management_screen_popups/UploadVideoImagePromotionCertificate';
import SelectedVideoImagePromotionCertificate from './publishing/raheel/management_screen/management_screen_popups/SelectedVideoImagePromotionCertificate';
import ElectronicPromotionCertificatesBatchIssue from './publishing/raheel/management_screen/management_screen_popups/ElectronicPromotionCertificatesBatchIssue';
import TrainingContentModified from './publishing/raheel/management_screen/management_screen_popups/TrainingContentModified';
import ElectronicPromotionCertificateIndividualIssuance from './publishing/raheel/management_screen/management_screen_popups/ElectronicPromotionCertificateIndividualIssuance';

import ElectronicPromotionCertificatesIssue from './publishing/raheel/management_screen/management_screen_popups/ElectronicPromotionCertificatesIssue';
import ElectronicPromotionCertificatesLight from './publishing/raheel/management_screen/management_screen_popups/ElectronicPromotionCertificatesLight';

import PromotionExamCardView from './publishing/raheel/promotion_examination/PromotionExamCardView';
import PromotionExaminationListView from './publishing/raheel/promotion_examination/PromotionExaminationListView';
import ReconfirmationReviewCompletionPopup from './publishing/raheel/promotion_examination/ReconfirmationReviewCompletionPopup';
import PromotionReviewTemporaryToastPopup from './publishing/raheel/promotion_examination/PromotionReviewTemporaryToastPopup';
import EditReviewCandidatePopup from './publishing/raheel/promotion_examination/EditReviewCandidatePopup';
import OnlinePromotionReviewResults from './publishing/raheel/promotion_examination/OnlinePromotionReviewResults';
import BatchPromotionProcessingPopup from './publishing/raheel/promotion_examination/BatchPromotionProcessingPopup';
import ExitDuringReviewPopup from './publishing/raheel/promotion_examination/ExitDuringReviewPopup';
import BatchPassProcessingPopup from './publishing/raheel/promotion_examination/BatchPassProcessingPopup';

import ViewPaymentHistoryPopup from './publishing/raheel/service_management/ViewPaymentHistoryPopup';
import ServiceCancellationPopupAndToast from './publishing/raheel/service_management/ServiceCancellationPopupAndToast';
import ServiceUseInquiryNoInquiryHistory from './publishing/raheel/service_management/ServiceUseInquiryNoInquiryHistory';
import MakeNewInquiry from './publishing/raheel/service_management/MakeNewInquiry';
import ServiceWritingInquiry from './publishing/raheel/service_management/ServiceWritingInquiry';
import InquiryWritingCharactersMore from './publishing/raheel/service_management/InquiryWritingCharactersMore';
import ViewReceivedInquiries from './publishing/raheel/service_management/ViewReceivedInquiries';
import TraineeInquiryAnswerCompleted from './publishing/raheel/service_management/TraineeInquiryAnswerCompleted';
import TraineeInquiryDeletePopup from './publishing/raheel/service_management/TraineeInquiryDeletePopup';

import PromotionCertificateDetails from './publishing/mobile/raheel/promotion_certificate/PromotionCertificateDetails';
import FrontElectronicPromotion from './publishing/mobile/raheel/front_electronic_promotion_pages/FrontElectronicPromotion';
import FrontElectronicPromotion2 from './publishing/mobile/raheel/front_electronic_promotion_pages/FrontElectronicPromotion2';
import FrontElectronicPromotion3 from './publishing/mobile/raheel/front_electronic_promotion_pages/FrontElectronicPromotion3';
import ViewElectronicPromotionCertificateDetails from './publishing/mobile/raheel/electronic_upgrade_certificate/ViewElectronicPromotionCertificateDetails';
import NoVideoImage from './publishing/mobile/raheel/electronic_upgrade_certificate/NoVideoImage';
import BackElectronicPromotionCertificate from './publishing/mobile/raheel/front_electronic_promotion_pages/BackElectronicPromotionCertificate';
import ShareImplemented from './publishing/mobile/raheel/electronic_upgrade_certificate/ShareImplemented';

import GoToLoginScreen from './publishing/mobile/raheel/planning_complete/withdraw_membership/GoToLoginScreen';
import GoToLoginScreenToastPopup from './publishing/mobile/raheel/planning_complete/withdraw_membership/GoToLoginScreenToastPopup';
import BeforeNumberChange from './publishing/mobile/raheel/change_mobile_phone_number/BeforeNumberChange';
import ClickToChange from './publishing/mobile/raheel/change_mobile_phone_number/ClickToChange';
import VerifyingEmail from './publishing/mobile/raheel/change_mobile_phone_number/VerifyingEmail';
import EmailVerificationCode from './publishing/mobile/raheel/change_mobile_phone_number/EmailVerificationCode';
import EnteringVerificationCode from './publishing/mobile/raheel/change_mobile_phone_number/EnteringVerificationCode';
import NoLatestRegisteredNotices from './publishing/mobile/raheel/NoLatestRegisteredNotices';
import RegisterNewNumber from './publishing/mobile/raheel/change_mobile_phone_number/RegisterNewNumber';

import AnnouncementPageNoAnnouncement from './publishing/mobile/raheel/notice_page/AnnouncementPageNoAnnouncement';
import AnnouncementPage from './publishing/mobile/raheel/notice_page/AnnouncementPage';
import NoticePageNoticeDetails from './publishing/mobile/raheel/notice_page/NoticePageNoticeDetails';
import NoticePageNoticeDetails2 from './publishing/mobile/raheel/notice_page/NoticePageNoticeDetails2';
import RegistrationScreenStampInformationAndInitialStampSettingsScreen from './publishing/raheel/account_management/RegistrationScreenStampInformationAndInitialStampSettingsScreen';

import RegisterAdministratorPopup2 from './publishing/raheel/account_management/RegisterAdministratorPopup2';
import RegisterAdministratorPopupEnterData from './publishing/raheel/account_management/RegisterAdministratorPopupEnterData';
import CleanUpRequiredRegistrationErrors from './publishing/raheel/account_management/CleanUpRequiredRegistrationErrors';
import CleanUpRequiredRegistrationErrorToast from './publishing/raheel/account_management/CleanUpRequiredRegistrationErrorToast';
import AccountManagementSuccessAndDangerToastPopup from './publishing/raheel/account_management/AccountManagementSuccessAndDangerToastPopup';

//SAMAR --> start
import ApplyingForService from './publishing/features/ApplyingForService';
import BeforeServiceApplying from './publishing/features/BeforeServiceApplying';
import WaitingforServiceRequest from './publishing/features/WaitingforServiceRequest';
import FreeServiceUsageScreen from './publishing/features/FreeServiceUsageScreen';
import FreeServiceExpiryImminentAlert from './publishing/features/FreeServiceExpiryImminentAlert';
import AfterPaymentScreen from './publishing/features/AfterPaymentScreen';
import PaymentComplete from './publishing/features/PaymentComplete';
//SAMAR --> end

import NocticesAndAnnouncementsPublish1h from './publishing/prior2/NocticesAndAnnouncementsPublish1h';
import NocticesAndAnnouncementsPublish1i from './publishing/prior2/NocticesAndAnnouncementsPublish1i';

import LoginPublish from './publishing/prior1/LoginPublish';
import LoginPublish2 from './publishing/prior1/LoginPublish2';
import LoginPublish3 from './publishing/prior1/LoginPublish3';
import LoginPublish4 from './publishing/prior1/LoginPublish4';
import NocticesAndAnnouncementsPublish1j from './publishing/prior2/NocticesAndAnnouncementsPublish1j';
import NocticesAndAnnouncementsPublish1k from './publishing/prior2/NocticesAndAnnouncementsPublish1k';
import ListCandidatesPublish9 from './publishing/prior3/ListCandidatesPublish9';
import RegisterStamp from './page/register_stamp/RegisterStamp';
import PrivateLayout from './common/layout/PrivateLayout';
import Toast from './common/components/toast/Toast';
import LoginMobilePublish from './publishing/mobile/LoginMobilePublish';
import SplashMobilePublish from './publishing/mobile/SplashMobilePublish';
import Dashboard from './page/dashboard/Dashboard';
import Service from './page/service/Service';
import LoginMobilePublish2 from './publishing/mobile/LoginMobilePublish2';
import RegisterMobilePublish1 from './publishing/mobile/RegisterMobilePublish1';
import RegisterMobilePublish2 from './publishing/mobile/RegisterMobilePublish2';
import RegisterMobilePublish3 from './publishing/mobile/RegisterMobilePublish3';
import RegisterMobilePublish4 from './publishing/mobile/RegisterMobilePublish4';
import RegisterMobilePublish5 from './publishing/mobile/RegisterMobilePublish5';
import RegisterMobilePublish6 from './publishing/mobile/RegisterMobilePublish6';
import FindEmailPublish from './publishing/mobile/FindEmailPublish';
import FindEmailPublish2 from './publishing/mobile/FindEmailPublish2';
import FindEmailPublish3 from './publishing/mobile/FindEmailPublish3';
import FindEmailPublish4 from './publishing/mobile/FindEmailPublish4';
import FindEmailPublish5 from './publishing/mobile/FindEmailPublish5';
import FindEmailPublish6 from './publishing/mobile/FindEmailPublish6';
import FindEmailPublish7 from './publishing/mobile/FindEmailPublish7';
import ResetPasswordPublish1 from './publishing/mobile/ResetPasswordPublish';
import ResetPasswordPublish2 from './publishing/mobile/ResetPasswordPublish2';
import ResetPasswordPublish3 from './publishing/mobile/ResetPasswordPublish3';
import ResetPasswordPublish4 from './publishing/mobile/ResetPasswordPublish4';
import Student from './page/student/Student';
import ResetPasswordPublish5 from './publishing/mobile/ResetPasswordPublish5';
import AttendancePublish from './publishing/mobile/AttendanceStatusPublish';
import MobileHomePublish from './publishing/mobile/MobileHomePublish';
import PromotionCertificateHome from './publishing/mobile/raheel/promotion_certificate/PromotionCertificateHome';
import AdvancementManagement from './page/advancement_management/AdvancementManagement';
import HomeToastPopup from './publishing/mobile/raheel/HomeToastPopup';
import PromotionCertificateFirstAddmission from './publishing/mobile/raheel/promotion_certificate/PromotionCertificateFirstAddmission';
import BackElectronicPromotionCertificate2 from './publishing/mobile/raheel/front_electronic_promotion_pages/BackElectronicPromotionCertificate2';
import BackElectronicPromotionCertificate3 from './publishing/mobile/raheel/front_electronic_promotion_pages/BackElectronicPromotionCertificate3';
import OrganizeMyInformation from './publishing/mobile/raheel/planning_complete/my_information/OrganizeMyInformation';
import OrganizeMyInformationPopup from './publishing/mobile/raheel/planning_complete/my_information/OrganizeMyInformationPopup';
import BeforeConsent from './publishing/mobile/raheel/planning_complete/withdraw_membership/BeforeConsent';
import ActivateButtonAfterAgreeing from './publishing/mobile/raheel/planning_complete/withdraw_membership/ActivateButtonAfterAgreeing';
import ReconfirmationPopup from './publishing/mobile/raheel/planning_complete/withdraw_membership/ReconfirmationPopup';
import EnteringNumber from './publishing/mobile/raheel/change_mobile_phone_number/EnteringNumber';
import AuthenticatingNumber from './publishing/mobile/raheel/change_mobile_phone_number/AuthenticatingNumber';
import EnteringCode from './publishing/mobile/raheel/change_mobile_phone_number/EnteringCode';
import VerificationCompleted from './publishing/mobile/raheel/change_mobile_phone_number/VerificationCompleted';
import VerificationCompletedToastPopup from './publishing/mobile/raheel/change_mobile_phone_number/VerificationCompletedToastPopup';
import ScreenExitDuringAuthenticationPopup from './publishing/mobile/raheel/change_mobile_phone_number/ScreenExitDuringAuthenticationPopup';
import ValidationPhrase from './publishing/mobile/raheel/change_mobile_phone_number/ValidationPhrase';
import ChangePasswordOne from './publishing/mobile/raheel/change_password/ChangePasswordOne';
import BeforeInput from './publishing/mobile/raheel/change_password/BeforeInput';
import AfterTyping from './publishing/mobile/raheel/change_password/AfterTyping';
import InputComplete from './publishing/mobile/raheel/change_password/InputComplete';
import ChangePasswordValidationPhrase from './publishing/mobile/raheel/change_password/ChangePasswordValidationPhrase';
import InputCompleteToastPopup from './publishing/mobile/raheel/change_password/InputCompleteToastPopup';
import ChangeTaekwondoDojo1 from './publishing/mobile/raheel/change_taekwondo/ChangeTaekwondoDojo1';
import EnteringInvitationCodeChange2 from './publishing/mobile/raheel/change_taekwondo/EnteringInvitationCodeChange2';
import CompleteInvitationCodeEntryAndConsent from './publishing/mobile/raheel/change_taekwondo/CompleteInvitationCodeEntryAndConsent';
import CompleteInvitationCodeEntryAndConsentPopup from './publishing/mobile/raheel/change_taekwondo/CompleteInvitationCodeEntryAndConsentPopup';
import ChangeTaekwondoValidation from './publishing/mobile/raheel/change_taekwondo/ChangeTaekwondoValidation';
import ChangeTaekwondoLoginScreenToastPopup from './publishing/mobile/raheel/change_taekwondo/ChangeTaekwondoLoginScreenToastPopup';
import InquiryPageNoInquiry from './publishing/mobile/raheel/contact_us/InquiryPageNoInquiry';
import InquiryBeforeEntering from './publishing/mobile/raheel/contact_us/InquiryBeforeEntering';
import ExampleInputAndAttachedImage from './publishing/mobile/raheel/contact_us/ExampleInputAndAttachedImage';
import ExampleInputAndAttachedImageToastPopup from './publishing/mobile/raheel/contact_us/ExampleInputAndAttachedImageToastPopup';
import InputCountExceeded from './publishing/mobile/raheel/contact_us/InputCountExceeded';
import DroppedOutDuringInquiryPopup from './publishing/mobile/raheel/contact_us/DroppedOutDuringInquiryPopup';
import InquiryPageInquiry from './publishing/mobile/raheel/contact_us/InquiryPageInquiry';
import NoResponseInquiryScoreStatus from './publishing/mobile/raheel/contact_us/NoResponseInquiryScoreStatus';
import AnswerAvailableResponseComplete from './publishing/mobile/raheel/contact_us/AnswerAvailableResponseComplete';
import RegisterAdministratorPopup from './publishing/raheel/account_management/RegisterAdministratorPopup';
import { AdvancementAudit } from './page/advancement_audit/AdvancementAudit';

import DraftedTeacherAdministratorLists from './publishing/raheel/account_management/DraftedTeacherAdministratorLists';
import DraftedTeacherAdministratorListsToast from './publishing/raheel/account_management/DraftedTeacherAdministratorListsToast';
import IdPasswordSendKakaoTalkPopup from './publishing/raheel/account_management/IdPasswordSendKakaoTalkPopup';
import BeforeConfirmingAmount from './publishing/mobile/raheel/payment/BeforeConfirmingAmount';
import BeforeConfirmingAmount2 from './publishing/mobile/raheel/payment/BeforeConfirmingAmount2';
import BeforeConfirmingAmount3 from './publishing/mobile/raheel/payment/BeforeConfirmingAmount3';
import BeforeConfirmingAmount4 from './publishing/mobile/raheel/payment/BeforeConfirmingAmount4';
import AfterConfirmingAmount from './publishing/mobile/raheel/payment/AfterConfirmingAmount';
import GoToBeforePayment from './publishing/mobile/raheel/payment/GoToBeforePayment';
import GoToBeforePayment1 from './publishing/mobile/raheel/payment/GoToBeforePayment1';
import GoToBeforePayment2 from './publishing/mobile/raheel/payment/GoToBeforePayment2';
import PaymentPopup from './publishing/mobile/raheel/payment/PaymentPopup';
import MobPaymentComplete from './publishing/mobile/raheel/payment/MobPaymentComplete';
import PaymentUnpaid from './publishing/mobile/raheel/payment/PaymentUnpaid';

import { PaymentUnpaid2 } from './publishing/mobile/raheel/payment/PaymentUnpaid2';
import { PaymentUnpaid3 } from './publishing/mobile/raheel/payment/PaymentUnpaid3';
import { PaymentList } from './publishing/mobile/raheel/payment/PaymentList';
import { PaymentListDetail } from './publishing/mobile/raheel/payment/PaymentListDetail';
import { PaymentListDetailLong } from './publishing/mobile/raheel/payment/PaymentListDetailLong';
import GlobalLoading from './common/components/spinner/GlobalLoading';
import { ServiceRequestPopup } from './publishing/features/BeforeServiceApplying/ServiceRequestPopup';
import { LogoutPopup } from './publishing/prior2/common2/LogoutPopup';
import MyInfo from './page/my_info/MyInfo';
import { ServiceActivePublish } from './publishing/features/ServiceActivePublish';
import { ServicePrePaymentPublish } from './publishing/features/ServicePrePaymentPublish';
import { ServiceAfterPaymentPublish } from './publishing/features/ServiceAfterPaymentPublish';
import { ServicePaymentFailedPublish } from './publishing/features/ServicePaymentFailedPublish';
import { ServicePaymentFailedPopupPublish } from './publishing/features/ServicePaymentFailedPopupPublish';
import { RegisterMobilePublish7 } from './publishing/mobile/RegisterMobilePublish7';
import { RegisterMobilePublish8 } from './publishing/mobile/RegisterMobilePublish8';
import { SalesDashboardPopupPublish } from './publishing/prior2/SalesDashboardPopupPublish';
import { SalesDashboardPublish5 } from './publishing/prior2/SalesDashboardPublish5';
import { SalesDashboardPublish6 } from './publishing/prior2/SalesDashboardPublish6';
import { UserInformation2 } from './publishing/raheel/my_profile_information/UserInformation2';
import Account from './page/account/Account';
import { Guide1 } from './publishing/serviceguide/Guide1';
import Login from './page/login/Login';
import { Guide2 } from './publishing/serviceguide/Guide2';
import { Guide3 } from './publishing/serviceguide/Guide3';
import ServiceRequestFailedPublish from './publishing/features/ServiceRequestFailedPublish';
import IntroLogin from './publishing/IntroLogin';

function App() {
  const setIsLoading = useSetAtom(isLoading_atom);

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // This function receives a retryAttempt integer and the actual Error and returns the delay to apply before the next attempt in milliseconds.
        retryDelay: (attempt) => Math.min(attempt > 1 ? 2 ** attempt * 1000 : 1000, 30 * 1000),
        refetchOnWindowFocus: false, // default: true, If set to false, the query will not refetch on window focus.
      },
      mutations: {
        onMutate: () => {
          setIsLoading(true);
        },
        onSettled: () => {
          setIsLoading(false);
        },
      },
    },
  });

  return (
    <>
      <Toast />
      <GlobalLoading />
      <QueryClientProvider client={queryClient}>
        {/* <ReactQueryDevtools initialIsOpen={true} /> */}
        <BrowserRouter basename={import.meta.env.VITE_URL_PATH}>
          <Routes>
            {/* <Route path="/login_master" element={<LoginPublish2 />} />
            <Route path="/login_admin" element={<LoginPublish3 />} /> */}

            {/* 로그인 / 회원가입 * */}
            <Route path="/*" element={<Login />} />

            <Route element={<PrivateLayout />}>
              {/* 도장 관리 * */}
              <Route path="/register_stamp/*" element={<RegisterStamp />} />
              {/* 대쉬 보드 * */}
              <Route path="/dashboard" element={<Dashboard />} />
              {/* 서비스 관리 * */}
              <Route path="/service/*" element={<Service />} />
              {/* 수련생 관리 * */}
              <Route path="/student/*" element={<Student />} />
              {/* 승급 관리 * */}
              <Route path="/advancement_management/*" element={<AdvancementManagement />} />
              {/** 승급 심사 */}
              <Route path="/advancement_audit/*" element={<AdvancementAudit />} />
              {/** 내 정보 */}
              <Route path="/my_info/*" element={<MyInfo />} />
              {/** 계정 관리 */}
              <Route path="/account/*" element={<Account />} />
            </Route>

            {/* publishing 시작 * */}

            {/* intro + 로그인 페이지 통합 수정 */}
            <Route path="/publish/intrologin" element={<IntroLogin />} />

            <Route path="/publish/signup" element={<Signup />} />
            <Route path="/publish/signup2" element={<Signup2 />} />
            <Route path="/publish/signup3" element={<Signup3 />} />
            <Route path="/publish/signupcomplete" element={<Signupcomplete />} />
            <Route path="/publish/forgotaccount" element={<ForgotAccount />} />
            <Route path="/publish/login" element={<LoginPublish />} />
            <Route path="/publish/login2" element={<LoginPublish2 />} />
            <Route path="/publish/login3" element={<LoginPublish3 />} />
            <Route path="/publish/login4" element={<LoginPublish4 />} />

            {/** GNB에서 로그아웃 버튼 클릭 시 확인 팝업 0707추가, DAM publishing */}
            <Route path="/publish/logoutpopup" element={<LogoutPopup />} />

            <Route path="/mobile/login" element={<LoginMobilePublish />} />
            <Route path="/mobile/login2" element={<LoginMobilePublish2 />} />
            <Route path="/mobile/splash" element={<SplashMobilePublish />} />
            <Route path="/mobile/register1" element={<RegisterMobilePublish1 />} />
            <Route path="/mobile/register2" element={<RegisterMobilePublish2 />} />
            <Route path="/mobile/register3" element={<RegisterMobilePublish3 />} />
            <Route path="/mobile/register4" element={<RegisterMobilePublish4 />} />
            <Route path="/mobile/register5" element={<RegisterMobilePublish5 />} />
            <Route path="/mobile/register6" element={<RegisterMobilePublish6 />} />
            {/** DAM 모바일 앱 추가 페이지 - 회원가입 인증 완료 후, 비번 및 도장 인증 */}
            <Route path="/mobile/register7" element={<RegisterMobilePublish7 />} />
            <Route path="/mobile/register8" element={<RegisterMobilePublish8 />} />

            <Route path="/mobile/find_email" element={<FindEmailPublish />} />
            <Route path="/mobile/find_email2" element={<FindEmailPublish2 />} />
            <Route path="/mobile/find_email3" element={<FindEmailPublish3 />} />
            <Route path="/mobile/find_email4" element={<FindEmailPublish4 />} />
            <Route path="/mobile/find_email5" element={<FindEmailPublish5 />} />
            <Route path="/mobile/find_email6" element={<FindEmailPublish6 />} />
            <Route path="/mobile/find_email7" element={<FindEmailPublish7 />} />
            <Route path="/mobile/resetpassword1" element={<ResetPasswordPublish1 />} />
            <Route path="/mobile/resetpassword2" element={<ResetPasswordPublish2 />} />
            <Route path="/mobile/resetpassword3" element={<ResetPasswordPublish3 />} />
            <Route path="/mobile/resetpassword4" element={<ResetPasswordPublish4 />} />
            <Route path="/mobile/resetpassword5" element={<ResetPasswordPublish5 />} />
            <Route path="/mobile/attendance" element={<AttendancePublish />} />
            <Route path="/mobile/home" element={<MobileHomePublish />} />

            <Route element={<Layout />}>
              <Route path="/login" element={<Navigate to="/intro" replace />} />
            </Route>

            <Route path="/publish/register_stamp" element={<RegisterStampPublish />} />
            <Route path="/publish/register_stamp2" element={<RegisterStampPublish2 />} />
            <Route path="/publish/register_stamp3" element={<RegisterStampPublish3 />} />
            <Route path="/publish/register_stamp4" element={<RegisterStampPublish4 />} />
            <Route path="/publish/register_stamp5" element={<RegisterStampPublish5 />} />
            <Route path="/publish/register_stamp6" element={<RegisterStampPublish6 />} />
            <Route path="/publish/register_stamp7" element={<RegisterStampPublish7 />} />
            <Route path="/publish/register_stamp8" element={<RegisterStampPublish8 />} />
            <Route path="/publish/register_stamp9" element={<RegisterStampPublish9 />} />
            <Route path="/publish/register_stamp10" element={<RegisterStampPublish10 />} />

            <Route path="/publish/register_jodo1" element={<RegisterJodoPublish1 />} />

            {/** DAM 수련비 관리 퍼블 수정 및 추가*/}
            <Route path="/publish/sales_dashboard" element={<SalesDashboardPublish />} />
            <Route path="/publish/sales_dashboard2" element={<SalesDashboardPublish2 />} />
            <Route path="/publish/sales_dashboard5" element={<SalesDashboardPublish5 />} />
            {/* 선택 삭제 버튼 클릭시 모달 오픈 */}
            <Route path="/publish/sales_dashboard6" element={<SalesDashboardPublish6 />} />

            {/** 수련비 관리 Modal popup */}
            <Route path="/publish/sales_dashboard3" element={<SalesDashboardPublish3 />} />
            {/* 작은 확인창 팝업 확인 필요 */}
            <Route path="/publish/sales_dashboard4" element={<SalesDashboardPublish4 />} />
            <Route
              path="/publish/sales_dashboard_popup1"
              element={<SalesDashboardPopupPublish />}
            />

            <Route
              path="/publish/notices_announces"
              element={<NocticesAndAnnouncementsPublish />}
            />
            <Route
              path="/publish/notices_announces2"
              element={<NocticesAndAnnouncementsPublish2 />}
            />
            <Route
              path="/publish/notices_announces3"
              element={<NocticesAndAnnouncementsPublish3 />}
            />

            <Route
              path="/publish/notices_announces1a"
              element={<NocticesAndAnnouncementsPublish1a />}
            />
            <Route
              path="/publish/notices_announces1b"
              element={<NocticesAndAnnouncementsPublish1b />}
            />
            <Route
              path="/publish/notices_announces1c"
              element={<NocticesAndAnnouncementsPublish1c />}
            />
            <Route
              path="/publish/notices_announces1d"
              element={<NocticesAndAnnouncementsPublish1d />}
            />
            <Route
              path="/publish/notices_announces1e"
              element={<NocticesAndAnnouncementsPublish1e />}
            />
            <Route
              path="/publish/notices_announces1f"
              element={<NocticesAndAnnouncementsPublish1f />}
            />
            <Route
              path="/publish/notices_announces1g"
              element={<NocticesAndAnnouncementsPublish1g />}
            />
            <Route
              path="/publish/notices_announces1h"
              element={<NocticesAndAnnouncementsPublish1h />}
            />
            <Route
              path="/publish/notices_announces1i"
              element={<NocticesAndAnnouncementsPublish1i />}
            />
            <Route
              path="/publish/notices_announces1j"
              element={<NocticesAndAnnouncementsPublish1j />}
            />
            <Route
              path="/publish/notices_announces1k"
              element={<NocticesAndAnnouncementsPublish1k />}
            />

            <Route path="/publish/list_candidates" element={<ListCandidatesPublish />} />
            <Route path="/publish/list_candidates2" element={<ListCandidatesPublish2 />} />
            <Route path="/publish/list_candidates3" element={<ListCandidatesPublish3 />} />
            <Route path="/publish/list_candidates4" element={<ListCandidatesPublish4 />} />
            <Route path="/publish/list_candidates5" element={<ListCandidatesPublish5 />} />
            <Route path="/publish/list_candidates6" element={<ListCandidatesPublish6 />} />
            <Route path="/publish/list_candidates7" element={<ListCandidatesPublish7 />} />
            <Route path="/publish/list_candidates8" element={<ListCandidatesPublish8 />} />
            <Route path="/publish/list_candidates9" element={<ListCandidatesPublish9 />} />

            <Route path="*" element={<Navigate to="/intro" replace />} />

            {/* Raheel */}

            <Route path="/publish/initial_stamp_setting" element={<InitialStampSetting />} />
            <Route path="/publish/trainee_list" element={<TraineeList />} />

            <Route
              path="/publish/management_editing_system"
              element={<PromotionManagementEditingSystem />}
            />

            <Route path="/publish/user_information" element={<UserInformation />} />
            {/** DAM 내계정 마스터 계정 퍼블 수정 */}
            <Route path="/publish/user_information2" element={<UserInformation2 />} />
            <Route path="/publish/promotion_management" element={<ManagementCardView />} />
            <Route path="/publish/failer_list" element={<TraineeRegistrationFailureList />} />
            <Route
              path="/publish/management_editor"
              element={<PromotionSystemManagementEditor />}
            />
            <Route
              path="/publish/management_color_setting"
              element={<PromotionManagementColorSetting />}
            />
            <Route
              path="/publish/management_success_toast"
              element={<PromotionManagementSuccessToast />}
            />
            <Route
              path="/publish/management_system_deletion"
              element={<PromotionManagementSystemDeletion />}
            />
            <Route path="/publish/management_no_system" element={<PromotionManagementNoSystem />} />
            <Route
              path="/publish/management_deletion_popup"
              element={<PromotionManagementDeletionPopup />}
            />
            <Route path="/publish/management_detail_setting" element={<DetailedSettingsMain />} />
            <Route
              path="/publish/management_detail_setting_expand"
              element={<DetailedSettingsExpandGrade />}
            />
            <Route
              path="/publish/management_detail_setting_select"
              element={<DetailedSettingsSelect />}
            />
            <Route
              path="/publish/management_detail_setting_save"
              element={<DetailedSettingsSaveToastPopup />}
            />
            <Route
              path="/publish/management_detail_setting_modifying_item"
              element={<DetailedSettingsModifyingItem />}
            />
            <Route
              path="/publish/management_detail_setting_scoring_criteria"
              element={<SettingScoringCriteriaPopup />}
            />
            <Route
              path="/publish/management_detail_set_setting_scoring_criteria"
              element={<SettingSetScoringCriteriaPopup />}
            />

            <Route path="/publish/dashboard_screen" element={<DashboardScreen />} />
            <Route path="/publish/dashboard_screen_popup" element={<DashboardScreenPopup />} />

            <Route
              path="/publish/search_filter_candidates"
              element={<PromotionSearchFilterCandidates />}
            />
            <Route
              path="/publish/schedule_management_screen"
              element={<PromotionScheduleManagementScreen />}
            />

            <Route path="/publish/view_details_monthly" element={<ViewDetailsMonthly />} />
            <Route path="/publish/list_screen" element={<ListScreen />} />

            <Route
              path="/publish/list_screen_toast_collection"
              element={<ListScreenToastPopupCollection />}
            />
            <Route
              path="/publish/list_screen_batch_issuance_toast"
              element={<ListScreenBatchIssuanceToast />}
            />
            <Route
              path="/publish/list_screen_failed_trainee_toast"
              element={<ListScreenFailedToast />}
            />
            <Route
              path="/publish/list_screen_failed_application_popup"
              element={<ListScreenModifyingFailedApplicantsPopup />}
            />
            <Route
              path="/publish/list_screen_managing_result_no_one"
              element={<ListScreenManagingResultsNoOne />}
            />

            <Route
              path="/publish/management_screen_register_popup"
              element={<ManagementScreenRegisterPopup />}
            />
            <Route
              path="/publish/management_screen_delete_popup"
              element={<ManagementScreenDeletePopup />}
            />

            <Route
              path="/publish/list_screen_managing_result_select"
              element={<ListScreenManagingResultsSelected />}
            />
            <Route
              path="/publish/electronic_promotion_certificate"
              element={<ElectronicPromotionCertificates />}
            />
            <Route
              path="/publish/upload_video_image_promotion_certificate"
              element={<UploadVideoImagePromotionCertificate />}
            />
            <Route
              path="/publish/select_video_image_promotion_certificate"
              element={<SelectedVideoImagePromotionCertificate />}
            />

            <Route
              path="/publish/electronic_promotion_certificate_batch_issue"
              element={<ElectronicPromotionCertificatesBatchIssue />}
            />
            <Route
              path="/publish/training_content_modified"
              element={<TrainingContentModified />}
            />
            <Route
              path="/publish/electronic_promotion_certificate_individual_issue"
              element={<ElectronicPromotionCertificateIndividualIssuance />}
            />

            <Route
              path="/publish/electronic_promotion_certificate_issue"
              element={<ElectronicPromotionCertificatesIssue />}
            />
            <Route
              path="/publish/electronic_promotion_certificate_light"
              element={<ElectronicPromotionCertificatesLight />}
            />

            <Route path="/publish/promotion_exam_card_view" element={<PromotionExamCardView />} />
            <Route
              path="/publish/promotion_exam_list_view"
              element={<PromotionExaminationListView />}
            />
            <Route
              path="/publish/reconfirmation_review_completion_popup"
              element={<ReconfirmationReviewCompletionPopup />}
            />
            <Route
              path="/publish/promotion_review_temporary_toast_popup"
              element={<PromotionReviewTemporaryToastPopup />}
            />
            <Route
              path="/publish/edit_review_candidate_popup"
              element={<EditReviewCandidatePopup />}
            />

            <Route
              path="/publish/online_promotion_review_results"
              element={<OnlinePromotionReviewResults />}
            />
            <Route
              path="/publish/batch_promotion_processing_popup"
              element={<BatchPromotionProcessingPopup />}
            />
            <Route path="/publish/exit_during_review_popup" element={<ExitDuringReviewPopup />} />
            <Route
              path="/publish/batch_pass_processing_popup"
              element={<BatchPassProcessingPopup />}
            />

            <Route
              path="/publish/view_payment_history_popup"
              element={<ViewPaymentHistoryPopup />}
            />
            <Route
              path="/publish/service_cancellation_popup_and_toast"
              element={<ServiceCancellationPopupAndToast />}
            />
            <Route
              path="/publish/service_use_inquiry_no_inquiry_history"
              element={<ServiceUseInquiryNoInquiryHistory />}
            />
            <Route path="/publish/make_new_inquiry" element={<MakeNewInquiry />} />
            <Route path="/publish/service_writing_inquiry" element={<ServiceWritingInquiry />} />
            <Route
              path="/publish/inquiry_writing_characters_more"
              element={<InquiryWritingCharactersMore />}
            />
            <Route path="/publish/view_received_inquiries" element={<ViewReceivedInquiries />} />
            <Route
              path="/publish/trainee_inquiry_answer_completed"
              element={<TraineeInquiryAnswerCompleted />}
            />
            <Route
              path="/publish/trainee_inquiry_delete_popup"
              element={<TraineeInquiryDeletePopup />}
            />

            <Route
              path="/mobile/promotion_certificate_mob_home"
              element={<PromotionCertificateHome />}
            />

            <Route
              path="/mobile/promotion_certificate_detail"
              element={<PromotionCertificateDetails />}
            />
            <Route
              path="/mobile/front_electronic_promotion"
              element={<FrontElectronicPromotion />}
            />
            <Route
              path="/mobile/front_electronic_promotion2"
              element={<FrontElectronicPromotion2 />}
            />
            <Route
              path="/mobile/front_electronic_promotion3"
              element={<FrontElectronicPromotion3 />}
            />
            <Route
              path="/mobile/view_electronic_promotion_certificate_details"
              element={<ViewElectronicPromotionCertificateDetails />}
            />
            <Route path="/mobile/no_video_image" element={<NoVideoImage />} />
            <Route
              path="/mobile/back_electronic_promotion_certificate"
              element={<BackElectronicPromotionCertificate />}
            />
            <Route path="/mobile/share_implemented" element={<ShareImplemented />} />

            <Route path="/mobile/home_toast_popup" element={<HomeToastPopup />} />
            <Route
              path="/mobile/promotion_certificate_first_addmission"
              element={<PromotionCertificateFirstAddmission />}
            />
            <Route
              path="/mobile/back_electronic_promotion_certificate2"
              element={<BackElectronicPromotionCertificate2 />}
            />
            <Route
              path="/mobile/back_electronic_promotion_certificate3"
              element={<BackElectronicPromotionCertificate3 />}
            />
            <Route path="/mobile/organize_my_information" element={<OrganizeMyInformation />} />
            <Route
              path="/mobile/organize_my_information_popup"
              element={<OrganizeMyInformationPopup />}
            />
            <Route path="/mobile/before_consent" element={<BeforeConsent />} />
            <Route
              path="/mobile/activate_button_after_agreeing"
              element={<ActivateButtonAfterAgreeing />}
            />
            <Route path="/mobile/reconfirmation_popup" element={<ReconfirmationPopup />} />

            <Route path="/mobile/go_to_login_screen" element={<GoToLoginScreen />} />
            <Route
              path="/mobile/go_to_login_screen_toast_popup"
              element={<GoToLoginScreenToastPopup />}
            />
            <Route path="/mobile/before_number_change" element={<BeforeNumberChange />} />
            <Route path="/mobile/click_to_change" element={<ClickToChange />} />
            <Route path="/mobile/verifying_email" element={<VerifyingEmail />} />
            <Route path="/mobile/email_verification_code" element={<EmailVerificationCode />} />
            <Route
              path="/mobile/entering_verification_code"
              element={<EnteringVerificationCode />}
            />
            <Route
              path="/mobile/no_latest_registered_notices"
              element={<NoLatestRegisteredNotices />}
            />
            <Route path="/mobile/register_new_number" element={<RegisterNewNumber />} />

            <Route path="/mobile/entering_number" element={<EnteringNumber />} />
            <Route path="/mobile/authenticating_number" element={<AuthenticatingNumber />} />
            <Route path="/mobile/entering_code" element={<EnteringCode />} />
            <Route path="/mobile/verification_completed" element={<VerificationCompleted />} />
            <Route
              path="/mobile/verification_completed_toast_popup"
              element={<VerificationCompletedToastPopup />}
            />
            <Route
              path="/mobile/screen_exit_during_authentication_popup"
              element={<ScreenExitDuringAuthenticationPopup />}
            />
            <Route path="/mobile/validation_phrase" element={<ValidationPhrase />} />

            <Route path="/mobile/change_password_one" element={<ChangePasswordOne />} />
            <Route path="/mobile/before_input" element={<BeforeInput />} />

            <Route path="/mobile/after_typing" element={<AfterTyping />} />
            <Route path="/mobile/input_complete" element={<InputComplete />} />
            <Route
              path="/mobile/change_password_validation_phrase"
              element={<ChangePasswordValidationPhrase />}
            />
            <Route
              path="/mobile/input_complete_toast_popup"
              element={<InputCompleteToastPopup />}
            />
            <Route path="/mobile/change_taekwondo_dojo1" element={<ChangeTaekwondoDojo1 />} />
            <Route
              path="/mobile/entering_invitation_code_change2"
              element={<EnteringInvitationCodeChange2 />}
            />
            <Route
              path="/mobile/complete_invitation_code_entry_and_consent"
              element={<CompleteInvitationCodeEntryAndConsent />}
            />
            <Route
              path="/mobile/complete_invitation_code_entry_and_consent_popup"
              element={<CompleteInvitationCodeEntryAndConsentPopup />}
            />
            <Route
              path="/mobile/change_taekwondo_validation"
              element={<ChangeTaekwondoValidation />}
            />
            <Route
              path="/mobile/change_taekwondo_login_screen_toast_popup"
              element={<ChangeTaekwondoLoginScreenToastPopup />}
            />

            <Route path="/mobile/inquiry_page_no_inquiry" element={<InquiryPageNoInquiry />} />
            <Route path="/mobile/inquiry_before_entering" element={<InquiryBeforeEntering />} />
            <Route
              path="/mobile/example_input_and_attached_image"
              element={<ExampleInputAndAttachedImage />}
            />
            <Route
              path="/mobile/example_input_and_attached_image_toast_popup"
              element={<ExampleInputAndAttachedImageToastPopup />}
            />
            <Route path="/mobile/input_count_exceeded" element={<InputCountExceeded />} />
            <Route
              path="/mobile/dropped_out_during_inquiry_popup"
              element={<DroppedOutDuringInquiryPopup />}
            />
            <Route path="/mobile/inquiry_page_inquiry" element={<InquiryPageInquiry />} />
            <Route
              path="/mobile/no_response_inquiry_score_status"
              element={<NoResponseInquiryScoreStatus />}
            />
            <Route
              path="/mobile/answer_available_response_complete"
              element={<AnswerAvailableResponseComplete />}
            />

            <Route
              path="/mobile/announcement_page_no_announcement"
              element={<AnnouncementPageNoAnnouncement />}
            />
            <Route path="/mobile/announcement_page" element={<AnnouncementPage />} />
            <Route
              path="/mobile/notice_page_notice_details"
              element={<NoticePageNoticeDetails />}
            />
            <Route
              path="/mobile/notice_page_notice_details2"
              element={<NoticePageNoticeDetails2 />}
            />

            {/* account management start routes */}

            {/* Account Management 9th Place */}

            <Route
              path="/publish/registration_screen_stamp_information_and_initial_stamp_settings_screen"
              element={<RegistrationScreenStampInformationAndInitialStampSettingsScreen />}
            />

            <Route
              path="/publish/register_administrator_popup"
              element={<RegisterAdministratorPopup />}
            />
            <Route
              path="/publish/register_administrator_popup2"
              element={<RegisterAdministratorPopup2 />}
            />
            <Route
              path="/publish/register_administrator_popup_entry"
              element={<RegisterAdministratorPopupEnterData />}
            />
            <Route
              path="/publish/clean_up_registration_errors"
              element={<CleanUpRequiredRegistrationErrors />}
            />
            <Route
              path="/publish/clean_up_registration_error_toast"
              element={<CleanUpRequiredRegistrationErrorToast />}
            />
            <Route
              path="/publish/am_success_and_danger_toast"
              element={<AccountManagementSuccessAndDangerToastPopup />}
            />

            <Route
              path="/publish/drafted_teacher_administrator_lists"
              element={<DraftedTeacherAdministratorLists />}
            />
            <Route
              path="/publish/drafted_teacher_administrator_lists_toast"
              element={<DraftedTeacherAdministratorListsToast />}
            />

            <Route
              path="/publish/id_password_send_kakao_talk_popup"
              element={<IdPasswordSendKakaoTalkPopup />}
            />
            {/* account management end routs */}

            {/* Mobile Payment Screens Start here 모바일 결제 */}
            <Route path="/mobile/before_confirming_amount" element={<BeforeConfirmingAmount />} />
            <Route path="/mobile/before_confirming_amount2" element={<BeforeConfirmingAmount2 />} />
            <Route path="/mobile/before_confirming_amount3" element={<BeforeConfirmingAmount3 />} />
            <Route path="/mobile/before_confirming_amount4" element={<BeforeConfirmingAmount4 />} />
            <Route path="/mobile/after_confirming_amount" element={<AfterConfirmingAmount />} />
            <Route path="/mobile/go_to_before_payment" element={<GoToBeforePayment />} />

            <Route path="/mobile/go_to_before_payment1" element={<GoToBeforePayment1 />} />
            <Route path="/mobile/go_to_before_payment2" element={<GoToBeforePayment2 />} />
            <Route path="/mobile/payment_popup" element={<PaymentPopup />} />
            <Route path="/mobile/mob_payment_complete" element={<MobPaymentComplete />} />
            <Route path="/mobile/payment_unpaid" element={<PaymentUnpaid />} />

            {/* Dam 모바일 결제 */}
            <Route path="/mobile/payment_unpaid2" element={<PaymentUnpaid2 />} />
            <Route path="/mobile/payment_unpaid3" element={<PaymentUnpaid3 />} />
            <Route path="/mobile/payment_list" element={<PaymentList />} />
            <Route path="/mobile/payment_list_detail" element={<PaymentListDetail />} />
            <Route path="/mobile/payment_list_detail_long" element={<PaymentListDetailLong />} />

            {/* Mobile Payment Screens End here */}

            {/* Raheel */}

            {/* SAMAR Features Start */}

            {/** 서비스 관리 퍼블리싱 */}
            {/** 서비스 신청 */}
            {/** Dam 수정 및 추가 - 활성화 된 path만 사용, 퍼블 액셀 서비스 관리 참고  */}
            <Route path="/publish/before-service-applying" element={<BeforeServiceApplying />} />
            <Route path="/publish/service_request_popup" element={<ServiceRequestPopup />} />
            <Route path="/publish/service_active" element={<ServiceActivePublish />} />
            <Route
              path="/publish/service_cancellation_popup_and_toast"
              element={<ServiceCancellationPopupAndToast />}
            />
            <Route path="/publish/service_pre_payment" element={<ServicePrePaymentPublish />} />
            <Route path="/publish/service_after_payment" element={<ServiceAfterPaymentPublish />} />
            <Route
              path="/publish/service_payment_failed"
              element={<ServicePaymentFailedPublish />}
            />
            <Route
              path="/publish/service_payment_failed_popup"
              element={<ServicePaymentFailedPopupPublish />}
            />
            <Route
              path="/publish/waiting-for-service-request"
              element={<WaitingforServiceRequest />}
            />
            <Route
              path="/publish/service-expiry-imminent-alert"
              element={<FreeServiceExpiryImminentAlert />}
            />

            <Route
              path="/publish/service-request-failed"
              element={<ServiceRequestFailedPublish />}
            />
            {/* <Route path="/publish/service-usage-screen" element={<FreeServiceUsageScreen />} /> */}
            {/* <Route path="/publish/payment-complete" element={<PaymentComplete />} /> */}
            {/* <Route path="/publish/after-payment-screen" element={<AfterPaymentScreen />} /> */}
            {/* Features (service) End */}

            {/** 서비스 시작 가이드 퍼블리싱 */}
            <Route path="/publish/service_start_guide1" element={<Guide1 />} />
            <Route path="/publish/service_start_guide2" element={<Guide2 />} />
            <Route path="/publish/service_start_guide3" element={<Guide3 />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </>
  );
}

export default App;
