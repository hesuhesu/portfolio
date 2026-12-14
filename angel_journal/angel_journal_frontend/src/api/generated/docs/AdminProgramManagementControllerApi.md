# AdminProgramManagementControllerApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**programSettingDetail**](#programsettingdetail) | **GET** /api/admin/program-management | |
|[**programSettingModify**](#programsettingmodify) | **PATCH** /api/admin/program-management | |

# **programSettingDetail**
> ApiResponseProgramSettingRes programSettingDetail()

학교 별 프로그램 관리 정보 조회 (없으면 자동 생성)

### Example

```typescript
import {
    AdminProgramManagementControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminProgramManagementControllerApi(configuration);

const { status, data } = await apiInstance.programSettingDetail();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseProgramSettingRes**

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

# **programSettingModify**
> ApiResponseProgramSettingRes programSettingModify(programSettingModifyReq)

프로그램 관리 정보 수정

### Example

```typescript
import {
    AdminProgramManagementControllerApi,
    Configuration,
    ProgramSettingModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminProgramManagementControllerApi(configuration);

let programSettingModifyReq: ProgramSettingModifyReq; //

const { status, data } = await apiInstance.programSettingModify(
    programSettingModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **programSettingModifyReq** | **ProgramSettingModifyReq**|  | |


### Return type

**ApiResponseProgramSettingRes**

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

