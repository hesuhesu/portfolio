# CategoryRowRes

전체 합계 행 (rowKey=\'total\')

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rowKey** | **string** | 행 키 (학년/반/월에 따라 다름: \&#39;1\&#39; or \&#39;1-1\&#39; or \&#39;2024-03\&#39; or \&#39;1-subtotal\&#39; or \&#39;total\&#39;) | [optional] [default to undefined]
**rowLabel** | **string** | 행 라벨 (표시용: \&#39;1학년\&#39; or \&#39;1학년 1반\&#39; or \&#39;2024년 3월\&#39; or \&#39;1학년 합계\&#39; or \&#39;전체 합계\&#39;) | [optional] [default to undefined]
**male** | **number** | 남학생 건수 | [optional] [default to undefined]
**female** | **number** | 여학생 건수 | [optional] [default to undefined]
**total** | **number** | 합계 (남 + 여) | [optional] [default to undefined]

## Example

```typescript
import { CategoryRowRes } from './api';

const instance: CategoryRowRes = {
    rowKey,
    rowLabel,
    male,
    female,
    total,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
