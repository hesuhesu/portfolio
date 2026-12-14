# AuthAPIApi

All URIs are relative to *http://redcube.pw:8100/angel-journal*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**authWay**](#authway) | **GET** /api/auth/auth-way | 계정 찾기 방법 조회|
|[**check1004bangMember**](#check1004bangmember) | **POST** /api/auth/1004bang-check | 천사방 계정 인증|
|[**getKey**](#getkey) | **GET** /api/auth/key | 클라이언트용 암호화 key 요청|
|[**getMemberDuplication**](#getmemberduplication) | **POST** /api/auth/id-check | 로그인 ID 중복 체크|
|[**idFindAsEmail**](#idfindasemail) | **POST** /api/auth/find-id/email | 이메일 주소로 아이디 찾기|
|[**idFindAsPhone**](#idfindasphone) | **POST** /api/auth/find-id/phone | 휴대전화로 아이디 찾기|
|[**originAuthCheck**](#originauthcheck) | **POST** /api/auth/origin-check | 기존 천사일지 계정 확인|
|[**originRequireCheck**](#originrequirecheck) | **GET** /api/auth/origin-require-check | 천사일지 계정 인증 필요 여부 확인|
|[**pwFindAsEmail**](#pwfindasemail) | **POST** /api/auth/find-pw/email | 이메일 주소로 비밀번호 찾기|
|[**pwFindAsPhone**](#pwfindasphone) | **POST** /api/auth/find-pw/phone | 휴대전화로 비밀번호 찾기|
|[**pwModify**](#pwmodify) | **PUT** /api/auth/pw | 비밀번호 변경|
|[**reissue**](#reissue) | **POST** /api/auth/reissue | 토큰 재발급|
|[**signIn**](#signin) | **POST** /api/auth/sign-in | 로그인|
|[**signUp**](#signup) | **POST** /api/auth/sign-up | 사용자 등록|
|[**textDecode**](#textdecode) | **POST** /api/auth/decode | 텍스트 복호화( body: {text: 문자열} )|

# **authWay**
> ApiResponseConfigAuthWayRes authWay()


### Example

```typescript
import {
    AuthAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

const { status, data } = await apiInstance.authWay();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseConfigAuthWayRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **check1004bangMember**
> ApiResponseG5MemberVerifyRes check1004bangMember(g5MemberVerifyReq)

회원가입 시, 천사방 계정을 인증을 요청ll합니다.

### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    G5MemberVerifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let g5MemberVerifyReq: G5MemberVerifyReq; //

const { status, data } = await apiInstance.check1004bangMember(
    g5MemberVerifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **g5MemberVerifyReq** | **G5MemberVerifyReq**|  | |


### Return type

**ApiResponseG5MemberVerifyRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getKey**
> ApiResponseString getKey()


### Example

```typescript
import {
    AuthAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

const { status, data } = await apiInstance.getKey();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseString**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getMemberDuplication**
> ApiResponseMemberDuplicationRes getMemberDuplication()

로그인 ID 중복 여부를 확인합니다.

### Example

```typescript
import {
    AuthAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let memberId: string; // (default to undefined)

const { status, data } = await apiInstance.getMemberDuplication(
    memberId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **memberId** | [**string**] |  | defaults to undefined|


### Return type

**ApiResponseMemberDuplicationRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **idFindAsEmail**
> ApiResponseFindIdRes idFindAsEmail(findIdAsEmailReq)

이메일 주소로 아이디 찾기를 요청합니다.

### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    FindIdAsEmailReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let findIdAsEmailReq: FindIdAsEmailReq; //

const { status, data } = await apiInstance.idFindAsEmail(
    findIdAsEmailReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **findIdAsEmailReq** | **FindIdAsEmailReq**|  | |


### Return type

**ApiResponseFindIdRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **idFindAsPhone**
> ApiResponseFindIdRes idFindAsPhone(findIdAsPhoneReq)


### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    FindIdAsPhoneReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let findIdAsPhoneReq: FindIdAsPhoneReq; //

const { status, data } = await apiInstance.idFindAsPhone(
    findIdAsPhoneReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **findIdAsPhoneReq** | **FindIdAsPhoneReq**|  | |


### Return type

**ApiResponseFindIdRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **originAuthCheck**
> ApiResponseVoid originAuthCheck(originCheckReq)


### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    OriginCheckReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let originCheckReq: OriginCheckReq; //

const { status, data } = await apiInstance.originAuthCheck(
    originCheckReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **originCheckReq** | **OriginCheckReq**|  | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **originRequireCheck**
> ApiResponseOriginRequireCheckRes originRequireCheck()


### Example

```typescript
import {
    AuthAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let schoolOid: number; // (default to undefined)

const { status, data } = await apiInstance.originRequireCheck(
    schoolOid
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **schoolOid** | [**number**] |  | defaults to undefined|


### Return type

**ApiResponseOriginRequireCheckRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **pwFindAsEmail**
> ApiResponseFindPwRes pwFindAsEmail(findPwAsEmailReq)

이메일 주소로 비밀번호 찾기를 요청합니다.

### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    FindPwAsEmailReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let findPwAsEmailReq: FindPwAsEmailReq; //

const { status, data } = await apiInstance.pwFindAsEmail(
    findPwAsEmailReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **findPwAsEmailReq** | **FindPwAsEmailReq**|  | |


### Return type

**ApiResponseFindPwRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **pwFindAsPhone**
> ApiResponseFindPwRes pwFindAsPhone(findPwAsPhoneReq)


### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    FindPwAsPhoneReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let findPwAsPhoneReq: FindPwAsPhoneReq; //

const { status, data } = await apiInstance.pwFindAsPhone(
    findPwAsPhoneReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **findPwAsPhoneReq** | **FindPwAsPhoneReq**|  | |


### Return type

**ApiResponseFindPwRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **pwModify**
> ApiResponseVoid pwModify(passwordModifyReq)

인증이 완료된 후 새 비밀번호로 변경합니다.

### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    PasswordModifyReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let passwordModifyReq: PasswordModifyReq; //

const { status, data } = await apiInstance.pwModify(
    passwordModifyReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **passwordModifyReq** | **PasswordModifyReq**|  | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reissue**
> ApiResponseReissueRes reissue()

리프레시 토큰을 사용해 토큰을 재발급 합니다.

### Example

```typescript
import {
    AuthAPIApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

const { status, data } = await apiInstance.reissue();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**ApiResponseReissueRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **signIn**
> ApiResponseSignInRes signIn(signInReq)

천사일지 사용자 로그인을 요청합니다.

### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    SignInReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let signInReq: SignInReq; //

const { status, data } = await apiInstance.signIn(
    signInReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **signInReq** | **SignInReq**|  | |


### Return type

**ApiResponseSignInRes**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **signUp**
> ApiResponseVoid signUp(signUpReq)

천사일지 사용자를 등록합니다.

### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    SignUpReq
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let signUpReq: SignUpReq; //

const { status, data } = await apiInstance.signUp(
    signUpReq
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **signUpReq** | **SignUpReq**|  | |


### Return type

**ApiResponseVoid**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **textDecode**
> ApiResponseString textDecode(decode)


### Example

```typescript
import {
    AuthAPIApi,
    Configuration,
    Decode
} from './api';

const configuration = new Configuration();
const apiInstance = new AuthAPIApi(configuration);

let decode: Decode; //

const { status, data } = await apiInstance.textDecode(
    decode
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **decode** | **Decode**|  | |


### Return type

**ApiResponseString**

### Authorization

[Authorization](../README.md#Authorization)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

