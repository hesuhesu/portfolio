# UserAggregateRealtimeUserRes

실시간 접속자 명단

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ip** | **string** | 접속 IP 주소 | [optional] [default to undefined]
**region** | **string** | 지역 (국가 + 지역) | [optional] [default to undefined]
**schoolName** | **string** | 학교명 | [optional] [default to undefined]
**userName** | **string** | 사용자명 (암호화 해제) | [optional] [default to undefined]
**currentUpperMenu** | **string** | 현재 페이지 상위 메뉴명 | [optional] [default to undefined]
**currentSubMenu** | **string** | 현재 페이지 하위 메뉴명 | [optional] [default to undefined]
**browser** | **string** | 접속 브라우저 | [optional] [default to undefined]

## Example

```typescript
import { UserAggregateRealtimeUserRes } from './api';

const instance: UserAggregateRealtimeUserRes = {
    ip,
    region,
    schoolName,
    userName,
    currentUpperMenu,
    currentSubMenu,
    browser,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
