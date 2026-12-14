package com.ctl.ocr.mapper;

import com.ctl.common.entity.PackingListOcr;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface PackingListOcrMapper {

    PackingListOcr findByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    void insertPackingListOcr(PackingListOcr packingListOcr);

    void updatePackingListOcr(PackingListOcr packingListOcr);
}
