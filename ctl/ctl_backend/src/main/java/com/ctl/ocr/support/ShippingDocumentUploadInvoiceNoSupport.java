package com.ctl.ocr.support;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.PackingListOcr;
import com.ctl.ocr.dto.req.ShippingDocumentUploadOcrReq;
import com.ctl.ocr.dto.res.InvoiceOcrRes;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import org.springframework.util.StringUtils;

public final class ShippingDocumentUploadInvoiceNoSupport {

    private ShippingDocumentUploadInvoiceNoSupport() {
    }

    public static Set<String> collectInvoiceNos(ShippingDocumentUploadOcrReq ocrResults) {
        if (ocrResults == null) {
            return Set.of();
        }

        Set<String> invoiceNos = new LinkedHashSet<>();
        addBillOfLandingInvoiceNos(invoiceNos, ocrResults.getBillOfLanding());
        addInvoiceNos(invoiceNos, ocrResults.getInvoice());
        addPackingListInvoiceNos(invoiceNos, ocrResults.getPackingList());
        return invoiceNos;
    }

    private static void addBillOfLandingInvoiceNos(Set<String> invoiceNos, List<BillOfLandingOcr> billOfLandings) {
        if (billOfLandings == null) {
            return;
        }
        for (BillOfLandingOcr ocr : billOfLandings) {
            if (ocr != null && StringUtils.hasText(ocr.getInvoiceNo())) {
                invoiceNos.add(ocr.getInvoiceNo().trim());
            }
        }
    }

    private static void addInvoiceNos(Set<String> invoiceNos, List<InvoiceOcrRes> groups) {
        if (groups == null) {
            return;
        }
        for (InvoiceOcrRes group : groups) {
            if (group != null && StringUtils.hasText(group.getInvoiceNo())) {
                invoiceNos.add(group.getInvoiceNo().trim());
            }
        }
    }

    private static void addPackingListInvoiceNos(Set<String> invoiceNos, List<PackingListOcr> packingLists) {
        if (packingLists == null) {
            return;
        }
        for (PackingListOcr ocr : packingLists) {
            if (ocr != null && StringUtils.hasText(ocr.getInvoiceNo())) {
                invoiceNos.add(ocr.getInvoiceNo().trim());
            }
        }
    }
}
