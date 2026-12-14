# SchoolInfoRes

학교 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 학교 oid | [optional] [default to undefined]
**schoolName** | **string** | 이름 | [optional] [default to undefined]
**type** | **string** | 학교 병설 포함 구분(A, K, E, M, H) | [optional] [default to undefined]
**schoolSub** | **string** | 학교 구분(K, E, M, H) - 콤마 구분 문자열 | [optional] [default to undefined]
**mySchoolSubList** | **Array&lt;string&gt;** | 내 소속 학교 구분 목록 (문자열 리스트) | [optional] [default to undefined]
**businessNum** | **string** | 사업자 번호 | [optional] [default to undefined]
**zip** | **string** | 우편번호 | [optional] [default to undefined]
**addr1** | **string** | 주소 1 | [optional] [default to undefined]
**addr2** | **string** | 주소 2 | [optional] [default to undefined]
**memo1Name** | **string** | 메모1(상단 메모 배너1) 이름 | [optional] [default to undefined]
**memo2Name** | **string** | 메모2(상단 메모 배너2) 이름 | [optional] [default to undefined]
**memo3Name** | **string** | 메모3(상단 메모 배너3) 이름 | [optional] [default to undefined]
**memo4Name** | **string** | 메모4(상단 메모 배너4) 이름 | [optional] [default to undefined]
**region01** | **string** | 지역 코드 01 | [optional] [default to undefined]
**region02** | **string** | 지역 코드 02 | [optional] [default to undefined]
**paidYn** | **string** | 유료 여부 (Y/N) | [optional] [default to undefined]
**caution** | **string** | 주의 사항 | [optional] [default to undefined]
**roomTel** | **string** | 보건실 연락처 | [optional] [default to undefined]
**adminYn** | **string** | 선생님 정/부 구분(Y: 정, N: 부) | [optional] [default to undefined]
**approvedYn** | **string** | 계정 승인 여부(Y: 승인, N: 대기, D: 거부) | [optional] [default to undefined]

## Example

```typescript
import { SchoolInfoRes } from './api';

const instance: SchoolInfoRes = {
    oid,
    schoolName,
    type,
    schoolSub,
    mySchoolSubList,
    businessNum,
    zip,
    addr1,
    addr2,
    memo1Name,
    memo2Name,
    memo3Name,
    memo4Name,
    region01,
    region02,
    paidYn,
    caution,
    roomTel,
    adminYn,
    approvedYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
