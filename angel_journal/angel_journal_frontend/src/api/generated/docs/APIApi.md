# APIApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**allMainData**](#allmaindata) | **GET** /api/main/all | 메인페이지 종합 데이터 조회 (지속 수정 중)|
|[**bannerContentModify**](#bannercontentmodify) | **PUT** /api/diary/banner-content | 메인페이지 메모 배너 내용 수정|
|[**bannerTileModify**](#bannertilemodify) | **PUT** /api/school/{schoolOid}/banner-title | 메인페이지 상단 배너 제목 수정|
|[**commcodeListByCategory**](#commcodelistbycategory) | **GET** /api/commcode | 특정 카테고리 공통코드 목록 조회|
|[**commonDownload**](#commondownload) | **GET** /api/file/common | 공통 양식 다운로드|
|[**createChatRoom**](#createchatroom) | **POST** /api/chatbot/room | 채팅방 생성|
|[**createQna**](#createqna) | **POST** /api/community/qna | QnA 생성|
|[**createReply**](#createreply) | **POST** /api/community/{comId}/reply | 댓글 생성|
|[**dailyReport**](#dailyreport) | **GET** /api/diary/{diaryOid}/daily-report | 증상계통별 일일 집계|
|[**deleteChatRoom**](#deletechatroom) | **DELETE** /api/chatbot/{chatroomOid} | 채팅방 삭제|
|[**deleteManualStatistics**](#deletemanualstatistics) | **DELETE** /api/statistics/all/manual-input | 통계 데이터 수기입력 삭제|
|[**deleteReply**](#deletereply) | **DELETE** /api/community/reply/{oid} | 댓글 삭제|
|[**deleteSymptomDetail**](#deletesymptomdetail) | **DELETE** /api/symptom/{oid} | 병명 정보 삭제|
|[**diaryAdd**](#diaryadd) | **POST** /api/diary | 특정 날짜 일지 등록|
|[**diaryList**](#diarylist) | **GET** /api/diary | 특정 날짜 일지 조회|
|[**diaryLogCopyOrMove**](#diarylogcopyormove) | **POST** /api/diary-log/move | 일지 기록 복사/이동|
|[**diaryLogRollback**](#diarylogrollback) | **POST** /api/diary-log/rollback | 일지 실행 취소|
|[**diaryLogSave**](#diarylogsave) | **POST** /api/diary-log | 로그 일지(처기 기록) 생성/수정|
|[**diaryLogSetDelete**](#diarylogsetdelete) | **PATCH** /api/diary-log | 일지 기록 삭제 처리|
|[**diaryStatusList**](#diarystatuslist) | **GET** /api/diary-log/status | 보건실 이용 현황 목록 조회|
|[**downloadExcel**](#downloadexcel) | **GET** /api/owner/symptom/top10-by-target-category/excel-download | 증상 Top 10 조회 - 특정 학교급 엑셀 다운로드|
|[**downloadExcel1**](#downloadexcel1) | **GET** /api/owner/symptom/top10-by-region/excel-download | \&quot;증상 Top 10 조회 - 특정 지역 엑셀 다운로드|
|[**downloadExcel2**](#downloadexcel2) | **GET** /api/owner/symptom/excel-download | 기간별 병명 누적 집계 엑셀 다운로드|
|[**downloadExcel3**](#downloadexcel3) | **GET** /api/owner/room/excel-download | 보건실 이용현황 엑셀 다운로드|
|[**downloadExcel4**](#downloadexcel4) | **GET** /api/owner/medicine/excel-download | 약품별 이용현황 엑셀 다운로드|
|[**excel1**](#excel1) | **GET** /api/statistics/grade/excel-download | 학년 반 월별 집계 엑셀 다운로드|
|[**excel4**](#excel4) | **GET** /api/statistics/all/excel-download | 전체 계통 집계 엑셀 다운로드|
|[**excelDownload1**](#exceldownload1) | **GET** /api/file/template | 파일 양식(엑셀) 다운로드|
|[**excelDownload2**](#exceldownload2) | **GET** /api/diary-log/excel | 메인일지기록 엑셀 다운로드|
|[**excelDownloadByHealthConsultation**](#exceldownloadbyhealthconsultation) | **GET** /api/usage-status/student/health-consultation/excel | 건상상담 이용현황 목록 엑셀 다운로드|
|[**excelDownloadByHealthConsultationFile**](#exceldownloadbyhealthconsultationfile) | **GET** /api/usage-status/student/health-consultation/{oid}/excel | 건상상담 및 상담카드 내용 엑셀 다운로드|
|[**excelDownloadByHighFrequency**](#exceldownloadbyhighfrequency) | **GET** /api/usage-status/student/high-frequency/excel | 다빈도 이용학생 목록 엑셀 다운로드|
|[**excelDownloadByHospitalTransfer**](#exceldownloadbyhospitaltransfer) | **GET** /api/usage-status/student/hospital-transfer/{oid}/excel | 병원이송 기록 내용 엑셀 다운로드|
|[**excelDownloadByHospitalTransfer1**](#exceldownloadbyhospitaltransfer1) | **GET** /api/usage-status/student/hospital-transfer/excel | 병원이송현황 목록 엑셀 다운로드|
|[**excelDownloadByStatus**](#exceldownloadbystatus) | **GET** /api/diary-log/status/excel | 보건실 이용현황 엑셀 다운로드|
|[**excelHistoryDownload**](#excelhistorydownload) | **GET** /api/diary-log/history/excel | 보건이용기록 엑셀 다운로드|
|[**fileDownload**](#filedownload) | **GET** /api/file/download/{oid} | 도메인별 파일 다운로드 (단일)|
|[**fileList**](#filelist) | **GET** /api/file | 도메인별 파일 목록 조회|
|[**fileRemove**](#fileremove) | **DELETE** /api/file | 도메인별 파일 삭제|
|[**fileUpload**](#fileupload) | **POST** /api/file | 도메인별 파일 업로드|
|[**fileUpload1**](#fileupload1) | **PATCH** /api/file | 도메인별 파일 수정|
|[**getAllExternalPerson**](#getallexternalperson) | **GET** /api/external-person | 외부학생/외부인 목록 조회|
|[**getChatHistoryList**](#getchathistorylist) | **GET** /api/chatbot/{chatroomOid} | 채팅 이력 조회|
|[**getChatRoomList**](#getchatroomlist) | **GET** /api/chatbot | 채팅방 목록 조회|
|[**getChatbotResponse**](#getchatbotresponse) | **POST** /api/chatbot | 챗봇 서버 요청|
|[**getHistoryOrderNo**](#gethistoryorderno) | **GET** /api/diary-log/history/order-no | 과거 치료 기록 행 번호(실제 처치 및 처방의 몇 번째 행 인지) 조회|
|[**getNoticeDetail**](#getnoticedetail) | **GET** /api/community/notice/{oid} | 공지사항 상세 조회|
|[**getNoticeList**](#getnoticelist) | **GET** /api/community/notice/list | 공지사항 목록 조회|
|[**getQnaDetail**](#getqnadetail) | **GET** /api/community/qna/{oid} | QnA 상세 조회|
|[**getQnaList**](#getqnalist) | **GET** /api/community/qna/list | QnA 목록 조회|
|[**getSchoolSearchList**](#getschoolsearchlist) | **GET** /api/school/search | 학교 검색(페이지네이션)|
|[**getTokens**](#gettokens) | **GET** /api/test/token | |
|[**getTop10ByCategory**](#gettop10bycategory) | **GET** /api/owner/symptom/top10-by-category | 증상 Top 10 조회 - 전체 학교급 + 특정 카테고리|
|[**getTop10ByRegion**](#gettop10byregion) | **GET** /api/owner/symptom/top10-by-region | 증상 Top 10 조회 - 특정 지역|
|[**getTop10ByTargetCategory**](#gettop10bytargetcategory) | **GET** /api/owner/symptom/top10-by-target-category | 증상 Top 10 조회 - 특정 학교급 + 특정 카테고리|
|[**healthConsultantCardPost**](#healthconsultantcardpost) | **POST** /api/usage-status/student/health-consultation | 건상상담 및 상담카드 내용 생성/업데이트|
|[**healthConsultationStudentList**](#healthconsultationstudentlist) | **GET** /api/usage-status/student/health-consultation | 건상상담 이용현황 목록 조회|
|[**healthConsultionCardDetails**](#healthconsultioncarddetails) | **GET** /api/usage-status/student/health-consultation/{oid} | 건강상담 카드 데이터 조회|
|[**healthMethodDetails**](#healthmethoddetails) | **GET** /api/admin/health-method/{oid} | 건강관리 쪽지 단일 조회|
|[**healthMethodList**](#healthmethodlist) | **GET** /api/admin/health-method | 학교별 건강관리 쪽지 목록 조회|
|[**healthMethodModify**](#healthmethodmodify) | **PUT** /api/admin/health-method/{oid} | 학교별 건강관리 쪽지 수정|
|[**healthMethodRemove**](#healthmethodremove) | **DELETE** /api/admin/health-method/{oid} | 학교별 건강관리 쪽지 삭제|
|[**healthMethodSave**](#healthmethodsave) | **POST** /api/admin/health-method | 학교별 건강관리 쪽지 생성|
|[**highFrequencyStudentList**](#highfrequencystudentlist) | **GET** /api/usage-status/student/high-frequency | 다빈도 이용학생 목록 조회|
|[**historyTreatmentCopy**](#historytreatmentcopy) | **POST** /api/diary-log/history/copy | 보건이용기록 처방/처방 복사|
|[**hospitalTransferDetails**](#hospitaltransferdetails) | **GET** /api/usage-status/student/hospital-transfer/{oid} | 병원이송현황 데이터 조회|
|[**hospitalTransferPost**](#hospitaltransferpost) | **POST** /api/usage-status/student/hospital-transfer | 병원이송 기록 내용 생성/업데이트|
|[**hospitalTransferStudentList**](#hospitaltransferstudentlist) | **GET** /api/usage-status/student/hospital-transfer | 병원이송현황 목록 조회|
|[**mainDiaryLogList**](#maindiaryloglist) | **GET** /api/diary-log | 처치 및 처방 목록/단일 조회|
|[**mainUserList**](#mainuserlist) | **GET** /api/main/user | 메인페이지 유저 검색|
|[**medicalSurveyAdd**](#medicalsurveyadd) | **POST** /api/medical-survey | 문진표 저장|
|[**medicalSurveyDetails**](#medicalsurveydetails) | **GET** /api/medical-survey/{medicalSurveyOid} | 문진표 조회|
|[**postSymptomDetail**](#postsymptomdetail) | **POST** /api/symptom | 병명 정보 생성/수정|
|[**recentDrugQnaList**](#recentdrugqnalist) | **GET** /api/1004-bang/board/drug-qna/summary | 최근 의약품 QnA 게시글 목록 조회|
|[**recentPlanFormList**](#recentplanformlist) | **GET** /api/1004-bang/board/plan-form/summary | 최근 계획서식 게시글 목록 조회|
|[**recentQnaList**](#recentqnalist) | **GET** /api/community/qna | 최근 QnA 5개 조회|
|[**requestEmailVerification**](#requestemailverification) | **POST** /api/email-verification | 이메일 인증코드 확인|
|[**requestEmailVerificationCode**](#requestemailverificationcode) | **POST** /api/email-verification/code | 이메일 인증 코드 요청|
|[**schoolAffiliatedStudentList**](#schoolaffiliatedstudentlist) | **GET** /api/school/{schoolOid}/student | 특정 반 학생 조회|
|[**schoolAffiliatedWorkerList**](#schoolaffiliatedworkerlist) | **GET** /api/school/{schoolOid}/worker | 특정 학교 소속 교직원 조회|
|[**schoolAffiliationList**](#schoolaffiliationlist) | **GET** /api/school/{schoolOid}/affiliation | 학교 소속(학년-반 조합) 목록 조회|
|[**schoolClassList**](#schoolclasslist) | **GET** /api/school/{schoolOid}/class | 학교 반 목록 조회|
|[**schoolDetails**](#schooldetails) | **GET** /api/school/{oid} | 특정 학교 정보 조회|
|[**schoolGradeList**](#schoolgradelist) | **GET** /api/school/{schoolOid}/grade | 학교 학년 목록 조회|
|[**schoolMemberList**](#schoolmemberlist) | **GET** /api/school/{schoolOid}/member | 특정 학교 소속 인원 검색|
|[**search2**](#search2) | **GET** /api/statistics/grade/search | 학년/반/월별 통계 조회|
|[**search4**](#search4) | **GET** /api/statistics/all/search | 전체 계통 통계 검색|
|[**search6**](#search6) | **GET** /api/owner/symptom/search | 증상별 이용현황 조회|
|[**search7**](#search7) | **GET** /api/owner/room/search | 지역별 보건실 이용현황 조회|
|[**search8**](#search8) | **GET** /api/owner/medicine/search | 전국 약품별 이용현황 조회|
|[**selectSchool**](#selectschool) | **POST** /api/school/select | 학교 선택 관련 처리|
|[**solutionList**](#solutionlist) | **GET** /api/commcode/solution | 처치 목록 조회|
|[**studentAddAsExcel**](#studentaddasexcel) | **POST** /api/student/excel | 엑셀로 학생 추가|
|[**studentDelete**](#studentdelete) | **DELETE** /api/student | 학생 삭제|
|[**studentExcel**](#studentexcel) | **GET** /api/worker/excel | 테이블 내용 엑셀 다운로드|
|[**studentExcel1**](#studentexcel1) | **GET** /api/student/excel | 테이블 내용 엑셀 다운로드|
|[**studentHealthModify**](#studenthealthmodify) | **PATCH** /api/student/{oid}/health | 학생 건강상태/주의사항 수정|
|[**studentList**](#studentlist) | **GET** /api/student | 학생 목록 조회|
|[**studentListCount**](#studentlistcount) | **GET** /api/student/count | 학생 인원 수 정보 조회|
|[**studentModify**](#studentmodify) | **PATCH** /api/student | 학생 정보 수정|
|[**studentRemoveCheck**](#studentremovecheck) | **POST** /api/student/remove-check | 학생 삭제 체크|
|[**studentSave**](#studentsave) | **POST** /api/student | 학생 등록|
|[**studentSave1**](#studentsave1) | **POST** /api/external-person | 외부학생/외부인 등록|
|[**studentTransfer**](#studenttransfer) | **PATCH** /api/student/transfer | 학생 전출/취소|
|[**surveyAnswer**](#surveyanswer) | **POST** /api/survey/{oid}/answer | 설문 응답|
|[**surveyDetail**](#surveydetail) | **GET** /api/survey/{oid} | 설문 서식 내용 단건 조회|
|[**surveyDetailByLink**](#surveydetailbylink) | **GET** /api/survey | 링크(UUID)로 조회|
|[**surveyList**](#surveylist) | **GET** /api/survey/list | 설문 서식 목록 조회|
|[**symptomListAll**](#symptomlistall) | **GET** /api/symptom/all | 병명목록 전체 조회|
|[**symptomListInSchool**](#symptomlistinschool) | **GET** /api/symptom | 특정 학교, 증상계통에 속한 증상 목록 조회|
|[**symptomLogModify**](#symptomlogmodify) | **PATCH** /api/symptom-log/{oid}/content | 증상 기록 내용 수정|
|[**symptomLogRemove**](#symptomlogremove) | **DELETE** /api/symptom-log/{symptomLogOid} | 증상 기록 삭제|
|[**symptomLogSave**](#symptomlogsave) | **POST** /api/symptom-log | 증상 기록 저장|
|[**transfer**](#transfer) | **POST** /api/diary-log/transfer | 타사 보건일지 이관|
|[**treatmentContentModify**](#treatmentcontentmodify) | **PATCH** /api/treatment-log/{oid}/content | 처치 기록 내용 수정|
|[**treatmentHistory**](#treatmenthistory) | **GET** /api/diary-log/history | 과거 치료 기록 조회|
|[**treatmentLogRemove**](#treatmentlogremove) | **DELETE** /api/treatment-log/{treatmentLogOid} | 처치 기록 삭제|
|[**treatmentSave**](#treatmentsave) | **POST** /api/treatment-log | 처치 기록 저장|
|[**updateManualStatistics**](#updatemanualstatistics) | **PUT** /api/statistics/all/manual-input | 통계 데이터 수기입력 수정|
|[**updateQna**](#updateqna) | **PUT** /api/community/qna/{oid} | QnA 수정|
|[**updateReply**](#updatereply) | **PUT** /api/community/reply/{oid} | 댓글 수정|
|[**waitingList1**](#waitinglist1) | **GET** /api/medical-survey/waiting | 진료 대기자 목록|
|[**waitingStateUpdate**](#waitingstateupdate) | **PUT** /api/medical-survey/{oid}/waiting-state | 진료 대기 상태 수정|
|[**workerAddAsExcel**](#workeraddasexcel) | **POST** /api/worker/excel | 엑셀로 교직원 추가|
|[**workerDelete**](#workerdelete) | **DELETE** /api/worker | 교직원 삭제|
|[**workerHealthModify**](#workerhealthmodify) | **PATCH** /api/worker/{oid}/health | 교직원 건강상태/주의사항 수정|
|[**workerHealthModify1**](#workerhealthmodify1) | **PATCH** /api/external-person/{oid}/health | 외부학생/기타외부인 건강상태/주의사항 수정|
|[**workerList**](#workerlist) | **GET** /api/worker | 교직원 목록 조회|
|[**workerList1**](#workerlist1) | **GET** /api/worker/count | 교직원 인원 수|
|[**workerModify**](#workermodify) | **PATCH** /api/worker | 교직원 정보 수정|
|[**workerSave**](#workersave) | **POST** /api/worker | 교직원 등록|
|[**workerSaveOnly**](#workersaveonly) | **POST** /api/worker/only | 교직원 단건 등록|

# **allMainData**
> ApiResponseMainRes allMainData()

메인페이지에서 필요한 모든 데이터를 종합적으로 조회합니다.  (지속 수정 중)

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let diaryOid: string; //일지 oid (default to undefined)
let date: string; //조회 대상 날짜(yyyy-MM-dd) (default to undefined)
let schoolSub: string; //학교 구분(K, E, M , H) (optional) (default to undefined)

const { status, data } = await apiInstance.allMainData(
    schoolOid,
    diaryOid,
    date,
    schoolSub
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **diaryOid** | [**string**] | 일지 oid | defaults to undefined|
| **date** | [**string**] | 조회 대상 날짜(yyyy-MM-dd) | defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M , H) | (optional) defaults to undefined|


### Return type

**ApiResponseMainRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **bannerContentModify**
> ApiResponseVoid bannerContentModify(bannerContentModifyReq)

메인페이지 상단의 메모 매너 내용을 업데이트합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    BannerContentModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let bannerContentModifyReq: BannerContentModifyReq; //

const { status, data } = await apiInstance.bannerContentModify(
    bannerContentModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bannerContentModifyReq** | **BannerContentModifyReq**|  | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **bannerTileModify**
> ApiResponseVoid bannerTileModify(bannerTitleModifyReq)

메인페이지 상단 배너 제목을 업데이트 합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    BannerTitleModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: number; // (default to undefined)
let bannerTitleModifyReq: BannerTitleModifyReq; //

const { status, data } = await apiInstance.bannerTileModify(
    schoolOid,
    bannerTitleModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bannerTitleModifyReq** | **BannerTitleModifyReq**|  | |
| **schoolOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commcodeListByCategory**
> ApiResponseListCommcodeRes commcodeListByCategory()

특정 카테고리의 공통코드 데이터 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let category: 'AS' | 'BROWSER' | 'COUNTRY' | 'JB' | 'REGION' | 'SC' | 'ST' | 'TR' | 'WK' | 'WT'; //공통코드 카테고리 코드 : AS: 병설구분, BROWSER: 브라우저, COUNTRY: 국가, JB: 직업, REGION: 지역, SC: 증상계통, ST: 재고입력구분, TR: 처치코드, WK: 직원구분, WT: 직장구분 (optional) (default to undefined)

const { status, data } = await apiInstance.commcodeListByCategory(
    category
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **category** | [**&#39;AS&#39; | &#39;BROWSER&#39; | &#39;COUNTRY&#39; | &#39;JB&#39; | &#39;REGION&#39; | &#39;SC&#39; | &#39;ST&#39; | &#39;TR&#39; | &#39;WK&#39; | &#39;WT&#39;**]**Array<&#39;AS&#39; &#124; &#39;BROWSER&#39; &#124; &#39;COUNTRY&#39; &#124; &#39;JB&#39; &#124; &#39;REGION&#39; &#124; &#39;SC&#39; &#124; &#39;ST&#39; &#124; &#39;TR&#39; &#124; &#39;WK&#39; &#124; &#39;WT&#39;>** | 공통코드 카테고리 코드 : AS: 병설구분, BROWSER: 브라우저, COUNTRY: 국가, JB: 직업, REGION: 지역, SC: 증상계통, ST: 재고입력구분, TR: 처치코드, WK: 직원구분, WT: 직장구분 | (optional) defaults to undefined|


### Return type

**ApiResponseListCommcodeRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **commonDownload**
> commonDownload()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let type: 'PRIVACY' | 'STUDENT' | 'WORKER' | 'STUDENT_GRADE' | 'STUDENT_CARE' | 'STUDENT_SPECIAL'; // (default to undefined)

const { status, data } = await apiInstance.commonDownload(
    type
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **type** | [**&#39;PRIVACY&#39; | &#39;STUDENT&#39; | &#39;WORKER&#39; | &#39;STUDENT_GRADE&#39; | &#39;STUDENT_CARE&#39; | &#39;STUDENT_SPECIAL&#39;**]**Array<&#39;PRIVACY&#39; &#124; &#39;STUDENT&#39; &#124; &#39;WORKER&#39; &#124; &#39;STUDENT_GRADE&#39; &#124; &#39;STUDENT_CARE&#39; &#124; &#39;STUDENT_SPECIAL&#39;>** |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createChatRoom**
> ApiResponseCreateChatRoomRes createChatRoom()

채팅방 생성

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

const { status, data } = await apiInstance.createChatRoom();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseCreateChatRoomRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createQna**
> ApiResponseInteger createQna()

QnA 게시글 생성

### Example

```typescript
import {
    APIApi,
    Configuration,
    QnaSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let qnaSaveReq: QnaSaveReq; // (optional)

const { status, data } = await apiInstance.createQna(
    qnaSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **qnaSaveReq** | **QnaSaveReq**|  | |


### Return type

**ApiResponseInteger**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createReply**
> ApiResponseInteger createReply()

댓글 또는 답글 생성 (로그인 필요)

### Example

```typescript
import {
    APIApi,
    Configuration,
    ReplySaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let comId: number; //게시글 OID (default to undefined)
let replySaveReq: ReplySaveReq; // (optional)

const { status, data } = await apiInstance.createReply(
    comId,
    replySaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **replySaveReq** | **ReplySaveReq**|  | |
| **comId** | [**number**] | 게시글 OID | defaults to undefined|


### Return type

**ApiResponseInteger**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **dailyReport**
> ApiResponseListDailyReportRes dailyReport()

증상계통별 일일 집계 데이터를 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let diaryOid: number; // (default to undefined)
let schoolOid: string; //학교 oid (default to undefined)
let date: string; //조회 대상 일자(yyyy-MM-dd (default to undefined)
let hasWorker: string; //교직원 포함 여부(기본값 true) (optional) (default to undefined)

const { status, data } = await apiInstance.dailyReport(
    diaryOid,
    schoolOid,
    date,
    hasWorker
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diaryOid** | [**number**] |  | defaults to undefined|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **date** | [**string**] | 조회 대상 일자(yyyy-MM-dd | defaults to undefined|
| **hasWorker** | [**string**] | 교직원 포함 여부(기본값 true) | (optional) defaults to undefined|


### Return type

**ApiResponseListDailyReportRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteChatRoom**
> ApiResponseDeleteChatRoomRes deleteChatRoom()

채팅방 삭제

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let chatroomOid: number; // (default to undefined)

const { status, data } = await apiInstance.deleteChatRoom(
    chatroomOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **chatroomOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseDeleteChatRoomRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteManualStatistics**
> ApiResponseVoid deleteManualStatistics(manualStatDeleteReq)

현재 조회 조건에 해당하는 모든 수기입력 데이터를 삭제합니다.  **조건**: - schoolOids: 대상 학교 (null이면 사용자 권한의 학교) - schoolSubs: 부서 코드 필터 - year/month 범위: 해당 기간의 데이터  **권한 요구**: - OWNER: 모든 학교 삭제 가능 - ADMIN/USER: 자신의 학교만 삭제 가능  **응답**: - \"삭제되었습니다.\" 메시지 

### Example

```typescript
import {
    APIApi,
    Configuration,
    ManualStatDeleteReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let manualStatDeleteReq: ManualStatDeleteReq; //삭제 조건 (현재 조회 필터)

const { status, data } = await apiInstance.deleteManualStatistics(
    manualStatDeleteReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **manualStatDeleteReq** | **ManualStatDeleteReq**| 삭제 조건 (현재 조회 필터) | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**400** | 잘못된 요청 |  -  |
|**200** | 삭제 성공 |  -  |
|**401** | 미인증 사용자 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteReply**
> ApiResponseVoid deleteReply()

댓글 삭제 (본인, 게시글작성자, 관리자만 가능, 하드 삭제, 자식 댓글도 함께 삭제)

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; //댓글 OID (default to undefined)

const { status, data } = await apiInstance.deleteReply(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] | 댓글 OID | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteSymptomDetail**
> ApiResponseVoid deleteSymptomDetail()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; //병명 oid (default to undefined)
let schoolOid: number; // (default to undefined)

const { status, data } = await apiInstance.deleteSymptomDetail(
    oid,
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] | 병명 oid | defaults to undefined|
| **schoolOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **diaryAdd**
> ApiResponseDiarySaveRes diaryAdd(diarySaveReq)

특정 날짜를 기준으로 등록된 일지가 없을 시 새로 등록합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    DiarySaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let diarySaveReq: DiarySaveReq; //

const { status, data } = await apiInstance.diaryAdd(
    diarySaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diarySaveReq** | **DiarySaveReq**|  | |


### Return type

**ApiResponseDiarySaveRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **diaryList**
> ApiResponseDiaryRes diaryList()

특정 날짜를 기준으로 일지 정보를 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let date: string; //조회 날짜 (yyyy-MM-dd) (default to undefined)
let schoolSub: string; //학교 구분(K, E, M ,H) (optional) (default to undefined)

const { status, data } = await apiInstance.diaryList(
    schoolOid,
    date,
    schoolSub
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **date** | [**string**] | 조회 날짜 (yyyy-MM-dd) | defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M ,H) | (optional) defaults to undefined|


### Return type

**ApiResponseDiaryRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **diaryLogCopyOrMove**
> ApiResponseVoid diaryLogCopyOrMove(diaryLogCopyReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    DiaryLogCopyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let diaryLogCopyReq: DiaryLogCopyReq; //

const { status, data } = await apiInstance.diaryLogCopyOrMove(
    diaryLogCopyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diaryLogCopyReq** | **DiaryLogCopyReq**|  | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **diaryLogRollback**
> ApiResponseVoid diaryLogRollback(diaryLogRollbackReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    DiaryLogRollbackReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let diaryLogRollbackReq: DiaryLogRollbackReq; //

const { status, data } = await apiInstance.diaryLogRollback(
    diaryLogRollbackReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diaryLogRollbackReq** | **DiaryLogRollbackReq**|  | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **diaryLogSave**
> ApiResponseSaveDiaryLogRes diaryLogSave(saveDiaryLogReq)

로그 일지(처치 기록)를 생성 및 수정합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    SaveDiaryLogReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let saveDiaryLogReq: SaveDiaryLogReq; //

const { status, data } = await apiInstance.diaryLogSave(
    saveDiaryLogReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **saveDiaryLogReq** | **SaveDiaryLogReq**|  | |


### Return type

**ApiResponseSaveDiaryLogRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **diaryLogSetDelete**
> ApiResponseVoid diaryLogSetDelete(diaryLogDeleteReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    DiaryLogDeleteReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let diaryLogDeleteReq: DiaryLogDeleteReq; //

const { status, data } = await apiInstance.diaryLogSetDelete(
    diaryLogDeleteReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diaryLogDeleteReq** | **DiaryLogDeleteReq**|  | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **diaryStatusList**
> ApiResponseListDiaryStatusListRes diaryStatusList()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let hasStudent: string; //학생 대상 여부(boolean) (default to undefined)
let hasWorker: string; //교직원 대상 여부(boolean) (default to undefined)
let hasToCare: string; //요보호 대상 여부(boolean) (default to undefined)
let hasSpecial: string; //특수반 대상 여부(boolean) (default to undefined)
let schoolSub: string; //학교 급 (optional) (default to undefined)
let grade: string; //학년 (optional) (default to undefined)
let className: string; //반 (optional) (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let symptom: string; //증상 (optional) (default to undefined)
let treatment: string; //처치 (optional) (default to undefined)
let name: string; //환자 이름 (optional) (default to undefined)

const { status, data } = await apiInstance.diaryStatusList(
    schoolOid,
    hasStudent,
    hasWorker,
    hasToCare,
    hasSpecial,
    schoolSub,
    grade,
    className,
    startDate,
    endDate,
    symptom,
    treatment,
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **hasStudent** | [**string**] | 학생 대상 여부(boolean) | defaults to undefined|
| **hasWorker** | [**string**] | 교직원 대상 여부(boolean) | defaults to undefined|
| **hasToCare** | [**string**] | 요보호 대상 여부(boolean) | defaults to undefined|
| **hasSpecial** | [**string**] | 특수반 대상 여부(boolean) | defaults to undefined|
| **schoolSub** | [**string**] | 학교 급 | (optional) defaults to undefined|
| **grade** | [**string**] | 학년 | (optional) defaults to undefined|
| **className** | [**string**] | 반 | (optional) defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **symptom** | [**string**] | 증상 | (optional) defaults to undefined|
| **treatment** | [**string**] | 처치 | (optional) defaults to undefined|
| **name** | [**string**] | 환자 이름 | (optional) defaults to undefined|


### Return type

**ApiResponseListDiaryStatusListRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **downloadExcel**
> downloadExcel()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let targetType: string; //학교급 (K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) (default to undefined)
let sympCatcode: string; //증상 카테고리 코드 (A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD) (default to undefined)
let region: string; //지역명 (전체: ALL 또는 null, 특정 지역: \'서울특별시\', \'경기도\' 등) (optional) (default to undefined)
let regionKeyword: string; //지역명 키워드 검색 (예: \'서울\', \'경기\' 등) (optional) (default to undefined)
let useGender: string; //성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) (optional) (default to undefined)

const { status, data } = await apiInstance.downloadExcel(
    targetType,
    sympCatcode,
    startDate,
    endDate,
    region,
    regionKeyword,
    useGender
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targetType** | [**string**] | 학교급 (K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) | defaults to undefined|
| **sympCatcode** | [**string**] | 증상 카테고리 코드 (A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD) | defaults to undefined|
| **region** | [**string**] | 지역명 (전체: ALL 또는 null, 특정 지역: \&#39;서울특별시\&#39;, \&#39;경기도\&#39; 등) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역명 키워드 검색 (예: \&#39;서울\&#39;, \&#39;경기\&#39; 등) | (optional) defaults to undefined|
| **useGender** | [**string**] | 성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **downloadExcel1**
> downloadExcel1()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let region: string; //지역명 (예: \'서울특별시\', \'경기도\' 등) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD) (default to undefined)
let sympCatcode: string; //증상 카테고리 코드 (미입력 시 전체, A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) (optional) (default to undefined)
let targets: string; //학교급 목록 (미입력 시 전체, K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) (optional) (default to undefined)
let regionKeyword: string; //지역명 키워드 검색 (예: \'서울\', \'경기\' 등) (optional) (default to undefined)
let useGender: string; //성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) (optional) (default to undefined)

const { status, data } = await apiInstance.downloadExcel1(
    region,
    startDate,
    endDate,
    sympCatcode,
    targets,
    regionKeyword,
    useGender
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **region** | [**string**] | 지역명 (예: \&#39;서울특별시\&#39;, \&#39;경기도\&#39; 등) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD) | defaults to undefined|
| **sympCatcode** | [**string**] | 증상 카테고리 코드 (미입력 시 전체, A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) | (optional) defaults to undefined|
| **targets** | [**string**] | 학교급 목록 (미입력 시 전체, K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역명 키워드 검색 (예: \&#39;서울\&#39;, \&#39;경기\&#39; 등) | (optional) defaults to undefined|
| **useGender** | [**string**] | 성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **downloadExcel2**
> downloadExcel2()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let startDate: string; //시작 일자 (YYYYMMDD) (default to undefined)
let endDate: string; //종료 일자 (YYYYMMDD) (default to undefined)
let useGender: string; //성별 구분 사용 여부 (true: 남/여/계 3행, false: 전체 1행) (optional) (default to undefined)
let region: string; //광역지역 (ALL: 전체, 서울특별시, 경기도 등) (optional) (default to undefined)
let regionKeyword: string; //지역 키워드 검색 (optional) (default to undefined)

const { status, data } = await apiInstance.downloadExcel2(
    startDate,
    endDate,
    useGender,
    region,
    regionKeyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **startDate** | [**string**] | 시작 일자 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료 일자 (YYYYMMDD) | defaults to undefined|
| **useGender** | [**string**] | 성별 구분 사용 여부 (true: 남/여/계 3행, false: 전체 1행) | (optional) defaults to undefined|
| **region** | [**string**] | 광역지역 (ALL: 전체, 서울특별시, 경기도 등) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역 키워드 검색 | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **downloadExcel3**
> downloadExcel3()

/search와 동일한 조건으로 엑셀 파일을 다운로드합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let targets: string; //대상 목록 (K=유치원, E=초등, M=중등, H=고등, SPECIAL=특수반, TOCARE=요양호, W=교직원, C=산업체) (default to undefined)
let gender: string; //성별 (M=남성, F=여성, ALL=전체) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD 형식) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD 형식) (default to undefined)
let useGender: boolean; // (default to undefined)
let region: string; //지역 (region01 기준, null이면 전체) (optional) (default to undefined)
let regionKeyword: string; //지역 키워드 (region01 OR region02 LIKE 검색) (optional) (default to undefined)

const { status, data } = await apiInstance.downloadExcel3(
    targets,
    gender,
    startDate,
    endDate,
    useGender,
    region,
    regionKeyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targets** | [**string**] | 대상 목록 (K&#x3D;유치원, E&#x3D;초등, M&#x3D;중등, H&#x3D;고등, SPECIAL&#x3D;특수반, TOCARE&#x3D;요양호, W&#x3D;교직원, C&#x3D;산업체) | defaults to undefined|
| **gender** | [**string**] | 성별 (M&#x3D;남성, F&#x3D;여성, ALL&#x3D;전체) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD 형식) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD 형식) | defaults to undefined|
| **useGender** | [**boolean**] |  | defaults to undefined|
| **region** | [**string**] | 지역 (region01 기준, null이면 전체) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역 키워드 (region01 OR region02 LIKE 검색) | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **downloadExcel4**
> downloadExcel4()

/search와 동일한 조건으로 엑셀 파일을 다운로드합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let targets: string; //대상 목록 (K=유치원, E=초등, M=중등, H=고등, SPECIAL=특수반, TOCARE=요양호, W=교직원, C=산업체) (default to undefined)
let gender: string; //성별 (M=남성, F=여성, ALL=전체) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD 형식) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD 형식) (default to undefined)
let useGender: boolean; // (default to undefined)
let medicineOid: string; //약품 OID (null이면 전체) (optional) (default to undefined)
let region: string; //지역 (region01 기준, null이면 전체) (optional) (default to undefined)
let regionKeyword: string; //지역 키워드 (region01 OR region02 LIKE 검색) (optional) (default to undefined)

const { status, data } = await apiInstance.downloadExcel4(
    targets,
    gender,
    startDate,
    endDate,
    useGender,
    medicineOid,
    region,
    regionKeyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targets** | [**string**] | 대상 목록 (K&#x3D;유치원, E&#x3D;초등, M&#x3D;중등, H&#x3D;고등, SPECIAL&#x3D;특수반, TOCARE&#x3D;요양호, W&#x3D;교직원, C&#x3D;산업체) | defaults to undefined|
| **gender** | [**string**] | 성별 (M&#x3D;남성, F&#x3D;여성, ALL&#x3D;전체) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD 형식) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD 형식) | defaults to undefined|
| **useGender** | [**boolean**] |  | defaults to undefined|
| **medicineOid** | [**string**] | 약품 OID (null이면 전체) | (optional) defaults to undefined|
| **region** | [**string**] | 지역 (region01 기준, null이면 전체) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역 키워드 (region01 OR region02 LIKE 검색) | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excel1**
> excel1()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //대상 학교 OID (default to undefined)
let aggregationBasis: string; //집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별) (default to undefined)
let startDate: string; //시작 년월일 (yyyymmdd 형식) (default to undefined)
let endDate: string; //종료 년월일 (yyyymmdd 형식) (default to undefined)
let schoolSub: string; //학교급 코드 (null이면 전체 학교급, E:초등, M:중등, H:고등) (optional) (default to undefined)
let genderIncluded: string; //성별 포함 여부 (GRADE 기준 전용, true이면 M/F/ALL 3줄, false이면 ALL 1줄) (optional) (default to undefined)
let genderFilter: string; //성별 필터 (CLASS/MONTH 기준용, ALL:전체, M:남자만, F:여자만) (optional) (default to undefined)
let workerInclude: string; //교직원 포함 여부 (MONTH 기준 전용, INCLUDE:포함, EXCLUDE:제외) (optional) (default to undefined)

const { status, data } = await apiInstance.excel1(
    schoolOid,
    aggregationBasis,
    startDate,
    endDate,
    schoolSub,
    genderIncluded,
    genderFilter,
    workerInclude
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 대상 학교 OID | defaults to undefined|
| **aggregationBasis** | [**string**] | 집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별) | defaults to undefined|
| **startDate** | [**string**] | 시작 년월일 (yyyymmdd 형식) | defaults to undefined|
| **endDate** | [**string**] | 종료 년월일 (yyyymmdd 형식) | defaults to undefined|
| **schoolSub** | [**string**] | 학교급 코드 (null이면 전체 학교급, E:초등, M:중등, H:고등) | (optional) defaults to undefined|
| **genderIncluded** | [**string**] | 성별 포함 여부 (GRADE 기준 전용, true이면 M/F/ALL 3줄, false이면 ALL 1줄) | (optional) defaults to undefined|
| **genderFilter** | [**string**] | 성별 필터 (CLASS/MONTH 기준용, ALL:전체, M:남자만, F:여자만) | (optional) defaults to undefined|
| **workerInclude** | [**string**] | 교직원 포함 여부 (MONTH 기준 전용, INCLUDE:포함, EXCLUDE:제외) | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excel4**
> excel4()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let startYearMonth: string; //시작 년월 (YYYYMM 형식) (default to undefined)
let endYearMonth: string; //종료 년월 (YYYYMM 형식) (default to undefined)
let schoolOid: string; //대상 학교 OID (null이면 전체 학교) (optional) (default to undefined)
let schoolSub: string; //학교급 코드 (null이면 전체 학교급, K:유치원, E:초등, M:중등, H:고등) (optional) (default to undefined)
let genderIncluded: string; //성별 구분 표시 여부 (true: 남/여/합계 3가지 행, false: 합계만) (optional) (default to undefined)
let workerIncluded: string; //교직원 포함 여부 (true: 학생+교직원, false: 학생만) (optional) (default to undefined)

const { status, data } = await apiInstance.excel4(
    startYearMonth,
    endYearMonth,
    schoolOid,
    schoolSub,
    genderIncluded,
    workerIncluded
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **startYearMonth** | [**string**] | 시작 년월 (YYYYMM 형식) | defaults to undefined|
| **endYearMonth** | [**string**] | 종료 년월 (YYYYMM 형식) | defaults to undefined|
| **schoolOid** | [**string**] | 대상 학교 OID (null이면 전체 학교) | (optional) defaults to undefined|
| **schoolSub** | [**string**] | 학교급 코드 (null이면 전체 학교급, K:유치원, E:초등, M:중등, H:고등) | (optional) defaults to undefined|
| **genderIncluded** | [**string**] | 성별 구분 표시 여부 (true: 남/여/합계 3가지 행, false: 합계만) | (optional) defaults to undefined|
| **workerIncluded** | [**string**] | 교직원 포함 여부 (true: 학생+교직원, false: 학생만) | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excelDownload1**
> excelDownload1()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let type: 'PRIVACY' | 'STUDENT' | 'WORKER' | 'STUDENT_GRADE' | 'STUDENT_CARE' | 'STUDENT_SPECIAL'; //양식 파일 종류(지속 추가 예정) (default to undefined)

const { status, data } = await apiInstance.excelDownload1(
    type
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **type** | [**&#39;PRIVACY&#39; | &#39;STUDENT&#39; | &#39;WORKER&#39; | &#39;STUDENT_GRADE&#39; | &#39;STUDENT_CARE&#39; | &#39;STUDENT_SPECIAL&#39;**]**Array<&#39;PRIVACY&#39; &#124; &#39;STUDENT&#39; &#124; &#39;WORKER&#39; &#124; &#39;STUDENT_GRADE&#39; &#124; &#39;STUDENT_CARE&#39; &#124; &#39;STUDENT_SPECIAL&#39;>** | 양식 파일 종류(지속 추가 예정) | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excelDownload2**
> excelDownload2()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let startDate: string; //기간 시작 날짜 (default to undefined)
let endDate: string; //기간 종료 날짜 (default to undefined)
let treaterYn: string; //처치자 표시 여부 (default to undefined)
let workerYn: string; //교직원 포함 여부 (default to undefined)
let customYn: string; //인원 맞춤 출력 여부 (default to undefined)
let entryTimeYn: string; //입실시간 표시 여부 (default to undefined)
let approvalCount: string; //결재란 칸 수 (default to undefined)
let schoolSub: string; //출력 대상 학교 구분 (optional) (default to undefined)
let printCount: string; //출력 인원 (optional) (default to undefined)
let approvalFirst: string; //결재자 1 (optional) (default to undefined)
let approvalSecond: string; //결재자 2 (optional) (default to undefined)
let approvalThird: string; //결재자 3 (optional) (default to undefined)

const { status, data } = await apiInstance.excelDownload2(
    schoolOid,
    startDate,
    endDate,
    treaterYn,
    workerYn,
    customYn,
    entryTimeYn,
    approvalCount,
    schoolSub,
    printCount,
    approvalFirst,
    approvalSecond,
    approvalThird
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **startDate** | [**string**] | 기간 시작 날짜 | defaults to undefined|
| **endDate** | [**string**] | 기간 종료 날짜 | defaults to undefined|
| **treaterYn** | [**string**] | 처치자 표시 여부 | defaults to undefined|
| **workerYn** | [**string**] | 교직원 포함 여부 | defaults to undefined|
| **customYn** | [**string**] | 인원 맞춤 출력 여부 | defaults to undefined|
| **entryTimeYn** | [**string**] | 입실시간 표시 여부 | defaults to undefined|
| **approvalCount** | [**string**] | 결재란 칸 수 | defaults to undefined|
| **schoolSub** | [**string**] | 출력 대상 학교 구분 | (optional) defaults to undefined|
| **printCount** | [**string**] | 출력 인원 | (optional) defaults to undefined|
| **approvalFirst** | [**string**] | 결재자 1 | (optional) defaults to undefined|
| **approvalSecond** | [**string**] | 결재자 2 | (optional) defaults to undefined|
| **approvalThird** | [**string**] | 결재자 3 | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excelDownloadByHealthConsultation**
> excelDownloadByHealthConsultation()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let grade: string; // (optional) (default to undefined)
let className: string; // (optional) (default to undefined)
let schoolSub: 'K' | 'E' | 'M' | 'H' | 'C' | 'S' | 'I'; // (optional) (default to undefined)
let name: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.excelDownloadByHealthConsultation(
    schoolOid,
    startDate,
    endDate,
    grade,
    className,
    schoolSub,
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **grade** | [**string**] |  | (optional) defaults to undefined|
| **className** | [**string**] |  | (optional) defaults to undefined|
| **schoolSub** | [**&#39;K&#39; | &#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;C&#39; | &#39;S&#39; | &#39;I&#39;**]**Array<&#39;K&#39; &#124; &#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;C&#39; &#124; &#39;S&#39; &#124; &#39;I&#39;>** |  | (optional) defaults to undefined|
| **name** | [**string**] |  | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excelDownloadByHealthConsultationFile**
> excelDownloadByHealthConsultationFile()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.excelDownloadByHealthConsultationFile(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excelDownloadByHighFrequency**
> excelDownloadByHighFrequency()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let grade: string; // (optional) (default to undefined)
let className: string; // (optional) (default to undefined)
let schoolSub: 'K' | 'E' | 'M' | 'H' | 'C' | 'S' | 'I'; // (optional) (default to undefined)
let name: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.excelDownloadByHighFrequency(
    schoolOid,
    startDate,
    endDate,
    grade,
    className,
    schoolSub,
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **grade** | [**string**] |  | (optional) defaults to undefined|
| **className** | [**string**] |  | (optional) defaults to undefined|
| **schoolSub** | [**&#39;K&#39; | &#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;C&#39; | &#39;S&#39; | &#39;I&#39;**]**Array<&#39;K&#39; &#124; &#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;C&#39; &#124; &#39;S&#39; &#124; &#39;I&#39;>** |  | (optional) defaults to undefined|
| **name** | [**string**] |  | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excelDownloadByHospitalTransfer**
> excelDownloadByHospitalTransfer()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.excelDownloadByHospitalTransfer(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excelDownloadByHospitalTransfer1**
> excelDownloadByHospitalTransfer1()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let grade: string; // (optional) (default to undefined)
let className: string; // (optional) (default to undefined)
let schoolSub: 'K' | 'E' | 'M' | 'H' | 'C' | 'S' | 'I'; // (optional) (default to undefined)
let name: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.excelDownloadByHospitalTransfer1(
    schoolOid,
    startDate,
    endDate,
    grade,
    className,
    schoolSub,
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **grade** | [**string**] |  | (optional) defaults to undefined|
| **className** | [**string**] |  | (optional) defaults to undefined|
| **schoolSub** | [**&#39;K&#39; | &#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;C&#39; | &#39;S&#39; | &#39;I&#39;**]**Array<&#39;K&#39; &#124; &#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;C&#39; &#124; &#39;S&#39; &#124; &#39;I&#39;>** |  | (optional) defaults to undefined|
| **name** | [**string**] |  | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excelDownloadByStatus**
> excelDownloadByStatus()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let hasStudent: string; //학생 대상 여부(boolean) (default to undefined)
let hasWorker: string; //교직원 대상 여부(boolean) (default to undefined)
let hasToCare: string; //요보호 대상 여부(boolean) (default to undefined)
let hasSpecial: string; //특수반 대상 여부(boolean) (default to undefined)
let schoolSub: string; //학교 급 (optional) (default to undefined)
let grade: string; //학년 (optional) (default to undefined)
let className: string; //반 (optional) (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let symptom: string; //증상 (optional) (default to undefined)
let treatment: string; //처치 (optional) (default to undefined)
let name: string; //환자 이름 (optional) (default to undefined)

const { status, data } = await apiInstance.excelDownloadByStatus(
    schoolOid,
    hasStudent,
    hasWorker,
    hasToCare,
    hasSpecial,
    schoolSub,
    grade,
    className,
    startDate,
    endDate,
    symptom,
    treatment,
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **hasStudent** | [**string**] | 학생 대상 여부(boolean) | defaults to undefined|
| **hasWorker** | [**string**] | 교직원 대상 여부(boolean) | defaults to undefined|
| **hasToCare** | [**string**] | 요보호 대상 여부(boolean) | defaults to undefined|
| **hasSpecial** | [**string**] | 특수반 대상 여부(boolean) | defaults to undefined|
| **schoolSub** | [**string**] | 학교 급 | (optional) defaults to undefined|
| **grade** | [**string**] | 학년 | (optional) defaults to undefined|
| **className** | [**string**] | 반 | (optional) defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **symptom** | [**string**] | 증상 | (optional) defaults to undefined|
| **treatment** | [**string**] | 처치 | (optional) defaults to undefined|
| **name** | [**string**] | 환자 이름 | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excelHistoryDownload**
> excelHistoryDownload()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let patientOid: string; //환자(교직원 or 학생) oid (default to undefined)
let target: string; //조회 대상 구분(S: 학생, W: 교직원, ES: 외부학생, EP: 기타외부인) (default to undefined)
let schoolOid: number; // (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.excelHistoryDownload(
    patientOid,
    target,
    schoolOid,
    startDate,
    endDate,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patientOid** | [**string**] | 환자(교직원 or 학생) oid | defaults to undefined|
| **target** | [**string**] | 조회 대상 구분(S: 학생, W: 교직원, ES: 외부학생, EP: 기타외부인) | defaults to undefined|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **fileDownload**
> Array<string> fileDownload()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; //BANNER의 경우, 2: 큰배너, 3: 작은배너1, 4: 작은배너2 (default to undefined)
let fileDomain: 'DIARY_LOG' | 'HEALTH_ROOM_PASS' | 'MEMBER' | 'BANNER' | 'HEALTH_CONSULTATION_CARD' | 'HOSPITAL_TRANSFER'; //파일 도메인 타입(종류 지속 추가될 예정) (default to undefined)

const { status, data } = await apiInstance.fileDownload(
    oid,
    fileDomain
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] | BANNER의 경우, 2: 큰배너, 3: 작은배너1, 4: 작은배너2 | defaults to undefined|
| **fileDomain** | [**&#39;DIARY_LOG&#39; | &#39;HEALTH_ROOM_PASS&#39; | &#39;MEMBER&#39; | &#39;BANNER&#39; | &#39;HEALTH_CONSULTATION_CARD&#39; | &#39;HOSPITAL_TRANSFER&#39;**]**Array<&#39;DIARY_LOG&#39; &#124; &#39;HEALTH_ROOM_PASS&#39; &#124; &#39;MEMBER&#39; &#124; &#39;BANNER&#39; &#124; &#39;HEALTH_CONSULTATION_CARD&#39; &#124; &#39;HOSPITAL_TRANSFER&#39;>** | 파일 도메인 타입(종류 지속 추가될 예정) | defaults to undefined|


### Return type

**Array<string>**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **fileList**
> ApiResponseListFileRes fileList()

도메인별 파일 목록 조회

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let fileDomain: 'DIARY_LOG' | 'HEALTH_ROOM_PASS' | 'MEMBER'; //파일 도메인 타입(종류 지속 추가될 예정) (default to undefined)
let fileType: 'SIGN' | 'IMAGE'; //파일 유형(종류 추가될 수 있음 (default to undefined)
let parentDomainOid: string; //부모 도메인 oid (예: 일지 기록 파일을 업로드 한다면, diary_log의 oid) (default to undefined)

const { status, data } = await apiInstance.fileList(
    fileDomain,
    fileType,
    parentDomainOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fileDomain** | [**&#39;DIARY_LOG&#39; | &#39;HEALTH_ROOM_PASS&#39; | &#39;MEMBER&#39;**]**Array<&#39;DIARY_LOG&#39; &#124; &#39;HEALTH_ROOM_PASS&#39; &#124; &#39;MEMBER&#39;>** | 파일 도메인 타입(종류 지속 추가될 예정) | defaults to undefined|
| **fileType** | [**&#39;SIGN&#39; | &#39;IMAGE&#39;**]**Array<&#39;SIGN&#39; &#124; &#39;IMAGE&#39;>** | 파일 유형(종류 추가될 수 있음 | defaults to undefined|
| **parentDomainOid** | [**string**] | 부모 도메인 oid (예: 일지 기록 파일을 업로드 한다면, diary_log의 oid) | defaults to undefined|


### Return type

**ApiResponseListFileRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **fileRemove**
> ApiResponseVoid fileRemove()

도메인별 파일 삭제

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let fileDomain: 'DIARY_LOG' | 'HEALTH_ROOM_PASS' | 'HEALTH_MANAGEMENT_METHOD' | 'MEMBER' | 'COMMUNITY' | 'REPLY' | 'BANNER' | 'HEALTH_CONSULTATION_CARD' | 'HOSPITAL_TRANSFER'; //파일 도메인 (default to undefined)
let oid: number; //파일 oid (default to undefined)

const { status, data } = await apiInstance.fileRemove(
    fileDomain,
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fileDomain** | [**&#39;DIARY_LOG&#39; | &#39;HEALTH_ROOM_PASS&#39; | &#39;HEALTH_MANAGEMENT_METHOD&#39; | &#39;MEMBER&#39; | &#39;COMMUNITY&#39; | &#39;REPLY&#39; | &#39;BANNER&#39; | &#39;HEALTH_CONSULTATION_CARD&#39; | &#39;HOSPITAL_TRANSFER&#39;**]**Array<&#39;DIARY_LOG&#39; &#124; &#39;HEALTH_ROOM_PASS&#39; &#124; &#39;HEALTH_MANAGEMENT_METHOD&#39; &#124; &#39;MEMBER&#39; &#124; &#39;COMMUNITY&#39; &#124; &#39;REPLY&#39; &#124; &#39;BANNER&#39; &#124; &#39;HEALTH_CONSULTATION_CARD&#39; &#124; &#39;HOSPITAL_TRANSFER&#39;>** | 파일 도메인 | defaults to undefined|
| **oid** | [**number**] | 파일 oid | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **fileUpload**
> ApiResponseVoid fileUpload()

도메인별 파일 업로드

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let fileDomain: 'DIARY_LOG' | 'HEALTH_ROOM_PASS' | 'MEMBER'; //파일 도메인 타입(종류 지속 추가될 예정) (default to undefined)
let fileType: 'SIGN' | 'IMAGE'; //파일 유형(종류 추가될 수 있음 (default to undefined)
let parentDomainOid: string; //부모 도메인 oid (예: 일지 기록 파일을 업로드 한다면, diary_log의 oid) (default to undefined)
let files: Array<File>; // (default to undefined)
let fileOid: string; //파일 oid(null 이면 생성, 아니면 수정) (optional) (default to undefined)

const { status, data } = await apiInstance.fileUpload(
    fileDomain,
    fileType,
    parentDomainOid,
    files,
    fileOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fileDomain** | [**&#39;DIARY_LOG&#39; | &#39;HEALTH_ROOM_PASS&#39; | &#39;MEMBER&#39;**]**Array<&#39;DIARY_LOG&#39; &#124; &#39;HEALTH_ROOM_PASS&#39; &#124; &#39;MEMBER&#39;>** | 파일 도메인 타입(종류 지속 추가될 예정) | defaults to undefined|
| **fileType** | [**&#39;SIGN&#39; | &#39;IMAGE&#39;**]**Array<&#39;SIGN&#39; &#124; &#39;IMAGE&#39;>** | 파일 유형(종류 추가될 수 있음 | defaults to undefined|
| **parentDomainOid** | [**string**] | 부모 도메인 oid (예: 일지 기록 파일을 업로드 한다면, diary_log의 oid) | defaults to undefined|
| **files** | **Array&lt;File&gt;** |  | defaults to undefined|
| **fileOid** | [**string**] | 파일 oid(null 이면 생성, 아니면 수정) | (optional) defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **fileUpload1**
> ApiResponseVoid fileUpload1()

도메인별 파일 수정

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let fileDomain: 'DIARY_LOG' | 'HEALTH_ROOM_PASS' | 'MEMBER'; //파일 도메인 타입(종류 지속 추가될 예정) (default to undefined)
let fileType: 'SIGN' | 'IMAGE'; //파일 유형(종류 추가될 수 있음 (default to undefined)
let fileOid: string; //파일 oid(null 이면 생성, 아니면 수정) (default to undefined)
let parentDomainOid: string; //부모 도메인 oid (예: 일지 기록 파일을 업로드 한다면, diary_log의 oid) (default to undefined)
let file: File; // (default to undefined)

const { status, data } = await apiInstance.fileUpload1(
    fileDomain,
    fileType,
    fileOid,
    parentDomainOid,
    file
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fileDomain** | [**&#39;DIARY_LOG&#39; | &#39;HEALTH_ROOM_PASS&#39; | &#39;MEMBER&#39;**]**Array<&#39;DIARY_LOG&#39; &#124; &#39;HEALTH_ROOM_PASS&#39; &#124; &#39;MEMBER&#39;>** | 파일 도메인 타입(종류 지속 추가될 예정) | defaults to undefined|
| **fileType** | [**&#39;SIGN&#39; | &#39;IMAGE&#39;**]**Array<&#39;SIGN&#39; &#124; &#39;IMAGE&#39;>** | 파일 유형(종류 추가될 수 있음 | defaults to undefined|
| **fileOid** | [**string**] | 파일 oid(null 이면 생성, 아니면 수정) | defaults to undefined|
| **parentDomainOid** | [**string**] | 부모 도메인 oid (예: 일지 기록 파일을 업로드 한다면, diary_log의 oid) | defaults to undefined|
| **file** | [**File**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getAllExternalPerson**
> ApiResponseListExternalPersonRes getAllExternalPerson()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let schoolSub: 'K' | 'E' | 'M' | 'H' | 'C' | 'S' | 'I'; // (default to undefined)
let type: string; //조회할 타입(ES: 외부학생, EP: 기타외부인, null 이면 전체 조회) (optional) (default to undefined)

const { status, data } = await apiInstance.getAllExternalPerson(
    schoolOid,
    schoolSub,
    type
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **schoolSub** | [**&#39;K&#39; | &#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;C&#39; | &#39;S&#39; | &#39;I&#39;**]**Array<&#39;K&#39; &#124; &#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;C&#39; &#124; &#39;S&#39; &#124; &#39;I&#39;>** |  | defaults to undefined|
| **type** | [**string**] | 조회할 타입(ES: 외부학생, EP: 기타외부인, null 이면 전체 조회) | (optional) defaults to undefined|


### Return type

**ApiResponseListExternalPersonRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getChatHistoryList**
> ApiResponseListGetChatHistoryRes getChatHistoryList()

채팅방에서 채팅 이력 조회

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let chatroomOid: number; // (default to undefined)

const { status, data } = await apiInstance.getChatHistoryList(
    chatroomOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **chatroomOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseListGetChatHistoryRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getChatRoomList**
> ApiResponseListGetChatRoomRes getChatRoomList()

내가 생성한 채팅방 목록 조회

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

const { status, data } = await apiInstance.getChatRoomList();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseListGetChatRoomRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getChatbotResponse**
> ApiResponseChatbotResponse getChatbotResponse(externalAskRequest)

외부 챗봇 서버로 요청을 보내고 응답을 반환하는 api 입니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    ExternalAskRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let externalAskRequest: ExternalAskRequest; //

const { status, data } = await apiInstance.getChatbotResponse(
    externalAskRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **externalAskRequest** | **ExternalAskRequest**|  | |


### Return type

**ApiResponseChatbotResponse**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getHistoryOrderNo**
> ApiResponseInteger getHistoryOrderNo()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let diaryOid: number; // (default to undefined)
let diaryLogOid: number; // (default to undefined)

const { status, data } = await apiInstance.getHistoryOrderNo(
    diaryOid,
    diaryLogOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diaryOid** | [**number**] |  | defaults to undefined|
| **diaryLogOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseInteger**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getNoticeDetail**
> ApiResponseNoticeDetailRes getNoticeDetail()

공지사항 상세 조회 (조회수 자동 증가)

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; //게시글 OID (default to undefined)

const { status, data } = await apiInstance.getNoticeDetail(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] | 게시글 OID | defaults to undefined|


### Return type

**ApiResponseNoticeDetailRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getNoticeList**
> ApiResponseListNoticeListRes getNoticeList()

공지사항 목록 조회 (페이지네이션, 검색)

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let keyword: string; //검색 키워드 (optional) (default to undefined)
let searchType: string; //검색 타입 (ALL: 제목+내용+댓글, TITLE: 제목, CONTENT: 내용, REPLY: 댓글, TITLE_CONTENT: 제목+내용) (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.getNoticeList(
    keyword,
    searchType,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **keyword** | [**string**] | 검색 키워드 | (optional) defaults to undefined|
| **searchType** | [**string**] | 검색 타입 (ALL: 제목+내용+댓글, TITLE: 제목, CONTENT: 내용, REPLY: 댓글, TITLE_CONTENT: 제목+내용) | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseListNoticeListRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getQnaDetail**
> ApiResponseQnaDetailRes getQnaDetail()

QnA 상세 조회 (조회수 자동 증가)

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; //게시글 OID (default to undefined)

const { status, data } = await apiInstance.getQnaDetail(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] | 게시글 OID | defaults to undefined|


### Return type

**ApiResponseQnaDetailRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getQnaList**
> ApiResponseListQnaListRes getQnaList()

QnA 목록 조회 (페이지네이션, 검색)

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let keyword: string; //검색 키워드 (optional) (default to undefined)
let searchType: string; //검색 타입 (ALL: 제목+내용+댓글, TITLE: 제목, CONTENT: 내용, REPLY: 댓글, TITLE_CONTENT: 제목+내용) (optional) (default to undefined)
let showMyPostsOnly: string; //내 문의글만 보기 (true: 내 글만 조회, false: 전체 조회) (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.getQnaList(
    keyword,
    searchType,
    showMyPostsOnly,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **keyword** | [**string**] | 검색 키워드 | (optional) defaults to undefined|
| **searchType** | [**string**] | 검색 타입 (ALL: 제목+내용+댓글, TITLE: 제목, CONTENT: 내용, REPLY: 댓글, TITLE_CONTENT: 제목+내용) | (optional) defaults to undefined|
| **showMyPostsOnly** | [**string**] | 내 문의글만 보기 (true: 내 글만 조회, false: 전체 조회) | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseListQnaListRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getSchoolSearchList**
> ApiResponseListSchoolSearchRes getSchoolSearchList()

학교 이름으로 학교 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)
let keyword: string; //입력한 학교 이름 (optional) (default to '')

const { status, data } = await apiInstance.getSchoolSearchList(
    limit,
    pageNo,
    keyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|
| **keyword** | [**string**] | 입력한 학교 이름 | (optional) defaults to ''|


### Return type

**ApiResponseListSchoolSearchRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getTokens**
> ApiResponseToken getTokens()

테스트용 토큰 발급

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

const { status, data } = await apiInstance.getTokens();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseToken**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getTop10ByCategory**
> ApiResponseListAdminSymptomTop10Res getTop10ByCategory()

테이블1 증상컬럼헤더 클릭 시 사용. 전체 학교급 통합하여 특정 증상 카테고리 내 상세 증상 Top 10을 조회합니다. 예: 전체 학교의 외상(A) 카테고리 내 상세 증상 Top 10

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let sympCatcode: string; //증상 카테고리 코드 (A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD) (default to undefined)
let targets: string; //학교급 목록 (미입력 시 전체, K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) (optional) (default to undefined)
let region: string; //지역명 (전체: ALL 또는 null, 특정 지역: \'서울특별시\', \'경기도\' 등) (optional) (default to undefined)
let regionKeyword: string; //지역명 키워드 검색 (예: \'서울\', \'경기\' 등) (optional) (default to undefined)
let useGender: string; //성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) (optional) (default to undefined)

const { status, data } = await apiInstance.getTop10ByCategory(
    sympCatcode,
    startDate,
    endDate,
    targets,
    region,
    regionKeyword,
    useGender
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **sympCatcode** | [**string**] | 증상 카테고리 코드 (A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD) | defaults to undefined|
| **targets** | [**string**] | 학교급 목록 (미입력 시 전체, K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) | (optional) defaults to undefined|
| **region** | [**string**] | 지역명 (전체: ALL 또는 null, 특정 지역: \&#39;서울특별시\&#39;, \&#39;경기도\&#39; 등) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역명 키워드 검색 (예: \&#39;서울\&#39;, \&#39;경기\&#39; 등) | (optional) defaults to undefined|
| **useGender** | [**string**] | 성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) | (optional) defaults to undefined|


### Return type

**ApiResponseListAdminSymptomTop10Res**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getTop10ByRegion**
> ApiResponseListAdminSymptomTop10Res getTop10ByRegion()

테이블2 지역별비율 데이터 클릭 시 사용. 특정 지역 내 상세 증상 Top 10을 조회합니다. 예: 서울특별시의 상세 증상 Top 10

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let region: string; //지역명 (예: \'서울특별시\', \'경기도\' 등) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD) (default to undefined)
let sympCatcode: string; //증상 카테고리 코드 (미입력 시 전체, A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) (optional) (default to undefined)
let targets: string; //학교급 목록 (미입력 시 전체, K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) (optional) (default to undefined)
let regionKeyword: string; //지역명 키워드 검색 (예: \'서울\', \'경기\' 등) (optional) (default to undefined)
let useGender: string; //성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) (optional) (default to undefined)

const { status, data } = await apiInstance.getTop10ByRegion(
    region,
    startDate,
    endDate,
    sympCatcode,
    targets,
    regionKeyword,
    useGender
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **region** | [**string**] | 지역명 (예: \&#39;서울특별시\&#39;, \&#39;경기도\&#39; 등) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD) | defaults to undefined|
| **sympCatcode** | [**string**] | 증상 카테고리 코드 (미입력 시 전체, A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) | (optional) defaults to undefined|
| **targets** | [**string**] | 학교급 목록 (미입력 시 전체, K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역명 키워드 검색 (예: \&#39;서울\&#39;, \&#39;경기\&#39; 등) | (optional) defaults to undefined|
| **useGender** | [**string**] | 성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) | (optional) defaults to undefined|


### Return type

**ApiResponseListAdminSymptomTop10Res**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getTop10ByTargetCategory**
> ApiResponseListAdminSymptomTop10Res getTop10ByTargetCategory()

테이블1 증상별비율 데이터 클릭 시 사용. 특정 학교급에서 특정 증상 카테고리 내 상세 증상 Top 10을 조회합니다. 예: 초등학교의 외상(A) 카테고리 내 상세 증상 Top 10

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let targetType: string; //학교급 (K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) (default to undefined)
let sympCatcode: string; //증상 카테고리 코드 (A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD) (default to undefined)
let region: string; //지역명 (전체: ALL 또는 null, 특정 지역: \'서울특별시\', \'경기도\' 등) (optional) (default to undefined)
let regionKeyword: string; //지역명 키워드 검색 (예: \'서울\', \'경기\' 등) (optional) (default to undefined)
let useGender: string; //성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) (optional) (default to undefined)

const { status, data } = await apiInstance.getTop10ByTargetCategory(
    targetType,
    sympCatcode,
    startDate,
    endDate,
    region,
    regionKeyword,
    useGender
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targetType** | [**string**] | 학교급 (K:유치원, E:초등학교, M:중학교, H:고등학교, SPECIAL:특수교육대상자, TOCARE:요보호학생, W:교직원, C:산업체근로자) | defaults to undefined|
| **sympCatcode** | [**string**] | 증상 카테고리 코드 (A:외상, B:두통, C:호흡기계, D:소화기계, E:근골격계, F:구강치아계, G:순환기계, H:정신신경계, I:피부피하계, J:비뇨생식계, K:이비인후계, L:안과계, M:감염병, N:병원이송, HS:기타) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD) | defaults to undefined|
| **region** | [**string**] | 지역명 (전체: ALL 또는 null, 특정 지역: \&#39;서울특별시\&#39;, \&#39;경기도\&#39; 등) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역명 키워드 검색 (예: \&#39;서울\&#39;, \&#39;경기\&#39; 등) | (optional) defaults to undefined|
| **useGender** | [**string**] | 성별 구분 여부 (true: 남/여/계 3행 표시, false: 전체만 표시) | (optional) defaults to undefined|


### Return type

**ApiResponseListAdminSymptomTop10Res**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **healthConsultantCardPost**
> ApiResponseHealthConsultationCard healthConsultantCardPost(healthConsultationCardReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    HealthConsultationCardReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let healthConsultationCardReq: HealthConsultationCardReq; //

const { status, data } = await apiInstance.healthConsultantCardPost(
    healthConsultationCardReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **healthConsultationCardReq** | **HealthConsultationCardReq**|  | |


### Return type

**ApiResponseHealthConsultationCard**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **healthConsultationStudentList**
> ApiResponseListHealthConsultationStudentRes healthConsultationStudentList()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let grade: string; // (optional) (default to undefined)
let className: string; // (optional) (default to undefined)
let schoolSub: 'K' | 'E' | 'M' | 'H' | 'C' | 'S' | 'I'; // (optional) (default to undefined)
let name: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.healthConsultationStudentList(
    schoolOid,
    startDate,
    endDate,
    grade,
    className,
    schoolSub,
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **grade** | [**string**] |  | (optional) defaults to undefined|
| **className** | [**string**] |  | (optional) defaults to undefined|
| **schoolSub** | [**&#39;K&#39; | &#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;C&#39; | &#39;S&#39; | &#39;I&#39;**]**Array<&#39;K&#39; &#124; &#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;C&#39; &#124; &#39;S&#39; &#124; &#39;I&#39;>** |  | (optional) defaults to undefined|
| **name** | [**string**] |  | (optional) defaults to undefined|


### Return type

**ApiResponseListHealthConsultationStudentRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **healthConsultionCardDetails**
> ApiResponseHealthConsultationCard healthConsultionCardDetails()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.healthConsultionCardDetails(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHealthConsultationCard**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **healthMethodDetails**
> ApiResponseHealthMethodRes healthMethodDetails()

겅강관리 쪽지 정보를 단일 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.healthMethodDetails(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHealthMethodRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **healthMethodList**
> ApiResponseListHealthMethodRes healthMethodList()

학교별 겅강관리 쪽지 정보 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: number; //학교 oid (default to undefined)

const { status, data } = await apiInstance.healthMethodList(
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] | 학교 oid | defaults to undefined|


### Return type

**ApiResponseListHealthMethodRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **healthMethodModify**
> ApiResponseHealthMethodRes healthMethodModify(healthMethodModifyReq)

학교별 겅강관리 쪽지 정보 내용을 수정합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    HealthMethodModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)
let healthMethodModifyReq: HealthMethodModifyReq; //

const { status, data } = await apiInstance.healthMethodModify(
    oid,
    healthMethodModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **healthMethodModifyReq** | **HealthMethodModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHealthMethodRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **healthMethodRemove**
> ApiResponseVoid healthMethodRemove()

학교별 겅강관리 쪽지 정보를 단일 삭제합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)
let memberOid: string; //유저 oid (default to undefined)
let schoolOid: string; //학교 oid (default to undefined)

const { status, data } = await apiInstance.healthMethodRemove(
    oid,
    memberOid,
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|
| **memberOid** | [**string**] | 유저 oid | defaults to undefined|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **healthMethodSave**
> ApiResponseHealthMethodSaveRes healthMethodSave(healthMethodSaveReq)

학교별 겅강관리 쪽지 정보를 생성합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    HealthMethodSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let healthMethodSaveReq: HealthMethodSaveReq; //

const { status, data } = await apiInstance.healthMethodSave(
    healthMethodSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **healthMethodSaveReq** | **HealthMethodSaveReq**|  | |


### Return type

**ApiResponseHealthMethodSaveRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **highFrequencyStudentList**
> ApiResponseListHighFrequencyStudentRes highFrequencyStudentList()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let grade: string; // (optional) (default to undefined)
let className: string; // (optional) (default to undefined)
let schoolSub: 'K' | 'E' | 'M' | 'H' | 'C' | 'S' | 'I'; // (optional) (default to undefined)
let name: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.highFrequencyStudentList(
    schoolOid,
    startDate,
    endDate,
    grade,
    className,
    schoolSub,
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **grade** | [**string**] |  | (optional) defaults to undefined|
| **className** | [**string**] |  | (optional) defaults to undefined|
| **schoolSub** | [**&#39;K&#39; | &#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;C&#39; | &#39;S&#39; | &#39;I&#39;**]**Array<&#39;K&#39; &#124; &#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;C&#39; &#124; &#39;S&#39; &#124; &#39;I&#39;>** |  | (optional) defaults to undefined|
| **name** | [**string**] |  | (optional) defaults to undefined|


### Return type

**ApiResponseListHighFrequencyStudentRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **historyTreatmentCopy**
> ApiResponseDiaryLogRes historyTreatmentCopy(diaryLogHistoryTreatmentReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    DiaryLogHistoryTreatmentReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let diaryLogHistoryTreatmentReq: DiaryLogHistoryTreatmentReq; //

const { status, data } = await apiInstance.historyTreatmentCopy(
    diaryLogHistoryTreatmentReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diaryLogHistoryTreatmentReq** | **DiaryLogHistoryTreatmentReq**|  | |


### Return type

**ApiResponseDiaryLogRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hospitalTransferDetails**
> ApiResponseHospitalTransfer hospitalTransferDetails()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.hospitalTransferDetails(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHospitalTransfer**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hospitalTransferPost**
> ApiResponseHospitalTransfer hospitalTransferPost(hospitalTransferReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    HospitalTransferReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let hospitalTransferReq: HospitalTransferReq; //

const { status, data } = await apiInstance.hospitalTransferPost(
    hospitalTransferReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **hospitalTransferReq** | **HospitalTransferReq**|  | |


### Return type

**ApiResponseHospitalTransfer**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hospitalTransferStudentList**
> ApiResponseListHospitalTransferStudentRes hospitalTransferStudentList()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let grade: string; // (optional) (default to undefined)
let className: string; // (optional) (default to undefined)
let schoolSub: 'K' | 'E' | 'M' | 'H' | 'C' | 'S' | 'I'; // (optional) (default to undefined)
let name: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.hospitalTransferStudentList(
    schoolOid,
    startDate,
    endDate,
    grade,
    className,
    schoolSub,
    name
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **grade** | [**string**] |  | (optional) defaults to undefined|
| **className** | [**string**] |  | (optional) defaults to undefined|
| **schoolSub** | [**&#39;K&#39; | &#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;C&#39; | &#39;S&#39; | &#39;I&#39;**]**Array<&#39;K&#39; &#124; &#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;C&#39; &#124; &#39;S&#39; &#124; &#39;I&#39;>** |  | (optional) defaults to undefined|
| **name** | [**string**] |  | (optional) defaults to undefined|


### Return type

**ApiResponseListHospitalTransferStudentRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **mainDiaryLogList**
> ApiResponseListMainDiaryLogRes mainDiaryLogList()

메인페이지 처치 및 처방 목록을 조회하거나, 단일 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let diaryOid: string; //일지 OID (default to undefined)
let schoolSub: string; //학교 구분(K, E, M, H) (optional) (default to undefined)
let orderby: string; //정렬 조건 (asc / desc / null) (optional) (default to undefined)
let diaryLogOid: string; //일지 기록 oid (단일 조회 시) (optional) (default to undefined)

const { status, data } = await apiInstance.mainDiaryLogList(
    diaryOid,
    schoolSub,
    orderby,
    diaryLogOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diaryOid** | [**string**] | 일지 OID | defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M, H) | (optional) defaults to undefined|
| **orderby** | [**string**] | 정렬 조건 (asc / desc / null) | (optional) defaults to undefined|
| **diaryLogOid** | [**string**] | 일지 기록 oid (단일 조회 시) | (optional) defaults to undefined|


### Return type

**ApiResponseListMainDiaryLogRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **mainUserList**
> ApiResponseListMainUserRes mainUserList()

메인페이지에서 유저 이름 입력을 통한 자동완성 목록을 요청합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let name: string; //이름 (입력한) (default to undefined)
let schoolOid: string; //학교 oid (default to undefined)
let year: string; //조회 대상 연도(YYYY) (default to undefined)
let schoolSub: string; //학교 구분(K, E, M , H) (optional) (default to undefined)

const { status, data } = await apiInstance.mainUserList(
    name,
    schoolOid,
    year,
    schoolSub
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **name** | [**string**] | 이름 (입력한) | defaults to undefined|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **year** | [**string**] | 조회 대상 연도(YYYY) | defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M , H) | (optional) defaults to undefined|


### Return type

**ApiResponseListMainUserRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **medicalSurveyAdd**
> ApiResponseVoid medicalSurveyAdd(medicalSurveySaveReq)

문진표를 작성하고 저장합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    MedicalSurveySaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let medicalSurveySaveReq: MedicalSurveySaveReq; //

const { status, data } = await apiInstance.medicalSurveyAdd(
    medicalSurveySaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **medicalSurveySaveReq** | **MedicalSurveySaveReq**|  | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **medicalSurveyDetails**
> ApiResponseMedicalSurveyDetailRes medicalSurveyDetails()

문진표 내용을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let medicalSurveyOid: number; // (default to undefined)

const { status, data } = await apiInstance.medicalSurveyDetails(
    medicalSurveyOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **medicalSurveyOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseMedicalSurveyDetailRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **postSymptomDetail**
> ApiResponseListSymptom postSymptomDetail(symptomPostReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    SymptomPostReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let symptomPostReq: SymptomPostReq; //

const { status, data } = await apiInstance.postSymptomDetail(
    symptomPostReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **symptomPostReq** | **SymptomPostReq**|  | |


### Return type

**ApiResponseListSymptom**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **recentDrugQnaList**
> ApiResponseListDrugQnaSummaryListRes recentDrugQnaList()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let size: number; //최대 조회 개수 (기본값: 4) (optional) (default to 4)

const { status, data } = await apiInstance.recentDrugQnaList(
    size
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **size** | [**number**] | 최대 조회 개수 (기본값: 4) | (optional) defaults to 4|


### Return type

**ApiResponseListDrugQnaSummaryListRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **recentPlanFormList**
> ApiResponseListPlanFormSummaryListRes recentPlanFormList()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let size: number; //최대 조회 개수 (기본값: 4) (optional) (default to 4)

const { status, data } = await apiInstance.recentPlanFormList(
    size
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **size** | [**number**] | 최대 조회 개수 (기본값: 4) | (optional) defaults to 4|


### Return type

**ApiResponseListPlanFormSummaryListRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **recentQnaList**
> ApiResponseListCommunityPostRes recentQnaList()

최근 QnA 5개 조회

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let type: 'NOTICE' | 'QNA'; //게시글 종류(\'NOTICE\': 공지사항, \'QNA\': QnA) (default to undefined)
let size: number; //최대 조회 개수 (optional) (default to 4)

const { status, data } = await apiInstance.recentQnaList(
    type,
    size
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **type** | [**&#39;NOTICE&#39; | &#39;QNA&#39;**]**Array<&#39;NOTICE&#39; &#124; &#39;QNA&#39;>** | 게시글 종류(\&#39;NOTICE\&#39;: 공지사항, \&#39;QNA\&#39;: QnA) | defaults to undefined|
| **size** | [**number**] | 최대 조회 개수 | (optional) defaults to 4|


### Return type

**ApiResponseListCommunityPostRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **requestEmailVerification**
> object requestEmailVerification(emailVerificationReq)

이메일 인증코드 확인을 요청합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    EmailVerificationReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let emailVerificationReq: EmailVerificationReq; //

const { status, data } = await apiInstance.requestEmailVerification(
    emailVerificationReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **emailVerificationReq** | **EmailVerificationReq**|  | |


### Return type

**object**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **requestEmailVerificationCode**
> object requestEmailVerificationCode(emailVerificationCodeReq)

이메일 인증을 위한 코드를 요청합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    EmailVerificationCodeReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let emailVerificationCodeReq: EmailVerificationCodeReq; //

const { status, data } = await apiInstance.requestEmailVerificationCode(
    emailVerificationCodeReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **emailVerificationCodeReq** | **EmailVerificationCodeReq**|  | |


### Return type

**object**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **schoolAffiliatedStudentList**
> ApiResponseListSchoolAffiliatedStudentRes schoolAffiliatedStudentList()

특정 학교 반에 속한 학생 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: number; // (default to undefined)
let grade: string; //학년 (default to undefined)
let className: string; //반 (default to undefined)
let year: string; //연도 (default to undefined)
let schoolSub: string; //학교 구분(K, E, M, H) (default to undefined)
let schoolType: string; //학교 병설 포함 구분(A, K, E, M, H) (optional) (default to undefined)

const { status, data } = await apiInstance.schoolAffiliatedStudentList(
    schoolOid,
    grade,
    className,
    year,
    schoolSub,
    schoolType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **grade** | [**string**] | 학년 | defaults to undefined|
| **className** | [**string**] | 반 | defaults to undefined|
| **year** | [**string**] | 연도 | defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M, H) | defaults to undefined|
| **schoolType** | [**string**] | 학교 병설 포함 구분(A, K, E, M, H) | (optional) defaults to undefined|


### Return type

**ApiResponseListSchoolAffiliatedStudentRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **schoolAffiliatedWorkerList**
> ApiResponseListSchoolAffiliatedWorkerRes schoolAffiliatedWorkerList()

특정 학교에 속한 교직원 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: number; // (default to undefined)
let year: string; //연도 (default to undefined)
let category: string; //카테고리 (교원: T, 직원: E) (optional) (default to undefined)

const { status, data } = await apiInstance.schoolAffiliatedWorkerList(
    schoolOid,
    year,
    category
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **year** | [**string**] | 연도 | defaults to undefined|
| **category** | [**string**] | 카테고리 (교원: T, 직원: E) | (optional) defaults to undefined|


### Return type

**ApiResponseListSchoolAffiliatedWorkerRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **schoolAffiliationList**
> ApiResponseListSchoolAffiliationRes schoolAffiliationList()

학교에 등록된 모든 소속 정보(학년-반 조합)를 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let year: string; //일지 선택 연도 - YYYY (default to undefined)
let schoolType: string; //학교 병설 포함 구분(A, K, E, M, H) (optional) (default to undefined)
let schoolSub: string; //학교 구분(K, E, M, H) (optional) (default to undefined)

const { status, data } = await apiInstance.schoolAffiliationList(
    schoolOid,
    year,
    schoolType,
    schoolSub
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **year** | [**string**] | 일지 선택 연도 - YYYY | defaults to undefined|
| **schoolType** | [**string**] | 학교 병설 포함 구분(A, K, E, M, H) | (optional) defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M, H) | (optional) defaults to undefined|


### Return type

**ApiResponseListSchoolAffiliationRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **schoolClassList**
> ApiResponseListString schoolClassList()

특정 학교(유치원)의 특정 학년에 속한 반 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let grade: string; //학교 반 (default to undefined)
let year: string; //일지 선택 연도 - YYYY (default to undefined)
let schoolType: string; //학교 병설 포함 구분(A, K, E, M, H) (optional) (default to undefined)
let schoolSub: string; //학교 구분(K, E, M, H) (optional) (default to undefined)

const { status, data } = await apiInstance.schoolClassList(
    schoolOid,
    grade,
    year,
    schoolType,
    schoolSub
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **grade** | [**string**] | 학교 반 | defaults to undefined|
| **year** | [**string**] | 일지 선택 연도 - YYYY | defaults to undefined|
| **schoolType** | [**string**] | 학교 병설 포함 구분(A, K, E, M, H) | (optional) defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M, H) | (optional) defaults to undefined|


### Return type

**ApiResponseListString**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **schoolDetails**
> ApiResponseSchoolInfoRes schoolDetails()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.schoolDetails(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseSchoolInfoRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **schoolGradeList**
> ApiResponseListString schoolGradeList()

특정 학교(유치원)에 있는 학년 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let year: string; //일지 선택 연도 - YYYY (default to undefined)
let schoolType: string; //학교 병설 포함 구분(A, K, E, M, H) (optional) (default to undefined)
let schoolSub: string; //학교 구분(K, E, M, H) (optional) (default to undefined)

const { status, data } = await apiInstance.schoolGradeList(
    schoolOid,
    year,
    schoolType,
    schoolSub
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **year** | [**string**] | 일지 선택 연도 - YYYY | defaults to undefined|
| **schoolType** | [**string**] | 학교 병설 포함 구분(A, K, E, M, H) | (optional) defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M, H) | (optional) defaults to undefined|


### Return type

**ApiResponseListString**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **schoolMemberList**
> ApiResponseListSearchSchoolMemberRes schoolMemberList()

특정 학교에 속한 인원을 검색합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: number; // (default to undefined)
let year: string; //일지 선택 연도 - YYYY (default to undefined)
let schoolSub: string; //학교 구분(K, E, M , H) (default to undefined)
let keyword: string; //검색 키워드(이름) (optional) (default to undefined)

const { status, data } = await apiInstance.schoolMemberList(
    schoolOid,
    year,
    schoolSub,
    keyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **year** | [**string**] | 일지 선택 연도 - YYYY | defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M , H) | defaults to undefined|
| **keyword** | [**string**] | 검색 키워드(이름) | (optional) defaults to undefined|


### Return type

**ApiResponseListSearchSchoolMemberRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **search2**
> GradeClassStatisticsWrapperRes search2()

학교/학년/반 조건으로 집계 통계를 조회합니다.  **기준별 응답 구조**: - aggregationBasis=GRADE: 학년별로 집계 (rowKey=\'1\', \'2\', \'3\') - aggregationBasis=CLASS: 반별로 집계 (rowKey=\'1-1\', \'1-2\', ...) - aggregationBasis=MONTH: 월별로 집계 (rowKey=\'2024-03\', \'2024-04\', ...)  **데이터 포함 범위**: - startDate와 endDate 사이의 모든 건강일지 포함 - 누락된 월/반/학년도 0으로 자동 채움  **차트 데이터**: - categoryChart: 증상 계통별 Top 5 + etc - symptomCharts: 계통별 증상 Top 5 + etc - monthlyCategoryCharts: 월별 계통 변동 - monthlySymptomCharts: 월별 증상 변동  **권한**: - OWNER: 모든 학교 조회 가능 - ADMIN/USER: 소속 학교만 조회 가능 

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //대상 학교 OID (default to undefined)
let aggregationBasis: string; //집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별) (default to undefined)
let startDate: string; //시작 년월일 (yyyymmdd 형식) (default to undefined)
let endDate: string; //종료 년월일 (yyyymmdd 형식) (default to undefined)
let schoolSub: string; //학교급 코드 (null이면 전체 학교급, E:초등, M:중등, H:고등) (optional) (default to undefined)
let genderIncluded: string; //성별 포함 여부 (GRADE 기준 전용, true이면 M/F/ALL 3줄, false이면 ALL 1줄) (optional) (default to undefined)
let genderFilter: string; //성별 필터 (CLASS/MONTH 기준용, ALL:전체, M:남자만, F:여자만) (optional) (default to undefined)
let workerInclude: string; //교직원 포함 여부 (MONTH 기준 전용, INCLUDE:포함, EXCLUDE:제외) (optional) (default to undefined)

const { status, data } = await apiInstance.search2(
    schoolOid,
    aggregationBasis,
    startDate,
    endDate,
    schoolSub,
    genderIncluded,
    genderFilter,
    workerInclude
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 대상 학교 OID | defaults to undefined|
| **aggregationBasis** | [**string**] | 집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별) | defaults to undefined|
| **startDate** | [**string**] | 시작 년월일 (yyyymmdd 형식) | defaults to undefined|
| **endDate** | [**string**] | 종료 년월일 (yyyymmdd 형식) | defaults to undefined|
| **schoolSub** | [**string**] | 학교급 코드 (null이면 전체 학교급, E:초등, M:중등, H:고등) | (optional) defaults to undefined|
| **genderIncluded** | [**string**] | 성별 포함 여부 (GRADE 기준 전용, true이면 M/F/ALL 3줄, false이면 ALL 1줄) | (optional) defaults to undefined|
| **genderFilter** | [**string**] | 성별 필터 (CLASS/MONTH 기준용, ALL:전체, M:남자만, F:여자만) | (optional) defaults to undefined|
| **workerInclude** | [**string**] | 교직원 포함 여부 (MONTH 기준 전용, INCLUDE:포함, EXCLUDE:제외) | (optional) defaults to undefined|


### Return type

**GradeClassStatisticsWrapperRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**403** | 접근 권한 없음 |  -  |
|**200** | 통계 조회 성공 |  -  |
|**400** | 잘못된 요청 (파라미터 검증 실패) |  -  |
|**401** | 미인증 사용자 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **search4**
> StatisticsSearchWrapperRes search4()

학교/학년도/부서 조건으로 증상 통계를 조회합니다.  **SQL 조회**: - SQL에서 항상 원천 데이터 조회 (모든 성별, 학생+교직원) - stat_save에 자동 저장됨  **응답 필터링**: - genderIncluded=true (기본값): M/F/ALL 3가지 성별 행 반환 - genderIncluded=false: 성별 구분 없이 ALL 행만 반환 - workerIncluded=true (기본값): 학생+교직원 포함 - workerIncluded=false: 학생만 포함 (교직원 제외)  **학교/부서 필터링**: - schoolOid: null이면 전체 학교, 지정하면 해당 학교만 - schoolSub: null이면 전체 학교급, 지정하면 해당 학교급만 (K/E/M/H) - startYearMonth ~ endYearMonth: 조회 기간 

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let startYearMonth: string; //시작 년월 (YYYYMM 형식) (default to undefined)
let endYearMonth: string; //종료 년월 (YYYYMM 형식) (default to undefined)
let schoolOid: string; //대상 학교 OID (null이면 전체 학교) (optional) (default to undefined)
let schoolSub: string; //학교급 코드 (null이면 전체 학교급, K:유치원, E:초등, M:중등, H:고등) (optional) (default to undefined)
let genderIncluded: string; //성별 구분 표시 여부 (true: M/여/합계, false: 합계만) [기본값: true] (optional) (default to undefined)
let workerIncluded: string; //교직원 포함 여부 (true: 학생+교직원, false: 학생만) [기본값: true] (optional) (default to undefined)

const { status, data } = await apiInstance.search4(
    startYearMonth,
    endYearMonth,
    schoolOid,
    schoolSub,
    genderIncluded,
    workerIncluded
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **startYearMonth** | [**string**] | 시작 년월 (YYYYMM 형식) | defaults to undefined|
| **endYearMonth** | [**string**] | 종료 년월 (YYYYMM 형식) | defaults to undefined|
| **schoolOid** | [**string**] | 대상 학교 OID (null이면 전체 학교) | (optional) defaults to undefined|
| **schoolSub** | [**string**] | 학교급 코드 (null이면 전체 학교급, K:유치원, E:초등, M:중등, H:고등) | (optional) defaults to undefined|
| **genderIncluded** | [**string**] | 성별 구분 표시 여부 (true: M/여/합계, false: 합계만) [기본값: true] | (optional) defaults to undefined|
| **workerIncluded** | [**string**] | 교직원 포함 여부 (true: 학생+교직원, false: 학생만) [기본값: true] | (optional) defaults to undefined|


### Return type

**StatisticsSearchWrapperRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**403** | 접근 권한 없음 |  -  |
|**200** | 통계 조회 성공 |  -  |
|**400** | 잘못된 요청 (파라미터 검증 실패) |  -  |
|**401** | 미인증 사용자 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **search6**
> ApiResponseAdminSymptomSearchWrapperRes search6()

증상별 이용현황을 검색하여 조회합니다. 테이블1(학교급별)과 테이블2(지역별)을 함께 반환합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let startDate: string; //시작 일자 (YYYYMMDD) (default to undefined)
let endDate: string; //종료 일자 (YYYYMMDD) (default to undefined)
let useGender: string; //성별 구분 사용 여부 (true: 남/여/계 3행, false: 전체 1행) (optional) (default to undefined)
let region: string; //광역지역 (ALL: 전체, 서울특별시, 경기도 등) (optional) (default to undefined)
let regionKeyword: string; //지역 키워드 검색 (optional) (default to undefined)

const { status, data } = await apiInstance.search6(
    startDate,
    endDate,
    useGender,
    region,
    regionKeyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **startDate** | [**string**] | 시작 일자 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료 일자 (YYYYMMDD) | defaults to undefined|
| **useGender** | [**string**] | 성별 구분 사용 여부 (true: 남/여/계 3행, false: 전체 1행) | (optional) defaults to undefined|
| **region** | [**string**] | 광역지역 (ALL: 전체, 서울특별시, 경기도 등) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역 키워드 검색 | (optional) defaults to undefined|


### Return type

**ApiResponseAdminSymptomSearchWrapperRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **search7**
> ApiResponseAdminRoomSearchWrapperRes search7()

지역별 보건실 이용현황을 검색하여 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let targets: string; //대상 목록 (K=유치원, E=초등, M=중등, H=고등, SPECIAL=특수반, TOCARE=요양호, W=교직원, C=산업체) (default to undefined)
let gender: string; //성별 (M=남성, F=여성, ALL=전체) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD 형식) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD 형식) (default to undefined)
let useGender: boolean; // (default to undefined)
let region: string; //지역 (region01 기준, null이면 전체) (optional) (default to undefined)
let regionKeyword: string; //지역 키워드 (region01 OR region02 LIKE 검색) (optional) (default to undefined)

const { status, data } = await apiInstance.search7(
    targets,
    gender,
    startDate,
    endDate,
    useGender,
    region,
    regionKeyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targets** | [**string**] | 대상 목록 (K&#x3D;유치원, E&#x3D;초등, M&#x3D;중등, H&#x3D;고등, SPECIAL&#x3D;특수반, TOCARE&#x3D;요양호, W&#x3D;교직원, C&#x3D;산업체) | defaults to undefined|
| **gender** | [**string**] | 성별 (M&#x3D;남성, F&#x3D;여성, ALL&#x3D;전체) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD 형식) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD 형식) | defaults to undefined|
| **useGender** | [**boolean**] |  | defaults to undefined|
| **region** | [**string**] | 지역 (region01 기준, null이면 전체) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역 키워드 (region01 OR region02 LIKE 검색) | (optional) defaults to undefined|


### Return type

**ApiResponseAdminRoomSearchWrapperRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **search8**
> ApiResponseAdminMedicineSearchWrapperRes search8()

약품별 이용현황을 검색하여 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let targets: string; //대상 목록 (K=유치원, E=초등, M=중등, H=고등, SPECIAL=특수반, TOCARE=요양호, W=교직원, C=산업체) (default to undefined)
let gender: string; //성별 (M=남성, F=여성, ALL=전체) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD 형식) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD 형식) (default to undefined)
let useGender: boolean; // (default to undefined)
let medicineOid: string; //약품 OID (null이면 전체) (optional) (default to undefined)
let region: string; //지역 (region01 기준, null이면 전체) (optional) (default to undefined)
let regionKeyword: string; //지역 키워드 (region01 OR region02 LIKE 검색) (optional) (default to undefined)

const { status, data } = await apiInstance.search8(
    targets,
    gender,
    startDate,
    endDate,
    useGender,
    medicineOid,
    region,
    regionKeyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targets** | [**string**] | 대상 목록 (K&#x3D;유치원, E&#x3D;초등, M&#x3D;중등, H&#x3D;고등, SPECIAL&#x3D;특수반, TOCARE&#x3D;요양호, W&#x3D;교직원, C&#x3D;산업체) | defaults to undefined|
| **gender** | [**string**] | 성별 (M&#x3D;남성, F&#x3D;여성, ALL&#x3D;전체) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD 형식) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD 형식) | defaults to undefined|
| **useGender** | [**boolean**] |  | defaults to undefined|
| **medicineOid** | [**string**] | 약품 OID (null이면 전체) | (optional) defaults to undefined|
| **region** | [**string**] | 지역 (region01 기준, null이면 전체) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역 키워드 (region01 OR region02 LIKE 검색) | (optional) defaults to undefined|


### Return type

**ApiResponseAdminMedicineSearchWrapperRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **selectSchool**
> ApiResponseSelectRes selectSchool(selectReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    SelectReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let selectReq: SelectReq; //

const { status, data } = await apiInstance.selectSchool(
    selectReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **selectReq** | **SelectReq**|  | |


### Return type

**ApiResponseSelectRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **solutionList**
> ApiResponseListSolutionRes solutionList()

메인페이지 처치 등록 시, 가능한 처치 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let symptomNameList: string; //증상 이름 목록 (default to undefined)
let symptomCommcodeOidList: string; //증상계통 commcode oid 목록(콤마 구분 문자열) (default to undefined)

const { status, data } = await apiInstance.solutionList(
    schoolOid,
    symptomNameList,
    symptomCommcodeOidList
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **symptomNameList** | [**string**] | 증상 이름 목록 | defaults to undefined|
| **symptomCommcodeOidList** | [**string**] | 증상계통 commcode oid 목록(콤마 구분 문자열) | defaults to undefined|


### Return type

**ApiResponseListSolutionRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentAddAsExcel**
> ApiResponseListStudent studentAddAsExcel()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: number; // (default to undefined)
let schoolSub: 'K' | 'E' | 'M' | 'H' | 'C' | 'S' | 'I'; // (default to undefined)
let type: string; //일반학생 학년별(BASE_GRADE), 일반학생 전체(BASE_ALL),요보호 등록(CARE), 특수반 등록(SPECIAL) 종류 (default to undefined)
let year: string; //학년도 (default to undefined)
let gradeList: Array<string>; //학년별 업로드 시, 학년 목록 (fileList 필드의 파일 순서와 일치하도록) (optional) (default to undefined)
let file: File; //단일 파일 업로드(일반학생 전체, 요보호, 특수반의 경우) 시 파일 (optional) (default to undefined)
let fileList: Array<File>; //여러 파일 업로드(일반학생 학년별의 경우) 시 파일 (optional) (default to undefined)

const { status, data } = await apiInstance.studentAddAsExcel(
    schoolOid,
    schoolSub,
    type,
    year,
    gradeList,
    file,
    fileList
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **schoolSub** | [**&#39;K&#39; | &#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;C&#39; | &#39;S&#39; | &#39;I&#39;**]**Array<&#39;K&#39; &#124; &#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;C&#39; &#124; &#39;S&#39; &#124; &#39;I&#39;>** |  | defaults to undefined|
| **type** | [**string**] | 일반학생 학년별(BASE_GRADE), 일반학생 전체(BASE_ALL),요보호 등록(CARE), 특수반 등록(SPECIAL) 종류 | defaults to undefined|
| **year** | [**string**] | 학년도 | defaults to undefined|
| **gradeList** | **Array&lt;string&gt;** | 학년별 업로드 시, 학년 목록 (fileList 필드의 파일 순서와 일치하도록) | (optional) defaults to undefined|
| **file** | [**File**] | 단일 파일 업로드(일반학생 전체, 요보호, 특수반의 경우) 시 파일 | (optional) defaults to undefined|
| **fileList** | **Array&lt;File&gt;** | 여러 파일 업로드(일반학생 학년별의 경우) 시 파일 | (optional) defaults to undefined|


### Return type

**ApiResponseListStudent**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentDelete**
> ApiResponseVoid studentDelete(studentOidReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    StudentOidReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let studentOidReq: StudentOidReq; //

const { status, data } = await apiInstance.studentDelete(
    studentOidReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **studentOidReq** | **StudentOidReq**|  | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentExcel**
> studentExcel()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let year: string; //학년도 (optional) (default to undefined)
let target: 'CARE' | 'CAUTION' | 'HEALTH_MEMO'; //조회 대상 (필터) (optional) (default to undefined)
let name: string; //이름 (필터) (optional) (default to undefined)
let state: string; //상태 (필터) (optional) (default to undefined)

const { status, data } = await apiInstance.studentExcel(
    schoolOid,
    year,
    target,
    name,
    state
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **year** | [**string**] | 학년도 | (optional) defaults to undefined|
| **target** | [**&#39;CARE&#39; | &#39;CAUTION&#39; | &#39;HEALTH_MEMO&#39;**]**Array<&#39;CARE&#39; &#124; &#39;CAUTION&#39; &#124; &#39;HEALTH_MEMO&#39;>** | 조회 대상 (필터) | (optional) defaults to undefined|
| **name** | [**string**] | 이름 (필터) | (optional) defaults to undefined|
| **state** | [**string**] | 상태 (필터) | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentExcel1**
> studentExcel1()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let schoolSub: string; //학교 급 (default to undefined)
let year: string; //학년도 (optional) (default to undefined)
let target: 'CARE' | 'SPECIAL' | 'CAUTION' | 'HEALTH_MEMO'; //조회 대상 (필터) (optional) (default to undefined)
let name: string; //이름 (필터) (optional) (default to undefined)
let state: string; //상태 (필터) (optional) (default to undefined)

const { status, data } = await apiInstance.studentExcel1(
    schoolOid,
    schoolSub,
    year,
    target,
    name,
    state
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **schoolSub** | [**string**] | 학교 급 | defaults to undefined|
| **year** | [**string**] | 학년도 | (optional) defaults to undefined|
| **target** | [**&#39;CARE&#39; | &#39;SPECIAL&#39; | &#39;CAUTION&#39; | &#39;HEALTH_MEMO&#39;**]**Array<&#39;CARE&#39; &#124; &#39;SPECIAL&#39; &#124; &#39;CAUTION&#39; &#124; &#39;HEALTH_MEMO&#39;>** | 조회 대상 (필터) | (optional) defaults to undefined|
| **name** | [**string**] | 이름 (필터) | (optional) defaults to undefined|
| **state** | [**string**] | 상태 (필터) | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentHealthModify**
> ApiResponseVoid studentHealthModify(studentHealthModifyReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    StudentHealthModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)
let studentHealthModifyReq: StudentHealthModifyReq; //

const { status, data } = await apiInstance.studentHealthModify(
    oid,
    studentHealthModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **studentHealthModifyReq** | **StudentHealthModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentList**
> ApiResponseListStudent studentList()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let schoolSub: string; //학교 급 (default to undefined)
let year: string; //학년도 (optional) (default to undefined)
let target: 'CARE' | 'SPECIAL' | 'CAUTION' | 'HEALTH_MEMO'; //조회 대상 (필터) (optional) (default to undefined)
let name: string; //이름 (필터) (optional) (default to undefined)
let state: string; //상태 (필터) (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.studentList(
    schoolOid,
    schoolSub,
    year,
    target,
    name,
    state,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **schoolSub** | [**string**] | 학교 급 | defaults to undefined|
| **year** | [**string**] | 학년도 | (optional) defaults to undefined|
| **target** | [**&#39;CARE&#39; | &#39;SPECIAL&#39; | &#39;CAUTION&#39; | &#39;HEALTH_MEMO&#39;**]**Array<&#39;CARE&#39; &#124; &#39;SPECIAL&#39; &#124; &#39;CAUTION&#39; &#124; &#39;HEALTH_MEMO&#39;>** | 조회 대상 (필터) | (optional) defaults to undefined|
| **name** | [**string**] | 이름 (필터) | (optional) defaults to undefined|
| **state** | [**string**] | 상태 (필터) | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseListStudent**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentListCount**
> ApiResponseListStudentCountRes studentListCount()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let schoolSub: string; //학교 급 (default to undefined)
let year: string; //학년도 (optional) (default to undefined)
let target: 'CARE' | 'SPECIAL' | 'CAUTION' | 'HEALTH_MEMO'; //조회 대상 (필터) (optional) (default to undefined)
let name: string; //이름 (필터) (optional) (default to undefined)
let state: string; //상태 (필터) (optional) (default to undefined)

const { status, data } = await apiInstance.studentListCount(
    schoolOid,
    schoolSub,
    year,
    target,
    name,
    state
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **schoolSub** | [**string**] | 학교 급 | defaults to undefined|
| **year** | [**string**] | 학년도 | (optional) defaults to undefined|
| **target** | [**&#39;CARE&#39; | &#39;SPECIAL&#39; | &#39;CAUTION&#39; | &#39;HEALTH_MEMO&#39;**]**Array<&#39;CARE&#39; &#124; &#39;SPECIAL&#39; &#124; &#39;CAUTION&#39; &#124; &#39;HEALTH_MEMO&#39;>** | 조회 대상 (필터) | (optional) defaults to undefined|
| **name** | [**string**] | 이름 (필터) | (optional) defaults to undefined|
| **state** | [**string**] | 상태 (필터) | (optional) defaults to undefined|


### Return type

**ApiResponseListStudentCountRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentModify**
> ApiResponseListStudent studentModify(studentModifyReq)


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let studentModifyReq: Array<StudentModifyReq>; //

const { status, data } = await apiInstance.studentModify(
    studentModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **studentModifyReq** | **Array<StudentModifyReq>**|  | |


### Return type

**ApiResponseListStudent**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentRemoveCheck**
> ApiResponseRemoveCheckRes studentRemoveCheck(studentOidReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    StudentOidReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let studentOidReq: StudentOidReq; //

const { status, data } = await apiInstance.studentRemoveCheck(
    studentOidReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **studentOidReq** | **StudentOidReq**|  | |


### Return type

**ApiResponseRemoveCheckRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentSave**
> ApiResponseListStudentSaveRes studentSave(studentSaveReqWrapper)


### Example

```typescript
import {
    APIApi,
    Configuration,
    StudentSaveReqWrapper
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let studentSaveReqWrapper: StudentSaveReqWrapper; //

const { status, data } = await apiInstance.studentSave(
    studentSaveReqWrapper
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **studentSaveReqWrapper** | **StudentSaveReqWrapper**|  | |


### Return type

**ApiResponseListStudentSaveRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentSave1**
> ApiResponseExternalPersonSaveRes studentSave1(externalPersonSaveReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    ExternalPersonSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let externalPersonSaveReq: ExternalPersonSaveReq; //

const { status, data } = await apiInstance.studentSave1(
    externalPersonSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **externalPersonSaveReq** | **ExternalPersonSaveReq**|  | |


### Return type

**ApiResponseExternalPersonSaveRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **studentTransfer**
> ApiResponseListStudent studentTransfer(studentTransferReq)


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let studentTransferReq: Array<StudentTransferReq>; //

const { status, data } = await apiInstance.studentTransfer(
    studentTransferReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **studentTransferReq** | **Array<StudentTransferReq>**|  | |


### Return type

**ApiResponseListStudent**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **surveyAnswer**
> ApiResponseVoid surveyAnswer(surveyAnswerReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    SurveyAnswerReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)
let surveyAnswerReq: SurveyAnswerReq; //

const { status, data } = await apiInstance.surveyAnswer(
    oid,
    surveyAnswerReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **surveyAnswerReq** | **SurveyAnswerReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **surveyDetail**
> ApiResponseSurveyRes surveyDetail()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.surveyDetail(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseSurveyRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **surveyDetailByLink**
> ApiResponseSurveyRes surveyDetailByLink()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let link: string; // (default to undefined)

const { status, data } = await apiInstance.surveyDetailByLink(
    link
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **link** | [**string**] |  | defaults to undefined|


### Return type

**ApiResponseSurveyRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **surveyList**
> ApiResponseListSurveyRes surveyList()

특정 학교의 설문 서식 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교oid (default to undefined)
let schoolSub: string; //학교 구분(K, E, M, H) (optional) (default to undefined)
let size: string; //최대 조회 수(최신 기준) (optional) (default to undefined)

const { status, data } = await apiInstance.surveyList(
    schoolOid,
    schoolSub,
    size
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교oid | defaults to undefined|
| **schoolSub** | [**string**] | 학교 구분(K, E, M, H) | (optional) defaults to undefined|
| **size** | [**string**] | 최대 조회 수(최신 기준) | (optional) defaults to undefined|


### Return type

**ApiResponseListSurveyRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **symptomListAll**
> ApiResponseListSymptomListRes symptomListAll()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: number; // (default to undefined)

const { status, data } = await apiInstance.symptomListAll(
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseListSymptomListRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **symptomListInSchool**
> ApiResponseListSymptomRes symptomListInSchool()

특정 학교, 증상계통에 속한 증상 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    SymptomListReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let request: SymptomListReq; // (default to undefined)

const { status, data } = await apiInstance.symptomListInSchool(
    request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **request** | **SymptomListReq** |  | defaults to undefined|


### Return type

**ApiResponseListSymptomRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **symptomLogModify**
> ApiResponseSymptomInfo symptomLogModify(symptomLogModifyReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    SymptomLogModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; //symptom_log oid (default to undefined)
let symptomLogModifyReq: SymptomLogModifyReq; //

const { status, data } = await apiInstance.symptomLogModify(
    oid,
    symptomLogModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **symptomLogModifyReq** | **SymptomLogModifyReq**|  | |
| **oid** | [**number**] | symptom_log oid | defaults to undefined|


### Return type

**ApiResponseSymptomInfo**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **symptomLogRemove**
> ApiResponseVoid symptomLogRemove()

메인페이지 처치 기록의 증상 정보를 (단일) 삭제합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let symptomLogOid: number; // (default to undefined)
let schoolOid: number; // (default to undefined)

const { status, data } = await apiInstance.symptomLogRemove(
    symptomLogOid,
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **symptomLogOid** | [**number**] |  | defaults to undefined|
| **schoolOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **symptomLogSave**
> ApiResponseSaveSymptomLogRes symptomLogSave(saveSymptomLogReq)

메인페이지 처기 기록의 증상 정보를 생성합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    SaveSymptomLogReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let saveSymptomLogReq: SaveSymptomLogReq; //

const { status, data } = await apiInstance.symptomLogSave(
    saveSymptomLogReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **saveSymptomLogReq** | **SaveSymptomLogReq**|  | |


### Return type

**ApiResponseSaveSymptomLogRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **transfer**
> ApiResponseVoid transfer()


### Example

```typescript
import {
    APIApi,
    Configuration,
    FileUpload1Request
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: number; // (default to undefined)
let schoolSub: 'K' | 'E' | 'M' | 'H' | 'C' | 'S' | 'I'; // (default to undefined)
let type: 'GYUTAE' | 'DOCTOR_SCHOOL' | 'YOON' | 'SMILE'; //타사 종류 (default to undefined)
let gyutaeCount: string; //규태맘 출력 인원(20, 30, 40) (optional) (default to undefined)
let hasSmileTime: string; //스마일보건 시간 표시 여부 (optional) (default to undefined)
let fileUpload1Request: FileUpload1Request; // (optional)

const { status, data } = await apiInstance.transfer(
    schoolOid,
    schoolSub,
    type,
    gyutaeCount,
    hasSmileTime,
    fileUpload1Request
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **fileUpload1Request** | **FileUpload1Request**|  | |
| **schoolOid** | [**number**] |  | defaults to undefined|
| **schoolSub** | [**&#39;K&#39; | &#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;C&#39; | &#39;S&#39; | &#39;I&#39;**]**Array<&#39;K&#39; &#124; &#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;C&#39; &#124; &#39;S&#39; &#124; &#39;I&#39;>** |  | defaults to undefined|
| **type** | [**&#39;GYUTAE&#39; | &#39;DOCTOR_SCHOOL&#39; | &#39;YOON&#39; | &#39;SMILE&#39;**]**Array<&#39;GYUTAE&#39; &#124; &#39;DOCTOR_SCHOOL&#39; &#124; &#39;YOON&#39; &#124; &#39;SMILE&#39;>** | 타사 종류 | defaults to undefined|
| **gyutaeCount** | [**string**] | 규태맘 출력 인원(20, 30, 40) | (optional) defaults to undefined|
| **hasSmileTime** | [**string**] | 스마일보건 시간 표시 여부 | (optional) defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **treatmentContentModify**
> ApiResponseTreatmentInfoRes treatmentContentModify(treatmentLogModifyReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    TreatmentLogModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)
let treatmentLogModifyReq: TreatmentLogModifyReq; //

const { status, data } = await apiInstance.treatmentContentModify(
    oid,
    treatmentLogModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **treatmentLogModifyReq** | **TreatmentLogModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseTreatmentInfoRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **treatmentHistory**
> ApiResponseTreatmentHistoryRes treatmentHistory()

학생/교직원의 과거 치료 기록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let patientOid: string; //환자(교직원 or 학생) oid (default to undefined)
let target: string; //조회 대상 구분(S: 학생, W: 교직원, ES: 외부학생, EP: 기타외부인) (default to undefined)
let schoolOid: number; // (default to undefined)
let startDate: string; // (optional) (default to undefined)
let endDate: string; // (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.treatmentHistory(
    patientOid,
    target,
    schoolOid,
    startDate,
    endDate,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patientOid** | [**string**] | 환자(교직원 or 학생) oid | defaults to undefined|
| **target** | [**string**] | 조회 대상 구분(S: 학생, W: 교직원, ES: 외부학생, EP: 기타외부인) | defaults to undefined|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **startDate** | [**string**] |  | (optional) defaults to undefined|
| **endDate** | [**string**] |  | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseTreatmentHistoryRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **treatmentLogRemove**
> ApiResponseVoid treatmentLogRemove()

메인페이지 처기 기록의 처치 정보를 (단일) 삭제합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let treatmentLogOid: number; // (default to undefined)
let schoolOid: number; // (default to undefined)

const { status, data } = await apiInstance.treatmentLogRemove(
    treatmentLogOid,
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **treatmentLogOid** | [**number**] |  | defaults to undefined|
| **schoolOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **treatmentSave**
> ApiResponseTreatmentRes treatmentSave(treatmentReq)

메인페이지에서 처치 정보를 저장합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    TreatmentReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let treatmentReq: TreatmentReq; //

const { status, data } = await apiInstance.treatmentSave(
    treatmentReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **treatmentReq** | **TreatmentReq**|  | |


### Return type

**ApiResponseTreatmentRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateManualStatistics**
> ApiResponseVoid updateManualStatistics(manualStatUpdateReq)

하나 이상의 통계 데이터를 수기입력으로 수정합니다.  **권한 요구**: - OWNER: 모든 학교 수정 가능 - ADMIN/USER: 자신의 학교만 수정 가능  **요청 데이터**: - updateList: 수정할 데이터 목록 (1~100개) - 각 항목: year, month, gender, sympCatcode, statCnt(새 값)  **응답**: - \"수정되었습니다.\" 메시지 

### Example

```typescript
import {
    APIApi,
    Configuration,
    ManualStatUpdateReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let manualStatUpdateReq: ManualStatUpdateReq; //수정할 통계 데이터

const { status, data } = await apiInstance.updateManualStatistics(
    manualStatUpdateReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **manualStatUpdateReq** | **ManualStatUpdateReq**| 수정할 통계 데이터 | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 수정 성공 |  -  |
|**401** | 미인증 사용자 |  -  |
|**400** | 잘못된 요청 또는 권한 없는 학교 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateQna**
> ApiResponseVoid updateQna()

QnA 게시글 수정 (본인 또는 관리자만 가능)

### Example

```typescript
import {
    APIApi,
    Configuration,
    QnaModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; //게시글 OID (default to undefined)
let qnaModifyReq: QnaModifyReq; // (optional)

const { status, data } = await apiInstance.updateQna(
    oid,
    qnaModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **qnaModifyReq** | **QnaModifyReq**|  | |
| **oid** | [**number**] | 게시글 OID | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateReply**
> ApiResponseVoid updateReply()

댓글 수정 (본인, 게시글작성자, 관리자만 가능)

### Example

```typescript
import {
    APIApi,
    Configuration,
    ReplyModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; //댓글 OID (default to undefined)
let replyModifyReq: ReplyModifyReq; // (optional)

const { status, data } = await apiInstance.updateReply(
    oid,
    replyModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **replyModifyReq** | **ReplyModifyReq**|  | |
| **oid** | [**number**] | 댓글 OID | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **waitingList1**
> ApiResponseListMedicalSurveyWaitingListRes waitingList1()

메인페이지 진료 현재 대기자 목록을 조회합니다.

### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let state: string; //진료 상태값 목록 (콤마 구분 문자열) (default to undefined)
let date: string; // (optional) (default to undefined)

const { status, data } = await apiInstance.waitingList1(
    schoolOid,
    state,
    date
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **state** | [**string**] | 진료 상태값 목록 (콤마 구분 문자열) | defaults to undefined|
| **date** | [**string**] |  | (optional) defaults to undefined|


### Return type

**ApiResponseListMedicalSurveyWaitingListRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **waitingStateUpdate**
> ApiResponseVoid waitingStateUpdate(waitingStateReq)

진료 대기 상태 값을 업데이트 합니다.

### Example

```typescript
import {
    APIApi,
    Configuration,
    WaitingStateReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)
let waitingStateReq: WaitingStateReq; //

const { status, data } = await apiInstance.waitingStateUpdate(
    oid,
    waitingStateReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **waitingStateReq** | **WaitingStateReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **workerAddAsExcel**
> ApiResponseListWorker workerAddAsExcel()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: number; // (default to undefined)
let year: string; //학년도 (default to undefined)
let file: File; //엑셀 파일 (default to undefined)

const { status, data } = await apiInstance.workerAddAsExcel(
    schoolOid,
    year,
    file
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **year** | [**string**] | 학년도 | defaults to undefined|
| **file** | [**File**] | 엑셀 파일 | defaults to undefined|


### Return type

**ApiResponseListWorker**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **workerDelete**
> ApiResponseVoid workerDelete()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let workerOid: Array<number>; // (default to undefined)

const { status, data } = await apiInstance.workerDelete(
    workerOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **workerOid** | **Array&lt;number&gt;** |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **workerHealthModify**
> ApiResponseVoid workerHealthModify(workerHealthModifyReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    WorkerHealthModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)
let workerHealthModifyReq: WorkerHealthModifyReq; //

const { status, data } = await apiInstance.workerHealthModify(
    oid,
    workerHealthModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **workerHealthModifyReq** | **WorkerHealthModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **workerHealthModify1**
> ApiResponseVoid workerHealthModify1(externalPersonHealthModifyReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    ExternalPersonHealthModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let oid: number; // (default to undefined)
let externalPersonHealthModifyReq: ExternalPersonHealthModifyReq; //

const { status, data } = await apiInstance.workerHealthModify1(
    oid,
    externalPersonHealthModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **externalPersonHealthModifyReq** | **ExternalPersonHealthModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **workerList**
> ApiResponseListWorker workerList()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let year: string; //학년도 (optional) (default to undefined)
let target: 'CARE' | 'CAUTION' | 'HEALTH_MEMO'; //조회 대상 (필터) (optional) (default to undefined)
let name: string; //이름 (필터) (optional) (default to undefined)
let state: string; //상태 (필터) (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.workerList(
    schoolOid,
    year,
    target,
    name,
    state,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **year** | [**string**] | 학년도 | (optional) defaults to undefined|
| **target** | [**&#39;CARE&#39; | &#39;CAUTION&#39; | &#39;HEALTH_MEMO&#39;**]**Array<&#39;CARE&#39; &#124; &#39;CAUTION&#39; &#124; &#39;HEALTH_MEMO&#39;>** | 조회 대상 (필터) | (optional) defaults to undefined|
| **name** | [**string**] | 이름 (필터) | (optional) defaults to undefined|
| **state** | [**string**] | 상태 (필터) | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseListWorker**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **workerList1**
> ApiResponseInteger workerList1()


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let schoolOid: string; //학교 oid (default to undefined)
let year: string; //학년도 (optional) (default to undefined)
let target: 'CARE' | 'CAUTION' | 'HEALTH_MEMO'; //조회 대상 (필터) (optional) (default to undefined)
let name: string; //이름 (필터) (optional) (default to undefined)
let state: string; //상태 (필터) (optional) (default to undefined)

const { status, data } = await apiInstance.workerList1(
    schoolOid,
    year,
    target,
    name,
    state
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 학교 oid | defaults to undefined|
| **year** | [**string**] | 학년도 | (optional) defaults to undefined|
| **target** | [**&#39;CARE&#39; | &#39;CAUTION&#39; | &#39;HEALTH_MEMO&#39;**]**Array<&#39;CARE&#39; &#124; &#39;CAUTION&#39; &#124; &#39;HEALTH_MEMO&#39;>** | 조회 대상 (필터) | (optional) defaults to undefined|
| **name** | [**string**] | 이름 (필터) | (optional) defaults to undefined|
| **state** | [**string**] | 상태 (필터) | (optional) defaults to undefined|


### Return type

**ApiResponseInteger**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **workerModify**
> ApiResponseListWorker workerModify(workerModifyReq)


### Example

```typescript
import {
    APIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let workerModifyReq: Array<WorkerModifyReq>; //

const { status, data } = await apiInstance.workerModify(
    workerModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **workerModifyReq** | **Array<WorkerModifyReq>**|  | |


### Return type

**ApiResponseListWorker**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **workerSave**
> ApiResponseListWorkerSaveRes workerSave(workerListReqWrapper)


### Example

```typescript
import {
    APIApi,
    Configuration,
    WorkerListReqWrapper
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let workerListReqWrapper: WorkerListReqWrapper; //

const { status, data } = await apiInstance.workerSave(
    workerListReqWrapper
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **workerListReqWrapper** | **WorkerListReqWrapper**|  | |


### Return type

**ApiResponseListWorkerSaveRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **workerSaveOnly**
> ApiResponseListWorkerSaveRes workerSaveOnly(workerSaveReq)


### Example

```typescript
import {
    APIApi,
    Configuration,
    WorkerSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new APIApi(configuration);

let workerSaveReq: WorkerSaveReq; //

const { status, data } = await apiInstance.workerSaveOnly(
    workerSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **workerSaveReq** | **WorkerSaveReq**|  | |


### Return type

**ApiResponseListWorkerSaveRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

