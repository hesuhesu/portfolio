package com.ctl.progress.mapper;

import com.ctl.common.entity.DailyReportData;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.dto.ImportDeclarationCompareSource;
import com.ctl.progress.dto.res.DeclDrCompareRes;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

@Component
@RequiredArgsConstructor
public class DeclDrCompareResponseMapper {

    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    public DeclDrCompareRes toRes(
            String invoiceNo,
            List<ImportDeclarationCompareSource> declarations,
            List<DailyReportData> dailyReports
    ) {
        Set<Long> usedDrIds = new HashSet<>();
        List<DeclDrCompareRes.LineCompareItem> lines = declarations.stream()
                .map(decl -> mapLineComparison(decl, dailyReports, usedDrIds))
                .toList();

        boolean fullyMatched = !declarations.isEmpty()
                && lines.stream().allMatch(this::isLineFullyMatched);

        return DeclDrCompareRes.builder()
                .invoiceNo(invoiceNo)
                .fullyMatched(fullyMatched)
                .declarationLineCount(declarations.size())
                .dailyReportLineCount(dailyReports.size())
                .lines(lines)
                .build();
    }

    private boolean isLineFullyMatched(DeclDrCompareRes.LineCompareItem item) {
        return item.isLineMatched()
                && item.getQuantity().isExactMatched()
                && item.getQuantityUnit().isExactMatched()
                && item.getOrigin().isExactMatched()
                && item.getUnitPrice().isExactMatched()
                && item.getAmount().isExactMatched();
    }

    private DeclDrCompareRes.LineCompareItem mapLineComparison(
            ImportDeclarationCompareSource decl,
            List<DailyReportData> dailyReports,
            Set<Long> usedDrIds
    ) {
        DailyReportData matchedDr = findMatchedDailyReport(decl.getMaterialNo(), dailyReports, usedDrIds);
        if (matchedDr != null && matchedDr.getId() != null) {
            usedDrIds.add(matchedDr.getId());
        }

        String drQty = matchedDr != null && matchedDr.getQty() != null
                ? String.valueOf(matchedDr.getQty())
                : null;
        String drUnitPrice = matchedDr != null
                ? fieldEquivalencePolicy.formatDecimal(matchedDr.getUnitPrice())
                : null;
        String drExtendedPrice = matchedDr != null
                ? fieldEquivalencePolicy.formatDecimal(matchedDr.getExtendedPrice())
                : null;

        return DeclDrCompareRes.LineCompareItem.builder()
                .managementNo(decl.getManagementNo())
                .lineNo(decl.getLineNo())
                .rowNo(decl.getRowNo())
                .materialNo(decl.getMaterialNo())
                .matchedDrMaterialNo(matchedDr != null ? matchedDr.getMaterialNo() : null)
                .matchedDrLineNo(matchedDr != null ? matchedDr.getLineNo() : null)
                .lineMatched(matchedDr != null)
                .quantity(buildNumericCompare(
                        fieldEquivalencePolicy.formatDecimal(decl.getItemQuantity()),
                        drQty
                ))
                .quantityUnit(buildTextCompare(decl.getItemQuantityUnit(), matchedDr != null ? matchedDr.getUom() : null))
                .origin(buildTextCompare(
                        decl.getOriginCountryCode(),
                        matchedDr != null ? matchedDr.getCoo() : null
                ))
                .unitPrice(buildNumericCompare(
                        fieldEquivalencePolicy.formatDecimal(decl.getUnitPrice()),
                        drUnitPrice
                ))
                .amount(buildNumericCompare(
                        fieldEquivalencePolicy.formatDecimal(decl.getAmount()),
                        drExtendedPrice
                ))
                .build();
    }

    private DailyReportData findMatchedDailyReport(
            String materialNo,
            List<DailyReportData> dailyReports,
            Set<Long> usedDrIds
    ) {
        String normalizedMaterialNo = normalizeKey(materialNo);
        if (!StringUtils.hasText(normalizedMaterialNo)) {
            return null;
        }

        return dailyReports.stream()
                .filter(row -> row.getId() == null || !usedDrIds.contains(row.getId()))
                .filter(row -> normalizedMaterialNo.equalsIgnoreCase(normalizeKey(row.getMaterialNo())))
                .findFirst()
                .orElse(null);
    }

    private DeclDrCompareRes.NumericCompare buildNumericCompare(String declarationValue, String drValue) {
        BigDecimal declarationDecimal = fieldEquivalencePolicy.parseDecimal(declarationValue);
        BigDecimal drDecimal = fieldEquivalencePolicy.parseDecimal(drValue);
        boolean exactMatched = declarationDecimal != null
                && drDecimal != null
                && declarationDecimal.compareTo(drDecimal) == 0;

        String diffAmount = null;
        String diffPercent = null;
        if (declarationDecimal != null && drDecimal != null) {
            BigDecimal diff = declarationDecimal.subtract(drDecimal).abs();
            diffAmount = fieldEquivalencePolicy.formatDecimal(diff);

            if (drDecimal.compareTo(BigDecimal.ZERO) != 0) {
                BigDecimal ratio = diff
                        .multiply(BigDecimal.valueOf(100))
                        .divide(drDecimal.abs(), 4, RoundingMode.HALF_UP);
                diffPercent = fieldEquivalencePolicy.formatDecimal(ratio);
            }
        }

        return DeclDrCompareRes.NumericCompare.builder()
                .declarationValue(declarationValue)
                .dailyReportValue(drValue)
                .exactMatched(exactMatched)
                .differenceAmount(diffAmount)
                .differencePercent(diffPercent)
                .build();
    }

    private DeclDrCompareRes.TextCompare buildTextCompare(String declarationValue, String drValue) {
        return DeclDrCompareRes.TextCompare.builder()
                .declarationValue(declarationValue)
                .dailyReportValue(drValue)
                .exactMatched(fieldEquivalencePolicy.equivalentText(declarationValue, drValue))
                .build();
    }

    private static String normalizeKey(String value) {
        return StringUtils.hasText(value) ? value.trim() : null;
    }
}
