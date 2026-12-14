package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * 의료보험 : 보조기기 급여지급청구서 테이블
 */

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsurancePaymentClaim {
    @Schema(description = "ID")
    private Long insurancePaymentClaimId;

    @Schema(description = "보험 보조기기 청구 ID")
    private Long insuranceDocumentId;

    @Schema(description = "생성 일자")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일자")
    private LocalDateTime updatedAt;

    private InsurancePaymentClaimType type = InsurancePaymentClaimType.GENERAL; // 기본 : 일반

    // 1 급여를 받을 사람
    private String form1Name = ""; // 성명
    private String form1Jumin = ""; // 주민번호
    private String form1Tel = ""; // 전화번호
    private String form1Phone = ""; // 휴대전화번호
    private String form1Disable = ""; // 장애명
    private String form1DisableDegree = ""; // 장애정도
    // 2 보조기기(제품정보)
    private String form2Name = ""; // 명칭
    private String form2BuyDt = ""; // 구입일
    private String form2Model = ""; // 모델명
    private String form2Company = ""; // 제조(수입)업소명
    private String form2MadeDt = ""; // 제조일
    private String form2Serial = ""; // 제품제조번호
    private String form2Code = ""; // 표준코드
    // 3 급여를 받을 사람 외 청구인
    private String form3Name = ""; // 가족 : 성명
    private String form3Jumin = ""; // 가족 : 주민번호
    private String form3Relation = ""; // 가족 : 급여를 받을 사람과의 관계
    private String form3Tel = ""; // 가족 : 연락처(자택)
    private String form3Phone = ""; // 가족 : 연락처(휴대전화)
    private String form3CompanyName = ""; // 판매업자 : 상호
    private String form3CompanyNumber = ""; // 판매업자 : 사업자번호
    private String form3Representative = ""; // 판매업자 : 대표자
    private String form3CompanyTel = ""; // 판매업자 : 연락처(업소)
    private String form3CompanyPhone = ""; // 판매업자 : 연락처(휴대전화)
    // 4 구입처
    private String form4Name = ""; // 상호
    private String form4Representative = ""; // 대표자
    private String form4Number = ""; // 사업자번호
    private String form4Tel = ""; // 전화번호
    private String form4Address = ""; // 주소
    // 5 기준액 (4줄)
    private String form5Standard1 = "";
    private String form5Standard2 = "";
    private String form5Standard3 = "";
    private String form5Standard4 = "";
    
    // 6 고시금액 (4줄)
    private String form6Notice1 = "";
    private String form6Notice2 = "";
    private String form6Notice3 = "";
    private String form6Notice4 = "";
    
    // 7 실구입금액 (4줄)
    private String form7Amount1 = "";
    private String form7Amount2 = "";
    private String form7Amount3 = "";
    private String form7Amount4 = "";
    
    // 8 본인부담액 (4줄)
    private String form8Amount1 = "";
    private String form8Amount2 = "";
    private String form8Amount3 = "";
    private String form8Amount4 = "";
    
    // 9 청구금액 (4줄)
    private String form9Amount1 = "";
    private String form9Amount2 = "";
    private String form9Amount3 = "";
    private String form9Amount4 = "";
    // 10 수령계좌
    private AccountType form10AccountType;
    private String form10Bank = ""; // 금융기관명
    private String form10Account = ""; // 계좌번호
    private String form10Owner = ""; // 예금주
    private String form10Number = ""; // 주민번호 또는 사업자번호
    // 11 청구인
    private String form11Name = ""; // 이름
    private String form11Jumin = ""; // 주민번호
    private String form11Relation = ""; // 급여를 받은 사람과의 관계
    private String form11Phone = ""; // 휴대전화번호
    private String form11Date = ""; // 작성일
    private String writtenYear = ""; // 작성 연도
    private String writtenMonth = ""; // 작성 월
    private String writtenDay = ""; // 작성 일

    private String form11SignFileKey = ""; // 파일키
    private String form11SignFileUrl = ""; // 파일 URL
    private String form11SignFileOrgName = ""; // 원본 파일명
    private LocalDateTime form11SignUpdatedAt; // 서명파일 수정일시

    private String signFileKey = ""; // 파일키
    private String signFileUrl = ""; // 파일 URL
    private String signFileOrgName = ""; // 원본 파일명
    private LocalDateTime signUpdatedAt; // 서명파일 수정일시

    // 서명 포함한 문서
    private String fileKey = ""; // 완성된 청구서 파일키
    private String fileUrl = ""; // 완성된 청구서 파일 URL
    private String fileOrgName = ""; // 완성된 청구서 원본 파일명
    private LocalDateTime fileUpdatedAt; // 완성된 청구서 파일 수정일시

    public enum InsurancePaymentClaimType {
        GENERAL, BENEFIT_RECIPIENT, LOW_INCOME // 일반, 수급자, 차상위
    }

    public enum AccountType {
        SUBSCRIBER, // 가입자 또는 피부양자 계좌
        SELLER, // 보조기기 판매업자 계좌
        BENEFICIARY // 급여를 받을 사람 본인의 요양비등 수급계좌(압류방지 계좌)
    }
}
