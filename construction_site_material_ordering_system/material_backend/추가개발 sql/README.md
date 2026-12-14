# 추가개발 SQL (운영 수동 실행)

커밋 `b997a1c061b657417add6695084cad130cf20b57` 이후 DB 스키마 변경을 이 폴더에 모아 둡니다.  
운영 반영 시 **이 폴더의 파일만** 순서대로 실행합니다. (`material_backend/sql/` 은 개발 참고용 사본)

---

## 변경 요약 (스키마)

| 테이블 | 추가·변경 | 제거 |
|--------|-----------|------|
| `material` | `category1_norm`, `category2_norm`, `category3_norm`, `product_norm`, `category_hash` + UK·인덱스 4개 | — |
| `account_site` | `can_view_price` | `can_view_unit_price`, `can_view_amount`, `can_download_excel`(중간 배포 시) |
| `account_team` | `can_view_price` | 위와 동일 |
| `material_request` | `category1_raw`~`category3_raw`, `form_category1`~`form_category3` | — |
| `purchase_request` | 위와 동일 6컬럼 | — |

### 기능별 대응

| 기능 | SQL | 앱 후속 작업 |
|------|-----|--------------|
| 자재 카테고리 정규화·해시 | 001 → 002 | `POST /api/material/admin/backfill-category-norm` |
| 멤버 Lv4/Lv5 단가·금액 노출 | 003 또는 004 | WAR 배포 |
| 지급·구매요청 카테고리 스냅샷 | 005 | WAR 배포 |
| 엑셀 권한 컬럼 제거 | 006 (조건부) | WAR 배포 |

---

## 규칙

- 파일명: `NNN_설명.sql` (001, 002, …)
- `IF NOT EXISTS` / `IF EXISTS` / `DROP COLUMN IF EXISTS` 로 재실행 안전
- 이미 적용된 파일은 **다시 실행하지 않음**
- 실행 후 하단 **실행 이력**에 날짜·환경 기록

---

## 운영 반영 — 경로 A (일반, 권장)

기준: 운영 DB에 `can_view_unit_price` / `can_view_amount` **없음** (또는 노출 권한 컬럼 전무)

| 순서 | 파일 | 내용 |
|------|------|------|
| 1 | `001_material_category_norm_columns.sql` | material norm·hash 컬럼 |
| 2 | *(앱)* `POST .../api/material/admin/backfill-category-norm` | 기존 material norm·hash 채움 |
| 3 | `002_material_category_norm_indexes.sql` | UK·인덱스 (backfill 후 또는 material 0건) |
| 4 | `003_site_exposure_permissions.sql` | `can_view_price` 추가 |
| 5 | `005_request_category_snapshot.sql` | 요청 카테고리 스냅샷 6컬럼 |
| 6 | WAR 배포 | 최신 백엔드 |

`006`은 **실행하지 않음** (003 최종본은 `can_download_excel` 을 만들지 않음).

---

## 운영 반영 — 경로 B (구 3분할 권한 DB)

기준: `account_site`에 `can_view_unit_price`, `can_view_amount` **있음**

| 순서 | 파일 | 내용 |
|------|------|------|
| 1 | `001_material_category_norm_columns.sql` | |
| 2 | backfill API | |
| 3 | `002_material_category_norm_indexes.sql` | |
| 4 | `004_merge_price_permission_legacy.sql` | 구 컬럼 → `can_view_price` 통합 |
| 5 | `006_drop_can_download_excel.sql` | `can_download_excel` 있을 때만 |
| 6 | `005_request_category_snapshot.sql` | |
| 7 | WAR 배포 | |

**003과 004는 둘 중 하나만** 실행.

---

## 운영 반영 — 경로 C (중간 배포 DB)

기준: 이미 **구버전 003**( `can_download_excel` 포함) 또는 `sql/V20260901` 을 실행한 DB

| 순서 | 파일 |
|------|------|
| 1~3 | 001 → backfill → 002 (미적용 시) |
| 4 | `006_drop_can_download_excel.sql` |
| 5 | `005_request_category_snapshot.sql` (미적용 시) |
| 6 | WAR 배포 |

`can_view_price` 가 없으면 003 또는 004를 먼저 적용.

---

## 실행 전 확인 (DBeaver / SQL)

```sql
-- material norm
SELECT COLUMN_NAME FROM information_schema.COLUMNS
 WHERE TABLE_SCHEMA = 'material' AND TABLE_NAME = 'material'
   AND COLUMN_NAME IN ('category1_norm','category_hash');

-- 권한 (구버전 vs 최종)
SELECT COLUMN_NAME FROM information_schema.COLUMNS
 WHERE TABLE_SCHEMA = 'material' AND TABLE_NAME = 'account_site'
   AND COLUMN_NAME IN ('can_view_price','can_view_unit_price','can_view_amount','can_download_excel');

-- 스냅샷
SELECT COLUMN_NAME FROM information_schema.COLUMNS
 WHERE TABLE_SCHEMA = 'material' AND TABLE_NAME = 'material_request'
   AND COLUMN_NAME = 'category1_raw';

-- backfill 대기 건수
SELECT COUNT(*) FROM material WHERE category_hash IS NULL;
```

로컬 검증: `node material_backend/scripts/verify-db-schema.mjs`

---

## 파일 목록

| 파일 | 설명 |
|------|------|
| `001_material_category_norm_columns.sql` | material norm·hash 컬럼 5개 |
| `002_material_category_norm_indexes.sql` | UK `uk_material_site_category_hash` + 인덱스 3개 |
| `003_site_exposure_permissions.sql` | `can_view_price` (신규 운영) |
| `004_merge_price_permission_legacy.sql` | 구 권한 2컬럼 → `can_view_price` (조건부) |
| `005_request_category_snapshot.sql` | material_request·purchase_request 스냅샷 6컬럼 |
| `006_drop_can_download_excel.sql` | `can_download_excel` 제거 (조건부) |

### `material_backend/sql/` 대응 (참고만)

| 추가개발 sql | sql/ 참고 파일 |
|--------------|----------------|
| 001 | `V20260831_material_category_norm.sql` (Step A) |
| 002 | `V20260831_material_category_norm_fresh.sql` (인덱스) |
| 003 | `V20260901_site_exposure_permissions.sql` (구본, excel 포함) |
| 004 | `V20260902_merge_price_permission.sql` |
| 005 | `V20260903_request_category_snapshot.sql` |
| 006 | `V20260904_drop_can_download_excel.sql` |

---

## 최종 스키마 (WAR `HEAD` 기준)

- `account_site` / `account_team`: **`can_view_price` 만** (엑셀 권한 컬럼 없음)
- `material`: 원문 `category1~3` + norm 5컬럼 + `category_hash`
- `material_request` / `purchase_request`: 원문 `category1~3` + 스냅샷 6컬럼

---

## 실행 이력 (운영)

| 날짜 | 환경 | 경로 | 실행 파일 | 담당 |
|------|------|------|-----------|------|
| | | | | |
