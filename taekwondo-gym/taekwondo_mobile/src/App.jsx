import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { isLoading_atom } from './common/state';
import { useSetAtom } from 'jotai';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layout/Layout';
import Intro from './publishing/intro';
import Signup from './publishing/signup';
import Signupcomplete from './publishing/signupcomplete';
import ForgotAccount from './publishing/forgotaccount';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './common_responsive.css';
import './Common.css';
import './Custom.css';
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

//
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

function App() {
  const setIsLoading = useSetAtom(isLoading_atom);

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // This function receives a retryAttempt integer and the actual Error and returns the delay to apply before the next attempt in milliseconds.
        retryDelay: (attempt) =>
          Math.min(attempt > 1 ? 2 ** attempt * 1000 : 1000, 30 * 1000),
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
      <QueryClientProvider client={queryClient}>
        {/* <ReactQueryDevtools initialIsOpen={true} /> */}
        <BrowserRouter basename={import.meta.env.VITE_URL_PATH}>
          <Routes>
            <Route path="*" element={<Navigate to="/mobile/login" replace />} />
            {/* 로그인 */}
            <Route path="/mobile/login" element={<LoginMobilePublish />} />
            <Route path="/mobile/login2" element={<LoginMobilePublish2 />} />
             {/* 스플래시 */}
            <Route path="/mobile/splash" element={<SplashMobilePublish />} />
             {/* 회원가입 */}
            <Route
              path="/mobile/register1"
              element={<RegisterMobilePublish1 />}
            />
            <Route
              path="/mobile/register2"
              element={<RegisterMobilePublish2 />}
            />
            <Route
              path="/mobile/register3"
              element={<RegisterMobilePublish3 />}
            />
            <Route
              path="/mobile/register4"
              element={<RegisterMobilePublish4 />}
            />
            <Route
              path="/mobile/register5"
              element={<RegisterMobilePublish5 />}
            />
            <Route
              path="/mobile/register6"
              element={<RegisterMobilePublish6 />}
            />
             {/* 아이디 비밀번호 찾기 */}
            <Route path="/mobile/find_email" element={<FindEmailPublish />} />
            <Route path="/mobile/find_email2" element={<FindEmailPublish2 />} />
            <Route path="/mobile/find_email3" element={<FindEmailPublish3 />} />
            <Route path="/mobile/find_email4" element={<FindEmailPublish4 />} />
            <Route path="/mobile/find_email5" element={<FindEmailPublish5 />} />
            <Route path="/mobile/find_email6" element={<FindEmailPublish6 />} />
            <Route path="/mobile/find_email7" element={<FindEmailPublish7 />} />
            <Route
              path="/mobile/resetpassword1"
              element={<ResetPasswordPublish1 />}
            />
            <Route
              path="/mobile/resetpassword2"
              element={<ResetPasswordPublish2 />}
            />
            <Route
              path="/mobile/resetpassword3"
              element={<ResetPasswordPublish3 />}
            />
            <Route
              path="/mobile/resetpassword4"
              element={<ResetPasswordPublish4 />}
            />
            <Route
              path="/mobile/resetpassword5"
              element={<ResetPasswordPublish5 />}
            />
             {/* 출석현황황 */}
            <Route path="/mobile/attendance" element={<AttendancePublish />} />
             {/* 메인페이지 */}
            <Route path="/mobile/home" element={<MobileHomePublish />} />
            <Route
              path="/mobile/home_toast_popup"
              element={<HomeToastPopup />}
            />
            <Route
              path="/mobile/no_latest_registered_notices"
              element={<NoLatestRegisteredNotices />}
            />
             {/* 승급증 */}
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
            <Route
              path="/mobile/share_implemented"
              element={<ShareImplemented />}
            />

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
            {/* 내정보 */}
            <Route
              path="/mobile/organize_my_information"
              element={<OrganizeMyInformation />}
            />
            <Route
              path="/mobile/organize_my_information_popup"
              element={<OrganizeMyInformationPopup />}
            />
            {/* 회원탈퇴 */}
            <Route path="/mobile/before_consent" element={<BeforeConsent />} />
            <Route
              path="/mobile/activate_button_after_agreeing"
              element={<ActivateButtonAfterAgreeing />}
            />
            <Route
              path="/mobile/reconfirmation_popup"
              element={<ReconfirmationPopup />}
            />

            <Route
              path="/mobile/go_to_login_screen"
              element={<GoToLoginScreen />}
            />
            <Route
              path="/mobile/go_to_login_screen_toast_popup"
              element={<GoToLoginScreenToastPopup />}
            />
            {/* 휴대폰 번호 변경하기 */}
            <Route
              path="/mobile/before_number_change"
              element={<BeforeNumberChange />}
            />
            <Route path="/mobile/click_to_change" element={<ClickToChange />} />
            <Route
              path="/mobile/verifying_email"
              element={<VerifyingEmail />}
            />
            <Route
              path="/mobile/email_verification_code"
              element={<EmailVerificationCode />}
            />
            <Route
              path="/mobile/entering_verification_code"
              element={<EnteringVerificationCode />}
            />
            <Route
              path="/mobile/register_new_number"
              element={<RegisterNewNumber />}
            />
            <Route
              path="/mobile/entering_number"
              element={<EnteringNumber />}
            />
            <Route
              path="/mobile/authenticating_number"
              element={<AuthenticatingNumber />}
            />
            <Route path="/mobile/entering_code" element={<EnteringCode />} />
            <Route
              path="/mobile/verification_completed"
              element={<VerificationCompleted />}
            />
            <Route
              path="/mobile/verification_completed_toast_popup"
              element={<VerificationCompletedToastPopup />}
            />
            <Route
              path="/mobile/screen_exit_during_authentication_popup"
              element={<ScreenExitDuringAuthenticationPopup />}
            />
            <Route
              path="/mobile/validation_phrase"
              element={<ValidationPhrase />}
            />
            {/* 비밀번호 변경하기 */}
            <Route
              path="/mobile/change_password_one"
              element={<ChangePasswordOne />}
            />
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
            {/* 태권도장 변경하기 */}
            <Route
              path="/mobile/change_taekwondo_dojo1"
              element={<ChangeTaekwondoDojo1 />}
            />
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
            {/* 1:1 문의하기기 */}
            <Route
              path="/mobile/inquiry_page_no_inquiry"
              element={<InquiryPageNoInquiry />}
            />
            <Route
              path="/mobile/inquiry_before_entering"
              element={<InquiryBeforeEntering />}
            />
            <Route
              path="/mobile/example_input_and_attached_image"
              element={<ExampleInputAndAttachedImage />}
            />
            <Route
              path="/mobile/example_input_and_attached_image_toast_popup"
              element={<ExampleInputAndAttachedImageToastPopup />}
            />
            <Route
              path="/mobile/input_count_exceeded"
              element={<InputCountExceeded />}
            />
            <Route
              path="/mobile/dropped_out_during_inquiry_popup"
              element={<DroppedOutDuringInquiryPopup />}
            />
            <Route
              path="/mobile/inquiry_page_inquiry"
              element={<InquiryPageInquiry />}
            />
            <Route
              path="/mobile/no_response_inquiry_score_status"
              element={<NoResponseInquiryScoreStatus />}
            />
            <Route
              path="/mobile/answer_available_response_complete"
              element={<AnswerAvailableResponseComplete />}
            />
            {/* 공지사항 */}
            <Route
              path="/mobile/announcement_page_no_announcement"
              element={<AnnouncementPageNoAnnouncement />}
            />
            <Route
              path="/mobile/announcement_page"
              element={<AnnouncementPage />}
            />
            <Route
              path="/mobile/notice_page_notice_details"
              element={<NoticePageNoticeDetails />}
            />
            <Route
              path="/mobile/notice_page_notice_details2"
              element={<NoticePageNoticeDetails2 />}
            />

            {/* account management start routes */}
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </>
  );
}

export default App;
