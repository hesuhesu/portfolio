package com.hanahearing.insurance.fax.helper;

import com.hanahearing.domain.InsuranceDocument;
import com.hanahearing.insurance.controller.req.InsuranceFaxRequest;
import com.hanahearing.domain.enums.InsuranceType;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Arrays;

/**
 * 팩스 API 테스트를 위한 데이터 팩토리
 * 다양한 테스트 시나리오에 필요한 테스트 데이터를 생성
 */
@Component
public class FaxTestDataFactory {

    /**
     * 차수별 상태를 가진 InsuranceDocument 생성
     * 
     * @param saleDate 판매일
     * @param order1Status 1차 입금 확인 상태 (Y/N/null)
     * @param order2Status 2차 입금 확인 상태 (Y/N/null)
     * @param order3Status 3차 입금 확인 상태 (Y/N/null)
     * @param order4Status 4차 입금 확인 상태 (Y/N/null)
     */
    public InsuranceDocument createDocumentWithStatus(
            LocalDate saleDate,
            String order1Status,
            String order2Status,
            String order3Status,
            String order4Status) {
        
        InsuranceDocument doc = new InsuranceDocument();
        doc.setInsuranceDocumentId(1L);
        doc.setFranchiseId(1L);
        doc.setSaleId(100L);
        doc.setCustomerId(1000L);
        
        // 1차 상태 설정
        if (order1Status != null) {
            doc.setSubmitDt1(LocalDate.now().minusYears(2)); // 2년 전 제출
            doc.setSubmitChecked1(order1Status);
        }
        
        // 2차 상태 설정
        if (order2Status != null) {
            doc.setSubmitDt2(LocalDate.now().minusYears(1).minusMonths(6)); // 1.5년 전 제출
            doc.setSubmitChecked2(order2Status);
        }
        
        // 3차 상태 설정
        if (order3Status != null) {
            doc.setSubmitDt3(LocalDate.now().minusMonths(13)); // 13개월 전 제출
            doc.setSubmitChecked3(order3Status);
        }
        
        // 4차 상태 설정
        if (order4Status != null) {
            doc.setSubmitDt4(LocalDate.now().minusMonths(6)); // 6개월 전 제출
            doc.setSubmitChecked4(order4Status);
        }
        
        return doc;
    }

    /**
     * SUITABLE_MANAGEMENT_CLAIM 파일을 포함한 팩스 요청 생성
     */
    public InsuranceFaxRequest createRequestWithFileType(String fileType) {
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        
        if ("SUITABLE_MANAGEMENT_CLAIM".equals(fileType)) {
            request.setFileKeys(Arrays.asList("suitable-management-claim-001.pdf"));
        } else {
            request.setFileKeys(Arrays.asList("hearing-test-001.pdf", "fitting-report-001.pdf"));
        }
        
        return request;
    }

    /**
     * ACCESSORY 타입 팩스 요청 생성
     */
    public InsuranceFaxRequest createAccessoryRequest() {
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList(
            "prescription-001.pdf",
            "payment-receipt-001.pdf"
        ));
        return request;
    }

    /**
     * ACCESSORY 타입 재전송 요청 생성
     */
    public InsuranceFaxRequest createAccessoryResendRequest() {
        InsuranceFaxRequest request = createAccessoryRequest();
        return request;
    }

    /**
     * DEVICE 타입 팩스 요청 생성 - SUITABLE_MANAGEMENT_CLAIM 파일 포함
     */
    public InsuranceFaxRequest createDeviceRequestWithClaim() {
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList(
            "suitable-management-claim-001.pdf",
            "hearing-test-001.pdf",
            "fitting-report-001.pdf"
        ));
        return request;
    }

    /**
     * DEVICE 타입 팩스 요청 생성 - SUITABLE_MANAGEMENT_CLAIM 파일 없음
     */
    public InsuranceFaxRequest createDeviceRequestWithoutClaim() {
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList(
            "hearing-test-001.pdf",
            "fitting-report-001.pdf",
            "payment-receipt-001.pdf"
        ));
        return request;
    }

    /**
     * 빈 파일 키를 가진 요청 생성 (검증 실패용)
     */
    public InsuranceFaxRequest createEmptyFileKeysRequest() {
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList()); // 빈 리스트
        return request;
    }

    /**
     * 1차 미제출 상태 Document 생성 (판매일 기준)
     * @param monthsFromSale 판매일로부터 경과 개월 수
     */
    public InsuranceDocument createFirstOrderDocument(int monthsFromSale) {
        InsuranceDocument doc = new InsuranceDocument();
        doc.setInsuranceDocumentId(1L);
        doc.setFranchiseId(1L);
        doc.setSaleId(100L);
        doc.setCustomerId(1000L);
        
        // 1차 미제출 상태
        doc.setSubmitDt1(null);
        doc.setSubmitChecked1(null);
        
        return doc;
    }

    /**
     * 2차 미제출 상태 Document 생성 (1차 완료)
     * @param monthsFromFirstSubmit 1차 제출일로부터 경과 개월 수
     */
    public InsuranceDocument createSecondOrderDocument(int monthsFromFirstSubmit) {
        InsuranceDocument doc = new InsuranceDocument();
        doc.setInsuranceDocumentId(1L);
        doc.setFranchiseId(1L);
        doc.setSaleId(100L);
        doc.setCustomerId(1000L);
        
        // 1차 완료
        doc.setSubmitDt1(LocalDate.now().minusMonths(monthsFromFirstSubmit));
        doc.setSubmitChecked1("Y");
        
        // 2차 미제출
        doc.setSubmitDt2(null);
        doc.setSubmitChecked2(null);
        
        return doc;
    }

    /**
     * 3차 미제출 상태 Document 생성 (1,2차 완료)
     * @param monthsFromSecondSubmit 2차 제출일로부터 경과 개월 수
     */
    public InsuranceDocument createThirdOrderDocument(int monthsFromSecondSubmit) {
        InsuranceDocument doc = new InsuranceDocument();
        doc.setInsuranceDocumentId(1L);
        doc.setFranchiseId(1L);
        doc.setSaleId(100L);
        doc.setCustomerId(1000L);
        
        // 1차 완료
        doc.setSubmitDt1(LocalDate.now().minusMonths(monthsFromSecondSubmit + 12));
        doc.setSubmitChecked1("Y");
        
        // 2차 완료
        doc.setSubmitDt2(LocalDate.now().minusMonths(monthsFromSecondSubmit));
        doc.setSubmitChecked2("Y");
        
        // 3차 미제출
        doc.setSubmitDt3(null);
        doc.setSubmitChecked3(null);
        
        return doc;
    }

    /**
     * 4차 미제출 상태 Document 생성 (1,2,3차 완료)
     * @param monthsFromThirdSubmit 3차 제출일로부터 경과 개월 수
     */
    public InsuranceDocument createFourthOrderDocument(int monthsFromThirdSubmit) {
        InsuranceDocument doc = new InsuranceDocument();
        doc.setInsuranceDocumentId(1L);
        doc.setFranchiseId(1L);
        doc.setSaleId(100L);
        doc.setCustomerId(1000L);
        
        // 1차 완료
        doc.setSubmitDt1(LocalDate.now().minusMonths(monthsFromThirdSubmit + 24));
        doc.setSubmitChecked1("Y");
        
        // 2차 완료
        doc.setSubmitDt2(LocalDate.now().minusMonths(monthsFromThirdSubmit + 12));
        doc.setSubmitChecked2("Y");
        
        // 3차 완료
        doc.setSubmitDt3(LocalDate.now().minusMonths(monthsFromThirdSubmit));
        doc.setSubmitChecked3("Y");
        
        // 4차 미제출
        doc.setSubmitDt4(null);
        doc.setSubmitChecked4(null);
        
        return doc;
    }

    /**
     * 모든 차수 완료 상태 Document 생성
     */
    public InsuranceDocument createAllCompletedDocument() {
        InsuranceDocument doc = new InsuranceDocument();
        doc.setInsuranceDocumentId(1L);
        doc.setFranchiseId(1L);
        doc.setSaleId(100L);
        doc.setCustomerId(1000L);
        
        // 모든 차수 완료
        doc.setSubmitDt1(LocalDate.now().minusMonths(36));
        doc.setSubmitChecked1("Y");
        doc.setSubmitDt2(LocalDate.now().minusMonths(24));
        doc.setSubmitChecked2("Y");
        doc.setSubmitDt3(LocalDate.now().minusMonths(12));
        doc.setSubmitChecked3("Y");
        doc.setSubmitDt4(LocalDate.now().minusMonths(1));
        doc.setSubmitChecked4("Y");
        
        return doc;
    }

    /**
     * submitChecked='N' 상태 Document 생성 (중복 전송 허용 테스트용)
     * @param order 차수 (1-4)
     */
    public InsuranceDocument createPendingDocument(int order) {
        InsuranceDocument doc = new InsuranceDocument();
        doc.setInsuranceDocumentId(1L);
        doc.setFranchiseId(1L);
        doc.setSaleId(100L);
        doc.setCustomerId(1000L);
        
        switch(order) {
            case 1:
                doc.setSubmitDt1(LocalDate.of(2024, 1, 1));
                doc.setSubmitChecked1("N"); // 미확인
                break;
            case 2:
                doc.setSubmitDt1(LocalDate.of(2023, 1, 1));
                doc.setSubmitChecked1("Y");
                doc.setSubmitDt2(LocalDate.of(2024, 1, 1));
                doc.setSubmitChecked2("N"); // 미확인
                break;
            case 3:
                doc.setSubmitDt1(LocalDate.of(2022, 1, 1));
                doc.setSubmitChecked1("Y");
                doc.setSubmitDt2(LocalDate.of(2023, 1, 1));
                doc.setSubmitChecked2("Y");
                doc.setSubmitDt3(LocalDate.of(2024, 1, 1));
                doc.setSubmitChecked3("N"); // 미확인
                break;
            case 4:
                doc.setSubmitDt1(LocalDate.of(2021, 1, 1));
                doc.setSubmitChecked1("Y");
                doc.setSubmitDt2(LocalDate.of(2022, 1, 1));
                doc.setSubmitChecked2("Y");
                doc.setSubmitDt3(LocalDate.of(2023, 1, 1));
                doc.setSubmitChecked3("Y");
                doc.setSubmitDt4(LocalDate.of(2024, 1, 1));
                doc.setSubmitChecked4("N"); // 미확인
                break;
        }
        
        return doc;
    }

    /**
     * 유효한 JWT 토큰 생성 (테스트용)
     */
    public String createValidJwtToken() {
        // 실제 구현에서는 테스트용 토큰 생성 로직
        return "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test.token";
    }

    /**
     * 특정 가맹점용 JWT 토큰 생성 (테스트용)
     */
    public String createTokenForFranchise(int franchiseId) {
        // 실제 구현에서는 특정 가맹점용 테스트 토큰 생성 로직
        return "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.franchise" + franchiseId + ".token";
    }

    /**
     * 날짜 조건 검증 헬퍼 메서드
     * @param baseDate 기준 날짜
     * @param targetDate 대상 날짜
     * @return 1년 이상 경과 여부
     */
    public boolean isOneYearPassed(LocalDate baseDate, LocalDate targetDate) {
        return !targetDate.isBefore(baseDate.plusYears(1));
    }

    /**
     * 다음 전송 가능한 차수 계산
     */
    public int calculateNextAvailableOrder(InsuranceDocument doc) {
        if (doc.getSubmitDt4() != null && "Y".equals(doc.getSubmitChecked4())) {
            return -1; // 모두 완료
        }
        if (doc.getSubmitDt3() != null && "Y".equals(doc.getSubmitChecked3())) {
            return 4;
        }
        if (doc.getSubmitDt2() != null && "Y".equals(doc.getSubmitChecked2())) {
            return 3;
        }
        if (doc.getSubmitDt1() != null && "Y".equals(doc.getSubmitChecked1())) {
            return 2;
        }
        return 1;
    }

    /**
     * 파일 키에 SUITABLE_MANAGEMENT_CLAIM 포함 여부 확인
     */
    public boolean containsSuitableManagementClaim(InsuranceFaxRequest request) {
        return request.getFileKeys().stream()
                .anyMatch(fileKey -> fileKey.toLowerCase().contains("suitable-management-claim"));
    }

    /**
     * 제출 상태 문자열 생성 (디버깅용)
     */
    public String getOrderStatusSummary(InsuranceDocument doc) {
        StringBuilder sb = new StringBuilder("적합차수 상태: ");
        
        sb.append("1차[");
        if (doc.getSubmitDt1() != null) {
            sb.append(doc.getSubmitDt1()).append("/").append(doc.getSubmitChecked1());
        } else {
            sb.append("미제출");
        }
        sb.append("] ");
        
        sb.append("2차[");
        if (doc.getSubmitDt2() != null) {
            sb.append(doc.getSubmitDt2()).append("/").append(doc.getSubmitChecked2());
        } else {
            sb.append("미제출");
        }
        sb.append("] ");
        
        sb.append("3차[");
        if (doc.getSubmitDt3() != null) {
            sb.append(doc.getSubmitDt3()).append("/").append(doc.getSubmitChecked3());
        } else {
            sb.append("미제출");
        }
        sb.append("] ");
        
        sb.append("4차[");
        if (doc.getSubmitDt4() != null) {
            sb.append(doc.getSubmitDt4()).append("/").append(doc.getSubmitChecked4());
        } else {
            sb.append("미제출");
        }
        sb.append("]");
        
        return sb.toString();
    }
}