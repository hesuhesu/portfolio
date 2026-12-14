package com.ctl.ocr.mapper;

import com.ctl.common.entity.ShippingDocuments;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.ocr.dto.res.ShippingDocumentDetailRes;
import com.ctl.ocr.dto.res.ShippingDocumentListItemRes;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ShippingDocumentMapper {

    void insertShippingDocument(ShippingDocuments shippingDocument);

    void updateShippingDocumentOcrStatus(ShippingDocuments shippingDocument);

    ShippingDocuments findById(Long id);

    ShippingDocuments findByIdentifyKey(String identifyKey);

    int countShippingDocuments(
            @Param("documentType") String documentType,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<ShippingDocumentListItemRes> findShippingDocuments(
            @Param("documentType") String documentType,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("offset") int offset,
            @Param("size") int size,
            @Param("orderBy") String orderBy
    );

    ShippingDocumentDetailRes findBillOfLandingDetailByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    ShippingDocumentDetailRes findInvoiceDetailByInvoiceNo(
            @Param("invoiceNo") String invoiceNo,
            @Param("documentType") String documentType
    );

    ShippingDocumentDetailRes findCombinedInvPlDetailByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    ShippingDocumentDetailRes findPackingListDetailByInvoiceNo(@Param("invoiceNo") String invoiceNo);

    int countOcrReferencesByShippingDocumentsId(@Param("shippingDocumentsId") Long shippingDocumentsId);

    int markShippingDocumentAsDeleted(@Param("id") Long id);

    List<ShippingDocuments> findActiveDocumentsCreatedOnOrBefore(@Param("cutoffDate") LocalDate cutoffDate);
}
