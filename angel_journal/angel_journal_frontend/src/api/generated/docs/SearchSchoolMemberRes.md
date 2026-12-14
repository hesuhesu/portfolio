# SearchSchoolMemberRes

학생/교직원 통합 검색 응답 DTO

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **string** | 구분 (W: 교직원, S: 학생) | [optional] [default to undefined]
**oid** | **number** | 학생/교직원 oid | [optional] [default to undefined]
**schoolOid** | **number** | 학교 oid | [optional] [default to undefined]
**classroom** | **string** | 학급/부서명 | [optional] [default to undefined]
**name** | **string** | 이름 | [optional] [default to undefined]
**gender** | **string** | 성별(M: 남, F: 여) | [optional] [default to undefined]
**tocareYn** | **string** |  | [optional] [default to undefined]
**specialYn** | **string** |  | [optional] [default to undefined]
**className** | **string** |  | [optional] [default to undefined]
**grade** | **string** |  | [optional] [default to undefined]
**category** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { SearchSchoolMemberRes } from './api';

const instance: SearchSchoolMemberRes = {
    type,
    oid,
    schoolOid,
    classroom,
    name,
    gender,
    tocareYn,
    specialYn,
    className,
    grade,
    category,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
