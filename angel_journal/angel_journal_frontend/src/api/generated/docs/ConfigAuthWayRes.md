# ConfigAuthWayRes

인증 방식 설정 응답

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**idx** | **number** | 설정 PK | [optional] [default to undefined]
**type** | **string** | 설정 타입 | [optional] [default to undefined]
**authWay** | **string** | 인증 방식 (EMAIL, SMS, EMAIL|SMS) | [optional] [default to undefined]
**createdDt** | **string** | 생성 일시 | [optional] [default to undefined]
**updatedDt** | **string** | 수정 일시 | [optional] [default to undefined]

## Example

```typescript
import { ConfigAuthWayRes } from './api';

const instance: ConfigAuthWayRes = {
    idx,
    type,
    authWay,
    createdDt,
    updatedDt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
