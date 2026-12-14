# MyTreatmentControllerApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**myTreatmentElementAdd**](#mytreatmentelementadd) | **POST** /api/my-treatment/treatment | 나의 처방(맞춤 처방) 내 처방 추가|
|[**myTreatmentElementAdd1**](#mytreatmentelementadd1) | **POST** /api/my-treatment/symptom | 나의 처방(맞춤 처방) 내 증상 추가|
|[**myTreatmentList**](#mytreatmentlist) | **GET** /api/my-treatment | 나의 처방(맞춤 처방) 목록 조회|
|[**myTreatmentListExcel**](#mytreatmentlistexcel) | **GET** /api/my-treatment/excel | 나의 처방(맞춤 처방) 목록 엑셀 다운|
|[**myTreatmentRemove**](#mytreatmentremove) | **DELETE** /api/my-treatment | 나의 처방(맞춤 처방) 목록 삭제|
|[**myTreatmentRemoveElement**](#mytreatmentremoveelement) | **DELETE** /api/my-treatment/{oid} | 나의 처방(맞춤 처방) 내 증상/처치 삭제|
|[**myTreatmentSave**](#mytreatmentsave) | **POST** /api/my-treatment | 나의 처방(맞춤 처방) 저장 -  메인페이지|
|[**myTreatmentSave2**](#mytreatmentsave2) | **POST** /api/my-treatment/page | 나의 처방(맞춤 처방) 저장 -  맞춤 처방 페이지|

# **myTreatmentElementAdd**
> ApiResponseMyTreatmentTrSaveRes myTreatmentElementAdd(myTreatmentTrSaveReq)


### Example

```typescript
import {
    MyTreatmentControllerApi,
    Configuration,
    MyTreatmentTrSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MyTreatmentControllerApi(configuration);

let myTreatmentTrSaveReq: MyTreatmentTrSaveReq; //

const { status, data } = await apiInstance.myTreatmentElementAdd(
    myTreatmentTrSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **myTreatmentTrSaveReq** | **MyTreatmentTrSaveReq**|  | |


### Return type

**ApiResponseMyTreatmentTrSaveRes**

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

# **myTreatmentElementAdd1**
> ApiResponseMyTreatmentSymptomSaveRes myTreatmentElementAdd1(myTreatmentSymptomSaveReq)


### Example

```typescript
import {
    MyTreatmentControllerApi,
    Configuration,
    MyTreatmentSymptomSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MyTreatmentControllerApi(configuration);

let myTreatmentSymptomSaveReq: MyTreatmentSymptomSaveReq; //

const { status, data } = await apiInstance.myTreatmentElementAdd1(
    myTreatmentSymptomSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **myTreatmentSymptomSaveReq** | **MyTreatmentSymptomSaveReq**|  | |


### Return type

**ApiResponseMyTreatmentSymptomSaveRes**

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

# **myTreatmentList**
> ApiResponseListMyTreatmentListRes myTreatmentList()

나의 처방(맞춤 처방) 목록을 조회합니다.

### Example

```typescript
import {
    MyTreatmentControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MyTreatmentControllerApi(configuration);

let schoolOid: number; // (default to undefined)
let symptom: string; //검색할 증상 (optional) (default to undefined)
let symptomCategoryCodeList: string; //체크된 증상계통 commcode code(A,B, 등등) 목록 (optional) (default to undefined)

const { status, data } = await apiInstance.myTreatmentList(
    schoolOid,
    symptom,
    symptomCategoryCodeList
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **symptom** | [**string**] | 검색할 증상 | (optional) defaults to undefined|
| **symptomCategoryCodeList** | [**string**] | 체크된 증상계통 commcode code(A,B, 등등) 목록 | (optional) defaults to undefined|


### Return type

**ApiResponseListMyTreatmentListRes**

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

# **myTreatmentListExcel**
> myTreatmentListExcel()


### Example

```typescript
import {
    MyTreatmentControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MyTreatmentControllerApi(configuration);

let schoolOid: number; // (default to undefined)
let symptom: string; //검색할 증상 (optional) (default to undefined)
let symptomCategoryCodeList: string; //체크된 증상계통 commcode code(A,B, 등등) 목록 (optional) (default to undefined)

const { status, data } = await apiInstance.myTreatmentListExcel(
    schoolOid,
    symptom,
    symptomCategoryCodeList
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **symptom** | [**string**] | 검색할 증상 | (optional) defaults to undefined|
| **symptomCategoryCodeList** | [**string**] | 체크된 증상계통 commcode code(A,B, 등등) 목록 | (optional) defaults to undefined|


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

# **myTreatmentRemove**
> ApiResponseVoid myTreatmentRemove()

나의 처방(맞춤 처방) 목록을 삭제합니다.

### Example

```typescript
import {
    MyTreatmentControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MyTreatmentControllerApi(configuration);

let schoolOid: number; // (default to undefined)
let treatmentNumber: Array<string>; // (default to undefined)

const { status, data } = await apiInstance.myTreatmentRemove(
    schoolOid,
    treatmentNumber
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **treatmentNumber** | **Array&lt;string&gt;** |  | defaults to undefined|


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

# **myTreatmentRemoveElement**
> ApiResponseVoid myTreatmentRemoveElement()

나의 처방(맞춤 처방) 내 특정 증상/처치를 삭제합니다.

### Example

```typescript
import {
    MyTreatmentControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MyTreatmentControllerApi(configuration);

let schoolOid: number; // (default to undefined)
let treatmentNumber: number; // (default to undefined)
let oid: number; // (default to undefined)
let symptomCategoryCode: string; //증상 계통 코드(증상을 삭제할 경우만) (optional) (default to undefined)

const { status, data } = await apiInstance.myTreatmentRemoveElement(
    schoolOid,
    treatmentNumber,
    oid,
    symptomCategoryCode
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **treatmentNumber** | [**number**] |  | defaults to undefined|
| **oid** | [**number**] |  | defaults to undefined|
| **symptomCategoryCode** | [**string**] | 증상 계통 코드(증상을 삭제할 경우만) | (optional) defaults to undefined|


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

# **myTreatmentSave**
> ApiResponseVoid myTreatmentSave(myTreatmentSaveReq)

나의 처방(맞춤 처방)을 등록합니다.

### Example

```typescript
import {
    MyTreatmentControllerApi,
    Configuration,
    MyTreatmentSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MyTreatmentControllerApi(configuration);

let myTreatmentSaveReq: MyTreatmentSaveReq; //

const { status, data } = await apiInstance.myTreatmentSave(
    myTreatmentSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **myTreatmentSaveReq** | **MyTreatmentSaveReq**|  | |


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

# **myTreatmentSave2**
> ApiResponseListMyTreatmentListRes myTreatmentSave2(myTreatmentSave2Req)

나의 처방(맞춤 처방)을 등록합니다.

### Example

```typescript
import {
    MyTreatmentControllerApi,
    Configuration,
    MyTreatmentSave2Req
} from './api';

const configuration = new Configuration();
const apiInstance = new MyTreatmentControllerApi(configuration);

let myTreatmentSave2Req: MyTreatmentSave2Req; //

const { status, data } = await apiInstance.myTreatmentSave2(
    myTreatmentSave2Req
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **myTreatmentSave2Req** | **MyTreatmentSave2Req**|  | |


### Return type

**ApiResponseListMyTreatmentListRes**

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

