package com.ctl.ocr.service;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.ocr.dto.req.ShippingDocumentDetailReq;
import com.ctl.ocr.dto.res.ShippingDocumentDetailRes;
import com.ctl.ocr.mapper.ShippingDocumentMapper;
import com.ctl.ocr.support.InvoiceOcrConverter;
import com.ctl.ocr.support.ShippingDocumentType;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;

@Service
@RequiredArgsConstructor
public class ShippingDocumentDetailService {

    private final ShippingDocumentMapper shippingDocumentMapper;

    @Transactional(readOnly = true)
    public ShippingDocumentDetailRes getDetail(ShippingDocumentDetailReq req) {
        ShippingDocumentDetailRes detail = switch (req.getDocumentType()) {
            case BL -> shippingDocumentMapper.findBillOfLandingDetailByInvoiceNo(req.getInvoiceNo());
            case INV -> shippingDocumentMapper.findInvoiceDetailByInvoiceNo(
                    req.getInvoiceNo(),
                    ShippingDocumentType.INV.name()
            );
            case IP -> shippingDocumentMapper.findCombinedInvPlDetailByInvoiceNo(req.getInvoiceNo());
            case PL -> shippingDocumentMapper.findPackingListDetailByInvoiceNo(req.getInvoiceNo());
        };

        if (detail == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        if (req.getDocumentType() == ShippingDocumentType.IP) {
            detail.setDocumentType(ShippingDocumentType.IP);
        }

        if (detail.getInvoiceOcrRows() != null && !detail.getInvoiceOcrRows().isEmpty()) {
            detail.setInvoiceOcr(InvoiceOcrConverter.group(detail.getInvoiceOcrRows()));
            detail.setInvoiceOcrRows(null);
        }

        return detail;
    }
}
