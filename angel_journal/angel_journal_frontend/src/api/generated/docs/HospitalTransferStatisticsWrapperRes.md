# HospitalTransferStatisticsWrapperRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**categories** | [**Array&lt;TransferReasonRow&gt;**](TransferReasonRow.md) | 병원 이송 사유 카테고리 목록 | [optional] [default to undefined]
**rows** | [**Array&lt;HospitalTransferRowRes&gt;**](HospitalTransferRowRes.md) | 통계 테이블 행 (기준별 학년/반/월 집계) | [optional] [default to undefined]
**rowSummary** | [**Array&lt;HospitalTransferRowRes&gt;**](HospitalTransferRowRes.md) | 성별 요약 행 (M:남자, F:여자, ALL:전체) | [optional] [default to undefined]

## Example

```typescript
import { HospitalTransferStatisticsWrapperRes } from './api';

const instance: HospitalTransferStatisticsWrapperRes = {
    categories,
    rows,
    rowSummary,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
