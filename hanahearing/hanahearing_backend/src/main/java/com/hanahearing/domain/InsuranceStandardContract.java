package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * 보조기기 구매 표준계약서
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceStandardContract {
    private Long insuranceStandardContractId;
    private Long insuranceDocumentId;
    private String contractDt = ""; // 계약일
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // 기기 정보
    private String rightModel = ""; // 오른쪽 귀 - 모델명
    private String rightPrice = ""; // 오른쪽 귀 - 단가
    private String rightManufacturer = ""; // 오른쪽 귀 - 제조사
    private String rightType = ""; // 오른쪽 귀 - 형태
    private String leftModel = ""; // 왼쪽 귀 - 모델명
    private String leftPrice = ""; // 왼쪽 귀 - 단가
    private String leftManufacturer = ""; // 왼쪽 귀 - 제조사
    private String leftType = ""; // 왼쪽 귀 - 형태
    private String total = ""; // 구매금액 - 계

    // 갑(수급자)
    private String form1Name = ""; // 성명
    private String form1BirthDate = ""; // 생년월일
    private String form1PhoneNumber = ""; // 연락처
    private String form1Address = ""; // 주소
    private String form1SignFileKey = ""; // 파일키
    private String form1SignFileUrl = ""; // 파일 URL
    private String form1SignFileOrgName = ""; // 원본 파일명
    private LocalDateTime form1SignUpdatedAt; // 서명파일 수정일자
    // 을(판매자)
    private String form2Name = ""; // 등록업소명
    private String form2BusinessNumber = ""; // 사업자번호
    private String form2OwnerName = ""; // 사업주성명
    private String form2PhoneNumber = ""; // 연락처
    private String form2Address = ""; // 주소
    private String form2SignFileKey = ""; // 파일키
    private String form2SignFileUrl = ""; // 파일 URL
    private String form2SignFileOrgName = ""; // 원본 파일명
    private LocalDateTime form2SignUpdatedAt; // 서명파일 수정일자
    // 병(수급자의 대리인)
    private String form3Name = ""; // 성명
    private String form3Relationship = ""; // 관계
    private String form3BirthDate = ""; // 생년월일
    private String form3PhoneNumber = ""; // 연락처
    private String form3Address = ""; // 주소
    private String form3SignFileKey = ""; // 파일키
    private String form3SignFileUrl = ""; // 파일 URL
    private String form3SignFileOrgName = ""; // 원본 파일명
    private LocalDateTime form3SignUpdatedAt; // 서명파일 수정일자

    // 완성된 계약서 파일
    private String fileKey = ""; // 완성된 계약서 파일키
    private String fileUrl = ""; // 완성된 계약서 파일 URL
    private String fileOrgName = ""; // 완성된 계약서 원본 파일명
    private LocalDateTime fileUpdatedAt; // 완성된 계약서 파일 수정일자

}
