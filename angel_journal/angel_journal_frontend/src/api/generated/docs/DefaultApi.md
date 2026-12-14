# DefaultApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**adminMedicalSurveyAdd**](#adminmedicalsurveyadd) | **PATCH** /api/admin/medical-survey/{oid} | 문진표 질문관리 수정|
|[**adminMedicalSurveyDetails**](#adminmedicalsurveydetails) | **GET** /api/admin/medical-survey | 문진표 질문관리 조회 by school_oid (없으면 자동 생성)|
|[**deleteMembers**](#deletemembers) | **DELETE** /api/owner/adminsettings/user/members | 회원 다중 삭제|
|[**deleteMultiple**](#deletemultiple) | **DELETE** /api/statistics/wait | 대기 기록 다중 삭제|
|[**excel**](#excel) | **GET** /api/statistics/hospital/excel-download | 병원이송/건상상담 집계 엑셀 다운로드|
|[**excel3**](#excel3) | **GET** /api/statistics/category/excel-download | 질환(병명)별 집계 엑셀 다운로드|
|[**excel6**](#excel6) | **GET** /api/owner/adminsettings/user/excel-download | 회원 목록 엑셀 다운로드|
|[**getAuthWayConfig**](#getauthwayconfig) | **GET** /api/owner/adminsettings/user/config/auth-way | 인증 방식 설정 조회|
|[**getLoginHistory**](#getloginhistory) | **GET** /api/owner/adminsettings/user/members/{memberOid}/login-history | 회원 로그인 이력 조회|
|[**memberAllowDeny**](#memberallowdeny) | **POST** /api/admin/member/allow-deny | 사용자 승인/반려|
|[**memberSendOut**](#membersendout) | **POST** /api/admin/member/send-out | 사용자 내보내기|
|[**memberTransferAdmin**](#membertransferadmin) | **POST** /api/admin/member/transfer-admin | 관리자 권한 양도하기|
|[**memberUsingList**](#memberusinglist) | **GET** /api/member/using-list | 일지 사용 현황|
|[**restoreMember**](#restoremember) | **PATCH** /api/owner/adminsettings/user/members/{memberOid}/restore | 회원 복구|
|[**saveSchool**](#saveschool) | **POST** /api/owner/adminsettings/school/saveSchool | 학교 추가|
|[**search**](#search) | **GET** /api/statistics/wait/search | 대기 현황 조회|
|[**search1**](#search1) | **GET** /api/statistics/hospital/search | 병원 이송 통계 조회|
|[**search3**](#search3) | **GET** /api/statistics/category/search | 증상 계통별 통계 조회|
|[**search5**](#search5) | **GET** /api/owner/user-aggregate/search | 접속자 집계 검색|
|[**searchDetail**](#searchdetail) | **GET** /api/owner/adminsettings/school/{schoolOid} | 학교 상세정보 조회|
|[**searchMembers**](#searchmembers) | **GET** /api/owner/adminsettings/user/search | 회원 검색|
|[**searchSchools**](#searchschools) | **GET** /api/owner/adminsettings/school/search | 학교 검색|
|[**surveyAdd**](#surveyadd) | **POST** /api/admin/survey | 설문 서식 생성/수정|
|[**surveyAdd1**](#surveyadd1) | **DELETE** /api/admin/survey | 설문 서식 삭제|
|[**surveyLinkModify**](#surveylinkmodify) | **PATCH** /api/admin/survey/{oid}/link | 링크(UUID) 업데이트|
|[**surveyStatistic**](#surveystatistic) | **GET** /api/admin/survey/{oid}/statistic | 설문 응답 통계 조회|
|[**updateAuthWayConfig**](#updateauthwayconfig) | **PUT** /api/owner/adminsettings/user/config/auth-way | 인증 방식 설정 수정|
|[**updateMember**](#updatemember) | **PUT** /api/owner/adminsettings/user/members/{memberOid} | 회원정보 수정|
|[**updateMember1**](#updatemember1) | **PUT** /api/owner/adminsettings/school/schools/{schoolOid} | 회원정보 수정|
|[**waitingAllow**](#waitingallow) | **POST** /api/owner/adminsettings/school/allow-waiting | 학교 등록 신청 - 승인 (관리자용)|
|[**waitingDeny**](#waitingdeny) | **POST** /api/owner/adminsettings/school/deny-waiting | 학교 등록 신청 - 반려 (관리자용)|
|[**waitingList**](#waitinglist) | **GET** /api/owner/adminsettings/school/waiting | 학교 등록 신청 목록 조회 (관리자용)|

# **adminMedicalSurveyAdd**
> ApiResponseAdminMedicalSurvey2Res adminMedicalSurveyAdd(adminMedicalSurveyModifyReq)

환경설정 페이지에서 대기자 문진표 질문관리 데이터를 수정합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    AdminMedicalSurveyModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let oid: number; // (default to undefined)
let adminMedicalSurveyModifyReq: AdminMedicalSurveyModifyReq; //

const { status, data } = await apiInstance.adminMedicalSurveyAdd(
    oid,
    adminMedicalSurveyModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminMedicalSurveyModifyReq** | **AdminMedicalSurveyModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseAdminMedicalSurvey2Res**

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

# **adminMedicalSurveyDetails**
> ApiResponseAdminMedicalSurvey2Res adminMedicalSurveyDetails()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let schoolOid: number; //학교 oid (default to undefined)

const { status, data } = await apiInstance.adminMedicalSurveyDetails(
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] | 학교 oid | defaults to undefined|


### Return type

**ApiResponseAdminMedicalSurvey2Res**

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

# **deleteMembers**
> ApiResponseVoid deleteMembers(adminUserDeleteReq)

선택한 회원들을 소프트 삭제(dbsts=\'D\')합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    AdminUserDeleteReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let adminUserDeleteReq: AdminUserDeleteReq; //

const { status, data } = await apiInstance.deleteMembers(
    adminUserDeleteReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminUserDeleteReq** | **AdminUserDeleteReq**|  | |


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

# **deleteMultiple**
> ApiResponseVoid deleteMultiple(waitStatusDeleteReq)

여러 개의 대기 기록을 일괄 삭제합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    WaitStatusDeleteReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let waitStatusDeleteReq: WaitStatusDeleteReq; //

const { status, data } = await apiInstance.deleteMultiple(
    waitStatusDeleteReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **waitStatusDeleteReq** | **WaitStatusDeleteReq**|  | |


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
|**200** | 삭제 성공 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **excel**
> excel()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let schoolOid: string; //대상 학교 OID (필수) (default to undefined)
let aggregationBasis: string; //집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별) (default to undefined)
let startDate: string; //시작 년월일 (yyyymmdd) (default to undefined)
let endDate: string; //종료 년월일 (yyyymmdd) (default to undefined)
let schoolSub: string; //학교급 코드 (E:초등, M:중등, H:고등, U:대학, K:유아원, S:특수, null이면 전체) (optional) (default to undefined)
let genderIncluded: string; //성별 포함 여부 (GRADE 기준에만 사용) (optional) (default to undefined)
let gender: string; //성별 필터 (CLASS/MONTH 기준에만 사용) - ALL(전체)/M(남)/F(여) (optional) (default to undefined)
let includeWorker: string; //교직원 포함 여부 (MONTH 기준에만 사용) (optional) (default to undefined)
let transferType: string; //이송/조치 타입 (G:병원이송, F:추후조치) (optional) (default to undefined)

const { status, data } = await apiInstance.excel(
    schoolOid,
    aggregationBasis,
    startDate,
    endDate,
    schoolSub,
    genderIncluded,
    gender,
    includeWorker,
    transferType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 대상 학교 OID (필수) | defaults to undefined|
| **aggregationBasis** | [**string**] | 집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별) | defaults to undefined|
| **startDate** | [**string**] | 시작 년월일 (yyyymmdd) | defaults to undefined|
| **endDate** | [**string**] | 종료 년월일 (yyyymmdd) | defaults to undefined|
| **schoolSub** | [**string**] | 학교급 코드 (E:초등, M:중등, H:고등, U:대학, K:유아원, S:특수, null이면 전체) | (optional) defaults to undefined|
| **genderIncluded** | [**string**] | 성별 포함 여부 (GRADE 기준에만 사용) | (optional) defaults to undefined|
| **gender** | [**string**] | 성별 필터 (CLASS/MONTH 기준에만 사용) - ALL(전체)/M(남)/F(여) | (optional) defaults to undefined|
| **includeWorker** | [**string**] | 교직원 포함 여부 (MONTH 기준에만 사용) | (optional) defaults to undefined|
| **transferType** | [**string**] | 이송/조치 타입 (G:병원이송, F:추후조치) | (optional) defaults to undefined|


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

# **excel3**
> excel3()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let schoolOid: string; //대상 학교 OID (default to undefined)
let aggregationBasis: string; //집계 기준 (GRADE=학년별, CLASS=반별, MONTH=월별) (default to undefined)
let startDate: string; //시작 날짜 (yyyymmdd) (default to undefined)
let endDate: string; //종료 날짜 (yyyymmdd) (default to undefined)
let schoolSub: string; //학교급 코드 (E=초, M=중, H=고, U=대, null이면 전체) (optional) (default to undefined)
let genderIncluded: string; //성별 포함 여부 (true=남녀구분, false=전체만) (optional) (default to undefined)
let genderRange: string; //성별 필터 (optional) (default to undefined)
let symptomCategoryCode: string; //증상계통 코드 (optional) (default to undefined)
let symptomList: string; //선택한 병명 목록 (optional) (default to undefined)

const { status, data } = await apiInstance.excel3(
    schoolOid,
    aggregationBasis,
    startDate,
    endDate,
    schoolSub,
    genderIncluded,
    genderRange,
    symptomCategoryCode,
    symptomList
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 대상 학교 OID | defaults to undefined|
| **aggregationBasis** | [**string**] | 집계 기준 (GRADE&#x3D;학년별, CLASS&#x3D;반별, MONTH&#x3D;월별) | defaults to undefined|
| **startDate** | [**string**] | 시작 날짜 (yyyymmdd) | defaults to undefined|
| **endDate** | [**string**] | 종료 날짜 (yyyymmdd) | defaults to undefined|
| **schoolSub** | [**string**] | 학교급 코드 (E&#x3D;초, M&#x3D;중, H&#x3D;고, U&#x3D;대, null이면 전체) | (optional) defaults to undefined|
| **genderIncluded** | [**string**] | 성별 포함 여부 (true&#x3D;남녀구분, false&#x3D;전체만) | (optional) defaults to undefined|
| **genderRange** | [**string**] | 성별 필터 | (optional) defaults to undefined|
| **symptomCategoryCode** | [**string**] | 증상계통 코드 | (optional) defaults to undefined|
| **symptomList** | [**string**] | 선택한 병명 목록 | (optional) defaults to undefined|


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

# **excel6**
> excel6()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let keyword: string; //통합 검색어 (아이디/이름/학교명/사업자번호/전화번호/관리자메모) (optional) (default to undefined)
let dbsts: string; //사용여부 (null=전체, A=사용중, D=사용해제) (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.excel6(
    keyword,
    dbsts,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **keyword** | [**string**] | 통합 검색어 (아이디/이름/학교명/사업자번호/전화번호/관리자메모) | (optional) defaults to undefined|
| **dbsts** | [**string**] | 사용여부 (null&#x3D;전체, A&#x3D;사용중, D&#x3D;사용해제) | (optional) defaults to undefined|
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

# **getAuthWayConfig**
> ApiResponseConfigAuthWayRes getAuthWayConfig()

현재 설정된 인증 방식을 조회합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

const { status, data } = await apiInstance.getAuthWayConfig();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseConfigAuthWayRes**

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

# **getLoginHistory**
> ApiResponseListAdminUserLoginHistoryRes getLoginHistory()

최근 1년간의 로그인 이력을 최신순으로 조회합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let memberOid: number; // (default to undefined)

const { status, data } = await apiInstance.getLoginHistory(
    memberOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseListAdminUserLoginHistoryRes**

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

# **memberAllowDeny**
> ApiResponseVoid memberAllowDeny(memberAllowDenyReq)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    MemberAllowDenyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let memberAllowDenyReq: MemberAllowDenyReq; //

const { status, data } = await apiInstance.memberAllowDeny(
    memberAllowDenyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberAllowDenyReq** | **MemberAllowDenyReq**|  | |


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

# **memberSendOut**
> ApiResponseVoid memberSendOut(memberSendOutReq)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    MemberSendOutReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let memberSendOutReq: MemberSendOutReq; //

const { status, data } = await apiInstance.memberSendOut(
    memberSendOutReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberSendOutReq** | **MemberSendOutReq**|  | |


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

# **memberTransferAdmin**
> ApiResponseVoid memberTransferAdmin(memberTransferAdminReq)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    MemberTransferAdminReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let memberTransferAdminReq: MemberTransferAdminReq; //

const { status, data } = await apiInstance.memberTransferAdmin(
    memberTransferAdminReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberTransferAdminReq** | **MemberTransferAdminReq**|  | |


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

# **memberUsingList**
> ApiResponseMemberUsingListRes memberUsingList()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let schoolOid: number; // (default to undefined)

const { status, data } = await apiInstance.memberUsingList(
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseMemberUsingListRes**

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

# **restoreMember**
> ApiResponseVoid restoreMember()

삭제된 회원을 복구(dbsts=\'A\')합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let memberOid: number; // (default to undefined)

const { status, data } = await apiInstance.restoreMember(
    memberOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberOid** | [**number**] |  | defaults to undefined|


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

# **saveSchool**
> ApiResponseVoid saveSchool(adminSchoolSaveReq)

학교를 추가합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    AdminSchoolSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let adminSchoolSaveReq: AdminSchoolSaveReq; //

const { status, data } = await apiInstance.saveSchool(
    adminSchoolSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminSchoolSaveReq** | **AdminSchoolSaveReq**|  | |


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

# **search**
> WaitStatusRowRes search()

기간 범위로 대기 현황을 조회합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let schoolOid: string; //대상 학교 OID (필수) (default to undefined)
let startDate: string; //시작 날짜 (yyyymmdd) (default to undefined)
let endDate: string; //종료 날짜 (yyyymmdd) (default to undefined)

const { status, data } = await apiInstance.search(
    schoolOid,
    startDate,
    endDate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 대상 학교 OID (필수) | defaults to undefined|
| **startDate** | [**string**] | 시작 날짜 (yyyymmdd) | defaults to undefined|
| **endDate** | [**string**] | 종료 날짜 (yyyymmdd) | defaults to undefined|


### Return type

**WaitStatusRowRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 조회 성공 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **search1**
> HospitalTransferStatisticsWrapperRes search1()

학년별/반별/월별 기준으로 병원 이송 통계를 조회합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let schoolOid: string; //대상 학교 OID (null이면 권한 학교) (default to undefined)
let aggregationBasis: string; //집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별) (default to undefined)
let startDate: string; //시작 날짜 (yyyymmdd) (default to undefined)
let endDate: string; //종료 날짜 (yyyymmdd) (default to undefined)
let schoolSub: string; //학교급 코드 (E:초등, M:중등, H:고등, U:대학, K:유아원, S:특수) (optional) (default to undefined)
let genderIncluded: string; //성별 포함 여부 (optional) (default to undefined)
let gender: string; //성별 필터 (CLASS/MONTH 기준에만 사용) - ALL(전체)/M(남)/F(여) (optional) (default to undefined)
let includeWorker: string; //교직원 포함 여부 (MONTH 기준에만 사용) (optional) (default to undefined)
let transferType: string; //이송/조치 타입 (G:병원이송, F:추후조치) (optional) (default to undefined)

const { status, data } = await apiInstance.search1(
    schoolOid,
    aggregationBasis,
    startDate,
    endDate,
    schoolSub,
    genderIncluded,
    gender,
    includeWorker,
    transferType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 대상 학교 OID (null이면 권한 학교) | defaults to undefined|
| **aggregationBasis** | [**string**] | 집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별) | defaults to undefined|
| **startDate** | [**string**] | 시작 날짜 (yyyymmdd) | defaults to undefined|
| **endDate** | [**string**] | 종료 날짜 (yyyymmdd) | defaults to undefined|
| **schoolSub** | [**string**] | 학교급 코드 (E:초등, M:중등, H:고등, U:대학, K:유아원, S:특수) | (optional) defaults to undefined|
| **genderIncluded** | [**string**] | 성별 포함 여부 | (optional) defaults to undefined|
| **gender** | [**string**] | 성별 필터 (CLASS/MONTH 기준에만 사용) - ALL(전체)/M(남)/F(여) | (optional) defaults to undefined|
| **includeWorker** | [**string**] | 교직원 포함 여부 (MONTH 기준에만 사용) | (optional) defaults to undefined|
| **transferType** | [**string**] | 이송/조치 타입 (G:병원이송, F:추후조치) | (optional) defaults to undefined|


### Return type

**HospitalTransferStatisticsWrapperRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 조회 성공 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **search3**
> ApiResponseCategoryStatisticsWrapperRes search3()

학년/반/월별 기준으로 증상 계통별 통계를 조회합니다. 성별 구분, 학교 필터링, 기간 필터링을 지원합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let schoolOid: string; //대상 학교 OID (default to undefined)
let aggregationBasis: string; //집계 기준 (GRADE=학년별, CLASS=반별, MONTH=월별) (default to undefined)
let startDate: string; //시작 날짜 (yyyymmdd) (default to undefined)
let endDate: string; //종료 날짜 (yyyymmdd) (default to undefined)
let schoolSub: string; //학교급 코드 (E=초, M=중, H=고, U=대, null이면 전체) (optional) (default to undefined)
let genderIncluded: string; //성별 포함 여부 (true=남녀구분, false=전체만) (optional) (default to undefined)
let genderRange: string; //성별 필터 (optional) (default to undefined)
let symptomCategoryCode: string; //증상계통 코드 (optional) (default to undefined)
let symptomList: string; //선택한 병명 목록 (optional) (default to undefined)

const { status, data } = await apiInstance.search3(
    schoolOid,
    aggregationBasis,
    startDate,
    endDate,
    schoolSub,
    genderIncluded,
    genderRange,
    symptomCategoryCode,
    symptomList
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**string**] | 대상 학교 OID | defaults to undefined|
| **aggregationBasis** | [**string**] | 집계 기준 (GRADE&#x3D;학년별, CLASS&#x3D;반별, MONTH&#x3D;월별) | defaults to undefined|
| **startDate** | [**string**] | 시작 날짜 (yyyymmdd) | defaults to undefined|
| **endDate** | [**string**] | 종료 날짜 (yyyymmdd) | defaults to undefined|
| **schoolSub** | [**string**] | 학교급 코드 (E&#x3D;초, M&#x3D;중, H&#x3D;고, U&#x3D;대, null이면 전체) | (optional) defaults to undefined|
| **genderIncluded** | [**string**] | 성별 포함 여부 (true&#x3D;남녀구분, false&#x3D;전체만) | (optional) defaults to undefined|
| **genderRange** | [**string**] | 성별 필터 | (optional) defaults to undefined|
| **symptomCategoryCode** | [**string**] | 증상계통 코드 | (optional) defaults to undefined|
| **symptomList** | [**string**] | 선택한 병명 목록 | (optional) defaults to undefined|


### Return type

**ApiResponseCategoryStatisticsWrapperRes**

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

# **search5**
> ApiResponseAdminUserAggregateSearchWrapperRes search5()

접속자 집계 통계를 조회합니다. 성별 구분 사용 여부, 집계 기준(실시간/일별/월별/학년도별), 기간을 선택할 수 있으며, 4개의 서로 다른 테이블 데이터(지역별 통계, 접속자 현황, 실시간 명단, 일일 집계)를 통합하여 반환합니다.   **권한**: Owner 전용

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let useGender: string; //성별 구분 사용 여부 (true: 성별 구분, false: 전체) (default to undefined)
let term: 'R' | 'D' | 'M' | 'Y'; //집계 기준 (R:실시간, D:일별, M:월별, Y:학년도별) (default to undefined)
let fromDate: string; //시작일 (YYYYMMDD) (default to undefined)
let toDate: string; //종료일 (YYYYMMDD) (default to undefined)

const { status, data } = await apiInstance.search5(
    useGender,
    term,
    fromDate,
    toDate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **useGender** | [**string**] | 성별 구분 사용 여부 (true: 성별 구분, false: 전체) | defaults to undefined|
| **term** | [**&#39;R&#39; | &#39;D&#39; | &#39;M&#39; | &#39;Y&#39;**]**Array<&#39;R&#39; &#124; &#39;D&#39; &#124; &#39;M&#39; &#124; &#39;Y&#39;>** | 집계 기준 (R:실시간, D:일별, M:월별, Y:학년도별) | defaults to undefined|
| **fromDate** | [**string**] | 시작일 (YYYYMMDD) | defaults to undefined|
| **toDate** | [**string**] | 종료일 (YYYYMMDD) | defaults to undefined|


### Return type

**ApiResponseAdminUserAggregateSearchWrapperRes**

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

# **searchDetail**
> ApiResponseAdminSchoolSearchRes searchDetail()

학교의 상세정보를 조회합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let schoolOid: number; // (default to undefined)

const { status, data } = await apiInstance.searchDetail(
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseAdminSchoolSearchRes**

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

# **searchMembers**
> ApiResponseAdminUserSearchWrapperRes searchMembers()

통합 검색어와 사용여부 필터로 회원을 검색합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let keyword: string; //통합 검색어 (아이디/이름/학교명/사업자번호/전화번호/관리자메모) (optional) (default to undefined)
let dbsts: string; //사용여부 (null=전체, A=사용중, D=사용해제) (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.searchMembers(
    keyword,
    dbsts,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **keyword** | [**string**] | 통합 검색어 (아이디/이름/학교명/사업자번호/전화번호/관리자메모) | (optional) defaults to undefined|
| **dbsts** | [**string**] | 사용여부 (null&#x3D;전체, A&#x3D;사용중, D&#x3D;사용해제) | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseAdminUserSearchWrapperRes**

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

# **searchSchools**
> ApiResponseAdminSchoolSearchWrapperRes searchSchools()

통합 검색어와 사용여부 필터로 회원을 검색합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let keyword: string; //통합 검색어 (학교명/사업자번호) (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.searchSchools(
    keyword,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **keyword** | [**string**] | 통합 검색어 (학교명/사업자번호) | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseAdminSchoolSearchWrapperRes**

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

# **surveyAdd**
> ApiResponseSurveySaveRes surveyAdd(surveySaveReq)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    SurveySaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let surveySaveReq: SurveySaveReq; //

const { status, data } = await apiInstance.surveyAdd(
    surveySaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **surveySaveReq** | **SurveySaveReq**|  | |


### Return type

**ApiResponseSurveySaveRes**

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

# **surveyAdd1**
> ApiResponseVoid surveyAdd1()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let oid: string; //삭제할 oid 목록(콤마구분) (default to undefined)
let schoolOid: number; // (default to undefined)

const { status, data } = await apiInstance.surveyAdd1(
    oid,
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**string**] | 삭제할 oid 목록(콤마구분) | defaults to undefined|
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

# **surveyLinkModify**
> ApiResponseSurvey surveyLinkModify(surveyLinkModifyReq)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    SurveyLinkModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let oid: number; // (default to undefined)
let surveyLinkModifyReq: SurveyLinkModifyReq; //

const { status, data } = await apiInstance.surveyLinkModify(
    oid,
    surveyLinkModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **surveyLinkModifyReq** | **SurveyLinkModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseSurvey**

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

# **surveyStatistic**
> ApiResponseListSurveyStatisticRes surveyStatistic()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.surveyStatistic(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseListSurveyStatisticRes**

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

# **updateAuthWayConfig**
> ApiResponseVoid updateAuthWayConfig(configAuthWayUpdateReq)

인증 방식을 수정합니다. (EMAIL, SMS, EMAIL|SMS 중 하나)

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    ConfigAuthWayUpdateReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let configAuthWayUpdateReq: ConfigAuthWayUpdateReq; //

const { status, data } = await apiInstance.updateAuthWayConfig(
    configAuthWayUpdateReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **configAuthWayUpdateReq** | **ConfigAuthWayUpdateReq**|  | |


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

# **updateMember**
> ApiResponseVoid updateMember(adminUserUpdateReq)

회원의 학교정보, 비밀번호, 이메일, 관리자메모를 수정합니다.

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    AdminUserUpdateReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let memberOid: number; // (default to undefined)
let adminUserUpdateReq: AdminUserUpdateReq; //

const { status, data } = await apiInstance.updateMember(
    memberOid,
    adminUserUpdateReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminUserUpdateReq** | **AdminUserUpdateReq**|  | |
| **memberOid** | [**number**] |  | defaults to undefined|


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

# **updateMember1**
> ApiResponseVoid updateMember1(adminSchoolUpdateReq)

학교의 상세정보를 수정합니다. 학교명, 사업자번호, 주소

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    AdminSchoolUpdateReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let schoolOid: number; // (default to undefined)
let adminSchoolUpdateReq: AdminSchoolUpdateReq; //

const { status, data } = await apiInstance.updateMember1(
    schoolOid,
    adminSchoolUpdateReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminSchoolUpdateReq** | **AdminSchoolUpdateReq**|  | |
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

# **waitingAllow**
> ApiResponseVoid waitingAllow(adminSchoolAllowDenyReq)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    AdminSchoolAllowDenyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let adminSchoolAllowDenyReq: AdminSchoolAllowDenyReq; //

const { status, data } = await apiInstance.waitingAllow(
    adminSchoolAllowDenyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminSchoolAllowDenyReq** | **AdminSchoolAllowDenyReq**|  | |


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

# **waitingDeny**
> ApiResponseVoid waitingDeny(adminSchoolAllowDenyReq)


### Example

```typescript
import {
    DefaultApi,
    Configuration,
    AdminSchoolAllowDenyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let adminSchoolAllowDenyReq: AdminSchoolAllowDenyReq; //

const { status, data } = await apiInstance.waitingDeny(
    adminSchoolAllowDenyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminSchoolAllowDenyReq** | **AdminSchoolAllowDenyReq**|  | |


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

# **waitingList**
> ApiResponseListMemberSchoolWaiting waitingList()


### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let keyword: string; //검색어 (optional) (default to undefined)

const { status, data } = await apiInstance.waitingList(
    keyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **keyword** | [**string**] | 검색어 | (optional) defaults to undefined|


### Return type

**ApiResponseListMemberSchoolWaiting**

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

