package com.ctl.ocr.mapper;

import com.ctl.common.entity.BillOfLandingOcr;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface BillOfLandingOcrMapper {

    BillOfLandingOcr findByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    void insertBillOfLandingOcr(BillOfLandingOcr billOfLandingOcr);

    void updateBillOfLandingOcr(BillOfLandingOcr billOfLandingOcr);
}
