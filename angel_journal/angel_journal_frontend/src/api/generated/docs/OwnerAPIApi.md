# OwnerAPIApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createNotice**](#createnotice) | **POST** /api/owner/community/notice | [Owner] 공지사항 생성|
|[**deleteNotice**](#deletenotice) | **DELETE** /api/owner/community/notice/{oid} | [Owner] 공지사항 단일 삭제|
|[**deleteNotices**](#deletenotices) | **DELETE** /api/owner/community/notice | [Owner] 공지사항 다중 삭제|
|[**deleteQna**](#deleteqna) | **DELETE** /api/owner/community/qna/{oid} | [Owner] QNA 단일 삭제|
|[**deleteQnas**](#deleteqnas) | **DELETE** /api/owner/community/qna | [Owner] QNA 다중 삭제|
|[**modifyNotice**](#modifynotice) | **PUT** /api/owner/community/notice/{oid} | [Owner] 공지사항 수정|
|[**updateNoticeFlag**](#updatenoticeflag) | **PATCH** /api/owner/community/notice/{oid}/flag | [Owner] 공지사항 공개/비공개 토글|
|[**updateQnaFlag**](#updateqnaflag) | **PATCH** /api/owner/community/qna/{oid}/flag | [Owner] QNA 공개/비공개 토글|

# **createNotice**
> ApiResponseInteger createNotice()

새로운 공지사항을 생성합니다 (Owner만 가능)

### Example

```typescript
import {
    OwnerAPIApi,
    Configuration,
    NoticeSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerAPIApi(configuration);

let noticeSaveReq: NoticeSaveReq; // (optional)

const { status, data } = await apiInstance.createNotice(
    noticeSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **noticeSaveReq** | **NoticeSaveReq**|  | |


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

# **deleteNotice**
> ApiResponseVoid deleteNotice()

공지사항을 삭제합니다 (Owner만 가능)

### Example

```typescript
import {
    OwnerAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerAPIApi(configuration);

let oid: number; //삭제할 공지사항 OID (default to undefined)

const { status, data } = await apiInstance.deleteNotice(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] | 삭제할 공지사항 OID | defaults to undefined|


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

# **deleteNotices**
> ApiResponseVoid deleteNotices()

공지사항을 일괄 삭제합니다 (Owner만 가능)

### Example

```typescript
import {
    OwnerAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerAPIApi(configuration);

let oids: Array<number>; //삭제할 공지사항 OID 목록 (default to undefined)

const { status, data } = await apiInstance.deleteNotices(
    oids
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oids** | **Array&lt;number&gt;** | 삭제할 공지사항 OID 목록 | defaults to undefined|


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

# **deleteQna**
> ApiResponseVoid deleteQna()

QNA를 삭제합니다 (Owner만 가능)

### Example

```typescript
import {
    OwnerAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerAPIApi(configuration);

let oid: number; //삭제할 QNA OID (default to undefined)

const { status, data } = await apiInstance.deleteQna(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] | 삭제할 QNA OID | defaults to undefined|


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

# **deleteQnas**
> ApiResponseVoid deleteQnas()

QNA를 일괄 삭제합니다 (Owner만 가능)

### Example

```typescript
import {
    OwnerAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerAPIApi(configuration);

let oids: Array<number>; //삭제할 QNA OID 목록 (default to undefined)

const { status, data } = await apiInstance.deleteQnas(
    oids
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oids** | **Array&lt;number&gt;** | 삭제할 QNA OID 목록 | defaults to undefined|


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

# **modifyNotice**
> ApiResponseVoid modifyNotice()

공지사항을 수정합니다 (Owner만 가능)

### Example

```typescript
import {
    OwnerAPIApi,
    Configuration,
    NoticeModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerAPIApi(configuration);

let oid: number; //게시글 OID (default to undefined)
let noticeModifyReq: NoticeModifyReq; // (optional)

const { status, data } = await apiInstance.modifyNotice(
    oid,
    noticeModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **noticeModifyReq** | **NoticeModifyReq**|  | |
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

# **updateNoticeFlag**
> ApiResponseVoid updateNoticeFlag(flagModifyReq)

공지사항의 공개/비공개 상태를 변경합니다 (Owner만 가능)

### Example

```typescript
import {
    OwnerAPIApi,
    Configuration,
    FlagModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerAPIApi(configuration);

let oid: number; //공지사항 OID (default to undefined)
let flagModifyReq: FlagModifyReq; //

const { status, data } = await apiInstance.updateNoticeFlag(
    oid,
    flagModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **flagModifyReq** | **FlagModifyReq**|  | |
| **oid** | [**number**] | 공지사항 OID | defaults to undefined|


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

# **updateQnaFlag**
> ApiResponseVoid updateQnaFlag(flagModifyReq)

QNA의 공개/비공개 상태를 변경합니다 (Owner만 가능)

### Example

```typescript
import {
    OwnerAPIApi,
    Configuration,
    FlagModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerAPIApi(configuration);

let oid: number; //QNA OID (default to undefined)
let flagModifyReq: FlagModifyReq; //

const { status, data } = await apiInstance.updateQnaFlag(
    oid,
    flagModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **flagModifyReq** | **FlagModifyReq**|  | |
| **oid** | [**number**] | QNA OID | defaults to undefined|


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

