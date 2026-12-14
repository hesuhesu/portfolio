# SurveyQuestionRes

질문 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | oid | [optional] [default to undefined]
**surveyOid** | **number** | 질문서식 oid | [optional] [default to undefined]
**content** | **string** | 질문 내용(HTML?) | [optional] [default to undefined]
**requireYn** | **string** | 질문 필수 여부(Y/N) | [optional] [default to undefined]
**type** | **number** | 질문 유형(0: 객관식, 1; 주관식) | [optional] [default to undefined]
**order** | **number** | 질문 순서(번호, 1~) | [optional] [default to undefined]
**registDt** | **string** | 생성 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**optionList** | [**Array&lt;SurveyQuestionOptionRes&gt;**](SurveyQuestionOptionRes.md) | 객관식 보기 목록 | [optional] [default to undefined]

## Example

```typescript
import { SurveyQuestionRes } from './api';

const instance: SurveyQuestionRes = {
    oid,
    surveyOid,
    content,
    requireYn,
    type,
    order,
    registDt,
    updateDt,
    optionList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
