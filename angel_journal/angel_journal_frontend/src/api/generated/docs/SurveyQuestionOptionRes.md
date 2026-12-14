# SurveyQuestionOptionRes

객관식 보기 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | oid | [optional] [default to undefined]
**surveyQuestionOid** | **number** | 설문서식 질문 oid | [optional] [default to undefined]
**content** | **string** | 객관식 보기 내용 | [optional] [default to undefined]
**order** | **number** | 객관식 보기 번호(순서 1~) | [optional] [default to undefined]
**registDt** | **string** | 생성 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]

## Example

```typescript
import { SurveyQuestionOptionRes } from './api';

const instance: SurveyQuestionOptionRes = {
    oid,
    surveyQuestionOid,
    content,
    order,
    registDt,
    updateDt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
