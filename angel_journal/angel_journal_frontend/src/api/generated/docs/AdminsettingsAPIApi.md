# AdminsettingsAPIApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**allMainBanners**](#allmainbanners) | **GET** /api/banner | 메인 배너 정보 조회|
|[**mainBannerModify**](#mainbannermodify) | **PATCH** /api/owner/banner | 메인 배너 정보 수정|

# **allMainBanners**
> ApiResponseBannerListRes allMainBanners()

메인페이지 배너 데이터를 조회합니다.

### Example

```typescript
import {
    AdminsettingsAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminsettingsAPIApi(configuration);

const { status, data } = await apiInstance.allMainBanners();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseBannerListRes**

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

# **mainBannerModify**
> ApiResponseVoid mainBannerModify()

메인페이지 배너 데이터를 수정합니다.

### Example

```typescript
import {
    AdminsettingsAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminsettingsAPIApi(configuration);

let count: string; //메인배너 단수 (optional) (default to undefined)
let bigBannerUrl: string; //큰 배너 링크 (optional) (default to undefined)
let smallBanner1Url: string; //작은 배너1 링크 (optional) (default to undefined)
let smallBanner2Url: string; //작은 배너2 링크 (optional) (default to undefined)
let bigBannerFile: File; //큰 배너 파일 (nullable) (optional) (default to undefined)
let smallBanner1File: File; //작은 배너1 파일 (nullable) (optional) (default to undefined)
let smallBanner2File: File; //작은 배너2 파일 (nullable) (optional) (default to undefined)

const { status, data } = await apiInstance.mainBannerModify(
    count,
    bigBannerUrl,
    smallBanner1Url,
    smallBanner2Url,
    bigBannerFile,
    smallBanner1File,
    smallBanner2File
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **count** | [**string**] | 메인배너 단수 | (optional) defaults to undefined|
| **bigBannerUrl** | [**string**] | 큰 배너 링크 | (optional) defaults to undefined|
| **smallBanner1Url** | [**string**] | 작은 배너1 링크 | (optional) defaults to undefined|
| **smallBanner2Url** | [**string**] | 작은 배너2 링크 | (optional) defaults to undefined|
| **bigBannerFile** | [**File**] | 큰 배너 파일 (nullable) | (optional) defaults to undefined|
| **smallBanner1File** | [**File**] | 작은 배너1 파일 (nullable) | (optional) defaults to undefined|
| **smallBanner2File** | [**File**] | 작은 배너2 파일 (nullable) | (optional) defaults to undefined|


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

