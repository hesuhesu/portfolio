import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../App';
// import { Welcome } from '../publishing/Welcome';
// import { AlertsPublish } from '../publishing/AlertsPublish';
// import { LoginPublish } from '../publishing/LoginPublish';
import HealthCheckLayout from '../common/layout/KioLayout';
import PrivateLayout from '../common/layout/PrivateLayout';
import PublicLayout from '../common/layout/PublicLayout';
import NotFound from '../page/NotFound';
import HealthCheck from '../page/kio/HealthCheck';
import Home from '../page/home/Home';
import Login from '../page/login/Login';
import Menu from '../page/menu/Menu';
import PrivateLayoutPublish from '../publishing/common/layout/PrivateLayoutPublish';
import PublicLayoutPublish from '../publishing/common/layout/PublicLayoutPublish';
import BasicDataPublish1 from '../publishing/sources/basicdata/BasicDataPublish1';
import BasicDataPublish2 from '../publishing/sources/basicdata/BasicDataPublish2';
import BasicDataPublish3 from '../publishing/sources/basicdata/BasicDataPublish3';
import BasicDataPublish4 from '../publishing/sources/basicdata/BasicDataPublish4';
import BasicDataPublish5 from '../publishing/sources/basicdata/BasicDataPublish5';
import BasicDataModalPublish1 from '../publishing/sources/basicdata/modal/BasicDataModalPublish1';
import BasicDataModalPublish2 from '../publishing/sources/basicdata/modal/BasicDataModalPublish2';
import BasicDataModalPublish3 from '../publishing/sources/basicdata/modal/BasicDataModalPublish3';
import BasicDataModalPublish4 from '../publishing/sources/basicdata/modal/BasicDataModalPublish4';
import BasicDataModalPublish5 from '../publishing/sources/basicdata/modal/BasicDataModalPublish5';
import BasicDataPopupPublish1 from '../publishing/sources/basicdata/popup/BasicDataPopupPublish1';
import BasicDataPopupPublish2 from '../publishing/sources/basicdata/popup/BasicDataPopupPublish2';
import DrugListPublish from '../publishing/sources/drugmanagement/DrugListPublish';
import DrugRegisterPublish from '../publishing/sources/drugmanagement/DrugRegisterPublish';
import DrugModalPublish1 from '../publishing/sources/drugmanagement/modal/DrugModalPublish1';
import DrugModalPublish2 from '../publishing/sources/drugmanagement/modal/DrugModalPublish2';
import DrugModalPublish3 from '../publishing/sources/drugmanagement/modal/DrugModalPublish3';
import DrugModalPublish4 from '../publishing/sources/drugmanagement/modal/DrugModalPublish4';
import HealthCheckFormPublish1 from '../publishing/sources/healthcheckform/HealthCheckFormPublish1';
import HealthCheckFormPublish2 from '../publishing/sources/healthcheckform/HealthCheckFormPublish2';
import HealthCheckFormPublish3 from '../publishing/sources/healthcheckform/HealthCheckFormPublish3';
import HealthCheckFormPublish4 from '../publishing/sources/healthcheckform/HealthCheckFormPublish4';
import HealthCheckFormPublish5 from '../publishing/sources/healthcheckform/HealthCheckFormPublish5';
import HealthCheckFormModalPublish from '../publishing/sources/healthcheckform/modal/HealthCheckFormModalPublish';
import JournalUsageStatusPublish1 from '../publishing/sources/journalusagestatus/JournalUsageStatusPublish1';
import JournalUsageModalPublish from '../publishing/sources/journalusagestatus/modal/JournalUsageModalPublish';
import FindIdPublish from '../publishing/sources/login/FindIdPublish1';
import FindIdPublish2 from '../publishing/sources/login/FindIdPublish2';
import FindPwPublish1 from '../publishing/sources/login/FindPwPublish1';
import FindPwPublish2 from '../publishing/sources/login/FindPwPublish2';
import LoginPublish from '../publishing/sources/login/LoginPublish';
import SignUpPublish1 from '../publishing/sources/login/SignUpPublish1';
import SignUpPublish2 from '../publishing/sources/login/SignUpPublish2';
import FindIdModalPublish1 from '../publishing/sources/login/modal/FindIdModalPublish1';
import FindIdModalPublish2 from '../publishing/sources/login/modal/FindIdModalPublish2';
import FindPwModalPublish1 from '../publishing/sources/login/modal/FindPwModalPublish1';
import FindPwModalPublish2 from '../publishing/sources/login/modal/FindPwModalPublish2';
import FindPwModalPublish3 from '../publishing/sources/login/modal/FindPwModalPublish3';
import LoginModalPublish from '../publishing/sources/login/modal/LoginModalPublish';
import SignUpModalPublish from '../publishing/sources/login/modal/SignUpModalPublish';
import MainPublish1 from '../publishing/sources/main/MainPublish1';
import MainPublish2 from '../publishing/sources/main/MainPublish2';
import MainModalPublish1 from '../publishing/sources/main/modal/MainModalPublish1';
import MainModalPublish2 from '../publishing/sources/main/modal/MainModalPublish2';
import MainModalPublish3 from '../publishing/sources/main/modal/MainModalPublish3';
import MainModalPublish4 from '../publishing/sources/main/modal/MainModalPublish4';
import MainModalPublish5 from '../publishing/sources/main/modal/MainModalPublish5';
import MainModalPublish6 from '../publishing/sources/main/modal/MainModalPublish6';
import MainModalPublish7 from '../publishing/sources/main/modal/MainModalPublish7';
import MainModalPublish8 from '../publishing/sources/main/modal/MainModalPublish8';
import MainModalPublish9 from '../publishing/sources/main/modal/MainModalPublish9';
import MainPopupPublish1 from '../publishing/sources/main/popup/MainPopupPublish1';
import MainPopupPublish10 from '../publishing/sources/main/popup/MainPopupPublish10';
import MainPopupPublish11 from '../publishing/sources/main/popup/MainPopupPublish11';
import MainPopupPublish2 from '../publishing/sources/main/popup/MainPopupPublish2';
import MainPopupPublish3 from '../publishing/sources/main/popup/MainPopupPublish3';
import MainPopupPublish4 from '../publishing/sources/main/popup/MainPopupPublish4';
import MainPopupPublish5 from '../publishing/sources/main/popup/MainPopupPublish5';
import MainPopupPublish6 from '../publishing/sources/main/popup/MainPopupPublish6';
import MainPopupPublish7 from '../publishing/sources/main/popup/MainPopupPublish7';
import MainPopupPublish8 from '../publishing/sources/main/popup/MainPopupPublish8';
import MainPopupPublish9 from '../publishing/sources/main/popup/MainPopupPublish9';
import MainTooltipPublish1 from '../publishing/sources/main/tooltip/MainTooltipPublish1';
import MyInfoPublish1 from '../publishing/sources/myinfo/MyInfoPublish1';
import MyInfoPublish2 from '../publishing/sources/myinfo/MyInfoPublish2';
import MyInfoModalPublish1 from '../publishing/sources/myinfo/modal/MyInfoModalPublish1';
import MyInfoModalPublish2 from '../publishing/sources/myinfo/modal/MyInfoModalPublish2';
import ProtectedUserListPublish from '../publishing/sources/protecteduser/ProtectedUserListPublish';
import SettingPublish1 from '../publishing/sources/setting/SettingPublish1';
import SettingNoteModalPublish from '../publishing/sources/setting/modal/SettingNoteModalPublish';
import SettingSurveyModalPublish from '../publishing/sources/setting/modal/SettingSurveyModalPublish';
import UsagePublish1 from '../publishing/sources/usage/UsagePublish1';
import UsagePublish2 from '../publishing/sources/usage/UsagePublish2';
import UsagePublish3 from '../publishing/sources/usage/UsagePublish3';
import UsagePublish4 from '../publishing/sources/usage/UsagePublish4';
import UsagePublish5 from '../publishing/sources/usage/UsagePublish5';
import UsagePublish6 from '../publishing/sources/usage/UsagePublish6';
import UsagePublish7 from '../publishing/sources/usage/UsagePublish7';
import UsageModalPublish1 from '../publishing/sources/usage/modal/UsageModalPublish1';
import UsagePopupPublish from '../publishing/sources/usage/popup/UsagePopupPublish';
import BasicData from '../page/basic-data/BasicData';
import MedicineManagement from '../page/medicine-management/MedicineManagement';
import TocareSpecialManagement from '../page/tocare-speacial-management/TocareSpecialManagement';
import UsageStatus from '../page/usage-status/UsageStatus';
import SearchTotal from '../page/search-total/SearchTotal';
import AdminPage from '../page/admin-page/AdminPage';
import Community from '../page/community/Community';
import UsageModalPublish2 from '../publishing/sources/usage/modal/UsageModalPublish2';
import SearchTotalPublish1 from '../publishing/sources/searchtotal/SearchTotalPublish1';
import SearchTotalPublish2 from '../publishing/sources/searchtotal/SearchTotalPublish2';
import SearchTotalPublish3 from '../publishing/sources/searchtotal/SearchTotalPublish3';
import SearchTotalPublish4 from '../publishing/sources/searchtotal/SearchTotalPublish4';
import SearchTotalPublish5 from '../publishing/sources/searchtotal/SearchTotalPublish5';
import SearchTotalPublish6 from '../publishing/sources/searchtotal/SearchTotalPublish6';
import SearchTotalPublish7 from '../publishing/sources/searchtotal/SearchTotalPublish7';
import SearchTotalChartModalPublish1 from '../publishing/sources/searchtotal/modal/SearchTotalChartModalPublish1';
import SearchTotalModalPublish from '../publishing/sources/searchtotal/modal/SearchTotalModalPublish';
import SearchTotalPopupPublish1 from '../publishing/sources/searchtotal/popup/SearchTotalPopupPublish1';
import SearchTotalPopupPublish2 from '../publishing/sources/searchtotal/popup/SearchTotalPopupPublish2';
import NoticeListPublish from '../publishing/sources/community/NoticeListPublish';
import NoticeDetailPublish from '../publishing/sources/community/NoticeDetailPublish';
import QnAListPublish from '../publishing/sources/community/QnAListPublish';
import QnARegisterPublish from '../publishing/sources/community/QnARegisterPublish';
import QnADetailPublish from '../publishing/sources/community/QnADetailPublish';
import AdminNoticeListPublish from '../publishing/sources/community/AdminNoticeListPublish';
import AdminNoticeRegisterPublish from '../publishing/sources/community/AdminNoticeRegisterPublish';
import AdminNoticeDetailPublish from '../publishing/sources/community/AdminNoticeDetailPublish';
import AdminQnAListPublish from '../publishing/sources/community/AdminQnAListPublish';
import AdminQnAModalPublish from '../publishing/sources/community/modal/AdminQnAModalPublish';
import AdminUsagePublish1 from '../publishing/sources/admin/AdminUsagePublish1';
import AdminUsagePublish2 from '../publishing/sources/admin/AdminUsagePublish2';
import AdminUsagePublish3 from '../publishing/sources/admin/AdminUsagePublish3';
import AdminTotalPublish1 from '../publishing/sources/admin/AdminTotalPublish1';
import AdminTotalPublish2 from '../publishing/sources/admin/AdminTotalPublish2';
import AdminTotalPublish3 from '../publishing/sources/admin/AdminTotalPublish3';
import AdminTotalModalPublish1 from '../publishing/sources/admin/modal/AdminTotalModalPublish1';
import AdminTotalModalPublish2 from '../publishing/sources/admin/modal/AdminTotalModalPublish2';
import AdminManagePublish1 from '../publishing/sources/admin/AdminManagePublish1';
import AdminManageModalPublish1 from '../publishing/sources/admin/modal/AdminManageModalPublish1';
import AdminManageModalPublish2 from '../publishing/sources/admin/modal/AdminManageModalPublish2';
import AdminManagePublish2 from '../publishing/sources/admin/AdminManagePublish2';
import AdminManageModalPublish3 from '../publishing/sources/admin/modal/AdminManageModalPublish3';
import AdminManagePublish3 from '../publishing/sources/admin/AdminManagePublish3';
import AdminManagePublish4 from '../publishing/sources/admin/AdminManagePublish4';
import AdminManageModalPublish4 from '../publishing/sources/admin/modal/AdminManageModalPublish4';
import Survey from '../page/survey/Survey';
import SurveyLayout from '../common/layout/SurveyLayout';
import MainPublishNew from '../publishing/sources/main/MainPublishNew';
import PrivacyPublish from '../publishing/sources/privacy/PrivacyPublish';
import Privacy from '../page/privacy/Privacy';
import FaceRecognition from '../page/face-recognition/FaceRecognition';
// import Dashboard from '../page/dashboard/Dashboard';

const publishWithMenuRouteList = [
  {
    path: 'main',
    element: <MainPublish1 />,
  },
  {
    path: 'main2',
    element: <MainPublish2 />,
  },
  /* 251205 메인 레이아웃 변경 */
  {
    path: 'main_new',
    element: <MainPublishNew />,
  },
  /* 모달 - 화면 전체 덮는 형태 */
  {
    path: 'main_modal1',
    element: <MainModalPublish1 />,
  },
  {
    path: 'main_modal2',
    element: <MainModalPublish2 />,
  },
  {
    path: 'main_modal3',
    element: <MainModalPublish3 />,
  },
  {
    path: 'main_modal4',
    element: <MainModalPublish4 />,
  },
  {
    path: 'main_modal5',
    element: <MainModalPublish5 />,
  },
  {
    path: 'main_modal6',
    element: <MainModalPublish6 />,
  },
  {
    path: 'main_modal7',
    element: <MainModalPublish7 />,
  },
  {
    path: 'main_modal8',
    element: <MainModalPublish8 />,
  },
  {
    path: 'main_modal9',
    element: <MainModalPublish9 />,
  },
  /* 팝업 - 화면에 띄어놓고 고정시켜놓는 형태, 백그라운드 컬러 X */
  {
    path: 'main_popup1',
    element: <MainPopupPublish1 />,
  },
  {
    path: 'main_popup2',
    element: <MainPopupPublish2 />,
  },
  {
    path: 'main_popup3',
    element: <MainPopupPublish3 />,
  },
  {
    path: 'main_popup4',
    element: <MainPopupPublish4 />,
  },
  {
    path: 'main_popup5',
    element: <MainPopupPublish5 />,
  },
  {
    path: 'main_popup6',
    element: <MainPopupPublish6 />,
  },
  {
    path: 'main_popup7',
    element: <MainPopupPublish7 />,
  },
  {
    path: 'main_popup8',
    element: <MainPopupPublish8 />,
  },
  {
    path: 'main_popup9',
    element: <MainPopupPublish9 />,
  },
  {
    path: 'main_popup10',
    element: <MainPopupPublish10 />,
  },
  {
    path: 'main_popup11',
    element: <MainPopupPublish11 />,
  },
  /* 툴팁 - 마우스 hover시 뜨는 형태 */
  {
    path: 'main_tooltip1',
    element: <MainTooltipPublish1 />,
  },

  /* 내 정보 확인 */
  {
    path: 'myinfo1',
    element: <MyInfoPublish1 />,
  },
  {
    path: 'myinfo2',
    element: <MyInfoPublish2 />,
  },
  {
    path: 'myinfo_modal1',
    element: <MyInfoModalPublish1 />,
  },
  {
    path: 'myinfo_modal2',
    element: <MyInfoModalPublish2 />,
  },
  /* 일지 사용 현황 */
  {
    path: 'journal_usage_status',
    element: <JournalUsageStatusPublish1 />,
  },
  {
    path: 'journal_usage_status_modal',
    element: <JournalUsageModalPublish />,
  },
  /* 환경 설정 */
  {
    path: 'setting1',
    element: <SettingPublish1 />,
  },
  {
    path: 'setting_note_modal',
    element: <SettingNoteModalPublish />,
  },
  {
    path: 'setting_survey_modal',
    element: <SettingSurveyModalPublish />,
  },
  /** 기본자료 */
  /* 기본자료 - 학생/요보호자 등록 */
  {
    path: 'basic_data1',
    element: <BasicDataPublish1 />,
  },
  {
    path: 'basic_data2',
    element: <BasicDataPublish2 />,
  },
  {
    path: 'basic_data_modal1',
    element: <BasicDataModalPublish1 />,
  },
  {
    path: 'basic_data_modal2',
    element: <BasicDataModalPublish2 />,
  },
  /* 기본자료 - 교직원 등록 및 현황 */
  {
    path: 'basic_data3',
    element: <BasicDataPublish3 />,
  },
  {
    path: 'basic_data_modal3',
    element: <BasicDataModalPublish3 />,
  },
  /* 기본자료 - 맞춤처방관리 */
  {
    path: 'basic_data4',
    element: <BasicDataPublish4 />,
  },
  {
    path: 'basic_data_modal4',
    element: <BasicDataModalPublish4 />,
  },
  {
    path: 'basic_data_popup1',
    element: <BasicDataPopupPublish1 />,
  },
  {
    path: 'basic_data_popup2',
    element: <BasicDataPopupPublish2 />,
  },
  /* 기본자료 - 병명등록 */
  {
    path: 'basic_data5',
    element: <BasicDataPublish5 />,
  },
  {
    path: 'basic_data_modal5',
    element: <BasicDataModalPublish5 />,
  },
  /* 약품관리 */
  {
    path: 'drug_management_register',
    element: <DrugRegisterPublish />,
  },
  {
    path: 'drug_management_list',
    element: <DrugListPublish />,
  },
  {
    path: 'drug_management_modal1',
    element: <DrugModalPublish1 />,
  },
  {
    path: 'drug_management_modal2',
    element: <DrugModalPublish2 />,
  },
  {
    path: 'drug_management_modal3',
    element: <DrugModalPublish3 />,
  },
  {
    path: 'drug_management_modal4',
    element: <DrugModalPublish4 />,
  },
  /* 요보호/특수 관리 */
  {
    path: 'protecteduser_list',
    element: <ProtectedUserListPublish />,
  },
  /* 이용현황 - 다빈도 이용학생 현황 */
  {
    path: 'usage1',
    element: <UsagePublish1 />,
  },
  {
    path: 'usage2',
    element: <UsagePublish2 />,
  },
  {
    path: 'usage_popup',
    element: <UsagePopupPublish />,
  },
  /* 이용현황 - 보건실 이용현황 */
  {
    path: 'usage3',
    element: <UsagePublish3 />,
  },
  /* 이용현황 - 학생 병원이송 현황 */
  {
    path: 'usage4',
    element: <UsagePublish4 />,
  },
  {
    path: 'usage5',
    element: <UsagePublish5 />,
  },
  {
    path: 'usage_modal1',
    element: <UsageModalPublish1 />,
  },
  /* 이용현황 - 학생 건강상담 현황 */
  {
    path: 'usage6',
    element: <UsagePublish6 />,
  },
  {
    path: 'usage_modal2',
    element: <UsageModalPublish2 />,
  },
  /* 이용현황 - 교직원 보건실 이용현황 */
  {
    path: 'usage7',
    element: <UsagePublish7 />,
  },
  /* 검색/집계 - 전체계통집계, 학년/반/월별 집계 */
  {
    path: 'search_total1',
    element: <SearchTotalPublish1 />,
  },
  {
    path: 'search_total2',
    element: <SearchTotalPublish2 />,
  },
  {
    path: 'search_total3',
    element: <SearchTotalPublish3 />,
  },
  {
    path: 'search_total_modal',
    element: <SearchTotalModalPublish />,
  },
  /* 검색/집계 - 병원 이송 및 건강상담 집계(테이블 학년/반/월별 집계와 동일하여 일부 생략) */
  {
    path: 'search_total4',
    element: <SearchTotalPublish4 />,
  },
  /* 검색/집계 - 질환(병명)별 집계 */
  {
    path: 'search_total5',
    element: <SearchTotalPublish5 />,
  },
  {
    path: 'search_total_popup1',
    element: <SearchTotalPopupPublish1 />,
  },
  /* 검색/집계 - 그래프 보기 모달 - 모달 레이아웃 다른 페이지도 동일 */
  {
    path: 'search_total_chart_modal',
    element: <SearchTotalChartModalPublish1 />,
  },
  /* 검색/집계 - 행사검색 */
  {
    path: 'search_total6',
    element: <SearchTotalPublish6 />,
  },
  /* 검색/집계 - 대기자 전체 명단 */
  {
    path: 'search_total7',
    element: <SearchTotalPublish7 />,
  },
  {
    path: 'search_total_popup2',
    element: <SearchTotalPopupPublish2 />,
  },
  /* 커뮤니티 - 공지사항 */
  {
    path: 'notice_list',
    element: <NoticeListPublish />,
  },
  {
    path: 'notice_detail',
    element: <NoticeDetailPublish />,
  },
  {
    path: 'admin_notice_list',
    element: <AdminNoticeListPublish />,
  },
  {
    path: 'admin_notice_register',
    element: <AdminNoticeRegisterPublish />,
  },
  {
    path: 'admin_notice_detail',
    element: <AdminNoticeDetailPublish />,
  },
  /*커뮤니티 - QnA */
  {
    path: 'qna_list',
    element: <QnAListPublish />,
  },
  {
    path: 'qna_register',
    element: <QnARegisterPublish />,
  },
  {
    path: 'qna_detail',
    element: <QnADetailPublish />,
  },
  {
    path: 'admin_qna_list',
    element: <AdminQnAListPublish />,
  },
  {
    path: 'admin_qna_modal',
    element: <AdminQnAModalPublish />,
  },
  /* 관리자페이지 - 이용현황 */
  {
    path: 'admin_usage1',
    element: <AdminUsagePublish1 />,
  },
  {
    path: 'admin_usage2',
    element: <AdminUsagePublish2 />,
  },
  {
    path: 'admin_usage3',
    element: <AdminUsagePublish3 />,
  },
  /* 관리자페이지 - 집계 */
  {
    path: 'admin_total1',
    element: <AdminTotalPublish1 />,
  },
  {
    path: 'admin_total2',
    element: <AdminTotalPublish2 />,
  },
  {
    path: 'admin_total3',
    element: <AdminTotalPublish3 />,
  },
  {
    path: 'admin_total_modal1',
    element: <AdminTotalModalPublish1 />,
  },
  {
    path: 'admin_total_modal2',
    element: <AdminTotalModalPublish2 />,
  },
  /* 관리자페이지 - 관리 */
  {
    path: 'admin_management1',
    element: <AdminManagePublish1 />,
  },
  {
    path: 'admin_management2',
    element: <AdminManagePublish2 />,
  },
  {
    path: 'admin_management3',
    element: <AdminManagePublish3 />,
  },
  {
    path: 'admin_management4',
    element: <AdminManagePublish4 />,
  },
  {
    path: 'admin_management_modal1',
    element: <AdminManageModalPublish1 />,
  },
  {
    path: 'admin_management_modal2',
    element: <AdminManageModalPublish2 />,
  },
  {
    path: 'admin_management_modal3',
    element: <AdminManageModalPublish3 />,
  },
  {
    path: 'admin_management_modal4',
    element: <AdminManageModalPublish4 />,
  },
];

// 문진표 작성 페이지 퍼블리싱 - 레이아웃이 달라서 따로 만들었습니다.
const publishHealthCheckMenuRouteList = [
  {
    path: 'health_check_form1',
    element: <HealthCheckFormPublish1 />,
  },
  {
    path: 'health_check_form2',
    element: <HealthCheckFormPublish2 />,
  },
  {
    path: 'health_check_form3',
    element: <HealthCheckFormPublish3 />,
  },
  {
    path: 'health_check_form4',
    element: <HealthCheckFormPublish4 />,
  },
  {
    path: 'health_check_form5',
    element: <HealthCheckFormPublish5 />,
  },
  {
    path: 'health_check_modal',
    element: <HealthCheckFormModalPublish />,
  },
];

// 여기에 퍼블하시면 됩니다.
const publishWithoutMenuRouteList = [
  // {
  //   path: 'mobile_customer_inquiry_privacy',
  //   element: <CustomerInquiryPrivacyModalPublishMobile />,
  // },
  {
    path: 'login',
    element: <LoginPublish />,
  },
  {
    path: 'login_modal',
    element: <LoginModalPublish />,
  },
  /* 아이디 찾기 */
  {
    path: 'find_id',
    element: <FindIdPublish />,
  },
  {
    path: 'find_id_result',
    element: <FindIdPublish2 />,
  },
  {
    path: 'find_id_modal1',
    element: <FindIdModalPublish1 />,
  },
  {
    path: 'find_id_modal2',
    element: <FindIdModalPublish2 />,
  },
  /* 비밀번호 찾기 */
  {
    path: 'find_pw',
    element: <FindPwPublish1 />,
  },
  {
    path: 'find_pw_result',
    element: <FindPwPublish2 />,
  },
  {
    path: 'find_pw_modal1',
    element: <FindPwModalPublish1 />,
  },
  {
    path: 'find_pw_modal2',
    element: <FindPwModalPublish2 />,
  },
  {
    path: 'find_pw_modal3',
    element: <FindPwModalPublish3 />,
  },
  /* 회원가입 */
  {
    path: 'signup1',
    element: <SignUpPublish1 />,
  },
  {
    path: 'signup2',
    element: <SignUpPublish2 />,
  },
  {
    path: 'signup_modal',
    element: <SignUpModalPublish />,
  },
];

const path = import.meta.env.VITE_URL_PATH || '/';

const RouterConfig = createBrowserRouter([
  {
    path: path, // import.meta.env.VITE_URL_PATH ?? '/'
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Navigate to='login' replace />, // 루트 접속 시 login으로 이동
      },
      {
        element: <PublicLayoutPublish />,
        children: [
          {
            path: 'publish',
            children: [...publishWithoutMenuRouteList],
          },
        ],
      },
      {
        element: <PrivateLayoutPublish />,
        children: [
          {
            path: 'publish',
            children: [...publishWithMenuRouteList],
          },
        ],
      },
      {
        children: [
          {
            path: 'publish',
            children: [...publishHealthCheckMenuRouteList],
          },
          {
            path: 'publish/privacy',
            element: <PrivacyPublish />,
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
        ],
      },
      {
        element: <PrivateLayout />,
        children: [
          {
            path: 'home/*',
            element: <Home />,
          },
          {
            path: 'menu/*',
            element: <Menu />,
          },
          {
            path: 'basic-data/*',
            element: <BasicData />,
          },
          {
            path: 'medicine-management/*',
            element: <MedicineManagement />,
          },
          {
            path: 'tocare-special-management/*',
            element: <TocareSpecialManagement />,
          },
          {
            path: 'usage-status/*',
            element: <UsageStatus />,
          },
          {
            path: 'search-total/*',
            element: <SearchTotal />,
          },
          {
            path: 'community/*',
            element: <Community />,
          },
          {
            path: 'admin-page/*',
            element: <AdminPage />,
          },
          {
            path: 'face-recognition/*',
            element: <FaceRecognition />,
          },
        ],
      },
      {
        element: <HealthCheckLayout />,
        children: [
          {
            path: 'kio/*',
            element: <HealthCheck />,
          },
        ],
      },
      {
        element: <SurveyLayout />,
        children: [
          {
            path: 'survey/*',
            element: <Survey />,
          },
        ],
      },
      {
        path: 'privacy/*',
        element: <Privacy />,
      },
    ],
  },
]);

export default RouterConfig;
