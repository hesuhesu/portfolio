# HospitalTransferRowRes

성별 요약 행 (M:남자, F:여자, ALL:전체)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rowKey** | **string** | 행 키 (기준별로 다름: \&#39;1\&#39; or \&#39;1-1\&#39; or \&#39;2024-03\&#39;) | [optional] [default to undefined]
**rowLabel** | **string** | 행 라벨 (표시용: \&#39;1학년\&#39; or \&#39;1학년 1반\&#39; or \&#39;2024년 3월\&#39;) | [optional] [default to undefined]
**total** | **number** | 행 합계 (모든 counts의 합) | [optional] [default to undefined]
**description** | **string** | 집계 기준별 행 키 설명 (학년: \&#39;1\&#39;, 반: \&#39;1-1\&#39;, 월: \&#39;2024-03\&#39;) | [optional] [default to undefined]
**counts** | **{ [key: string]: number; }** | 동적 컬럼 맵 (key: 카테고리/사유 코드, value: T 타입 데이터) | [optional] [default to undefined]

## Example

```typescript
import { HospitalTransferRowRes } from './api';

const instance: HospitalTransferRowRes = {
    rowKey,
    rowLabel,
    total,
    description,
    counts,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
