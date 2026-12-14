# MedicineAPIApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**bangMedicineInfo**](#bangmedicineinfo) | **GET** /api/medicine/bang/{oid} | 천사방 약품 상세 조회|
|[**excelDownload**](#exceldownload) | **GET** /api/medicine/stock/excel | 재고 현황 엑셀 다운로드|
|[**getMedicine**](#getmedicine) | **GET** /api/medicine/{oid} | 약품 단일 상세 정보|
|[**medicineHistory**](#medicinehistory) | **GET** /api/medicine/{oid}/history | 의약품 사용 내역|
|[**medicineList**](#medicinelist) | **GET** /api/medicine/list | 전체 의약품 목록(천사방)|
|[**medicineModify**](#medicinemodify) | **PATCH** /api/medicine/{oid} | 의약품 수정|
|[**medicineRemove**](#medicineremove) | **DELETE** /api/medicine | 등록된 의약품 삭제|
|[**medicineStockCorrectionList**](#medicinestockcorrectionlist) | **GET** /api/medicine/stock/correction-list | 의약품 구매/재고보정 목록|
|[**medicineStockDelete**](#medicinestockdelete) | **DELETE** /api/medicine/stock | 구매/재고보정 목록 삭제|
|[**medicineStockList**](#medicinestocklist) | **GET** /api/medicine/stock | 의약품 재고 현황|
|[**medicineStockModify**](#medicinestockmodify) | **POST** /api/medicine/stock | 의약품 재고 정보 수정|
|[**registerMedicine**](#registermedicine) | **POST** /api/medicine | 의약품 사용 등록|
|[**registeredMedicineList**](#registeredmedicinelist) | **GET** /api/medicine | 등록된 학교 약품 목록 조회|
|[**requestMedicineList**](#requestmedicinelist) | **GET** /api/medicine/request | 의약품 등록 요청 목록 조회|
|[**requestMedicineSave**](#requestmedicinesave) | **POST** /api/medicine/request | 의약품 등록 요청 생성|

# **bangMedicineInfo**
> ApiResponseDrugItemRes bangMedicineInfo()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.bangMedicineInfo(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseDrugItemRes**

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

# **excelDownload**
> excelDownload()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let type: 'MEDICINE, SYMPTOM' | 'MEMO'; //검색어 옵션(기본값 필수) (default to undefined)
let schoolOid: string; //학교 OID (default to undefined)
let keyword: string; //검색어 (optional) (default to undefined)
let startDate: string; //출발 날짜 (optional) (default to undefined)
let endDate: string; //도착 날짜 (optional) (default to undefined)

const { status, data } = await apiInstance.excelDownload(
    type,
    schoolOid,
    keyword,
    startDate,
    endDate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **type** | [**&#39;MEDICINE, SYMPTOM&#39; | &#39;MEMO&#39;**]**Array<&#39;MEDICINE, SYMPTOM&#39; &#124; &#39;MEMO&#39;>** | 검색어 옵션(기본값 필수) | defaults to undefined|
| **schoolOid** | [**string**] | 학교 OID | defaults to undefined|
| **keyword** | [**string**] | 검색어 | (optional) defaults to undefined|
| **startDate** | [**string**] | 출발 날짜 | (optional) defaults to undefined|
| **endDate** | [**string**] | 도착 날짜 | (optional) defaults to undefined|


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

# **getMedicine**
> ApiResponseMedicineRes getMedicine()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let oid: number; // (default to undefined)

const { status, data } = await apiInstance.getMedicine(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseMedicineRes**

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

# **medicineHistory**
> ApiResponseListMedicineUsingHistoryRes medicineHistory()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let oid: number; // (default to undefined)
let startDate: string; //시작 날짜 (optional) (default to undefined)
let endDate: string; //끝 날짜 (optional) (default to undefined)

const { status, data } = await apiInstance.medicineHistory(
    oid,
    startDate,
    endDate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | [**number**] |  | defaults to undefined|
| **startDate** | [**string**] | 시작 날짜 | (optional) defaults to undefined|
| **endDate** | [**string**] | 끝 날짜 | (optional) defaults to undefined|


### Return type

**ApiResponseListMedicineUsingHistoryRes**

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

# **medicineList**
> ApiResponseListDrugItemRes medicineList()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let type: 'ALL' | 'DRUG' | 'QUASI'; //검색 조건 (ALL: 전체, DRUG: 의약품, QUASI: 의약외품) (default to undefined)
let keyword: string; //검색 키워드 / 자음 키워드(null 이면 전체) (optional) (default to undefined)
let isChoseong: boolean; // (optional) (default to undefined)
let startStr: string; // (optional) (default to undefined)
let endStr: string; // (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.medicineList(
    type,
    keyword,
    isChoseong,
    startStr,
    endStr,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **type** | [**&#39;ALL&#39; | &#39;DRUG&#39; | &#39;QUASI&#39;**]**Array<&#39;ALL&#39; &#124; &#39;DRUG&#39; &#124; &#39;QUASI&#39;>** | 검색 조건 (ALL: 전체, DRUG: 의약품, QUASI: 의약외품) | defaults to undefined|
| **keyword** | [**string**] | 검색 키워드 / 자음 키워드(null 이면 전체) | (optional) defaults to undefined|
| **isChoseong** | [**boolean**] |  | (optional) defaults to undefined|
| **startStr** | [**string**] |  | (optional) defaults to undefined|
| **endStr** | [**string**] |  | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseListDrugItemRes**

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

# **medicineModify**
> ApiResponseMedicineRes medicineModify(medicineModifyReq)


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration,
    MedicineModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let oid: number; // (default to undefined)
let medicineModifyReq: MedicineModifyReq; //

const { status, data } = await apiInstance.medicineModify(
    oid,
    medicineModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **medicineModifyReq** | **MedicineModifyReq**|  | |
| **oid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseMedicineRes**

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

# **medicineRemove**
> ApiResponseVoid medicineRemove()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let medicineOid: Array<number>; // (default to undefined)

const { status, data } = await apiInstance.medicineRemove(
    medicineOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **medicineOid** | **Array&lt;number&gt;** |  | defaults to undefined|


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

# **medicineStockCorrectionList**
> ApiResponseListMedStock medicineStockCorrectionList()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let type: 'P' | 'C'; //구매: P, 재고보정: C (default to undefined)
let schoolOid: number; // (default to undefined)
let medicineOid: number; // (optional) (default to undefined)

const { status, data } = await apiInstance.medicineStockCorrectionList(
    type,
    schoolOid,
    medicineOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **type** | [**&#39;P&#39; | &#39;C&#39;**]**Array<&#39;P&#39; &#124; &#39;C&#39;>** | 구매: P, 재고보정: C | defaults to undefined|
| **schoolOid** | [**number**] |  | defaults to undefined|
| **medicineOid** | [**number**] |  | (optional) defaults to undefined|


### Return type

**ApiResponseListMedStock**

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

# **medicineStockDelete**
> ApiResponseVoid medicineStockDelete()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let oid: Array<number>; // (default to undefined)

const { status, data } = await apiInstance.medicineStockDelete(
    oid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **oid** | **Array&lt;number&gt;** |  | defaults to undefined|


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

# **medicineStockList**
> ApiResponseListMedicineStockRes medicineStockList()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let type: 'MEDICINE, SYMPTOM' | 'MEMO'; //검색어 옵션(기본값 필수) (default to undefined)
let schoolOid: string; //학교 OID (default to undefined)
let keyword: string; //검색어 (optional) (default to undefined)
let startDate: string; //출발 날짜 (optional) (default to undefined)
let endDate: string; //도착 날짜 (optional) (default to undefined)

const { status, data } = await apiInstance.medicineStockList(
    type,
    schoolOid,
    keyword,
    startDate,
    endDate
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **type** | [**&#39;MEDICINE, SYMPTOM&#39; | &#39;MEMO&#39;**]**Array<&#39;MEDICINE, SYMPTOM&#39; &#124; &#39;MEMO&#39;>** | 검색어 옵션(기본값 필수) | defaults to undefined|
| **schoolOid** | [**string**] | 학교 OID | defaults to undefined|
| **keyword** | [**string**] | 검색어 | (optional) defaults to undefined|
| **startDate** | [**string**] | 출발 날짜 | (optional) defaults to undefined|
| **endDate** | [**string**] | 도착 날짜 | (optional) defaults to undefined|


### Return type

**ApiResponseListMedicineStockRes**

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

# **medicineStockModify**
> ApiResponseMedStock medicineStockModify(medicineStockSaveReq)


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration,
    MedicineStockSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let medicineStockSaveReq: MedicineStockSaveReq; //

const { status, data } = await apiInstance.medicineStockModify(
    medicineStockSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **medicineStockSaveReq** | **MedicineStockSaveReq**|  | |


### Return type

**ApiResponseMedStock**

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

# **registerMedicine**
> ApiResponseMedicineRes registerMedicine(medicineSaveReq)


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration,
    MedicineSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let medicineSaveReq: MedicineSaveReq; //

const { status, data } = await apiInstance.registerMedicine(
    medicineSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **medicineSaveReq** | **MedicineSaveReq**|  | |


### Return type

**ApiResponseMedicineRes**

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

# **registeredMedicineList**
> ApiResponseListMedicineRes registeredMedicineList()

전체 약품 목록을 조회하거나, 특정 학교에 등록된 약풍 목록을 조회합니다.

### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let schoolOid: number; // (default to undefined)

const { status, data } = await apiInstance.registeredMedicineList(
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseListMedicineRes**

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

# **requestMedicineList**
> ApiResponseListMedicineRequestDetailRes requestMedicineList()


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let schoolOid: number; // (optional) (default to undefined)
let limit: string; //페이지네이션 페이지 당 데이터 갯수 (optional) (default to undefined)
let pageNo: string; //페이지네이션 현재 페이지 번호 (optional) (default to undefined)

const { status, data } = await apiInstance.requestMedicineList(
    schoolOid,
    limit,
    pageNo
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | (optional) defaults to undefined|
| **limit** | [**string**] | 페이지네이션 페이지 당 데이터 갯수 | (optional) defaults to undefined|
| **pageNo** | [**string**] | 페이지네이션 현재 페이지 번호 | (optional) defaults to undefined|


### Return type

**ApiResponseListMedicineRequestDetailRes**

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

# **requestMedicineSave**
> ApiResponseMedicineRequestSaveRes requestMedicineSave(medicineRequestSaveReq)


### Example

```typescript
import {
    MedicineAPIApi,
    Configuration,
    MedicineRequestSaveReq
} from './api';

const configuration = new Configuration();
const apiInstance = new MedicineAPIApi(configuration);

let medicineRequestSaveReq: MedicineRequestSaveReq; //

const { status, data } = await apiInstance.requestMedicineSave(
    medicineRequestSaveReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **medicineRequestSaveReq** | **MedicineRequestSaveReq**|  | |


### Return type

**ApiResponseMedicineRequestSaveRes**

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

