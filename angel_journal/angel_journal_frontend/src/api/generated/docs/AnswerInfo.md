# AnswerInfo

답변 내용 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**surveyQuestionOid** | **number** | 설문 질문 oid | [default to undefined]
**surveyQuestionOptionOid** | **number** | 선택한 옵션 oid (객관식의 경우) | [optional] [default to undefined]
**surveyAnswer** | **string** | 주관식 답변 (주관식의 경우) | [optional] [default to undefined]

## Example

```typescript
import { AnswerInfo } from './api';

const instance: AnswerInfo = {
    surveyQuestionOid,
    surveyQuestionOptionOid,
    surveyAnswer,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
