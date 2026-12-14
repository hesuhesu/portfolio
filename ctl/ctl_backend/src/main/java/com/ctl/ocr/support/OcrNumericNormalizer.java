package com.ctl.ocr.support;

import com.ctl.common.entity.InvoiceOcr;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.util.StringUtils;

/**
 * OCR 숫자 문자열을 invoice 그룹 단위로 동일 규칙으로 정규화한다.
 */
public final class OcrNumericNormalizer {

    private static final Pattern STANDARD_DECIMAL = Pattern.compile("^\\d+(\\.\\d+)?$");
    private static final Pattern EUROPEAN_MISSING_COMMA = Pattern.compile("^(\\d+)\\.(\\d{3})(\\d{2,})$");
    private static final Pattern EUROPEAN_THOUSANDS_ONLY = Pattern.compile("^\\d{1,3}(\\.\\d{3})+$");

    public enum NumberFormatStyle {
        EUROPEAN,
        ANGLO_AMERICAN,
        UNKNOWN
    }

    private OcrNumericNormalizer() {
    }

    public static NumberFormatStyle detectFormat(List<String> values) {
        for (String value : values) {
            if (!StringUtils.hasText(value)) {
                continue;
            }

            String trimmed = value.trim();
            int lastComma = trimmed.lastIndexOf(',');
            int lastDot = trimmed.lastIndexOf('.');
            if (lastComma < 0 || lastDot < 0) {
                continue;
            }
            if (lastComma > lastDot) {
                return NumberFormatStyle.EUROPEAN;
            }
            if (lastDot > lastComma) {
                return NumberFormatStyle.ANGLO_AMERICAN;
            }
        }
        return NumberFormatStyle.UNKNOWN;
    }

    public static String normalize(String value, NumberFormatStyle style) {
        if (!StringUtils.hasText(value)) {
            return value;
        }

        String trimmed = value.trim();
        if (!trimmed.contains(",") && !trimmed.contains(".")) {
            return trimmed;
        }

        int lastComma = trimmed.lastIndexOf(',');
        int lastDot = trimmed.lastIndexOf('.');

        if (lastComma >= 0 && lastDot >= 0) {
            if (lastComma > lastDot) {
                return toStandardDecimal(trimmed.replace(".", "").replace(",", "."));
            }
            return toStandardDecimal(trimmed.replace(",", ""));
        }

        if (style == NumberFormatStyle.EUROPEAN) {
            if (lastComma >= 0) {
                return toStandardDecimal(trimmed.replace(",", "."));
            }
            if (lastDot >= 0 && EUROPEAN_THOUSANDS_ONLY.matcher(trimmed).matches()) {
                return trimmed.replace(".", "");
            }
        }

        if (style == NumberFormatStyle.ANGLO_AMERICAN && lastComma >= 0) {
            return toStandardDecimal(trimmed.replace(",", ""));
        }

        if (STANDARD_DECIMAL.matcher(trimmed).matches()) {
            return repairEuropeanMissingComma(trimmed);
        }

        return trimmed;
    }

    public static List<InvoiceOcr> normalizeInvoiceGroup(List<InvoiceOcr> lines) {
        if (lines == null || lines.isEmpty()) {
            return List.of();
        }

        NumberFormatStyle style = detectFormat(collectNumericSamples(lines));
        List<InvoiceOcr> normalized = new ArrayList<>(lines.size());

        for (InvoiceOcr line : lines) {
            InvoiceOcr reconciled = reconcileLineAmounts(InvoiceOcr.builder()
                    .invoiceNo(line.getInvoiceNo())
                    .lineNo(line.getLineNo())
                    .materialNo(line.getMaterialNo())
                    .quantity(normalize(line.getQuantity(), style))
                    .uom(line.getUom())
                    .coo(line.getCoo())
                    .unitPrice(normalize(line.getUnitPrice(), style))
                    .extendedPrice(normalize(line.getExtendedPrice(), style))
                    .invoiceTotal(normalize(line.getInvoiceTotal(), style))
                    .hsCode(line.getHsCode())
                    .exporter(line.getExporter())
                    .consignee(line.getConsignee())
                    .build());
            normalized.add(reconcileQuantity(reconciled));
        }

        return normalized;
    }

    public static InvoiceOcr reconcileLineAmounts(InvoiceOcr line) {
        return line.toBuilder()
                .unitPrice(repairEuropeanMissingComma(line.getUnitPrice()))
                .extendedPrice(repairEuropeanMissingComma(line.getExtendedPrice()))
                .invoiceTotal(repairEuropeanMissingComma(line.getInvoiceTotal()))
                .build();
    }

    public static InvoiceOcr reconcileQuantity(InvoiceOcr line) {
        BigDecimal unitPrice = parseDecimal(line.getUnitPrice());
        BigDecimal extendedPrice = parseDecimal(line.getExtendedPrice());
        if (unitPrice == null || extendedPrice == null || unitPrice.compareTo(BigDecimal.ZERO) == 0) {
            return line;
        }

        if (isApproximatelyEqual(unitPrice, extendedPrice)) {
            return line.toBuilder().quantity("1").build();
        }

        BigDecimal impliedQuantity = extendedPrice.divide(unitPrice, 6, RoundingMode.HALF_UP);
        BigDecimal currentQuantity = parseDecimal(line.getQuantity());
        if (currentQuantity != null && isApproximatelyEqual(currentQuantity, impliedQuantity)) {
            return line;
        }

        if (isApproximatelyInteger(impliedQuantity)) {
            String normalizedQuantity = toIntegerString(impliedQuantity);
            if (currentQuantity == null || !isApproximatelyEqual(currentQuantity, impliedQuantity)) {
                return line.toBuilder().quantity(normalizedQuantity).build();
            }
        }

        return line;
    }

    public static String repairEuropeanMissingComma(String value) {
        if (!StringUtils.hasText(value)) {
            return value;
        }

        String trimmed = value.trim();
        var matcher = EUROPEAN_MISSING_COMMA.matcher(trimmed);
        if (matcher.matches()) {
            return toStandardDecimal(matcher.group(1) + matcher.group(2) + "." + matcher.group(3));
        }
        return trimmed;
    }

    private static List<String> collectNumericSamples(List<InvoiceOcr> lines) {
        List<String> samples = new ArrayList<>();
        for (InvoiceOcr line : lines) {
            addSample(samples, line.getInvoiceTotal());
            addSample(samples, line.getQuantity());
            addSample(samples, line.getUnitPrice());
            addSample(samples, line.getExtendedPrice());
        }
        return samples;
    }

    private static void addSample(List<String> samples, String value) {
        if (StringUtils.hasText(value)) {
            samples.add(value);
        }
    }

    private static String toStandardDecimal(String value) {
        if (!StringUtils.hasText(value)) {
            return value;
        }
        return stripTrailingZeros(value.trim());
    }

    private static String stripTrailingZeros(String value) {
        if (!value.contains(".")) {
            return value;
        }
        String trimmed = value.replaceAll("0+$", "").replaceAll("\\.$", "");
        return trimmed.isEmpty() ? "0" : trimmed;
    }

    private static BigDecimal parseDecimal(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        try {
            return new BigDecimal(value.trim());
        } catch (NumberFormatException ex) {
            return null;
        }
    }

    private static boolean isApproximatelyEqual(BigDecimal left, BigDecimal right) {
        return left.subtract(right).abs().compareTo(new BigDecimal("0.01")) <= 0;
    }

    private static boolean isApproximatelyInteger(BigDecimal value) {
        return value.subtract(value.setScale(0, RoundingMode.HALF_UP)).abs().compareTo(new BigDecimal("0.01")) <= 0;
    }

    private static String toIntegerString(BigDecimal value) {
        return value.setScale(0, RoundingMode.HALF_UP).toPlainString();
    }
}
