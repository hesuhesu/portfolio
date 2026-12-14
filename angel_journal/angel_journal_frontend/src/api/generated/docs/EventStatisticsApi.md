# EventStatisticsApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**excel2**](#excel2) | **GET** /api/statistics/event/excel-download | 행사검색 집계 엑셀 다운로드|
|[**getEventStatistics**](#geteventstatistics) | **GET** /api/statistics/event | 행사 통계 조회|

# **excel2**
> excel2()


### Example

```typescript
import {
    EventStatisticsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new EventStatisticsApi(configuration);

let startDate: string; //조회 시작 날짜 (YYYYMMDD 형식) (default to undefined)
let endDate: string; //조회 종료 날짜 (YYYYMMDD 형식) (default to undefined)
let schoolOid: string; //학교 OID (optional) (default to undefined)
let schoolSub: 'E' | 'M' | 'H' | 'U'; //학교 구분 (E=초등, M=중등, H=고등, U=대학) (optional) (default to undefined)
let keyword: string; //검색 키워드 (학교행사 또는 보건행사에서 검색) (optional) (default to undefined)

const { status, data } = await apiInstance.excel2(
    startDate,
    endDate,
    schoolOid,
    schoolSub,
    keyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **startDate** | [**string**] | 조회 시작 날짜 (YYYYMMDD 형식) | defaults to undefined|
| **endDate** | [**string**] | 조회 종료 날짜 (YYYYMMDD 형식) | defaults to undefined|
| **schoolOid** | [**string**] | 학교 OID | (optional) defaults to undefined|
| **schoolSub** | [**&#39;E&#39; | &#39;M&#39; | &#39;H&#39; | &#39;U&#39;**]**Array<&#39;E&#39; &#124; &#39;M&#39; &#124; &#39;H&#39; &#124; &#39;U&#39;>** | 학교 구분 (E&#x3D;초등, M&#x3D;중등, H&#x3D;고등, U&#x3D;대학) | (optional) defaults to undefined|
| **keyword** | [**string**] | 검색 키워드 (학교행사 또는 보건행사에서 검색) | (optional) defaults to undefined|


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

# **getEventStatistics**
> object getEventStatistics()

기간 내 학교행사 및 보건행사 목록을 조회합니다. OWNER는 모든 학교를 조회 가능하며, ADMIN/USER는 자신이 속한 학교만 조회 가능합니다.

### Example

```typescript
import {
    EventStatisticsApi,
    Configuration,
    EventStatisticsSearchReq
} from './api';

const configuration = new Configuration();
const apiInstance = new EventStatisticsApi(configuration);

let req: EventStatisticsSearchReq; // (default to undefined)

const { status, data } = await apiInstance.getEventStatistics(
    req
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **req** | **EventStatisticsSearchReq** |  | defaults to undefined|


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
|**401** | 인증 실패 |  -  |
|**400** | 잘못된 요청 (날짜 형식, 검증 실패) |  -  |
|**403** | 접근 권한 없음 (해당 학교 미소속) |  -  |
|**200** | 조회 성공 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

