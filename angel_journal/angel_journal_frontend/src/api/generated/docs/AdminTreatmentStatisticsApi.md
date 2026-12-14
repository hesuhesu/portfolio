# AdminTreatmentStatisticsApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**excel5**](#excel5) | **GET** /api/owner/treatment/excel-download | 기간별 처치 누적집계 엑셀 다운로드|
|[**searchTreatmentStats**](#searchtreatmentstats) | **GET** /api/owner/treatment/search | 기간별 처치 누적 집계 조회|

# **excel5**
> excel5()


### Example

```typescript
import {
    AdminTreatmentStatisticsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminTreatmentStatisticsApi(configuration);

let startDate: string; //시작 일자 (YYYYMMDD) (default to undefined)
let endDate: string; //종료 일자 (YYYYMMDD) (default to undefined)
let category: 'ALL' | 'DRUG' | 'QUASI'; //분류 (ALL=전체, DRUG=의약품, QUASI=의약외품) (optional) (default to 'ALL')

const { status, data } = await apiInstance.excel5(
    startDate,
    endDate,
    category
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **startDate** | [**string**] | 시작 일자 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료 일자 (YYYYMMDD) | defaults to undefined|
| **category** | [**&#39;ALL&#39; | &#39;DRUG&#39; | &#39;QUASI&#39;**]**Array<&#39;ALL&#39; &#124; &#39;DRUG&#39; &#124; &#39;QUASI&#39;>** | 분류 (ALL&#x3D;전체, DRUG&#x3D;의약품, QUASI&#x3D;의약외품) | (optional) defaults to 'ALL'|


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

# **searchTreatmentStats**
> object searchTreatmentStats()

학교급별 처치 현황을 통계로 조회합니다. (오너 권한 필요)

### Example

```typescript
import {
    AdminTreatmentStatisticsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminTreatmentStatisticsApi(configuration);

let startDate: string; //시작 일자 (YYYYMMDD) (default to undefined)
let endDate: string; //종료 일자 (YYYYMMDD) (default to undefined)
let category: 'ALL' | 'DRUG' | 'QUASI'; //분류 (ALL=전체, DRUG=의약품, QUASI=의약외품) (optional) (default to 'ALL')

const { status, data } = await apiInstance.searchTreatmentStats(
    startDate,
    endDate,
    category
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **startDate** | [**string**] | 시작 일자 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료 일자 (YYYYMMDD) | defaults to undefined|
| **category** | [**&#39;ALL&#39; | &#39;DRUG&#39; | &#39;QUASI&#39;**]**Array<&#39;ALL&#39; &#124; &#39;DRUG&#39; &#124; &#39;QUASI&#39;>** | 분류 (ALL&#x3D;전체, DRUG&#x3D;의약품, QUASI&#x3D;의약외품) | (optional) defaults to 'ALL'|


### Return type

**object**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | 조회 성공 |  -  |
|**400** | 입력값 검증 오류 |  -  |
|**401** | 인증 오류 |  -  |
|**403** | 권한 오류 |  -  |
|**500** | 서버 오류 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

