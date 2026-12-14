# AdminMedicineRequestControllerApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**medicineRequestManagementList**](#medicinerequestmanagementlist) | **GET** /api/owner/medicine/request | 의약품 등록 요청 관리 목록 조회|
|[**requestMedicineModify**](#requestmedicinemodify) | **PATCH** /api/owner/medicine/request/{oid} | 의약품 등록 요청 정보 업데이트|

# **medicineRequestManagementList**
> ApiResponseListMedicineRequestManagementRes medicineRequestManagementList()


### Example

```typescript
import {
    AdminMedicineRequestControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminMedicineRequestControllerApi(configuration);

let state: string; //진행사항 리스트(0: 접수, 1: 진행, 2: 승인, 3: 반려) (optional) (default to undefined)
let startDate: string; //조회 시작날짜 (optional) (default to undefined)
let endDate: string; //조회 시작날짜 (optional) (default to undefined)
let keyword: string; //검색어 (optional) (default to undefined)

const { status, data } = await apiInstance.medicineRequestManagementList(
    state,
    startDate,
    endDate,
    keyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **state** | [**string**] | 진행사항 리스트(0: 접수, 1: 진행, 2: 승인, 3: 반려) | (optional) defaults to undefined|
| **startDate** | [**string**] | 조회 시작날짜 | (optional) defaults to undefined|
| **endDate** | [**string**] | 조회 시작날짜 | (optional) defaults to undefined|
| **keyword** | [**string**] | 검색어 | (optional) defaults to undefined|


### Return type

**ApiResponseListMedicineRequestManagementRes**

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

# **requestMedicineModify**
> ApiResponseVoid requestMedicineModify(medicineRequestModifyReq)


### Example

```typescript
import {
    AdminMedicineRequestControllerApi,
    Configuration,
    MedicineRequestModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminMedicineRequestControllerApi(configuration);

let oid: number; // (default to undefined)
let medicineRequestModifyReq: MedicineRequestModifyReq; //

const { status, data } = await apiInstance.requestMedicineModify(
    oid,
    medicineRequestModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **medicineRequestModifyReq** | **MedicineRequestModifyReq**|  | |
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

