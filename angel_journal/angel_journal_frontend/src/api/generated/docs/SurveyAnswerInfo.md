# SurveyAnswerInfo

답변 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**surveyQuestionOptionOid** | **number** | 질문 옵션 OID (객관식) | [optional] [default to undefined]
**surveyQuestionOptionContent** | **string** | 질문 옵션 내용 | [optional] [default to undefined]
**surveyQuestionOptionOrder** | **number** | 질문 옵션 순서 (1~) | [optional] [default to undefined]
**surveySubjectiveAnswerContent** | **string** | 주관식 답변 내용 (객관식일 경우 null) | [optional] [default to undefined]
**answerCount** | **number** | 응답 수 (객관식/주관식 모두 1건당 1로 계산) | [optional] [default to undefined]

## Example

```typescript
import { SurveyAnswerInfo } from './api';

const instance: SurveyAnswerInfo = {
    surveyQuestionOptionOid,
    surveyQuestionOptionContent,
    surveyQuestionOptionOrder,
    surveySubjectiveAnswerContent,
    answerCount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
