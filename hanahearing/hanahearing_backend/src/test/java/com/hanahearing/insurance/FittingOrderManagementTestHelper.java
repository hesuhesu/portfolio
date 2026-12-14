package com.hanahearing.insurance;

import com.hanahearing.domain.InsuranceDocument;
import com.hanahearing.insurance.controller.req.InsuranceFaxRequest;
import com.hanahearing.domain.enums.InsuranceType;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

/**
 * 팩스 API 테스트를 위한 헬퍼 클래스 (개선된 버전)
 * 팩스 API 테스트 계획에 맞춰 다양한 테스트 시나리오 데이터를 생성
 * 
 * @deprecated 이 클래스는 FaxTestDataFactory로 대체됩니다
 * @see com.hanahearing.insurance.fax.helper.FaxTestDataFactory
 */
@Deprecated
@Component
public class FittingOrderManagementTestHelper {

    /**
     * 차수별 상태를 가진 InsuranceDocument 생성
     * 
     * @param saleDate 판매일
     * @param order1Status 1차 입금 확인 상태 (Y/N/null)
     * @param order2Status 2차 입금 확인 상태 (Y/N/null)
     * @param order3Status 3차 입금 확인 상태 (Y/N/null)
     * @param order4Status 4차 입금 확인 상태 (Y/N/null)
     */
    public static InsuranceDocument createDocumentWithOrderStatus(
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
     * 날짜 조건 테스트를 위한 Document 생성
     * 
     * @param currentOrder 현재 처리할 차수 (1-4)
     * @param daysSinceSale 판매일로부터 경과일
     * @param daysSincePrevOrder 이전 차수 제출일로부터 경과일
     */
    public static InsuranceDocument createDocumentForDateTest(
            int currentOrder,
            int daysSinceSale,
            int daysSincePrevOrder) {
        
        InsuranceDocument doc = new InsuranceDocument();
        doc.setInsuranceDocumentId(1L);
        
        LocalDate today = LocalDate.now();
        LocalDate saleDate = today.minusDays(daysSinceSale);
        
        switch(currentOrder) {
            case 1:
                // 1차 미제출 상태
                break;
                
            case 2:
                // 1차 완료, 2차 미제출
                doc.setSubmitDt1(today.minusDays(daysSincePrevOrder));
                doc.setSubmitChecked1("Y");
                break;
                
            case 3:
                // 1,2차 완료, 3차 미제출
                doc.setSubmitDt1(today.minusDays(daysSincePrevOrder + 365));
                doc.setSubmitChecked1("Y");
                doc.setSubmitDt2(today.minusDays(daysSincePrevOrder));
                doc.setSubmitChecked2("Y");
                break;
                
            case 4:
                // 1,2,3차 완료, 4차 미제출
                doc.setSubmitDt1(today.minusDays(daysSincePrevOrder + 730));
                doc.setSubmitChecked1("Y");
                doc.setSubmitDt2(today.minusDays(daysSincePrevOrder + 365));
                doc.setSubmitChecked2("Y");
                doc.setSubmitDt3(today.minusDays(daysSincePrevOrder));
                doc.setSubmitChecked3("Y");
                break;
        }
        
        return doc;
    }

    /**
     * SUITABLE_MANAGEMENT_CLAIM 파일을 포함한 팩스 요청 생성
     */
    public static InsuranceFaxRequest createRequestWithClaimFile() {
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setInsuranceDocumentId(1);
        request.setFranchiseId(1);
        request.setFileKeys(Arrays.asList(
            "suitable-management-claim-001.pdf",
            "hearing-test-001.pdf",
            "fitting-report-001.pdf"
        ));
        return request;
    }

    /**
     * SUITABLE_MANAGEMENT_CLAIM 파일이 없는 팩스 요청 생성
     */
    public static InsuranceFaxRequest createRequestWithoutClaimFile() {
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setInsuranceDocumentId(1);
        request.setFranchiseId(1);
        request.setFileKeys(Arrays.asList(
            "hearing-test-001.pdf",
            "fitting-report-001.pdf",
            "payment-receipt-001.pdf"
        ));
        return request;
    }

    /**
     * ACCESSORY 타입 팩스 요청 생성
     */
    public static InsuranceFaxRequest createAccessoryRequest() {
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setInsuranceDocumentId(1);
        request.setFranchiseId(1);
        request.setFileKeys(Arrays.asList(
            "prescription-001.pdf",
            "payment-receipt-001.pdf"
        ));
        // resendReason 필드가 InsuranceFaxRequest에 없으므로 제거
        return request;
    }

    /**
     * 빈 파일 키를 가진 요청 생성 (검증 실패용)
     */
    public static InsuranceFaxRequest createEmptyFileKeysRequest() {
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setInsuranceDocumentId(1);
        request.setFranchiseId(1);
        request.setFileKeys(Arrays.asList()); // 빈 리스트
        return request;
    }

    /**
     * 날짜 조건 검증 헬퍼 메서드
     * 
     * @param baseDate 기준 날짜
     * @param targetDate 대상 날짜
     * @return 1년 이상 경과 여부
     */
    public static boolean isOneYearPassed(LocalDate baseDate, LocalDate targetDate) {
        return !targetDate.isBefore(baseDate.plusYears(1));
    }

    /**
     * 다음 전송 가능한 차수 계산
     */
    public static int calculateNextAvailableOrder(InsuranceDocument doc) {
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
     * 제출 상태 문자열 생성 (디버깅용)
     */
    public static String getOrderStatusSummary(InsuranceDocument doc) {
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
