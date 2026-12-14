package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * 보조기기 급여 지급청구서 위임장
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceAuthorization {
    private Long insuranceAuthorizationId;
    private Long insuranceDocumentId;
    private String contractDt = ""; // 계약일
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    // 1 위임인
    private String form1Name = ""; // 성명
    private String form1Jumin = ""; // 주민번호
    private String form1LegalName = ""; // 법정대리인 또는 가족 : 성명
    private String form1LegalBirthDate = ""; // 법정대리인 또는 가족 : 생년월일
    private String form1LegalRelation = ""; // 법정대리인 또는 가족 : 가입자.피부양자와의 관계
    private String form1PhoneNumber = ""; // 전화번호
    private Boolean form1SmsAgree = false; // 문자메시지 수신동의
    // 2 보조기기 판매업자
    private String form2Name = ""; // 상호
    private String form2BusinessNumber = ""; // 사업자번호
    private String form2OwnerName = ""; // 사업주성명
    private String form2PhoneNumber = ""; // 연락처
    // 3 위임사항
    private String form3Remark = ""; // 위임사항
    // 4 위임기간(변수없음)
    private String writtenDate = ""; // 작성일

    // 서명
    private String signFileKey = ""; // 파일키
    private String signFileUrl = ""; // 파일 URL
    private String signFileOrgName = ""; // 원본 파일명
    private LocalDateTime signUpdatedAt; // 서명파일 수정일자

    // 완성된 계약서 파일
    private String fileKey = ""; // 완성된 계약서 파일키
    private String fileUrl = ""; // 완성된 계약서 파일 URL
    private String fileOrgName = ""; // 완성된 계약서 원본 파일명
    private LocalDateTime fileUpdatedAt; // 완성된 계약서 파일 수정일자

}
