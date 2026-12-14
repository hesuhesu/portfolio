# MemberSchoolModifyRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 oid | [optional] [default to undefined]
**schoolType** | **string** | 학교 병설 포함 구분 | [default to undefined]
**schoolSubList** | **Array&lt;string&gt;** | 학교 병설 구분 목록(병설이 아니면 empty or null) | [optional] [default to undefined]
**zip** | **string** | 우편번호 | [default to undefined]
**addr1** | **string** | 기본 주소 | [default to undefined]
**addr2** | **string** | 상세 주소 | [optional] [default to undefined]
**roomTel** | **string** | 보건실 연락처 | [optional] [default to undefined]

## Example

```typescript
import { MemberSchoolModifyRes } from './api';

const instance: MemberSchoolModifyRes = {
    schoolOid,
    schoolType,
    schoolSubList,
    zip,
    addr1,
    addr2,
    roomTel,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
