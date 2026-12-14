# SMSAPIApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**requestSmsVerification**](#requestsmsverification) | **POST** /api/sms-verification | SMS 인증번호 확인|
|[**requestSmsVerificationCode**](#requestsmsverificationcode) | **POST** /api/sms-verification/code | SMS 인증번호 요청|

# **requestSmsVerification**
> ApiResponseVoid requestSmsVerification(smsVerificationReq)

발송된 6자리 인증번호를 검증합니다.

### Example

```typescript
import {
    SMSAPIApi,
    Configuration,
    SmsVerificationReq
} from './api';

const configuration = new Configuration();
const apiInstance = new SMSAPIApi(configuration);

let smsVerificationReq: SmsVerificationReq; //

const { status, data } = await apiInstance.requestSmsVerification(
    smsVerificationReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **smsVerificationReq** | **SmsVerificationReq**|  | |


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

# **requestSmsVerificationCode**
> ApiResponseVoid requestSmsVerificationCode(smsVerificationCodeReq)

휴대폰 번호로 6자리 인증번호를 발송합니다. (유효시간: 5분)

### Example

```typescript
import {
    SMSAPIApi,
    Configuration,
    SmsVerificationCodeReq
} from './api';

const configuration = new Configuration();
const apiInstance = new SMSAPIApi(configuration);

let smsVerificationCodeReq: SmsVerificationCodeReq; //

const { status, data } = await apiInstance.requestSmsVerificationCode(
    smsVerificationCodeReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **smsVerificationCodeReq** | **SmsVerificationCodeReq**|  | |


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

