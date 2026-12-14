# format 유틸 사용 메뉴얼

숫자·전화번호·마스킹·시간 포맷은 **`common/utils/format.ts` 한 파일**에서 import 합니다.

```tsx
import {
  formatNumberComma,
  formatDisplayCount,
  formatPhoneNumber,
  maskAfter,
} from '@/common/utils/format';
```

---

## 1. 함수 선택 가이드

| 목적 | 함수 | 빈값/로딩 시 |
|------|------|-------------|
| 테이블·헤더 **건수 표시** | `formatNumberComma` | `-` |
| React Query **로딩 전 건수** | `formatDisplayCount(value, ready)` | `-` |
| 금액 등 **빈칸** UI | `formatComma` | `''` (빈 문자열) |
| **입력 중** 콤마 삽입 | `formatNumberInputWithCommas` | — |
| API 전송용 숫자만 | `parseIntSafe` / `parseNumberSafe` | `0` |
| **전화번호 표시** | `formatPhoneNumber` | `''` |
| API 저장용 전화번호 | `stripPhoneDigits` | — |
| **N자 이후 마스킹** | `maskAfter` | — |
| 이름 짧게 가리기 (레거시) | `maskText` | `''` |
| 초 → 분:초 | `formatTime` | — |

---

## 2. 숫자 표시 (천 단위 콤마)

### `formatNumberComma(value)`

```tsx
formatNumberComma(1234567);   // "1,234,567"
formatNumberComma(null);      // "-"
formatNumberComma('');        // "-"
```

### `formatDisplayCount(value, ready)` — 로딩 규칙

프로젝트 규칙: **첫 API 응답 전**에는 `0`이 아니라 `-`를 표시합니다.

```tsx
const ready = !queryEnabled || isFetched;

<span>{formatDisplayCount(totalCount, ready)}</span>
```

- `ready === false` → `-`
- `ready === true` → `formatNumberComma(value)` (0도 `"0"`)

### `formatComma(value)` — 금액·nullable 필드

값이 없으면 **빈 문자열** (건수용 `-`와 다름).

```tsx
{data?.baseAmount ? formatComma(data.baseAmount) : '-'}
```

---

## 3. 폼 입력 (숫자)

```tsx
// 타이핑 중
onChange={(e) => {
  setValue(formatNumberInputWithCommas(e.target.value));
}}

// 제출 전 파싱
const amount = parseIntSafe(form.amount);
const rate = parseNumberSafe(form.rate);

// 정수 표시 (0이면 빈칸)
formatIntWithCommas(amount);
```

`allowDecimal: true` — 소수 입력 허용.

```tsx
formatNumberInputWithCommas('1234.56', { allowDecimal: true }); // "1,234.56"
```

---

## 4. 전화번호

### 표시 · 입력 (`PhoneNumberInput` 참고)

```tsx
import { formatPhoneNumber, stripPhoneDigits, getMaxPhoneDigitLength } from '@/common/utils/format';

// 화면
formatPhoneNumber('01012345678');  // "010-1234-5678"
formatPhoneNumber('0212345678');   // "02-1234-5678"

// API 전송
stripPhoneDigits('010-1234-5678'); // "01012345678"
```

`getMaxPhoneDigitLength(digits)` — 02는 10자리, 그 외 11자리.

---

## 5. 마스킹

### `maskAfter(value, visibleLength, options?)`

앞 **N글자**(또는 N숫자)만 보이고 나머지를 `*` 등으로 치환.

```tsx
maskAfter('홍길동', 1);                    // "홍**"
maskAfter('abcdefgh', 4);                  // "abcd****"
maskAfter('010-1234-5678', 3, {
  countDigitsOnly: true,
});                                         // "010-****-****"
```

| 옵션 | 기본 | 설명 |
|------|------|------|
| `maskChar` | `'*'` | 치환 문자 |
| `countDigitsOnly` | `false` | `true`면 숫자만 N개까지 노출, 구분자는 visible 구간에만 유지 |

### `maskText(value)` (레거시)

한글 2자·영문 4자 이후 `..` — 신규는 `maskAfter` 권장.

---

## 6. 시간

```tsx
formatTime(125); // "2:05"
```

---

## 7. 이전 파일 → 통합 경로

| 삭제된 파일 | 대체 |
|------------|------|
| `formatNumberComma.ts` | `format.ts` |
| `formatComma.ts` | `format.ts` |
| `formatPhoneNumber.ts` | `format.ts` |
| `numberFormat.ts` | `format.ts` |
| `maskText.ts` | `format.ts` |
| `formatTime.ts` | `format.ts` |

---

## 8. 체크리스트

- [ ] 건수·뱃지 → `formatDisplayCount` + `ready` 플래그
- [ ] 단순 숫자 표시 → `formatNumberComma`
- [ ] 전화번호 UI → `formatPhoneNumber` / 저장 → `stripPhoneDigits`
- [ ] 개인정보 마스킹 → `maskAfter(text, n)`
