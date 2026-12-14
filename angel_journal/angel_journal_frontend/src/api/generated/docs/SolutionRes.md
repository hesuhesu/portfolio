# SolutionRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**category** | **string** | 카테고리 (보통은 \&#39;TR\&#39;, 약품의 경우는 공백) | [optional] [default to undefined]
**catName** | **string** | 카테고리 이름(보통은 \&#39;처치코드\&#39;, 약품의 경우 공백) | [optional] [default to undefined]
**codeInfoList** | [**Array&lt;CodeInfo&gt;**](CodeInfo.md) | 코드 정보 목록 | [optional] [default to undefined]
**qttyDose** | **string** | 1회 투여량(쓰일 일은 없을 듯..?), 의약품이 아니면 null | [optional] [default to undefined]

## Example

```typescript
import { SolutionRes } from './api';

const instance: SolutionRes = {
    category,
    catName,
    codeInfoList,
    qttyDose,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
