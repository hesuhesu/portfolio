package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * 보청기 장치 급여 지급청구서 위임장
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceDeviceAuthorization {
    private Long insuranceDeviceAuthorizationId;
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
    
    /**
     * InsuranceAuthorization으로 변환
     * (위임장 jrxml 파일이 accessory 모듈과 공유되므로 타입 변환 필요)
     * @return InsuranceAuthorization 객체
     */
    public InsuranceAuthorization toInsuranceAuthorization() {
        InsuranceAuthorization auth = new InsuranceAuthorization();
        
        // 기본 필드 매핑
        auth.setInsuranceAuthorizationId(this.insuranceDeviceAuthorizationId);
        auth.setInsuranceDocumentId(this.insuranceDocumentId); // Document ID 매핑
        auth.setContractDt(this.contractDt);
        auth.setCreatedAt(this.createdAt);
        auth.setUpdatedAt(this.updatedAt);
        
        // Form1 필드
        auth.setForm1Name(this.form1Name);
        auth.setForm1Jumin(this.form1Jumin);
        auth.setForm1LegalName(this.form1LegalName);
        auth.setForm1LegalBirthDate(this.form1LegalBirthDate);
        auth.setForm1LegalRelation(this.form1LegalRelation);
        auth.setForm1PhoneNumber(this.form1PhoneNumber);
        auth.setForm1SmsAgree(this.form1SmsAgree);
        
        // Form2 필드
        auth.setForm2Name(this.form2Name);
        auth.setForm2BusinessNumber(this.form2BusinessNumber);
        auth.setForm2OwnerName(this.form2OwnerName);
        auth.setForm2PhoneNumber(this.form2PhoneNumber);
        
        // Form3 필드
        auth.setForm3Remark(this.form3Remark);
        
        // 작성일
        auth.setWrittenDate(this.writtenDate);
        
        // 서명 파일 정보
        auth.setSignFileKey(this.signFileKey);
        auth.setSignFileUrl(this.signFileUrl);
        auth.setSignFileOrgName(this.signFileOrgName);
        auth.setSignUpdatedAt(this.signUpdatedAt);
        
        // 완성된 파일 정보
        auth.setFileKey(this.fileKey);
        auth.setFileUrl(this.fileUrl);
        auth.setFileOrgName(this.fileOrgName);
        auth.setFileUpdatedAt(this.fileUpdatedAt);
        
        return auth;
    }
}