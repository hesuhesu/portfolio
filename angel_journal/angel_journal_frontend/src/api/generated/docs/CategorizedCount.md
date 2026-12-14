# CategorizedCount

동적 컬럼 맵 (key: 카테고리/사유 코드, value: T 타입 데이터)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**count** | **number** | 집계 환자 수 (SQL 결과) | [optional] [default to undefined]
**isManualInput** | **boolean** | 수기입력 여부 (true&#x3D;수기입력됨, false&#x3D;실시간 집계) | [optional] [default to undefined]
**manualInput** | **number** | 수기입력된 값 (isManualInput&#x3D;true일 때만 값, 아니면 0) | [optional] [default to undefined]
**total** | **number** | 합계 (count + manualInput) | [optional] [default to undefined]

## Example

```typescript
import { CategorizedCount } from './api';

const instance: CategorizedCount = {
    count,
    isManualInput,
    manualInput,
    total,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
