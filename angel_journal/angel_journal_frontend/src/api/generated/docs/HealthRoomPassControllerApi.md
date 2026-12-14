# HealthRoomPassControllerApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**healthROomPassDetailsByDiaryLogOid**](#healthroompassdetailsbydiarylogoid) | **GET** /api/health-room-pass | diaryLogOid로 보건실 이용 확인증 조회(상세)|
|[**healthROomPassModify**](#healthroompassmodify) | **PUT** /api/health-room-pass/{oid} | 보건실 이용 확인증 내용 수정|
|[**healthRoomPassAdd**](#healthroompassadd) | **POST** /api/health-room-pass | 보건실 이용 확인증 생성|
|[**healthRoomPassDetailsByOid**](#healthroompassdetailsbyoid) | **GET** /api/health-room-pass/{oid} | oid로 보건실 이용 확인증 조회(상세)|

# **healthROomPassDetailsByDiaryLogOid**
> ApiResponseHealthRoomPassRes healthROomPassDetailsByDiaryLogOid()


### Example

```typescript
import {
    HealthRoomPassControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new HealthRoomPassControllerApi(configuration);

let diaryLogOid: number; // (default to undefined)

const { status, data } = await apiInstance.healthROomPassDetailsByDiaryLogOid(
    diaryLogOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **diaryLogOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHealthRoomPassRes**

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

# **healthROomPassModify**
> ApiResponseHealthRoomPassRes healthROomPassModify(healthRoomPassModifyReq)


### Example

```typescript
import {
    HealthRoomPassControllerApi,
    Configuration,
    HealthRoomPassModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new HealthRoomPassControllerApi(configuration);

let oid: number; // (default to undefined)
let healthRoomPassModifyReq: HealthRoomPassModifyReq; //

const { status, data } = await apiInstance.healthROomPassModify(
    oid,
    healthRoomPassModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **healthRoomPassModifyReq** | **HealthRoomPassModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHealthRoomPassRes**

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

# **healthRoomPassAdd**
> ApiResponseHealthRoomPassRes healthRoomPassAdd(healthRoomPassSaveReq)


### Example

```typescript
import {
    HealthRoomPassControllerApi,
    Configuration,
    HealthRoomPassSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new HealthRoomPassControllerApi(configuration);

let healthRoomPassSaveReq: HealthRoomPassSaveReq; //

const { status, data } = await apiInstance.healthRoomPassAdd(
    healthRoomPassSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **healthRoomPassSaveReq** | **HealthRoomPassSaveReq**|  | |


### Return type

**ApiResponseHealthRoomPassRes**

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

# **healthRoomPassDetailsByOid**
> ApiResponseHealthRoomPassRes healthRoomPassDetailsByOid()


### Example

```typescript
import {
    HealthRoomPassControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new HealthRoomPassControllerApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.healthRoomPassDetailsByOid(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseHealthRoomPassRes**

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

