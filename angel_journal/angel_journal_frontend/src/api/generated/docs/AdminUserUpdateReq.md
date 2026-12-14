# AdminUserUpdateReq

회원정보 수정 요청

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolList** | [**Array&lt;AdminUserSchoolUpdateReq&gt;**](AdminUserSchoolUpdateReq.md) | 학교 정보 목록 (수정할 학교 정보만 포함) | [optional] [default to undefined]
**password** | **string** | 비밀번호 (변경 시에만 입력) | [optional] [default to undefined]
**email** | **string** | 이메일 | [optional] [default to undefined]
**adminMemo** | **string** | 관리자 메모 | [optional] [default to undefined]

## Example

```typescript
import { AdminUserUpdateReq } from './api';

const instance: AdminUserUpdateReq = {
    schoolList,
    password,
    email,
    adminMemo,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
