package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


/**
 * 적합관리급여청구서 Base Entity
 * PK만 제외됨
 */

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceSuitableManagementClaimBase {

    @Schema(description = "보험 문서 ID")
    private Long insuranceDocumentId;

    @Schema(description = "위임/본인청구 구분 (D: 위임, M: 본인청구)")
    private String delegate = "D";

    // 1. 급여를 받은 사람 (form1)
    @Schema(description = "급여 수급자 성명")
    private String form1Name = "";

    @Schema(description = "급여 수급자 주민번호")
    private String form1Jumin = "";

    @Schema(description = "급여 수급자 전화번호")
    private String form1Phone = "";

    // 2. 보청기 정보 (form2)
    @Schema(description = "보청기 모델명")
    private String form2Model = "";

    @Schema(description = "제조번호")
    private String form2Jejo = "";

    @Schema(description = "R/L 구분")
    private String form2RL = "";

    @Schema(description = "제조회사")
    private String form2Comp = "";

    @Schema(description = "회사 사업자번호")
    private String form2CorpNo = "";

    @Schema(description = "구입일자")
    private String form2BuyDt = "";

    // 3. 적합관리 제공업소 (form3)
    @Schema(description = "업소명")
    private String form3Name = "";

    @Schema(description = "사업자번호")
    private String form3CorpNo = "";

    @Schema(description = "대표자명")
    private String form3Ceo = "";

    @Schema(description = "주소")
    private String form3Addr = "";

    @Schema(description = "전화번호")
    private String form3Phone = "";

    // 4. 적합관리 차수 (form4)
    @Schema(description = "적합관리 차수")
    private String form4Chasu = "";

    // 5. 적합관리 업소 변경 (form5)
    @Schema(description = "변경 여부")
    private String form5Change = "";

    @Schema(description = "옵션")
    private String form5Option = "";

    // 6. 적합관리일자 (form6)
    @Schema(description = "1차 관리일자")
    private String form6Dt1 = "";

    @Schema(description = "2차 관리일자")
    private String form6Dt2 = "";

    @Schema(description = "3차 관리일자")
    private String form6Dt3 = "";

    @Schema(description = "4차 관리일자")
    private String form6Dt4 = "";

    // 7. 적합관리 서비스 내용 (form7)
    @Schema(description = "1번 서비스 내용")
    private String form7Text1 = "";

    @Schema(description = "2번 서비스 내용")
    private String form7Text2 = "";

    @Schema(description = "3번 서비스 내용")
    private String form7Text3 = "";

    @Schema(description = "4번 서비스 내용")
    private String form7Text4 = "";

    @Schema(description = "1번 서비스 O/X")
    private String form7OX1 = "";

    @Schema(description = "2번 서비스 O/X")
    private String form7OX2 = "";

    @Schema(description = "3번 서비스 O/X")
    private String form7OX3 = "";

    @Schema(description = "4번 서비스 O/X")
    private String form7OX4 = "";

    @Schema(description = "1번 서비스 담당자")
    private String form7Name1 = "";

    @Schema(description = "2번 서비스 담당자")
    private String form7Name2 = "";

    @Schema(description = "3번 서비스 담당자")
    private String form7Name3 = "";

    @Schema(description = "4번 서비스 담당자")
    private String form7Name4 = "";

    @Schema(description = "총 담당자")
    private String form7Name = "";

    // 8. 서비스 금액 (form8)
    @Schema(description = "서비스 금액")
    private String form8Price = "";

    // 9. 본인부담액 (form9)
    @Schema(description = "본인부담액")
    private String form9MySpend = "";

    // 10. 청구금액 (form10)
    @Schema(description = "청구금액")
    private String form10Charge = "";

    // 11. 수령계좌 (form11)
    @Schema(description = "계좌 옵션")
    private String form11Option = "";

    @Schema(description = "은행명")
    private String form11Bank = "";

    @Schema(description = "계좌번호")
    private String form11Account = "";

    @Schema(description = "예금주명")
    private String form11AccountName = "";

    @Schema(description = "예금주 주민번호/사업자번호")
    private String form11JuminCorpNo = "";

    // 12. 청구인 (form12)
    @Schema(description = "청구인명")
    private String form12Name = "";

    @Schema(description = "주민번호")
    private String form12Jumin = "";

    @Schema(description = "관계")
    private String form12Relation = "";

    @Schema(description = "전화번호")
    private String form12Phone = "";

    @Schema(description = "대표자명")
    private String form12Ceo = "";

    // 문서 작성일 및 서명
    @Schema(description = "작성년도")
    private String dateyyyy = "";

    @Schema(description = "작성월")
    private String datemm = "";

    @Schema(description = "작성일")
    private String datedd = "";

    @Schema(description = "서명자명")
    private String signName = "";

    @Schema(description = "완성문서 파일 키")
    private String fileKey = "";

    @Schema(description = "완성문서 파일 URL")
    private String fileUrl = "";

    @Schema(description = "완성문서 파일 원본명")
    private String fileOrgName = "";

    @Schema(description = "완성문서 업데이트 일시")
    private LocalDateTime fileUpdatedAt;

    // 서명
    @Schema(description = "서명 파일 키")
    private String signFileKey1 = "";

    @Schema(description = "서명 파일 URL")
    private String signFileUrl1 = "";

    @Schema(description = "서명 파일 원본명")
    private String signFileOrgName1 = "";

    @Schema(description = "서명 업데이트 일시")
    private LocalDateTime signUpdatedAt1;

    @Schema(description = "청구인 서명 파일 키 (Jasper sign2)")
    private String signFileKey2 = "";

    @Schema(description = "청구인 서명 파일 URL")
    private String signFileUrl2 = "";

    @Schema(description = "청구인 서명 파일 원본명")
    private String signFileOrgName2 = "";

    @Schema(description = "위임 모드 청구인 서명 파일 키 (M→D 전환 시 사용)")
    private String delegateSignFileKey2 = "";

    @Schema(description = "위임 모드 청구인 서명 파일 URL")
    private String delegateSignFileUrl2 = "";

    @Schema(description = "청구인 서명 업데이트 일시")
    private LocalDateTime signUpdatedAt2;

    @Schema(description = "적합관리 제공 업소 대표자 서명 파일 키 (Jasper sign3)")
    private String signFileKey3 = "";

    @Schema(description = "적합관리 제공 업소 대표자 서명 파일 URL")
    private String signFileUrl3 = "";

    @Schema(description = "적합관리 제공 업소 대표자 서명 파일 원본명")
    private String signFileOrgName3 = "";

    @Schema(description = "서명 업데이트 일시")
    private LocalDateTime signUpdatedAt3;

    @Schema(description = "생성 일자")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일자")
    private LocalDateTime updatedAt;
}
