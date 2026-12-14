# AdminUserSearchWrapperRes

회원 검색 응답

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**data** | [**Array&lt;AdminUserSearchRes&gt;**](AdminUserSearchRes.md) | 회원 검색 결과 목록 | [optional] [default to undefined]
**totalCount** | **number** | 전체 회원 수 | [optional] [default to undefined]
**currentPage** | **number** | 현재 페이지 번호 | [optional] [default to undefined]
**totalPages** | **number** | 전체 페이지 수 | [optional] [default to undefined]

## Example

```typescript
import { AdminUserSearchWrapperRes } from './api';

const instance: AdminUserSearchWrapperRes = {
    data,
    totalCount,
    currentPage,
    totalPages,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
