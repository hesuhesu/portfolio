package com.ctl.progress.mapper;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.progress.dto.ImportDeclarationCompareSource;
import com.ctl.progress.dto.PartMasterHsCompareSource;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface RuleToolMapper {

    List<InvoiceOcr> findInvoiceOcrByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    List<DailyReportData> findDailyReportByDeliveryNo(@Param("deliveryNo") String deliveryNo);

    List<ImportDeclarationCompareSource> findImportDeclarationByComponent1(
            @Param("invoiceNo") String invoiceNo
    );

    List<PartMasterHsCompareSource> findPartMasterHsByCompanyIdAndPartNumbers(
            @Param("companyId") Long companyId,
            @Param("partNumberLabel") String partNumberLabel,
            @Param("hsCodeLabel") String hsCodeLabel,
            @Param("partNumbers") List<String> partNumbers
    );

    String findCompanyNameById(@Param("companyId") Long companyId);

    List<String> findExistingSeriesBasesInImportDeclaration(
            @Param("seriesBases") List<String> seriesBases
    );

    List<String> findExistingSeriesBasesInPartMaster(
            @Param("companyId") Long companyId,
            @Param("partNumberLabel") String partNumberLabel,
            @Param("seriesBases") List<String> seriesBases
    );
}
