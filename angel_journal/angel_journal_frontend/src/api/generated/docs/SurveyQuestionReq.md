# SurveyQuestionReq

질문 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**content** | **string** | 질문 내용(HTML?) | [default to undefined]
**requireYn** | **string** | 질문 필수 여부(Y/N) | [default to undefined]
**type** | **number** | 질문 유형(0: 객관식, 1; 주관식) | [default to undefined]
**order** | **number** | 질문 순서(번호, 1~) | [default to undefined]
**optionList** | [**Array&lt;SurveyQuestionOptionReq&gt;**](SurveyQuestionOptionReq.md) | 객관식 보기 목록 | [optional] [default to undefined]

## Example

```typescript
import { SurveyQuestionReq } from './api';

const instance: SurveyQuestionReq = {
    content,
    requireYn,
    type,
    order,
    optionList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
