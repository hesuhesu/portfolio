package com.ctl.ocr.support;

import com.ctl.common.entity.InvoiceOcr;
import com.ctl.ocr.dto.res.InvoiceOcrLineRes;
import com.ctl.ocr.dto.res.InvoiceOcrRes;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.util.StringUtils;

public final class InvoiceOcrConverter {

    private InvoiceOcrConverter() {
    }

    public static List<InvoiceOcrRes> group(List<InvoiceOcr> flatRows) {
        if (flatRows == null || flatRows.isEmpty()) {
            return List.of();
        }

        Map<String, InvoiceOcrRes> grouped = new LinkedHashMap<>();
        for (InvoiceOcr row : flatRows) {
            String invoiceNo = row.getInvoiceNo() != null ? row.getInvoiceNo() : "";
            InvoiceOcrRes group = grouped.computeIfAbsent(invoiceNo, key -> InvoiceOcrRes.builder()
                    .invoiceNo(row.getInvoiceNo())
                    .invoiceTotal(row.getInvoiceTotal())
                    .exporter(row.getExporter())
                    .consignee(row.getConsignee())
                    .lines(new ArrayList<>())
                    .build());

            mergeHeader(group, row);
            if (hasLineFields(row)) {
                group.getLines().add(toLine(row));
            }
        }

        return List.copyOf(grouped.values());
    }

    public static List<InvoiceOcr> flatten(List<InvoiceOcrRes> groups) {
        if (groups == null || groups.isEmpty()) {
            return List.of();
        }

        List<InvoiceOcr> flatRows = new ArrayList<>();
        for (InvoiceOcrRes group : groups) {
            if (group.getLines() == null || group.getLines().isEmpty()) {
                flatRows.add(InvoiceOcr.builder()
                        .invoiceNo(group.getInvoiceNo())
                        .invoiceTotal(group.getInvoiceTotal())
                        .exporter(group.getExporter())
                        .consignee(group.getConsignee())
                        .build());
                continue;
            }

            for (InvoiceOcrLineRes line : group.getLines()) {
                flatRows.add(InvoiceOcr.builder()
                        .invoiceNo(group.getInvoiceNo())
                        .invoiceTotal(group.getInvoiceTotal())
                        .exporter(group.getExporter())
                        .consignee(group.getConsignee())
                        .lineNo(line.getLineNo())
                        .materialNo(line.getMaterialNo())
                        .quantity(line.getQuantity())
                        .uom(line.getUom())
                        .coo(line.getCoo())
                        .unitPrice(line.getUnitPrice())
                        .extendedPrice(line.getExtendedPrice())
                        .hsCode(line.getHsCode())
                        .build());
            }
        }
        return flatRows;
    }

    private static void mergeHeader(InvoiceOcrRes group, InvoiceOcr row) {
        if (!StringUtils.hasText(group.getInvoiceTotal()) && StringUtils.hasText(row.getInvoiceTotal())) {
            group.setInvoiceTotal(row.getInvoiceTotal());
        }
        if (!StringUtils.hasText(group.getExporter()) && StringUtils.hasText(row.getExporter())) {
            group.setExporter(row.getExporter());
        }
    }

    private static boolean hasLineFields(InvoiceOcr row) {
        return StringUtils.hasText(row.getMaterialNo())
                || StringUtils.hasText(row.getQuantity())
                || StringUtils.hasText(row.getUom())
                || StringUtils.hasText(row.getCoo())
                || StringUtils.hasText(row.getUnitPrice())
                || StringUtils.hasText(row.getExtendedPrice())
                || StringUtils.hasText(row.getHsCode())
                || StringUtils.hasText(row.getLineNo());
    }

    private static InvoiceOcrLineRes toLine(InvoiceOcr row) {
        return InvoiceOcrLineRes.builder()
                .materialNo(row.getMaterialNo())
                .quantity(row.getQuantity())
                .uom(row.getUom())
                .coo(row.getCoo())
                .unitPrice(row.getUnitPrice())
                .extendedPrice(row.getExtendedPrice())
                .hsCode(row.getHsCode())
                .lineNo(row.getLineNo())
                .build();
    }
}
