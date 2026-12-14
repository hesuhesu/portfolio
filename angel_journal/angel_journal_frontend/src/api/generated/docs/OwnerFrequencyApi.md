# OwnerFrequencyApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**downloadExcel5**](#downloadexcel5) | **GET** /api/owner/frequency/excel-download | 다빈도 약품현황 엑셀 다운로드|
|[**search9**](#search9) | **GET** /api/owner/frequency/search | 다빈도 약품현황 검색|

# **downloadExcel5**
> File downloadExcel5()

다빈도 약품현황 데이터를 엑셀 파일로 다운로드합니다.

### Example

```typescript
import {
    OwnerFrequencyApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerFrequencyApi(configuration);

let targets: string; //대상 목록 (K:유치원, E:초등, M:중등, H:고등) (default to undefined)
let gender: string; //성별 (M=남성, F=여성, ALL=전체) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD) (default to undefined)
let useGender: boolean; // (default to undefined)
let region: string; //지역 (정확 매치, region01) (optional) (default to undefined)
let regionKeyword: string; //지역 검색 키워드 (LIKE 검색) (optional) (default to undefined)

const { status, data } = await apiInstance.downloadExcel5(
    targets,
    gender,
    startDate,
    endDate,
    useGender,
    region,
    regionKeyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targets** | [**string**] | 대상 목록 (K:유치원, E:초등, M:중등, H:고등) | defaults to undefined|
| **gender** | [**string**] | 성별 (M&#x3D;남성, F&#x3D;여성, ALL&#x3D;전체) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD) | defaults to undefined|
| **useGender** | [**boolean**] |  | defaults to undefined|
| **region** | [**string**] | 지역 (정확 매치, region01) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역 검색 키워드 (LIKE 검색) | (optional) defaults to undefined|


### Return type

**File**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**400** | 잘못된 요청 (Validation 실패) |  -  |
|**500** | 서버 오류 (엑셀 생성 실패) |  -  |
|**403** | 권한 없음 (Owner 권한 필요) |  -  |
|**200** | 다운로드 성공 |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **search9**
> AdminFrequencySearchWrapperRes search9()

대상별(유치원/초등/중등/고등) 다빈도 약품 사용 현황을 조회합니다.

### Example

```typescript
import {
    OwnerFrequencyApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new OwnerFrequencyApi(configuration);

let targets: string; //대상 목록 (K:유치원, E:초등, M:중등, H:고등) (default to undefined)
let gender: string; //성별 (M=남성, F=여성, ALL=전체) (default to undefined)
let startDate: string; //시작일 (YYYYMMDD) (default to undefined)
let endDate: string; //종료일 (YYYYMMDD) (default to undefined)
let useGender: boolean; // (default to undefined)
let region: string; //지역 (정확 매치, region01) (optional) (default to undefined)
let regionKeyword: string; //지역 검색 키워드 (LIKE 검색) (optional) (default to undefined)

const { status, data } = await apiInstance.search9(
    targets,
    gender,
    startDate,
    endDate,
    useGender,
    region,
    regionKeyword
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **targets** | [**string**] | 대상 목록 (K:유치원, E:초등, M:중등, H:고등) | defaults to undefined|
| **gender** | [**string**] | 성별 (M&#x3D;남성, F&#x3D;여성, ALL&#x3D;전체) | defaults to undefined|
| **startDate** | [**string**] | 시작일 (YYYYMMDD) | defaults to undefined|
| **endDate** | [**string**] | 종료일 (YYYYMMDD) | defaults to undefined|
| **useGender** | [**boolean**] |  | defaults to undefined|
| **region** | [**string**] | 지역 (정확 매치, region01) | (optional) defaults to undefined|
| **regionKeyword** | [**string**] | 지역 검색 키워드 (LIKE 검색) | (optional) defaults to undefined|


### Return type

**AdminFrequencySearchWrapperRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**400** | 잘못된 요청 (Validation 실패) |  -  |
|**200** | 조회 성공 |  -  |
|**403** | 권한 없음 (Owner 권한 필요) |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

