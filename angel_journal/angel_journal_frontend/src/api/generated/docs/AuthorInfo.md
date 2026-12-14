# AuthorInfo

작성자 정보 (OWNER/ADMIN 전용)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | 작성자 이름 | [optional] [default to undefined]
**memberId** | **string** | 작성자 회원 ID | [optional] [default to undefined]
**memberOid** | **number** | 작성자 회원 OID | [optional] [default to undefined]
**authLevel** | **string** | 회원 권한레벨 (S: 최고관리자, A: 관리자, M: 일반) | [optional] [default to undefined]
**level** | **number** | 회원 레벨(힐링샘) | [optional] [default to undefined]
**email** | **string** | 작성자 이메일 | [optional] [default to undefined]
**tel** | **string** | 작성자 연락처 | [optional] [default to undefined]
**adminMemo** | **string** | 관리자 메모 | [optional] [default to undefined]
**schools** | [**Array&lt;SchoolInfo&gt;**](SchoolInfo.md) | 작성자가 소속된 학교 목록 | [optional] [default to undefined]

## Example

```typescript
import { AuthorInfo } from './api';

const instance: AuthorInfo = {
    name,
    memberId,
    memberOid,
    authLevel,
    level,
    email,
    tel,
    adminMemo,
    schools,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
