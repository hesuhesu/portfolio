# 테이블 정의서 (물리 테이블)

> 생성 시각: 2026-07-01T02:41:53.713Z

MariaDB straumann@192.168.0.6 실제 DB 컬럼 타입과 Java Model @Schema 설명을 병합한 문서입니다.

> **집계 기준**: MariaDB straumann@192.168.0.6 information_schema 실제 테이블·컬럼입니다.

- **스키마 출처**: MariaDB straumann@192.168.0.6
- **물리 테이블 수**: 13
- **연동 Java Model 수**: 3

## 목차

- [auth_log](#auth-log)
- [balance](#balance)
- [banner](#banner)
- [board](#board)
- [board_file](#board-file)
- [contract](#contract)
- [payment_history](#payment-history)
- [sale_history](#sale-history)
- [sales_user](#sales-user)
- [tax](#tax)
- [transaction_balance](#transaction-balance)
- [user_account](#user-account)
- [vendor](#vendor)

---

## auth_log

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| id | int(11) | - | - | Y | SQL |
| login_date | date | - | - | - | SQL |
| login_time | datetime | - | - | - | SQL |
| uid | varchar(100) | - | - | - | SQL |

## balance

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| account | varchar(100) | - | - | - | SQL |
| base_date | timestamp | - | - | - | SQL |
| id | int(11) | - | - | Y | SQL |
| xAmount_in_local_currency | int(11) | - | - | - | SQL |

## banner

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| connect_address | varchar(500) | - | - | - | SQL |
| id | int(11) | - | - | Y | SQL |
| is_use | int(1) | - | - | - | SQL |
| original_file_name | varchar(500) | - | - | - | SQL |
| url | varchar(500) | - | - | - | SQL |

## board

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| content | text | - | - | - | SQL |
| created_at | timestamp | - | - | - | SQL |
| id | int(11) | - | - | Y | SQL |
| title | varchar(100) | - | - | - | SQL |
| view_count | int(11) | - | - | - | SQL |

## board_file

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| board_id | int(11) | - | board.id | - | SQL |
| id | int(11) | - | - | Y | SQL |
| original_name | varchar(100) | - | - | - | SQL |
| url | varchar(500) | - | - | - | SQL |

## contract

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| code | varchar(100) | - | - | - | SQL |
| contract_amount | int(11) | - | - | - | SQL |
| contract_date | date | - | - | - | SQL |
| id | int(11) | - | - | Y | SQL |
| kind_of_package | int(1) | - | - | - | SQL |
| original_image_name | varchar(500) | - | - | - | SQL |
| url | varchar(500) | - | - | - | SQL |

## payment_history

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| account | varchar(100) | - | - | - | SQL |
| amount_in_local_currency | int(11) | - | - | - | SQL |
| document_date | timestamp | - | - | - | SQL |
| id | int(11) | - | - | Y | SQL |

## sale_history

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| created_on | timestamp | - | - | - | SQL |
| description | varchar(100) | - | - | - | SQL |
| id | int(11) | - | - | Y | SQL |
| material | varchar(100) | - | - | - | SQL |
| net_price | int(11) | - | - | - | SQL |
| net_value | int(11) | - | - | - | SQL |
| order_quantity | int(11) | - | - | - | SQL |
| sold_to_party | varchar(100) | - | - | - | SQL |

## sales_user

- **Java Model**: `SalesUser`
- **소스**: `SalesUser.java`
- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| created_at | timestamp (LocalDateTime) | - | - | - | SQL+Model |
| id | bigint(20) (Long) | - | - | Y | SQL+Model |
| name | varchar(100) (String) | - | - | - | SQL+Model |
| sgrp_code | varchar(100) (String) | - | - | - | SQL+Model |
| updated_at | timestamp (LocalDateTime) | - | - | - | SQL+Model |

## tax

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| base_amount | int(11) | - | - | - | SQL |
| code | varchar(100) | - | - | - | SQL |
| doc_amount | int(11) | - | - | - | SQL |
| id | int(11) | - | - | Y | SQL |
| invoice_date | date | - | - | - | SQL |
| tax_amount | int(11) | - | - | - | SQL |

## transaction_balance

- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| base_date | timestamp | - | - | - | SQL |
| code | varchar(100) | - | - | - | SQL |
| days_121_150_balance | int(11) | - | - | - | SQL |
| days_151_180_balance | int(11) | - | - | - | SQL |
| days_181_210_balance | int(11) | - | - | - | SQL |
| days_91_120_balance | int(11) | - | - | - | SQL |
| id | bigint(20) | - | - | Y | SQL |
| over_211_days_balance | int(11) | - | - | - | SQL |
| total_balance | int(11) | - | - | - | SQL |
| within_90_days | int(11) | - | - | - | SQL |

## user_account

- **Java Model**: `UserAccount`
- **소스**: `UserAccount.java`
- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| auth_code | varchar(4) (String) | - | - | - | SQL+Model |
| auth_code_issued_time | datetime (LocalDateTime) | - | - | - | SQL+Model |
| created_at | timestamp (LocalDateTime) | - | - | - | SQL+Model |
| id | bigint(20) (Long) | - | - | Y | SQL+Model |
| is_password_initialized | int(1) (Boolean) | - | - | - | SQL+Model |
| password | varchar(500) (String) | - | - | - | SQL+Model |
| password_code_issued_time | datetime | - | - | - | SQL |
| role | int(11) (Integer) | - | - | - | SQL+Model |
| uid | varchar(100) (String) | - | - | - | SQL+Model |
| updated_at | timestamp (LocalDateTime) | - | - | - | SQL+Model |

## vendor

- **Java Model**: `Vendor`
- **소스**: `Vendor.java`
- **mapper 참조**: mariadb:information_schema

| 컬럼 | 타입 | 설명 | FK | PK | 출처 |
| --- | --- | --- | --- | --- | --- |
| biz_number | varchar(100) (String) | - | - | - | SQL+Model |
| city | varchar(100) (String) | - | - | - | SQL+Model |
| code | varchar(100) (String) | - | - | - | SQL+Model |
| contact | varchar(100) (String) | - | - | - | SQL+Model |
| created_at | timestamp (LocalDateTime) | - | - | - | SQL+Model |
| id | bigint(20) (Long) | - | - | Y | SQL+Model |
| manager_id | varchar(100) (String) | - | - | - | SQL+Model |
| name | varchar(100) (String) | - | - | - | SQL+Model |
| person_in_charge_name | String | - | - | - | Model |
| representative | varchar(100) (String) | - | - | - | SQL+Model |
| street1 | varchar(100) (String) | - | - | - | SQL+Model |
| street2 | varchar(100) (String) | - | - | - | SQL+Model |
| type_of_business | varchar(100) (String) | - | - | - | SQL+Model |
| type_of_industry | varchar(100) (String) | - | - | - | SQL+Model |
| uemail | varchar(100) (String) | - | - | - | SQL+Model |
| updated_at | timestamp (LocalDateTime) | - | - | - | SQL+Model |

