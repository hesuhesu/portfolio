# 씨티엘 ERD (물리 테이블)

> 생성 시각: 2026-07-01T02:41:53.606Z

> 스키마 출처: MariaDB straumann@192.168.0.6 — information_schema 실제 테이블·FK 기준입니다.

시각적 다이어그램은 **`erd.html`** 을 브라우저에서 여세요.

- **스키마 출처**: MariaDB straumann@192.168.0.6
- **물리 테이블 수**: 13
- **FK 관계 수**: 1
- **mapper 파일**: 1

## 전체 ERD

> 전체 물리 테이블·컬럼·FK 관계. 도메인별 축소 보기는 `erd.html` 탭을 참고하세요.

```mermaid
erDiagram
    board ||--o{ board_file : "board_id"
    auth_log {
        string id "PK"
        date login_date
        datetime login_time
        string uid
    }
    balance {
        string account
        datetime base_date
        string id "PK"
        string xamount_in_local_currency
    }
    banner {
        string connect_address
        string id "PK"
        string is_use
        string original_file_name
        string url
    }
    board {
        string content
        datetime created_at
        string id "PK"
        string title
        string view_count
    }
    board_file {
        string board_id "FK"
        string id "PK"
        string original_name
        string url
    }
    contract {
        string code
        string contract_amount
        date contract_date
        string id "PK"
        string kind_of_package
        string original_image_name
        string url
    }
    payment_history {
        string account
        string amount_in_local_currency
        datetime document_date
        string id "PK"
    }
    sale_history {
        datetime created_on
        string description
        string id "PK"
        string material
        string net_price
        string net_value
        string order_quantity
        string sold_to_party
    }
    sales_user {
        datetime created_at
        bigint id "PK"
        string name
        string sgrp_code
        datetime updated_at
    }
    tax {
        string base_amount
        string code
        string doc_amount
        string id "PK"
        date invoice_date
        string tax_amount
    }
    transaction_balance {
        datetime base_date
        string code
        string days_121_150_balance
        string days_151_180_balance
        string days_181_210_balance
        string days_91_120_balance
        bigint id "PK"
        string over_211_days_balance
        string total_balance
        string within_90_days
    }
    user_account {
        string auth_code
        datetime auth_code_issued_time
        datetime created_at
        bigint id "PK"
        bool is_password_initialized
        string password
        datetime password_code_issued_time
        int role
        string uid
        datetime updated_at
    }
    vendor {
        string biz_number
        string city
        string code
        string contact
        datetime created_at
        bigint id "PK"
        string manager_id
        string name
        string representative
        string street1
        string street2
        string type_of_business
        string type_of_industry
        string uemail
        datetime updated_at
    }
```

## Auth 영역 (상세)

```mermaid
erDiagram
    auth_log {
        string id "PK"
        date login_date
        datetime login_time
        string uid
    }
```

## Core 영역 (상세)

```mermaid
erDiagram
    balance {
        string account
        datetime base_date
        string id "PK"
        string xamount_in_local_currency
    }
    banner {
        string connect_address
        string id "PK"
        string is_use
        string original_file_name
        string url
    }
    board {
        string content
        datetime created_at
        string id "PK"
        string title
        string view_count
    }
    contract {
        string code
        string contract_amount
        date contract_date
        string id "PK"
        string kind_of_package
        string original_image_name
        string url
    }
    tax {
        string base_amount
        string code
        string doc_amount
        string id "PK"
        date invoice_date
        string tax_amount
    }
    vendor {
        string biz_number
        string city
        string code
        string contact
        datetime created_at
        bigint id "PK"
        string manager_id
        string name
        string representative
        string street1
        string street2
        string type_of_business
        string type_of_industry
        string uemail
        datetime updated_at
    }
```

## Board 영역 (상세)

```mermaid
erDiagram
    board_file {
        string board_id "FK"
        string id "PK"
        string original_name
        string url
    }
```

## Payment 영역 (상세)

```mermaid
erDiagram
    payment_history {
        string account
        string amount_in_local_currency
        datetime document_date
        string id "PK"
    }
```

## Sale 영역 (상세)

```mermaid
erDiagram
    sale_history {
        datetime created_on
        string description
        string id "PK"
        string material
        string net_price
        string net_value
        string order_quantity
        string sold_to_party
    }
```

## Sales 영역 (상세)

```mermaid
erDiagram
    sales_user {
        datetime created_at
        bigint id "PK"
        string name
        string sgrp_code
        datetime updated_at
    }
```

## Transaction 영역 (상세)

```mermaid
erDiagram
    transaction_balance {
        datetime base_date
        string code
        string days_121_150_balance
        string days_151_180_balance
        string days_181_210_balance
        string days_91_120_balance
        bigint id "PK"
        string over_211_days_balance
        string total_balance
        string within_90_days
    }
```

## User 영역 (상세)

```mermaid
erDiagram
    user_account {
        string auth_code
        datetime auth_code_issued_time
        datetime created_at
        bigint id "PK"
        bool is_password_initialized
        string password
        datetime password_code_issued_time
        int role
        string uid
        datetime updated_at
    }
```

## 관계 목록

| From | Column | To | To Column | 출처 |
| --- | --- | --- | --- | --- |
| board_file | board_id | board | id | FK board_file_board_FK |

## 테이블 상세

### auth_log

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| id | int(11) | - | PK |
| login_date | date | - | - |
| login_time | datetime | - | - |
| uid | varchar(100) | - | - |

### balance

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| account | varchar(100) | - | - |
| base_date | timestamp | - | - |
| id | int(11) | - | PK |
| xAmount_in_local_currency | int(11) | - | - |

### banner

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| connect_address | varchar(500) | - | - |
| id | int(11) | - | PK |
| is_use | int(1) | - | - |
| original_file_name | varchar(500) | - | - |
| url | varchar(500) | - | - |

### board

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| content | text | - | - |
| created_at | timestamp | - | - |
| id | int(11) | - | PK |
| title | varchar(100) | - | - |
| view_count | int(11) | - | - |

### board_file

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| board_id | int(11) | - | FK, → board.id |
| id | int(11) | - | PK |
| original_name | varchar(100) | - | - |
| url | varchar(500) | - | - |

### contract

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| code | varchar(100) | - | - |
| contract_amount | int(11) | - | - |
| contract_date | date | - | - |
| id | int(11) | - | PK |
| kind_of_package | int(1) | - | - |
| original_image_name | varchar(500) | - | - |
| url | varchar(500) | - | - |

### payment_history

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| account | varchar(100) | - | - |
| amount_in_local_currency | int(11) | - | - |
| document_date | timestamp | - | - |
| id | int(11) | - | PK |

### sale_history

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| created_on | timestamp | - | - |
| description | varchar(100) | - | - |
| id | int(11) | - | PK |
| material | varchar(100) | - | - |
| net_price | int(11) | - | - |
| net_value | int(11) | - | - |
| order_quantity | int(11) | - | - |
| sold_to_party | varchar(100) | - | - |

### sales_user

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| created_at | timestamp | - | - |
| id | bigint(20) | - | PK |
| name | varchar(100) | - | - |
| sgrp_code | varchar(100) | - | - |
| updated_at | timestamp | - | - |

### tax

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| base_amount | int(11) | - | - |
| code | varchar(100) | - | - |
| doc_amount | int(11) | - | - |
| id | int(11) | - | PK |
| invoice_date | date | - | - |
| tax_amount | int(11) | - | - |

### transaction_balance

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| base_date | timestamp | - | - |
| code | varchar(100) | - | - |
| days_121_150_balance | int(11) | - | - |
| days_151_180_balance | int(11) | - | - |
| days_181_210_balance | int(11) | - | - |
| days_91_120_balance | int(11) | - | - |
| id | bigint(20) | - | PK |
| over_211_days_balance | int(11) | - | - |
| total_balance | int(11) | - | - |
| within_90_days | int(11) | - | - |

### user_account

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| auth_code | varchar(4) | - | - |
| auth_code_issued_time | datetime | - | - |
| created_at | timestamp | - | - |
| id | bigint(20) | - | PK |
| is_password_initialized | int(1) | - | - |
| password | varchar(500) | - | - |
| password_code_issued_time | datetime | - | - |
| role | int(11) | - | - |
| uid | varchar(100) | - | - |
| updated_at | timestamp | - | - |

### vendor

- mapper: mariadb:information_schema

| 컬럼 | 타입 | 설명 | 비고 |
| --- | --- | --- | --- |
| biz_number | varchar(100) | - | - |
| city | varchar(100) | - | - |
| code | varchar(100) | - | - |
| contact | varchar(100) | - | - |
| created_at | timestamp | - | - |
| id | bigint(20) | - | PK |
| manager_id | varchar(100) | - | - |
| name | varchar(100) | - | - |
| representative | varchar(100) | - | - |
| street1 | varchar(100) | - | - |
| street2 | varchar(100) | - | - |
| type_of_business | varchar(100) | - | - |
| type_of_industry | varchar(100) | - | - |
| uemail | varchar(100) | - | - |
| updated_at | timestamp | - | - |

