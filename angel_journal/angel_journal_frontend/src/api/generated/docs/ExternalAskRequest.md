# ExternalAskRequest

외부 챗봇 서버 질의 요청

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**query** | **string** | 질문 내용 | [default to undefined]
**tenant_id** | **number** | 테넌트 ID | [default to undefined]
**project_id** | **number** | 프로젝트 ID | [default to undefined]
**class_id** | **number** | 클래스 ID | [default to undefined]
**top_k** | **number** | 검색할 상위 결과 개수 | [default to undefined]
**max_tokens** | **number** | 최대 토큰 수 | [default to undefined]
**chatroomOid** | **number** | 채팅 방 oid | [optional] [default to undefined]

## Example

```typescript
import { ExternalAskRequest } from './api';

const instance: ExternalAskRequest = {
    query,
    tenant_id,
    project_id,
    class_id,
    top_k,
    max_tokens,
    chatroomOid,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
