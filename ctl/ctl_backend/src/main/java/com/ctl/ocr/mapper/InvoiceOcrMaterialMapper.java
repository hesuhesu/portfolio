package com.ctl.ocr.mapper;

import com.ctl.common.entity.InvoiceOcrMaterial;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface InvoiceOcrMaterialMapper {

    void insertInvoiceOcrMaterial(InvoiceOcrMaterial material);

    void deleteByInvoiceOcrId(@Param("invoiceOcrId") Long invoiceOcrId);
}
