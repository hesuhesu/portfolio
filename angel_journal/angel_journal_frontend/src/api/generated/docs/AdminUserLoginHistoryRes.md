# AdminUserLoginHistoryRes

회원 로그인 이력

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**loginDt** | **string** | 로그인 일시 (YYYYMMDDHHmm) | [optional] [default to undefined]
**loginIp** | **string** | 로그인 IP | [optional] [default to undefined]
**region** | **string** | 지역 | [optional] [default to undefined]
**browser** | **string** | 브라우저 | [optional] [default to undefined]
**country** | **string** | 국가 | [optional] [default to undefined]

## Example

```typescript
import { AdminUserLoginHistoryRes } from './api';

const instance: AdminUserLoginHistoryRes = {
    loginDt,
    loginIp,
    region,
    browser,
    country,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
