# StatisticRowRes

전체 합계 행 목록 (모든 시간 범위의 성별별 합산) - genderIncluded=true일 때 M/F/ALL 순서로 반환, genderIncluded=false일 때 ALL만 반환합니다.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 OID (null이면 전체) | [optional] [default to undefined]
**schoolSub** | **string** | 학교 부서 코드 (null이면 전체) | [optional] [default to undefined]
**year** | **string** | 학년도 (YYYY) | [optional] [default to undefined]
**month** | **string** | 월 (MM) | [optional] [default to undefined]
**gender** | **string** | 성별 (M: 남, F: 여, ALL: 계) - 성별 미포함 시 null | [optional] [default to undefined]
**total** | **number** | 행 합계 (모든 counts의 합) | [optional] [default to undefined]
**rowKey** | **string** | 행 키 (기준별로 다름: \&#39;1\&#39; or \&#39;1-1\&#39; or \&#39;2024-03\&#39;) | [optional] [default to undefined]
**rowLabel** | **string** | 행 라벨 (표시용: \&#39;1학년\&#39; or \&#39;1학년 1반\&#39; or \&#39;2024년 3월\&#39;) | [optional] [default to undefined]
**counts** | [**{ [key: string]: CategorizedCount; }**](CategorizedCount.md) | 동적 컬럼 맵 (key: 카테고리/사유 코드, value: T 타입 데이터) | [optional] [default to undefined]

## Example

```typescript
import { StatisticRowRes } from './api';

const instance: StatisticRowRes = {
    schoolOid,
    schoolSub,
    year,
    month,
    gender,
    total,
    rowKey,
    rowLabel,
    counts,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
