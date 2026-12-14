# MemberApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**memberDetail**](#memberdetail) | **GET** /api/member/{oid} | 내 정보 조회|
|[**memberLoginLog**](#memberloginlog) | **GET** /api/member/{oid}/login-log | 내 로그인 기록|
|[**memberModify**](#membermodify) | **PATCH** /api/member/{oid} | 유저 정보 수정|
|[**memberQuit**](#memberquit) | **POST** /api/member/{oid}/quit | 천사일지 사용 해체|
|[**memberSchoolAdd**](#memberschooladd) | **POST** /api/member/{oid}/school | 소속 학교 추가|
|[**memberSchoolModify**](#memberschoolmodify) | **PATCH** /api/member/{oid}/school | 소속 학교 정보 수정|
|[**memberSchoolOut**](#memberschoolout) | **POST** /api/member/{oid}/school/out | 학교 대기 처리(떠나기)|
|[**resetMemberPassword**](#resetmemberpassword) | **PATCH** /api/member/password-reset | [OWNER 전용] 회원 비밀번호 초기화|
|[**signOut**](#signout) | **POST** /api/member/sign-out | 로그아웃|
|[**updateAdminMemo**](#updateadminmemo) | **PATCH** /api/member/{oid}/admin-memo | [OWNER 전용] 회원 관리자 메모 수정|

# **memberDetail**
> ApiResponseMemberRes memberDetail()


### Example

```typescript
import {
    MemberApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let oid: number; //유저 oid (default to undefined)

const { status, data } = await apiInstance.memberDetail(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] | 유저 oid | defaults to undefined|


### Return type

**ApiResponseMemberRes**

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

# **memberLoginLog**
> ApiResponseListMemberLoginLogRes memberLoginLog()


### Example

```typescript
import {
    MemberApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let oid: number; //유저 oid (default to undefined)
let startDate: string; //조회 시작날짜 (optional) (default to undefined)
let endDate: string; //조회 시작날짜 (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.memberLoginLog(
    oid,
    startDate,
    endDate,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] | 유저 oid | defaults to undefined|
| **startDate** | [**string**] | 조회 시작날짜 | (optional) defaults to undefined|
| **endDate** | [**string**] | 조회 시작날짜 | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseListMemberLoginLogRes**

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

# **memberModify**
> ApiResponseMemberModifyRes memberModify(memberModifyReq)


### Example

```typescript
import {
    MemberApi,
    Configuration,
    MemberModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let oid: number; //유저 oid (default to undefined)
let memberModifyReq: MemberModifyReq; //

const { status, data } = await apiInstance.memberModify(
    oid,
    memberModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberModifyReq** | **MemberModifyReq**|  | |
| **oid** | [**number**] | 유저 oid | defaults to undefined|


### Return type

**ApiResponseMemberModifyRes**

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

# **memberQuit**
> ApiResponseVoid memberQuit(memberSystemOutReq)


### Example

```typescript
import {
    MemberApi,
    Configuration,
    MemberSystemOutReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let oid: number; // (default to undefined)
let memberSystemOutReq: MemberSystemOutReq; //

const { status, data } = await apiInstance.memberQuit(
    oid,
    memberSystemOutReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberSystemOutReq** | **MemberSystemOutReq**|  | |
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

# **memberSchoolAdd**
> ApiResponseMemberSchoolSaveRes memberSchoolAdd(memberSchoolSaveReq)


### Example

```typescript
import {
    MemberApi,
    Configuration,
    MemberSchoolSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let oid: number; // (default to undefined)
let memberSchoolSaveReq: MemberSchoolSaveReq; //

const { status, data } = await apiInstance.memberSchoolAdd(
    oid,
    memberSchoolSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberSchoolSaveReq** | **MemberSchoolSaveReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseMemberSchoolSaveRes**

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

# **memberSchoolModify**
> ApiResponseMemberSchoolModifyRes memberSchoolModify(memberSchoolModifyReq)


### Example

```typescript
import {
    MemberApi,
    Configuration,
    MemberSchoolModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let oid: number; //유저 oid (default to undefined)
let memberSchoolModifyReq: MemberSchoolModifyReq; //

const { status, data } = await apiInstance.memberSchoolModify(
    oid,
    memberSchoolModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberSchoolModifyReq** | **MemberSchoolModifyReq**|  | |
| **oid** | [**number**] | 유저 oid | defaults to undefined|


### Return type

**ApiResponseMemberSchoolModifyRes**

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

# **memberSchoolOut**
> ApiResponseVoid memberSchoolOut(memberSchoolOutReq)


### Example

```typescript
import {
    MemberApi,
    Configuration,
    MemberSchoolOutReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let oid: number; //유저 oid (default to undefined)
let memberSchoolOutReq: MemberSchoolOutReq; //

const { status, data } = await apiInstance.memberSchoolOut(
    oid,
    memberSchoolOutReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberSchoolOutReq** | **MemberSchoolOutReq**|  | |
| **oid** | [**number**] | 유저 oid | defaults to undefined|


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

# **resetMemberPassword**
> ApiResponseVoid resetMemberPassword(memberPasswordResetReq)

OWNER 권한을 가진 관리자가 특정 회원의 비밀번호를 초기화합니다.

### Example

```typescript
import {
    MemberApi,
    Configuration,
    MemberPasswordResetReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let memberPasswordResetReq: MemberPasswordResetReq; //

const { status, data } = await apiInstance.resetMemberPassword(
    memberPasswordResetReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberPasswordResetReq** | **MemberPasswordResetReq**|  | |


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

# **signOut**
> ApiResponseVoid signOut()


### Example

```typescript
import {
    MemberApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

const { status, data } = await apiInstance.signOut();
```

### Parameters
This endpoint does not have any parameters.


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

# **updateAdminMemo**
> ApiResponseVoid updateAdminMemo(memberAdminMemoModifyReq)

OWNER 권한을 가진 관리자가 특정 회원의 관리자 메모를 수정합니다. NULL 또는 빈 문자열로 메모를 삭제할 수 있습니다.

### Example

```typescript
import {
    MemberApi,
    Configuration,
    MemberAdminMemoModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let oid: number; //회원 OID (default to undefined)
let memberAdminMemoModifyReq: MemberAdminMemoModifyReq; //

const { status, data } = await apiInstance.updateAdminMemo(
    oid,
    memberAdminMemoModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberAdminMemoModifyReq** | **MemberAdminMemoModifyReq**|  | |
| **oid** | [**number**] | 회원 OID | defaults to undefined|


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

