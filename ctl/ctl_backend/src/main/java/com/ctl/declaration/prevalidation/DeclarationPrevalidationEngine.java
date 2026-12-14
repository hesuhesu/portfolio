package com.ctl.declaration.prevalidation;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.DeclarationPrevalidationItem;
import com.ctl.common.entity.ImportDeclarationHeader;
import com.ctl.common.entity.ImportDeclarationLine;
import com.ctl.common.entity.ImportDeclarationSpec;
import com.ctl.declaration.support.ImportDeclarationExcelRow;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.dto.PartMasterHsCompareSource;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.EXPECTED_QUANTITY_UNIT;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.EXPECTED_TRADE_PARTNER;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_AMOUNT;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_HS_CODE;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_INCOTERMS;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_LINE_PAYMENT_AMOUNT_TOTAL;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_ORIGIN_COUNTRY_CODE;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_PAYMENT_AMOUNT;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_PAYMENT_METHOD_ORDER_NO;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_PAYMENT_METHOD_TX_TYPE;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_QUANTITY;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_QUANTITY_UNIT;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_SPEC_1;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_TRADE_PARTNER;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.FIELD_UNIT_PRICE;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.PAYMENT_GN;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.PAYMENT_TT;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.SECTION_COMMON;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.SECTION_LINE;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.SECTION_LINE_ROW;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.TT_ORDER_NO_PREFIXES;

/**
 * 공통사항 / 란 / 란·행 계층 비교 엔진.
 */
@Component
@RequiredArgsConstructor
public class DeclarationPrevalidationEngine {

    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    public List<DeclarationPrevalidationItem> compare(
            List<ImportDeclarationExcelRow> declarationRows,
            List<DailyReportData> dailyReports,
            List<PartMasterHsCompareSource> partMasterHs
    ) {
        List<DeclarationPrevalidationItem> items = new ArrayList<>();
        int[] sortOrder = {0};

        ImportDeclarationHeader header = declarationRows.isEmpty() ? null : declarationRows.get(0).getHeader();
        addCommonItems(items, sortOrder, header, declarationRows, dailyReports);

        Map<String, String> hsByPartNumber = indexHsByPartNumber(partMasterHs);
        Map<String, List<ImportDeclarationExcelRow>> rowsByLine = groupByLineNo(declarationRows);
        for (Map.Entry<String, List<ImportDeclarationExcelRow>> entry : rowsByLine.entrySet()) {
            addLineHsItem(items, sortOrder, entry.getKey(), entry.getValue(), hsByPartNumber);
        }

        matchLineRows(items, sortOrder, declarationRows, dailyReports);
        return items;
    }

    private void addCommonItems(
            List<DeclarationPrevalidationItem> items,
            int[] sortOrder,
            ImportDeclarationHeader header,
            List<ImportDeclarationExcelRow> declarationRows,
            List<DailyReportData> dailyReports
    ) {
        String expectedPayment = resolveExpectedPaymentMethod(dailyReports);
        String paymentMethod = header != null ? header.getPaymentMethod() : null;
        items.add(item(
                SECTION_COMMON, null, null,
                FIELD_PAYMENT_METHOD_ORDER_NO, "결제방법(Order No)",
                expectedPayment, paymentMethod,
                containsIgnoreCase(paymentMethod, expectedPayment),
                sortOrder
        ));

        items.add(item(
                SECTION_COMMON, null, null,
                FIELD_PAYMENT_METHOD_TX_TYPE, "결제방법(거래구분)",
                PAYMENT_TT, paymentMethod,
                containsIgnoreCase(paymentMethod, PAYMENT_TT),
                sortOrder
        ));

        String expectedLinePaymentTotal = formatDecimal(sumDistinctLinePaymentAmounts(declarationRows));
        String actualLinePaymentTotal = header != null
                ? formatDecimal(header.getLinePaymentAmountTotal())
                : null;
        items.add(item(
                SECTION_COMMON, null, null,
                FIELD_LINE_PAYMENT_AMOUNT_TOTAL, "란결제금액합계",
                expectedLinePaymentTotal, actualLinePaymentTotal,
                fieldEquivalencePolicy.equivalentNumeric(expectedLinePaymentTotal, actualLinePaymentTotal),
                sortOrder
        ));

        String tradePartner = header != null ? header.getTradePartnerCompanyName() : null;
        items.add(item(
                SECTION_COMMON, null, null,
                FIELD_TRADE_PARTNER, "무역거래처",
                EXPECTED_TRADE_PARTNER, tradePartner,
                tradePartnerMatched(tradePartner),
                sortOrder
        ));

        String expectedIncoterms = firstNonBlankIncoterm(dailyReports);
        String actualIncoterms = header != null ? header.getIncoterms() : null;
        items.add(item(
                SECTION_COMMON, null, null,
                FIELD_INCOTERMS, "인도조건",
                expectedIncoterms, actualIncoterms,
                fieldEquivalencePolicy.equivalentText(expectedIncoterms, actualIncoterms),
                sortOrder
        ));

        String expectedPaymentAmount = formatDecimal(sumExtendedPrice(dailyReports));
        String actualPaymentAmount = header != null ? formatDecimal(header.getPaymentAmount()) : null;
        items.add(item(
                SECTION_COMMON, null, null,
                FIELD_PAYMENT_AMOUNT, "입력결제금액",
                expectedPaymentAmount, actualPaymentAmount,
                fieldEquivalencePolicy.equivalentNumeric(expectedPaymentAmount, actualPaymentAmount),
                sortOrder
        ));
    }

    private void matchLineRows(
            List<DeclarationPrevalidationItem> items,
            int[] sortOrder,
            List<ImportDeclarationExcelRow> declarationRows,
            List<DailyReportData> dailyReports
    ) {
        List<DeclRowView> declViews = declarationRows.stream()
                .map(DeclRowView::from)
                .filter(Objects::nonNull)
                .toList();
        List<DailyReportData> drList = dailyReports != null ? new ArrayList<>(dailyReports) : List.of();

        Set<Integer> usedDeclIndexes = new HashSet<>();
        Set<Long> usedDrIds = new HashSet<>();

        // 1) 완전 일치
        for (int i = 0; i < declViews.size(); i++) {
            DeclRowView decl = declViews.get(i);
            DailyReportData exact = findExactUnusedDr(decl, drList, usedDrIds);
            if (exact == null) {
                continue;
            }
            usedDeclIndexes.add(i);
            usedDrIds.add(exact.getId());
            addLineRowFieldItems(items, sortOrder, exact, decl, true);
        }

        // 2) 유사도 매칭
        for (int i = 0; i < declViews.size(); i++) {
            if (usedDeclIndexes.contains(i)) {
                continue;
            }
            DeclRowView decl = declViews.get(i);
            DailyReportData best = findBestUnusedDr(decl, drList, usedDrIds);
            if (best == null) {
                continue;
            }
            usedDeclIndexes.add(i);
            usedDrIds.add(best.getId());
            addLineRowFieldItems(items, sortOrder, best, decl, false);
        }

        // 3) 남은 신고 행
        for (int i = 0; i < declViews.size(); i++) {
            if (usedDeclIndexes.contains(i)) {
                continue;
            }
            addLineRowFieldItems(items, sortOrder, null, declViews.get(i), false);
        }

        // 4) 남은 DR 행
        for (DailyReportData dr : drList) {
            if (dr.getId() != null && usedDrIds.contains(dr.getId())) {
                continue;
            }
            addLineRowFieldItems(items, sortOrder, dr, null, false);
        }
    }

    private void addLineHsItem(
            List<DeclarationPrevalidationItem> items,
            int[] sortOrder,
            String lineNo,
            List<ImportDeclarationExcelRow> lineRows,
            Map<String, String> hsByPartNumber
    ) {
        Set<String> expectedHsSet = new LinkedHashSet<>();
        for (ImportDeclarationExcelRow row : lineRows) {
            String spec1 = trimToNull(row.getSpec() != null ? row.getSpec().getSpec1() : null);
            if (spec1 == null) {
                continue;
            }
            String hs = hsByPartNumber.get(spec1);
            if (StringUtils.hasText(hs)) {
                expectedHsSet.add(hs.trim());
            }
        }

        String expectedHs;
        boolean leftConsistent;
        if (expectedHsSet.isEmpty()) {
            expectedHs = null;
            leftConsistent = false;
        } else if (expectedHsSet.size() == 1) {
            expectedHs = expectedHsSet.iterator().next();
            leftConsistent = true;
        } else {
            expectedHs = String.join(" | ", expectedHsSet);
            leftConsistent = false;
        }

        String actualHs = null;
        if (!lineRows.isEmpty() && lineRows.get(0).getLine() != null) {
            actualHs = trimToNull(lineRows.get(0).getLine().getHsCode());
        }

        boolean matched = leftConsistent
                && actualHs != null
                && expectedHs != null
                && expectedHs.trim().equals(actualHs.trim());

        items.add(item(
                SECTION_LINE, lineNo, null,
                FIELD_HS_CODE, "세번",
                expectedHs, actualHs,
                matched,
                sortOrder
        ));
    }

    private DailyReportData findExactUnusedDr(
            DeclRowView decl,
            List<DailyReportData> drList,
            Set<Long> usedDrIds
    ) {
        for (DailyReportData dr : drList) {
            if (dr.getId() != null && usedDrIds.contains(dr.getId())) {
                continue;
            }
            if (isExactMatch(decl, dr)) {
                return dr;
            }
        }
        return null;
    }

    private boolean isExactMatch(DeclRowView decl, DailyReportData dr) {
        return fieldEquivalencePolicy.equivalentText(EXPECTED_QUANTITY_UNIT, decl.quantityUnit)
                && fieldEquivalencePolicy.equivalentText(decl.spec1, dr.getMaterialNo())
                && fieldEquivalencePolicy.equivalentNumeric(decl.quantity, formatQty(dr.getQty()))
                && fieldEquivalencePolicy.equivalentNumeric(decl.unitPrice, formatDecimal(dr.getUnitPrice()))
                && fieldEquivalencePolicy.equivalentNumeric(decl.amount, formatDecimal(dr.getExtendedPrice()))
                && fieldEquivalencePolicy.equivalentText(decl.originCountryCode, dr.getCoo());
    }

    private DailyReportData findBestUnusedDr(
            DeclRowView decl,
            List<DailyReportData> drList,
            Set<Long> usedDrIds
    ) {
        DailyReportData best = null;
        int bestScore = -1;
        for (DailyReportData dr : drList) {
            if (dr.getId() != null && usedDrIds.contains(dr.getId())) {
                continue;
            }
            int score = similarityScore(decl, dr);
            if (score > bestScore) {
                bestScore = score;
                best = dr;
            } else if (score == bestScore && best != null && dr.getId() != null && best.getId() != null
                    && dr.getId() < best.getId()) {
                best = dr;
            }
        }
        return bestScore > 0 ? best : null;
    }

    private int similarityScore(DeclRowView decl, DailyReportData dr) {
        int score = 0;
        if (fieldEquivalencePolicy.equivalentText(decl.spec1, dr.getMaterialNo())) {
            score++;
        }
        if (fieldEquivalencePolicy.equivalentNumeric(decl.quantity, formatQty(dr.getQty()))) {
            score++;
        }
        if (fieldEquivalencePolicy.equivalentNumeric(decl.unitPrice, formatDecimal(dr.getUnitPrice()))) {
            score++;
        }
        if (fieldEquivalencePolicy.equivalentNumeric(decl.amount, formatDecimal(dr.getExtendedPrice()))) {
            score++;
        }
        if (fieldEquivalencePolicy.equivalentText(decl.originCountryCode, dr.getCoo())) {
            score++;
        }
        if (fieldEquivalencePolicy.equivalentText(EXPECTED_QUANTITY_UNIT, decl.quantityUnit)) {
            score++;
        }
        return score;
    }

    private void addLineRowFieldItems(
            List<DeclarationPrevalidationItem> items,
            int[] sortOrder,
            DailyReportData dr,
            DeclRowView decl,
            boolean exactPair
    ) {
        String lineNo = decl != null ? decl.lineNo : (dr != null ? trimToNull(dr.getLineNo()) : null);
        String rowNo = decl != null ? decl.rowNo : (dr != null ? "DR-" + dr.getId() : null);

        String leftSpec = dr != null ? trimToNull(dr.getMaterialNo()) : null;
        String rightSpec = decl != null ? decl.spec1 : null;
        boolean specMatched = exactPair || fieldEquivalencePolicy.equivalentText(leftSpec, rightSpec);
        items.add(item(SECTION_LINE_ROW, lineNo, rowNo, FIELD_SPEC_1, "규격1",
                leftSpec, rightSpec, specMatched, sortOrder));

        String leftQty = dr != null ? formatQty(dr.getQty()) : null;
        String rightQty = decl != null ? decl.quantity : null;
        boolean qtyMatched = exactPair || fieldEquivalencePolicy.equivalentNumeric(leftQty, rightQty);
        items.add(item(SECTION_LINE_ROW, lineNo, rowNo, FIELD_QUANTITY, "수량",
                leftQty, rightQty, qtyMatched, sortOrder));

        String leftUnit = EXPECTED_QUANTITY_UNIT;
        String rightUnit = decl != null ? decl.quantityUnit : null;
        boolean unitMatched = fieldEquivalencePolicy.equivalentText(leftUnit, rightUnit);
        items.add(item(SECTION_LINE_ROW, lineNo, rowNo, FIELD_QUANTITY_UNIT, "수량단위",
                leftUnit, rightUnit, unitMatched, sortOrder));

        String leftUnitPrice = dr != null ? formatDecimal(dr.getUnitPrice()) : null;
        String rightUnitPrice = decl != null ? decl.unitPrice : null;
        boolean unitPriceMatched = exactPair
                || fieldEquivalencePolicy.equivalentNumeric(leftUnitPrice, rightUnitPrice);
        items.add(item(SECTION_LINE_ROW, lineNo, rowNo, FIELD_UNIT_PRICE, "단가",
                leftUnitPrice, rightUnitPrice, unitPriceMatched, sortOrder));

        String leftAmount = dr != null ? formatDecimal(dr.getExtendedPrice()) : null;
        String rightAmount = decl != null ? decl.amount : null;
        boolean amountMatched = exactPair
                || fieldEquivalencePolicy.equivalentNumeric(leftAmount, rightAmount);
        items.add(item(SECTION_LINE_ROW, lineNo, rowNo, FIELD_AMOUNT, "금액",
                leftAmount, rightAmount, amountMatched, sortOrder));

        String leftCoo = dr != null ? trimToNull(dr.getCoo()) : null;
        String rightCoo = decl != null ? decl.originCountryCode : null;
        boolean cooMatched = exactPair || fieldEquivalencePolicy.equivalentText(leftCoo, rightCoo);
        items.add(item(SECTION_LINE_ROW, lineNo, rowNo, FIELD_ORIGIN_COUNTRY_CODE, "원산지코드",
                leftCoo, rightCoo, cooMatched, sortOrder));
    }

    static String resolveExpectedPaymentMethod(List<DailyReportData> dailyReports) {
        if (dailyReports == null || dailyReports.isEmpty()) {
            return null;
        }
        boolean hasAnyOrderNo = false;
        for (DailyReportData dr : dailyReports) {
            String orderNo = trimToNull(dr.getOrderNo());
            if (orderNo == null) {
                continue;
            }
            hasAnyOrderNo = true;
            for (String prefix : TT_ORDER_NO_PREFIXES) {
                if (orderNo.startsWith(prefix)) {
                    return PAYMENT_TT;
                }
            }
        }
        return hasAnyOrderNo ? PAYMENT_GN : null;
    }

    private static boolean containsIgnoreCase(String haystack, String needle) {
        if (!StringUtils.hasText(haystack) || !StringUtils.hasText(needle)) {
            return false;
        }
        return haystack.trim().toUpperCase().contains(needle.trim().toUpperCase());
    }

    private static boolean tradePartnerMatched(String actual) {
        if (!StringUtils.hasText(actual)) {
            return false;
        }
        String normalizedActual = actual.trim().toUpperCase();
        String expected = EXPECTED_TRADE_PARTNER.toUpperCase();
        return normalizedActual.equals(expected)
                || normalizedActual.contains(expected)
                || expected.contains(normalizedActual);
    }

    private static BigDecimal sumDistinctLinePaymentAmounts(List<ImportDeclarationExcelRow> rows) {
        Map<String, BigDecimal> byLine = new LinkedHashMap<>();
        for (ImportDeclarationExcelRow row : rows) {
            ImportDeclarationLine line = row.getLine();
            ImportDeclarationSpec spec = row.getSpec();
            if (line == null || spec == null || line.getLinePaymentAmount() == null) {
                continue;
            }
            String lineNo = trimToNull(spec.getLineNo());
            if (lineNo == null) {
                continue;
            }
            byLine.putIfAbsent(lineNo, line.getLinePaymentAmount());
        }
        BigDecimal sum = BigDecimal.ZERO;
        for (BigDecimal amount : byLine.values()) {
            sum = sum.add(amount);
        }
        return byLine.isEmpty() ? null : sum;
    }

    private static BigDecimal sumExtendedPrice(List<DailyReportData> dailyReports) {
        if (dailyReports == null || dailyReports.isEmpty()) {
            return null;
        }
        BigDecimal sum = BigDecimal.ZERO;
        boolean any = false;
        for (DailyReportData dr : dailyReports) {
            if (dr.getExtendedPrice() == null) {
                continue;
            }
            sum = sum.add(dr.getExtendedPrice());
            any = true;
        }
        return any ? sum : null;
    }

    private static Map<String, List<ImportDeclarationExcelRow>> groupByLineNo(
            List<ImportDeclarationExcelRow> rows
    ) {
        Map<String, List<ImportDeclarationExcelRow>> map = new LinkedHashMap<>();
        for (ImportDeclarationExcelRow row : rows) {
            String lineNo = row.getSpec() != null ? trimToNull(row.getSpec().getLineNo()) : null;
            if (lineNo == null) {
                lineNo = "";
            }
            map.computeIfAbsent(lineNo, ignored -> new ArrayList<>()).add(row);
        }
        return map;
    }

    private static Map<String, String> indexHsByPartNumber(List<PartMasterHsCompareSource> sources) {
        Map<String, String> map = new HashMap<>();
        if (sources == null) {
            return map;
        }
        for (PartMasterHsCompareSource source : sources) {
            String partNumber = trimToNull(source.getPartNumber());
            if (partNumber == null || map.containsKey(partNumber)) {
                continue;
            }
            map.put(partNumber, trimToNull(source.getHsCode()));
        }
        return map;
    }

    private static String firstNonBlankIncoterm(List<DailyReportData> dailyReports) {
        if (dailyReports == null) {
            return null;
        }
        return dailyReports.stream()
                .sorted(Comparator.comparing(DailyReportData::getId, Comparator.nullsLast(Long::compareTo)))
                .map(DailyReportData::getIncoTerm)
                .map(DeclarationPrevalidationEngine::trimToNull)
                .filter(Objects::nonNull)
                .findFirst()
                .orElse(null);
    }

    private DeclarationPrevalidationItem item(
            String section,
            String lineNo,
            String rowNo,
            String fieldKey,
            String fieldLabel,
            String leftValue,
            String rightValue,
            boolean matched,
            int[] sortOrder
    ) {
        return DeclarationPrevalidationItem.builder()
                .section(section)
                .lineNo(lineNo)
                .rowNo(rowNo)
                .fieldKey(fieldKey)
                .fieldLabel(fieldLabel)
                .leftValue(leftValue)
                .rightValue(rightValue)
                .matched(matched)
                .sortOrder(sortOrder[0]++)
                .build();
    }

    private String formatDecimal(BigDecimal value) {
        return fieldEquivalencePolicy.formatDecimal(value);
    }

    private static String formatQty(Integer qty) {
        return qty == null ? null : String.valueOf(qty);
    }

    private static String trimToNull(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }

    private record DeclRowView(
            String lineNo,
            String rowNo,
            String spec1,
            String quantity,
            String quantityUnit,
            String unitPrice,
            String amount,
            String originCountryCode
    ) {
        static DeclRowView from(ImportDeclarationExcelRow row) {
            if (row == null || row.getSpec() == null) {
                return null;
            }
            ImportDeclarationSpec spec = row.getSpec();
            ImportDeclarationLine line = row.getLine();
            return new DeclRowView(
                    trimToNull(spec.getLineNo()),
                    trimToNull(spec.getRowNo()),
                    trimToNull(spec.getSpec1()),
                    formatDecimalStatic(spec.getItemQuantity()),
                    trimToNull(spec.getItemQuantityUnit()),
                    formatDecimalStatic(spec.getUnitPrice()),
                    formatDecimalStatic(spec.getAmount()),
                    line != null ? trimToNull(line.getOriginCountryCode()) : null
            );
        }
    }

    private static String formatDecimalStatic(BigDecimal value) {
        if (value == null) {
            return null;
        }
        return value.stripTrailingZeros().toPlainString();
    }
}
