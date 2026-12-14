package com.hanahearing.insurance.accessory.controller.res;

import com.hanahearing.insurance.dto.InsuranceDocumentDTO;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceAccessorySearchRes {

    private List<Data> list;
    private Long total;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Data {
        private Long insuranceDocumentId;
        @Schema(description = "상품 ID")
        private Long productId;
        @Schema(description = "상품명")
        private String productName;
        private Long categoryId;
        private Long saleId;
        private String productCode;
        @Schema(description = "판매일")
        private LocalDate saleDate;
        @Schema(description = "제조사 ID")
        private Long manufacturerId;
        @Schema(description = "제조사명")
        private String manufacturerName;
        @Schema(description = "고객 ID")
        private Long customerId;
        @Schema(description = "고객명")
        private String customerName;
        private String customerAlias;
        @Schema(description = "보청기 구매 표준계약서 일자(최초 출력일, print_log.created_at)")
        private String buyContractDt;
        @Schema(description = "보조기기 급여 지급청구서 일자(최초 출력일, print_log.created_at)")
        private String payContractDt;
        @Schema(description = "표준계약서 계약일(insurance_standard_contract.contract_dt, YYYY-MM-DD)")
        private String standardContractDt;

        public static InsuranceAccessorySearchRes.Data convertToAccessoryData(InsuranceDocumentDTO source) {
            InsuranceAccessorySearchRes.Data data = new InsuranceAccessorySearchRes.Data();
            data.setInsuranceDocumentId(source.getInsuranceDocumentId());
            data.setSaleId(source.getSaleId());
            data.setCustomerId(source.getCustomerId());
            data.setCustomerName(source.getCustomerName());
            data.setCustomerAlias(source.getCustomerAlias());
            data.setSaleDate(source.getSaleDate());
            
            // manufacturer 정보 매핑
            data.setManufacturerId(source.getManufacturerId());
            data.setManufacturerName(source.getManufacturerName());
            
            // product 정보 매핑
            data.setProductId(source.getProductId());
            data.setProductName(source.getProductName());
            data.setProductCode(source.getProductCode());
            data.setCategoryId(source.getCategoryId());

            data.setBuyContractDt(source.getStdContractTxt());
            data.setPayContractDt(source.getPayBillTxt());
            data.setStandardContractDt(source.getStandardContractDt());

            return data;
        }
    }
}
