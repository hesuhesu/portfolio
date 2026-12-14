# ExternalPersonRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** |  oid | [optional] [default to undefined]
**schoolOid** | **number** | 학교 oid | [optional] [default to undefined]
**grade** | **string** | 학년 | [optional] [default to undefined]
**className** | **string** | 반 | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**gender** | **string** | 성별 (M, F) | [optional] [default to undefined]
**caution** | **string** | 주의 사항 | [optional] [default to undefined]
**healthMemo** | **string** | 건강 상태 | [optional] [default to undefined]
**note** | **string** | 비고 | [optional] [default to undefined]
**type** | **string** | ES: 외부학생, EP: 기타외부인 | [optional] [default to undefined]
**year** | **string** | 등록 연도 | [optional] [default to undefined]
**registDt** | **string** |  | [optional] [default to undefined]
**updateDt** | **string** |  | [optional] [default to undefined]
**tocareYn** | **string** | 요보호 여부 (Y, N) | [optional] [default to undefined]
**specialYn** | **string** | 특수 여부 (Y, N) | [optional] [default to undefined]

## Example

```typescript
import { ExternalPersonRes } from './api';

const instance: ExternalPersonRes = {
    oid,
    schoolOid,
    grade,
    className,
    name,
    gender,
    caution,
    healthMemo,
    note,
    type,
    year,
    registDt,
    updateDt,
    tocareYn,
    specialYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
