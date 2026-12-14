package com.hanahearing.insurance.device.controller.res;

import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.domain.BankCode;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.InsuranceDeviceAuthorization;
import com.hanahearing.domain.InsuranceSuitableManagementClaim;
import com.hanahearing.domain.InsuranceSuitableManagementClaimFourth;
import com.hanahearing.domain.InsuranceSuitableManagementClaimSecond;
import com.hanahearing.domain.InsuranceSuitableManagementClaimThird;
import com.hanahearing.insurance.device.dto.InsuranceDeviceDetailDTO;
import com.hanahearing.product.dto.response.ProductDetailResponse;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceDeviceDetailRes {

    @Schema(description = "보험 보청기 장치 청구 ID")
    private Long insuranceDocumentId;

    @Schema(description = "판매 ID")
    private Long saleId;

    @Schema(description = "고객 ID")
    private Long customerId;
    private String customerName;
    private String customerAlias;

    @Schema(description = "상품 ID")
    private Long productId;
    private String productName;

    @Schema(description = "가맹점 ID")
    private Integer franchiseId;

    @Schema(description = "적합관리급여청구서 1차")
    private InsuranceSuitableManagementClaim suitableManagementClaim;

    @Schema(description = "적합관리급여청구서 2차")
    private InsuranceSuitableManagementClaimSecond suitableManagementClaimSecond;

    @Schema(description = "적합관리급여청구서 3차")
    private InsuranceSuitableManagementClaimThird suitableManagementClaimThird;

    @Schema(description = "적합관리급여청구서 4차")
    private InsuranceSuitableManagementClaimFourth suitableManagementClaimFourth;
    
    // 파일 정보 필드들
    @Schema(description = "청력검사지")
    private FileInfo hearingTestFile;
    
    @Schema(description = "피팅리포트")
    private FileInfo fittingReportFile;
    
    @Schema(description = "자부담영수증")
    private FileInfo paymentReceiptFile;
    
    @Schema(description = "세금계산서")
    private FileInfo taxInvoiceFile;
    
    @Schema(description = "적합관리급여청구서 1차 파일")
    private FileInfo suitableManagementClaimFile;

    @Schema(description = "적합관리급여청구서 2차 파일")
    private FileInfo suitableManagementClaimSecondFile;

    @Schema(description = "적합관리급여청구서 3차 파일")
    private FileInfo suitableManagementClaimThirdFile;

    @Schema(description = "적합관리급여청구서 4차 파일")
    private FileInfo suitableManagementClaimFourthFile;
    
    @Schema(description = "위임장")
    private FileInfo authorizationFile;
    
    @Schema(description = "신분증")
    private FileInfo identificationFile;

    @Schema(description = "청력검사지(다건)")
    private List<FileInfo> hearingTestFiles;

    @Schema(description = "피팅리포트(다건)")
    private List<FileInfo> fittingReportFiles;

    @Schema(description = "자부담영수증(다건)")
    private List<FileInfo> paymentReceiptFiles;

    @Schema(description = "세금계산서(다건)")
    private List<FileInfo> taxInvoiceFiles;

    @Schema(description = "신분증(다건)")
    private List<FileInfo> identificationFiles;

    @Schema(description = "기타서류(다건)")
    private List<FileInfo> otherDocumentsFiles;
    
    @Schema(description = "위임장 정보")
    private InsuranceDeviceAuthorization authorization;

    @Schema(description = "생성 일자")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일자")
    private LocalDateTime updatedAt;
    
    /**
     * 파일 정보를 담는 내부 클래스
     */
    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class FileInfo {
        @Schema(description = "파일 ID")
        private Long insuranceDeviceFileId;
        
        @Schema(description = "파일 키")
        private String fileKey;
        
        @Schema(description = "파일 URL")
        private String fileUrl;
        
        @Schema(description = "원본 파일명")
        private String fileOrgName;
        
        @Schema(description = "생성 일자")
        private LocalDateTime createdAt;
        
        @Schema(description = "수정 일자")
        private LocalDateTime updatedAt;
    }

    public static InsuranceDeviceDetailRes fromDto(InsuranceDeviceDetailDTO dto){
        InsuranceDeviceDetailRes res = new InsuranceDeviceDetailRes();
        res.insuranceDocumentId = dto.getInsuranceDocumentId();
        res.saleId = dto.getSaleId();
        res.customerId = dto.getCustomerId();
        res.customerName = dto.getCustomerName();
        res.customerAlias = dto.getCustomerAlias();
        res.productId = dto.getProductId();
        res.productName = dto.getProductName();
        res.franchiseId = dto.getFranchiseId();
        res.suitableManagementClaim = dto.getSuitableManagementClaim();
        res.suitableManagementClaimSecond = dto.getSuitableManagementClaimSecond();
        res.suitableManagementClaimThird = dto.getSuitableManagementClaimThird();
        res.suitableManagementClaimFourth = dto.getSuitableManagementClaimFourth();

        // 파일 정보 매핑 (null-safe)
        if (dto.getHearingTestFile() != null) {
            res.hearingTestFile = FileInfo.builder()
                    .insuranceDeviceFileId(dto.getHearingTestFile().getInsuranceDeviceFileId())
                    .fileKey(dto.getHearingTestFile().getFileKey())
                    .fileUrl(dto.getHearingTestFile().getFileUrl())
                    .fileOrgName(dto.getHearingTestFile().getFileOrgName())
                    .createdAt(dto.getHearingTestFile().getCreatedAt())
                    .updatedAt(dto.getHearingTestFile().getUpdatedAt())
                    .build();
        } else {
            res.hearingTestFile = null;
        }

        if (dto.getFittingReportFile() != null) {
            res.fittingReportFile = FileInfo.builder()
                    .insuranceDeviceFileId(dto.getFittingReportFile().getInsuranceDeviceFileId())
                    .fileKey(dto.getFittingReportFile().getFileKey())
                    .fileUrl(dto.getFittingReportFile().getFileUrl())
                    .fileOrgName(dto.getFittingReportFile().getFileOrgName())
                    .createdAt(dto.getFittingReportFile().getCreatedAt())
                    .updatedAt(dto.getFittingReportFile().getUpdatedAt())
                    .build();
        } else {
            res.fittingReportFile = null;
        }

        if (dto.getPaymentReceiptFile() != null) {
            res.paymentReceiptFile = FileInfo.builder()
                    .insuranceDeviceFileId(dto.getPaymentReceiptFile().getInsuranceDeviceFileId())
                    .fileKey(dto.getPaymentReceiptFile().getFileKey())
                    .fileUrl(dto.getPaymentReceiptFile().getFileUrl())
                    .fileOrgName(dto.getPaymentReceiptFile().getFileOrgName())
                    .createdAt(dto.getPaymentReceiptFile().getCreatedAt())
                    .updatedAt(dto.getPaymentReceiptFile().getUpdatedAt())
                    .build();
        } else {
            res.paymentReceiptFile = null;
        }

        if (dto.getTaxInvoiceFile() != null) {
            res.taxInvoiceFile = FileInfo.builder()
                    .insuranceDeviceFileId(dto.getTaxInvoiceFile().getInsuranceDeviceFileId())
                    .fileKey(dto.getTaxInvoiceFile().getFileKey())
                    .fileUrl(dto.getTaxInvoiceFile().getFileUrl())
                    .fileOrgName(dto.getTaxInvoiceFile().getFileOrgName())
                    .createdAt(dto.getTaxInvoiceFile().getCreatedAt())
                    .updatedAt(dto.getTaxInvoiceFile().getUpdatedAt())
                    .build();
        } else {
            res.taxInvoiceFile = null;
        }

        if (dto.getSuitableManagementClaimFile() != null) {
            res.suitableManagementClaimFile = FileInfo.builder()
                    .insuranceDeviceFileId(dto.getSuitableManagementClaimFile().getInsuranceDeviceFileId())
                    .fileKey(dto.getSuitableManagementClaimFile().getFileKey())
                    .fileUrl(dto.getSuitableManagementClaimFile().getFileUrl())
                    .fileOrgName(dto.getSuitableManagementClaimFile().getFileOrgName())
                    .createdAt(dto.getSuitableManagementClaimFile().getCreatedAt())
                    .updatedAt(dto.getSuitableManagementClaimFile().getUpdatedAt())
                    .build();
        } else {
            res.suitableManagementClaimFile = null;
        }

        if (dto.getSuitableManagementClaimSecondFile() != null) {
            res.suitableManagementClaimSecondFile = FileInfo.builder()
                .insuranceDeviceFileId(dto.getSuitableManagementClaimSecondFile().getInsuranceDeviceFileId())
                .fileKey(dto.getSuitableManagementClaimSecondFile().getFileKey())
                .fileUrl(dto.getSuitableManagementClaimSecondFile().getFileUrl())
                .fileOrgName(dto.getSuitableManagementClaimSecondFile().getFileOrgName())
                .createdAt(dto.getSuitableManagementClaimSecondFile().getCreatedAt())
                .updatedAt(dto.getSuitableManagementClaimSecondFile().getUpdatedAt())
                .build();
        } else {
            res.suitableManagementClaimSecondFile = null;
        }

        if(dto.getSuitableManagementClaimThirdFile() != null) {
            res.suitableManagementClaimThirdFile = FileInfo.builder()
                .insuranceDeviceFileId(dto.getSuitableManagementClaimThirdFile().getInsuranceDeviceFileId())
                .fileKey(dto.getSuitableManagementClaimThirdFile().getFileKey())
                .fileUrl(dto.getSuitableManagementClaimThirdFile().getFileUrl())
                .fileOrgName(dto.getSuitableManagementClaimThirdFile().getFileOrgName())
                .createdAt(dto.getSuitableManagementClaimThirdFile().getCreatedAt())
                .updatedAt(dto.getSuitableManagementClaimThirdFile().getUpdatedAt())
                .build();
        } else {
            res.suitableManagementClaimThirdFile = null;
        }

        if(dto.getSuitableManagementClaimFourthFile() != null) {
            res.suitableManagementClaimFourthFile = FileInfo.builder()
                .insuranceDeviceFileId(dto.getSuitableManagementClaimFourthFile().getInsuranceDeviceFileId())
                .fileKey(dto.getSuitableManagementClaimFourthFile().getFileKey())
                .fileUrl(dto.getSuitableManagementClaimFourthFile().getFileUrl())
                .fileOrgName(dto.getSuitableManagementClaimFourthFile().getFileOrgName())
                .createdAt(dto.getSuitableManagementClaimFourthFile().getCreatedAt())
                .updatedAt(dto.getSuitableManagementClaimFourthFile().getUpdatedAt())
                .build();
        } else {
            res.suitableManagementClaimFourthFile = null;
        }

        if (dto.getAuthorizationFile() != null) {
            res.authorizationFile = FileInfo.builder()
                    .insuranceDeviceFileId(dto.getAuthorizationFile().getInsuranceDeviceFileId())
                    .fileKey(dto.getAuthorizationFile().getFileKey())
                    .fileUrl(dto.getAuthorizationFile().getFileUrl())
                    .fileOrgName(dto.getAuthorizationFile().getFileOrgName())
                    .createdAt(dto.getAuthorizationFile().getCreatedAt())
                    .updatedAt(dto.getAuthorizationFile().getUpdatedAt())
                    .build();
        } else {
            res.authorizationFile = null;
        }

        if (dto.getIdentificationFile() != null) {
            res.identificationFile = FileInfo.builder()
                    .insuranceDeviceFileId(dto.getIdentificationFile().getInsuranceDeviceFileId())
                    .fileKey(dto.getIdentificationFile().getFileKey())
                    .fileUrl(dto.getIdentificationFile().getFileUrl())
                    .fileOrgName(dto.getIdentificationFile().getFileOrgName())
                    .createdAt(dto.getIdentificationFile().getCreatedAt())
                    .updatedAt(dto.getIdentificationFile().getUpdatedAt())
                    .build();
        } else {
            res.identificationFile = null;
        }

        res.hearingTestFiles = mapDtoFileInfoListToRes(dto.getHearingTestFiles());
        res.fittingReportFiles = mapDtoFileInfoListToRes(dto.getFittingReportFiles());
        res.paymentReceiptFiles = mapDtoFileInfoListToRes(dto.getPaymentReceiptFiles());
        res.taxInvoiceFiles = mapDtoFileInfoListToRes(dto.getTaxInvoiceFiles());
        res.identificationFiles = mapDtoFileInfoListToRes(dto.getIdentificationFiles());
        res.otherDocumentsFiles = mapDtoFileInfoListToRes(dto.getOtherDocumentsFiles());

        // 위임장 정보
        res.authorization = dto.getAuthorization();

        // 생성/수정 일자
        res.createdAt = dto.getCreatedAt();
        res.updatedAt = dto.getUpdatedAt();

        return res;
    }

    private static List<FileInfo> mapDtoFileInfoListToRes(
        List<InsuranceDeviceDetailDTO.FileInfo> source) {
        if (source == null || source.isEmpty()) {
            return List.of();
        }
        return source.stream()
            .map(f -> FileInfo.builder()
                .insuranceDeviceFileId(f.getInsuranceDeviceFileId())
                .fileKey(f.getFileKey())
                .fileUrl(f.getFileUrl())
                .fileOrgName(f.getFileOrgName())
                .createdAt(f.getCreatedAt())
                .updatedAt(f.getUpdatedAt())
                .build())
            .toList();
    }

}
