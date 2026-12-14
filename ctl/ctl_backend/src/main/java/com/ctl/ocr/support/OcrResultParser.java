package com.ctl.ocr.support;

import com.ctl.common.entity.BillOfLandingOcr;
import com.ctl.common.entity.InvoiceOcr;
import com.ctl.common.entity.PackingListOcr;
import com.ctl.common.entity.enums.BillOfLandingType;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.exception.enums.ExceptionEnum;
import com.ctl.ocr.dto.res.InvoiceOcrRes;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class OcrResultParser {

    private static final Pattern JSON_CODE_BLOCK = Pattern.compile(
            "```(?:json)?\\s*([\\s\\S]*?)\\s*```",
            Pattern.CASE_INSENSITIVE
    );

    private static final Pattern INVOICE_NO_SEPARATOR = Pattern.compile("[,;/|]");
    private static final Pattern FIRST_LINE_SPLIT = Pattern.compile("\\R|\\\\n");

    private final ObjectMapper objectMapper;

    public List<BillOfLandingOcr> parseBillOfLanding(String rawResponse) {
        JsonNode node = readJson(rawResponse);

        JsonNode arrayNode = firstNonNullArray(node, "billOfLanding", "billOfLandings", "bls");
        if (arrayNode != null) {
            List<BillOfLandingOcr> items = new ArrayList<>();
            for (JsonNode itemNode : arrayNode) {
                if (itemNode == null || itemNode.isNull() || !itemNode.isObject()) {
                    continue;
                }
                items.addAll(expandBillOfLandingByInvoiceNos(fromBillOfLandingNode(itemNode)));
            }
            return items.isEmpty() ? null : List.copyOf(items);
        }

        JsonNode objectNode = firstNonNullObject(node, "billOfLanding", "billOfLandings");
        if (objectNode != null) {
            List<BillOfLandingOcr> expanded = expandBillOfLandingByInvoiceNos(fromBillOfLandingNode(objectNode));
            return expanded.isEmpty() ? null : List.copyOf(expanded);
        }

        List<BillOfLandingOcr> expanded = expandBillOfLandingByInvoiceNos(fromBillOfLandingNode(node));
        return expanded.isEmpty() ? null : List.copyOf(expanded);
    }

    private BillOfLandingOcr fromBillOfLandingNode(JsonNode node) {
        String invoiceNo = text(node, "invoiceNo");
        String weight = numericText(node, "weight");
        String pieces = numericText(node, "pieces");
        String shipper = text(node, "shipper");
        String consignee = text(node, "consignee");
        BillOfLandingType type = parseBillOfLandingType(text(node, "type"));
        String blNo = normalizeBlNo(text(node, "blNo"), type);
        if (invoiceNo == null && blNo == null && weight == null && pieces == null
                && shipper == null && consignee == null) {
            return null;
        }
        return BillOfLandingOcr.builder()
                .invoiceNo(invoiceNo)
                .blNo(blNo)
                .weight(weight)
                .pieces(pieces)
                .shipper(shipper)
                .consignee(consignee)
                .type(type)
                .build();
    }

    /** DHL/WPX: WAYBILL 숫자에서 공백·구분자 제거 (예: "14 3669 0754" → "1436690754") */
    private static String normalizeBlNo(String blNo, BillOfLandingType type) {
        if (blNo == null || blNo.isBlank()) {
            return null;
        }
        String trimmed = blNo.trim();
        boolean compactSeparators = type == BillOfLandingType.DHL_WPX
                || trimmed.matches("[0-9\\s\\-./]+");
        if (compactSeparators) {
            String compact = trimmed.replaceAll("[\\s\\-./]", "");
            return compact.isEmpty() ? null : compact;
        }
        return trimmed;
    }

    private List<BillOfLandingOcr> expandBillOfLandingByInvoiceNos(BillOfLandingOcr source) {
        if (source == null) {
            return List.of();
        }
        List<String> invoiceNos = splitInvoiceNumbers(source.getInvoiceNo());
        if (invoiceNos.isEmpty()) {
            return List.of(source);
        }
        if (invoiceNos.size() == 1) {
            return List.of(BillOfLandingOcr.builder()
                    .invoiceNo(invoiceNos.getFirst())
                    .blNo(source.getBlNo())
                    .weight(source.getWeight())
                    .pieces(source.getPieces())
                    .shipper(source.getShipper())
                    .consignee(source.getConsignee())
                    .type(source.getType())
                    .build());
        }
        List<BillOfLandingOcr> expanded = new ArrayList<>(invoiceNos.size());
        for (String invoiceNo : invoiceNos) {
            expanded.add(BillOfLandingOcr.builder()
                    .invoiceNo(invoiceNo)
                    .blNo(source.getBlNo())
                    .weight(source.getWeight())
                    .pieces(source.getPieces())
                    .shipper(source.getShipper())
                    .consignee(source.getConsignee())
                    .type(source.getType())
                    .build());
        }
        return expanded;
    }

    private JsonNode firstNonNullArray(JsonNode root, String... fieldNames) {
        for (String fieldName : fieldNames) {
            JsonNode value = root.get(fieldName);
            if (value != null && value.isArray()) {
                return value;
            }
        }
        return null;
    }

    private JsonNode firstNonNullObject(JsonNode root, String... fieldNames) {
        for (String fieldName : fieldNames) {
            JsonNode value = root.get(fieldName);
            if (value != null && !value.isNull() && value.isObject()) {
                return value;
            }
        }
        return null;
    }

    public List<InvoiceOcrRes> parseInvoiceGroups(String rawResponse) {
        return InvoiceOcrConverter.group(parseInvoiceLines(rawResponse));
    }

    public List<InvoiceOcr> parseInvoiceLines(String rawResponse) {
        JsonNode node = readJson(rawResponse);

        JsonNode invoicesNode = node.get("invoices");
        if (invoicesNode != null && invoicesNode.isArray() && !invoicesNode.isEmpty()) {
            List<InvoiceOcr> lines = new ArrayList<>();
            for (JsonNode invoiceBlock : invoicesNode) {
                if (isPackingListOnlyInvoiceBlock(invoiceBlock)) {
                    continue;
                }
                lines.addAll(parseInvoiceBlock(invoiceBlock));
            }
            if (!lines.isEmpty()) {
                return lines;
            }
        }

        return parseInvoiceBlock(node);
    }

    private List<InvoiceOcr> parseInvoiceBlock(JsonNode block) {
        String invoiceTotal = numericText(block, "invoiceTotal");
        String exporter = firstLineOnly(text(block, "exporter"));
        String consignee = firstLineOnly(text(block, "consignee"));
        List<String> blockInvoiceNos = splitInvoiceNumbers(text(block, "invoiceNo"));
        String headerInvoiceNo = blockInvoiceNos.size() == 1 ? blockInvoiceNos.getFirst() : null;

        JsonNode linesNode = block.get("lines");
        if (linesNode != null && linesNode.isArray() && !linesNode.isEmpty()) {
            List<InvoiceOcr> lines = new ArrayList<>();
            if (blockInvoiceNos.size() > 1 && linesNode.size() == blockInvoiceNos.size()) {
                for (int index = 0; index < linesNode.size(); index++) {
                    lines.add(buildInvoiceLine(
                            linesNode.get(index),
                            blockInvoiceNos.get(index),
                            invoiceTotal,
                            exporter,
                            consignee
                    ));
                }
            } else {
                for (JsonNode lineNode : linesNode) {
                    lines.add(buildInvoiceLine(lineNode, headerInvoiceNo, invoiceTotal, exporter, consignee));
                }
            }
            return normalizeInvoiceGroup(expandCommaSeparatedInvoiceNumbers(lines));
        }

        if (hasInvoiceLineFields(block)) {
            return normalizeInvoiceGroup(expandCommaSeparatedInvoiceNumbers(
                    List.of(buildInvoiceLine(block, headerInvoiceNo, invoiceTotal, exporter, consignee))
            ));
        }

        if (blockInvoiceNos.size() > 1) {
            return normalizeInvoiceGroup(blockInvoiceNos.stream()
                    .map(invoiceNo -> InvoiceOcr.builder()
                            .invoiceNo(invoiceNo)
                            .invoiceTotal(invoiceTotal)
                            .exporter(exporter)
                            .consignee(consignee)
                            .build())
                    .toList());
        }

        if (headerInvoiceNo != null) {
            return normalizeInvoiceGroup(List.of(InvoiceOcr.builder()
                    .invoiceNo(headerInvoiceNo)
                    .invoiceTotal(invoiceTotal)
                    .exporter(exporter)
                    .consignee(consignee)
                    .build()));
        }

        return List.of();
    }

    private List<InvoiceOcr> normalizeInvoiceGroup(List<InvoiceOcr> lines) {
        return OcrNumericNormalizer.normalizeInvoiceGroup(lines);
    }

    private List<InvoiceOcr> expandCommaSeparatedInvoiceNumbers(List<InvoiceOcr> lines) {
        List<InvoiceOcr> expanded = new ArrayList<>();
        for (InvoiceOcr line : lines) {
            List<String> invoiceNos = splitInvoiceNumbers(line.getInvoiceNo());
            if (invoiceNos.size() <= 1) {
                if (!invoiceNos.isEmpty()) {
                    expanded.add(line.toBuilder().invoiceNo(invoiceNos.getFirst()).build());
                } else {
                    expanded.add(line);
                }
                continue;
            }
            for (String invoiceNo : invoiceNos) {
                expanded.add(line.toBuilder().invoiceNo(invoiceNo).build());
            }
        }
        return expanded;
    }

    private List<String> splitInvoiceNumbers(String raw) {
        if (raw == null || raw.isBlank()) {
            return List.of();
        }

        Set<String> invoiceNos = new LinkedHashSet<>();
        for (String part : INVOICE_NO_SEPARATOR.split(raw)) {
            String trimmed = part.trim();
            if (!trimmed.isBlank()) {
                invoiceNos.add(trimmed);
            }
        }
        return List.copyOf(invoiceNos);
    }

    private String firstSplitInvoiceNo(String raw) {
        List<String> invoiceNos = splitInvoiceNumbers(raw);
        return invoiceNos.isEmpty() ? null : invoiceNos.getFirst();
    }

    private boolean hasInvoiceLineFields(JsonNode node) {
        return text(node, "materialNo") != null
                || text(node, "lineNo") != null
                || text(node, "quantity") != null;
    }

    private InvoiceOcr buildInvoiceLine(
            JsonNode lineNode,
            String headerInvoiceNo,
            String headerInvoiceTotal,
            String headerExporter,
            String headerConsignee
    ) {
        return InvoiceOcr.builder()
                .invoiceNo(firstNonBlank(
                        firstSplitInvoiceNo(text(lineNode, "invoiceNo")),
                        headerInvoiceNo
                ))
                .lineNo(text(lineNode, "lineNo"))
                .materialNo(text(lineNode, "materialNo"))
                .quantity(numericText(lineNode, "quantity"))
                .uom(text(lineNode, "uom"))
                .unitPrice(numericText(lineNode, "unitPrice"))
                .extendedPrice(firstNonBlank(
                        numericText(lineNode, "extendedPrice"),
                        numericText(lineNode, "extended_price")
                ))
                .coo(text(lineNode, "coo"))
                .invoiceTotal(firstNonBlank(numericText(lineNode, "invoiceTotal"), headerInvoiceTotal))
                .hsCode(text(lineNode, "hsCode"))
                .exporter(firstLineOnly(firstNonBlank(text(lineNode, "exporter"), headerExporter)))
                .consignee(firstLineOnly(firstNonBlank(text(lineNode, "consignee"), headerConsignee)))
                .build();
    }

    private String firstLineOnly(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }

        String first = FIRST_LINE_SPLIT.split(value, 2)[0].trim();
        return first.isBlank() ? null : first;
    }

    private String firstNonBlank(String... values) {
        if (values == null) {
            return null;
        }
        for (String value : values) {
            if (value != null && !value.isBlank()) {
                return value;
            }
        }
        return null;
    }

    public List<PackingListOcr> parsePackingList(String rawResponse) {
        return parsePackingLists(rawResponse, false);
    }

    public List<PackingListOcr> parsePackingListOnly(String rawResponse) {
        return parsePackingLists(rawResponse, true);
    }

    private List<PackingListOcr> parsePackingLists(String rawResponse, boolean packingListOnly) {
        JsonNode node = readJson(rawResponse);
        JsonNode packingListNode = node.get("packingList");

        if (packingListNode != null && packingListNode.isArray()) {
            List<PackingListOcr> items = new ArrayList<>();
            for (JsonNode itemNode : packingListNode) {
                if (itemNode == null || itemNode.isNull() || !itemNode.isObject()) {
                    continue;
                }
                items.addAll(expandPackingListByInvoiceNos(fromPackingListNode(itemNode)));
            }
            return items.isEmpty() ? null : List.copyOf(items);
        }

        if (packingListNode != null && !packingListNode.isNull() && packingListNode.isObject()) {
            PackingListOcr item = fromPackingListNode(packingListNode);
            if (item == null) {
                return null;
            }
            List<PackingListOcr> expanded = expandPackingListByInvoiceNos(item);
            return expanded.isEmpty() ? null : List.copyOf(expanded);
        }

        List<PackingListOcr> fromInvoices = new ArrayList<>();
        for (JsonNode block : findPackingListBlocksInInvoices(node.get("invoices"))) {
            fromInvoices.addAll(expandPackingListByInvoiceNos(fromPackingListNode(block)));
        }
        if (!fromInvoices.isEmpty()) {
            return List.copyOf(fromInvoices);
        }

        String pieces = resolvePackingListPiecesFromNode(node);
        String packingListInvoiceNo = resolvePackingListInvoiceNoFromNode(node);
        if (packingListOnly) {
            if (pieces == null && packingListInvoiceNo == null) {
                return null;
            }
            return List.copyOf(expandPackingListByInvoiceNos(PackingListOcr.builder()
                    .invoiceNo(packingListInvoiceNo)
                    .pieces(pieces)
                    .build()));
        }

        if (pieces == null && packingListInvoiceNo == null) {
            return null;
        }

        String invoiceNo = firstNonBlank(packingListInvoiceNo, resolvePrimaryInvoiceNo(node));
        return List.copyOf(expandPackingListByInvoiceNos(PackingListOcr.builder()
                .invoiceNo(invoiceNo)
                .pieces(pieces)
                .build()));
    }

    private PackingListOcr fromPackingListNode(JsonNode node) {
        String pieces = resolvePackingListPiecesFromNode(node);
        String invoiceNo = resolvePackingListInvoiceNoFromNode(node);
        if (pieces == null && invoiceNo == null) {
            return null;
        }
        return PackingListOcr.builder()
                .invoiceNo(invoiceNo)
                .pieces(pieces)
                .build();
    }

    private List<PackingListOcr> expandPackingListByInvoiceNos(PackingListOcr source) {
        if (source == null) {
            return List.of();
        }
        List<String> invoiceNos = splitInvoiceNumbers(source.getInvoiceNo());
        if (invoiceNos.isEmpty()) {
            return List.of(source);
        }
        if (invoiceNos.size() == 1) {
            return List.of(PackingListOcr.builder()
                    .invoiceNo(invoiceNos.getFirst())
                    .pieces(source.getPieces())
                    .build());
        }
        List<PackingListOcr> expanded = new ArrayList<>(invoiceNos.size());
        for (String invoiceNo : invoiceNos) {
            expanded.add(PackingListOcr.builder()
                    .invoiceNo(invoiceNo)
                    .pieces(source.getPieces())
                    .build());
        }
        return expanded;
    }

    private boolean isPackingListOnlyInvoiceBlock(JsonNode block) {
        if (block == null || !block.isObject()) {
            return false;
        }
        if (resolvePackingListPiecesFromNode(block) == null) {
            return false;
        }
        if (text(block, "invoiceTotal") != null || text(block, "exporter") != null || text(block, "consignee") != null) {
            return false;
        }

        JsonNode linesNode = block.get("lines");
        if (linesNode != null && linesNode.isArray()) {
            for (JsonNode lineNode : linesNode) {
                if (hasInvoiceLineFields(lineNode)) {
                    return false;
                }
            }
        }
        return true;
    }

    private List<JsonNode> findPackingListBlocksInInvoices(JsonNode invoicesNode) {
        if (invoicesNode == null || !invoicesNode.isArray()) {
            return List.of();
        }
        List<JsonNode> blocks = new ArrayList<>();
        for (JsonNode block : invoicesNode) {
            if (isPackingListOnlyInvoiceBlock(block)) {
                blocks.add(block);
            }
        }
        return blocks;
    }

    private String resolvePackingListPiecesFromNode(JsonNode node) {
        return firstNonBlank(
                numericText(node, "pieces"),
                text(node, "PIECES"),
                text(node, "totalPieces"),
                text(node, "packageCount"),
                text(node, "noOfPieces"),
                text(node, "numberOfPieces")
        );
    }

    private String resolvePackingListInvoiceNoFromNode(JsonNode node) {
        return firstNonBlank(
                text(node, "deliveryNo"),
                text(node, "delivery_no"),
                text(node, "deliveryNO"),
                text(node, "deliveryNumber"),
                text(node, "deliveryNO."),
                text(node, "invoiceNo")
        );
    }

    private String resolvePrimaryInvoiceNo(JsonNode node) {
        JsonNode invoicesNode = node.get("invoices");
        if (invoicesNode != null && invoicesNode.isArray()) {
            for (JsonNode invoiceBlock : invoicesNode) {
                if (isPackingListOnlyInvoiceBlock(invoiceBlock)) {
                    continue;
                }
                String invoiceNo = firstSplitInvoiceNo(text(invoiceBlock, "invoiceNo"));
                if (invoiceNo != null) {
                    return invoiceNo;
                }
            }
        }

        JsonNode linesNode = node.get("lines");
        if (linesNode != null && linesNode.isArray()) {
            for (JsonNode lineNode : linesNode) {
                String invoiceNo = firstSplitInvoiceNo(text(lineNode, "invoiceNo"));
                if (invoiceNo != null) {
                    return invoiceNo;
                }
            }
        }

        return firstSplitInvoiceNo(text(node, "invoiceNo"));
    }

    public String extractJsonContent(String rawResponse) {
        return unwrapJson(rawResponse);
    }

    private JsonNode readJson(String rawResponse) {
        try {
            return objectMapper.readTree(sanitizeJsonForParsing(unwrapJson(rawResponse)));
        } catch (Exception e) {
            throw new CommonExceptions(ExceptionEnum.API_INVALID_RESPONSE, " [OCR JSON 파싱 실패]");
        }
    }

    /**
     * GPT가 JSON 내부에 // 주석을 넣는 경우가 있어 파싱 전 제거한다.
     */
    private String sanitizeJsonForParsing(String content) {
        if (content == null || content.isBlank()) {
            return "{}";
        }

        StringBuilder sanitized = new StringBuilder(content.length());
        boolean inString = false;
        char stringQuote = 0;
        boolean escaped = false;

        for (int index = 0; index < content.length(); index++) {
            char current = content.charAt(index);

            if (inString) {
                sanitized.append(current);
                if (escaped) {
                    escaped = false;
                } else if (current == '\\') {
                    escaped = true;
                } else if (current == stringQuote) {
                    inString = false;
                }
                continue;
            }

            if (current == '"') {
                inString = true;
                stringQuote = '"';
                sanitized.append(current);
                continue;
            }

            if (current == '/' && index + 1 < content.length()) {
                char next = content.charAt(index + 1);
                if (next == '/') {
                    while (index < content.length() && content.charAt(index) != '\n' && content.charAt(index) != '\r') {
                        index++;
                    }
                    if (index < content.length()) {
                        sanitized.append(content.charAt(index));
                    }
                    continue;
                }
                if (next == '*') {
                    index += 2;
                    while (index + 1 < content.length()
                            && !(content.charAt(index) == '*' && content.charAt(index + 1) == '/')) {
                        index++;
                    }
                    index++;
                    continue;
                }
            }

            sanitized.append(current);
        }

        return sanitized.toString();
    }

    private String unwrapJson(String content) {
        if (content == null || content.isBlank()) {
            return "{}";
        }

        Matcher matcher = JSON_CODE_BLOCK.matcher(content.trim());
        if (matcher.find()) {
            return matcher.group(1).trim();
        }
        return content.trim();
    }

    private String text(JsonNode node, String fieldName) {
        JsonNode value = node.get(fieldName);
        if (value == null || value.isNull()) {
            return null;
        }
        String text = value.asText();
        return text.isBlank() ? null : text;
    }

    /**
     * 숫자 필드 — 표준 jsonKey 우선, *Normalized 키는 하위 호환 fallback.
     * primary에 쉼표 등 비정규 표기가 있으면 Normalized 값을 우선한다.
     */
    private String numericText(JsonNode node, String fieldName) {
        String primary = text(node, fieldName);
        String normalized = text(node, fieldName + "Normalized");
        if (primary != null && !containsNonStandardNumericMarker(primary)) {
            return primary;
        }
        return firstNonBlank(normalized, primary);
    }

    private boolean containsNonStandardNumericMarker(String value) {
        return value.indexOf(',') >= 0;
    }

    private BillOfLandingType parseBillOfLandingType(String value) {
        if (value == null || value.isBlank()) {
            return BillOfLandingType.AWB;
        }

        String normalized = value.trim().toUpperCase(Locale.ROOT);
        return switch (normalized) {
            case "FEDEX" -> BillOfLandingType.FEDEX;
            case "DHL/WPX", "DHL_WPX", "DHL WPX" -> BillOfLandingType.DHL_WPX;
            default -> BillOfLandingType.AWB;
        };
    }
}
