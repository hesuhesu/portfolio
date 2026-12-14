# TreatmentDetailReq

처치 상세 정보(V/S측정, 보건지도 등의 같은 경우)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**healthGuide** | **string** | 보건지도 내용 | [optional] [default to undefined]
**bedRestStartTime** | **string** | 침상안정 시작 시간 (HH:mm 형식) | [optional] [default to undefined]
**bedRestEndTime** | **string** | 침상안정 종료 시간 (HH:mm 형식) | [optional] [default to undefined]
**painScale** | **number** | 통증척도 (0~10 범위의 정수) | [optional] [default to undefined]
**bpShrink** | **string** | VS - BP 혈압 수축 | [optional] [default to undefined]
**bpRelax** | **string** | VS - BP 혈압 이완 | [optional] [default to undefined]
**breath** | **string** | VS - R 호흡 | [optional] [default to undefined]
**ttemperature** | **string** |  | [optional] [default to undefined]
**ppressure** | **string** |  | [optional] [default to undefined]
**tTemperature** | **string** | VS - T 체온 (Temperature, °C) | [optional] [default to undefined]
**pPressure** | **string** | VS - P 맥박 | [optional] [default to undefined]

## Example

```typescript
import { TreatmentDetailReq } from './api';

const instance: TreatmentDetailReq = {
    healthGuide,
    bedRestStartTime,
    bedRestEndTime,
    painScale,
    bpShrink,
    bpRelax,
    breath,
    ttemperature,
    ppressure,
    tTemperature,
    pPressure,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
