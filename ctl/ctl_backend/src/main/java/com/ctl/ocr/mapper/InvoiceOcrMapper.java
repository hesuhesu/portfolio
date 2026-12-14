package com.ctl.ocr.mapper;

import com.ctl.common.entity.InvoiceOcr;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface InvoiceOcrMapper {

    InvoiceOcr findHeaderByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    void insertInvoiceOcr(InvoiceOcr invoiceOcr);

    void updateInvoiceOcrHeader(InvoiceOcr invoiceOcr);
}
