# HealthManagementMethodControllerApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**healthManagementMethodDetailsByDiaryLogOid**](#healthmanagementmethoddetailsbydiarylogoid) | **GET** /api/health-management-method | diaryLogOid로 건강관리쪽지 조회(상세)|
|[**healthManagementMethodDetailsByOid**](#healthmanagementmethoddetailsbyoid) | **GET** /api/health-management-method/{oid} | oid로 건강관리쪽지 조회(상세)|
|[**healthROomPassAdd**](#healthroompassadd) | **POST** /api/health-management-method | 건강관리쪽지 생성|
|[**healthROomPassModify1**](#healthroompassmodify1) | **PUT** /api/health-management-method/{oid} | 건강관리쪽지 내용 수정|

# **healthManagementMethodDetailsByDiaryLogOid**
> ApiResponseHealthManagementMethodRes healthManagementMethodDetailsByDiaryLogOid()


### Example

```typescript
import {
    HealthManagementMethodControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new HealthManagementMethodControllerApi(configuration);

let diaryLogOid: number; // (default to undefined)

const { status, data } = await apiInstance.healthManagementMethodDetailsByDiaryLogOid(
    diaryLogOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diaryLogOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHealthManagementMethodRes**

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

# **healthManagementMethodDetailsByOid**
> ApiResponseHealthManagementMethodRes healthManagementMethodDetailsByOid()


### Example

```typescript
import {
    HealthManagementMethodControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new HealthManagementMethodControllerApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.healthManagementMethodDetailsByOid(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHealthManagementMethodRes**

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

# **healthROomPassAdd**
> ApiResponseHealthManagementMethodRes healthROomPassAdd(healthManagementMethodSaveReq)


### Example

```typescript
import {
    HealthManagementMethodControllerApi,
    Configuration,
    HealthManagementMethodSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new HealthManagementMethodControllerApi(configuration);

let healthManagementMethodSaveReq: HealthManagementMethodSaveReq; //

const { status, data } = await apiInstance.healthROomPassAdd(
    healthManagementMethodSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **healthManagementMethodSaveReq** | **HealthManagementMethodSaveReq**|  | |


### Return type

**ApiResponseHealthManagementMethodRes**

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

# **healthROomPassModify1**
> ApiResponseHealthManagementMethodRes healthROomPassModify1(healthManagementMethodModifyReq)


### Example

```typescript
import {
    HealthManagementMethodControllerApi,
    Configuration,
    HealthManagementMethodModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new HealthManagementMethodControllerApi(configuration);

let oid: number; // (default to undefined)
let healthManagementMethodModifyReq: HealthManagementMethodModifyReq; //

const { status, data } = await apiInstance.healthROomPassModify1(
    oid,
    healthManagementMethodModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **healthManagementMethodModifyReq** | **HealthManagementMethodModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHealthManagementMethodRes**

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

