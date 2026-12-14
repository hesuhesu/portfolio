package com.ctl.progress.comparison.mapper;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.common.entity.PackingListOcr;
// import com.ctl.common.entity.PartMaster;
import com.ctl.progress.comparison.domain.ProgressCase;
import com.ctl.progress.dto.RecentImportDeclarationMatchSource;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 원본 데이터 비교 — 소스 테이블 SELECT 전용 */
@Mapper
public interface OriginDataComparisonMapper {

    ProgressCase findProgressCaseById(@Param("id") Long id);

    List<InvoiceOcr> findInvoiceOcrByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    /**
     * 최근 기간(fromDate~toDate) 신고서 중 규격1(spec_1)이 materialNos에 해당하는 행.
     * 동일 규격1이 여러 건이면 신고일자 최신 순.
     */
    List<RecentImportDeclarationMatchSource> findRecentImportDeclarationsBySpec1(
            @Param("invoiceNo") String invoiceNo,
            @Param("materialNos") List<String> materialNos,
            @Param("fromDate") LocalDate fromDate,
            @Param("toDate") LocalDate toDate
    );

    BillOfLandingOcr findBillOfLandingOcrByBlNo(@Param("blNo") String blNo);

    BillOfLandingOcr findBillOfLandingOcrByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    List<PackingListOcr> findPackingListOcrByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    List<DailyReportData> findDailyReportByDeliveryNo(@Param("deliveryNo") String deliveryNo);

    List<DailyReportData> findDailyReportByTrackNumber(@Param("trackNumber") String trackNumber);

    // TODO: 신규 EAV part_master 스키마 전환 후 재구현
    // List<PartMaster> findPartMastersByCompanyIdAndMaterialNumbers(
    //         @Param("companyId") Long companyId,
    //         @Param("materialNumbers") List<String> materialNumbers
    // );
}
