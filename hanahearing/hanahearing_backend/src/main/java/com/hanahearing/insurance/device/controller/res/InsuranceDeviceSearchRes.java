package com.hanahearing.insurance.device.controller.res;

import com.hanahearing.insurance.dto.InsuranceDocumentDTO;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceDeviceSearchRes {

    private List<Data> list;
    private Long total;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Data {
        @Schema(description = "보험 보청기 장치 청구 ID")
        private Long insuranceDocumentId;

        @Schema(description = "판매 ID")
        private Long saleId;

        @Schema(description = "상품명")
        private String productName;

        @Schema(description = "제조사명")
        private String manufacturerName;

        @Schema(description = "고객명")
        private String customerName;
        private String customerAlias;

        @Schema(description = "판매일")
        private LocalDate saleDate;

        @Schema(description = "센터명")
        private String franchiseName;

        @Schema(description = "1차 적합차수 신청 상태 - 조건미달|작성가능|yyyy-MM-dd")
        private String txt1;

        @Schema(description = "2차 적합차수 신청 상태 - 조건미달|작성가능|yyyy-MM-dd")
        private String txt2;

        @Schema(description = "3차 적합차수 신청 상태 - 조건미달|작성가능|yyyy-MM-dd")
        private String txt3;

        @Schema(description = "4차 적합차수 신청 상태 - 조건미달|작성가능|yyyy-MM-dd")
        private String txt4;

        public static InsuranceDeviceSearchRes.Data convertToDeviceData(InsuranceDocumentDTO source) {
            InsuranceDeviceSearchRes.Data data = new InsuranceDeviceSearchRes.Data();
            data.setInsuranceDocumentId(source.getInsuranceDocumentId());
            data.setSaleId(source.getSaleId());
            data.setCustomerName(source.getCustomerName());
            data.setCustomerAlias(source.getCustomerAlias());
            data.setSaleDate(source.getSaleDate());
            data.setFranchiseName(source.getCenterName());

            // txt1-txt4 필드 계산 및 매핑
            LocalDate today = LocalDate.now();
            data.setTxt1(calculateTxtStatus(1, source.getSubmitDt1(), source.getSubmitChecked1(),
                    null, null, source.getSaleDate(), today));
            data.setTxt2(calculateTxtStatus(2, source.getSubmitDt2(), source.getSubmitChecked2(),
                    source.getSubmitDt1(), source.getSubmitChecked1(), source.getSaleDate(), today));
            data.setTxt3(calculateTxtStatus(3, source.getSubmitDt3(), source.getSubmitChecked3(),
                    source.getSubmitDt2(), source.getSubmitChecked2(), source.getSaleDate(), today));
            data.setTxt4(calculateTxtStatus(4, source.getSubmitDt4(), source.getSubmitChecked4(),
                    source.getSubmitDt3(), source.getSubmitChecked3(), source.getSaleDate(), today));

            // manufacturer와 product 정보 매핑
            data.setManufacturerName(source.getManufacturerName());
            data.setProductName(source.getProductName());

            return data;
        }

        /**
         * 적합차수 신청 상태 계산
         * - 1차: 판매일로부터 1년 후 작성 가능
         * - 2차~4차: 판매일로부터 각각 2년, 3년, 4년 후 작성 가능 (이전 차수 제출 여부와 무관)
         * - 모든 차수는 내구연한(판매일로부터 5년) 내에서만 가능
         */
        private static String calculateTxtStatus(int orderNum, LocalDate submitDt, String submitChecked,
                                          LocalDate prevSubmitDt, String prevSubmitChecked,
                                          LocalDate saleDate, LocalDate today) {
            // 판매일이 없으면 모두 조건미달
            if (saleDate == null) {
                return "조건미달";
            }
            
            // 내구연한 (판매일로부터 5년)
            LocalDate durabilityEndDate = saleDate.plusYears(5);
            
            // 이미 제출된 경우
            if (submitDt != null) {
                if ("Y".equals(submitChecked)) {
                    // 제출 및 입금 확인 완료
                    return submitDt.format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
                } else {
                    // 제출했지만 입금 미확인 - 아직 작성가능 상태
                    return "작성가능";
                }
            }
            
            // 차수별 신청 가능 시작일 계산 (판매일로부터 계산)
            // 모든 차수는 판매일로부터 계산, 이전 차수 제출 여부와 무관
            // 1차: 판매일로부터 1년 후
            // 2차: 판매일로부터 2년 후  
            // 3차: 판매일로부터 3년 후
            // 4차: 판매일로부터 4년 후
            LocalDate eligibleStartDate = saleDate.plusYears(orderNum);
            
            // 신청 가능 기간 체크
            if (today.isBefore(eligibleStartDate)) {
                return "조건미달"; // 아직 신청 기간 전
            }
            
            if (today.isAfter(durabilityEndDate)) {
                return "조건미달"; // 내구연한 초과
            }
            
            // 신청 가능
            return "작성가능";
        }
    }
}