package com.ctl.progress.mapper;

import com.ctl.common.entity.InvoiceOcr;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.dto.ImportDeclarationCompareSource;
import com.ctl.progress.dto.res.InvDeclCompareRes;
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
public class InvDeclCompareResponseMapper {

    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    public InvDeclCompareRes toRes(
            String invoiceNo,
            List<InvoiceOcr> invoices,
            List<ImportDeclarationCompareSource> declarations
    ) {
        Set<Long> usedDeclarationIds = new HashSet<>();
        List<InvDeclCompareRes.LineCompareItem> lines = invoices.stream()
                .map(invoiceLine -> mapLineComparison(invoiceLine, declarations, usedDeclarationIds))
                .toList();

        boolean fullyMatched = !invoices.isEmpty()
                && lines.stream().allMatch(this::isLineFullyMatched);

        return InvDeclCompareRes.builder()
                .invoiceNo(invoiceNo)
                .fullyMatched(fullyMatched)
                .invoiceLineCount(invoices.size())
                .declarationLineCount(declarations.size())
                .lines(lines)
                .build();
    }

    private boolean isLineFullyMatched(InvDeclCompareRes.LineCompareItem item) {
        return item.isLineMatched()
                && item.getQuantity().isExactMatched()
                && item.getQuantityUnit().isExactMatched()
                && item.getOrigin().isExactMatched()
                && item.getUnitPrice().isExactMatched()
                && item.getAmount().isExactMatched()
                && item.getHsCode().isExactMatched();
    }

    private InvDeclCompareRes.LineCompareItem mapLineComparison(
            InvoiceOcr invoiceLine,
            List<ImportDeclarationCompareSource> declarations,
            Set<Long> usedDeclarationIds
    ) {
        ImportDeclarationCompareSource matchedDecl =
                findMatchedDeclaration(invoiceLine.getMaterialNo(), declarations, usedDeclarationIds);
        if (matchedDecl != null && matchedDecl.getId() != null) {
            usedDeclarationIds.add(matchedDecl.getId());
        }

        String declarationQty = matchedDecl != null
                ? fieldEquivalencePolicy.formatDecimal(matchedDecl.getItemQuantity())
                : null;
        String declarationUnitPrice = matchedDecl != null
                ? fieldEquivalencePolicy.formatDecimal(matchedDecl.getUnitPrice())
                : null;
        String declarationAmount = matchedDecl != null
                ? fieldEquivalencePolicy.formatDecimal(matchedDecl.getAmount())
                : null;

        return InvDeclCompareRes.LineCompareItem.builder()
                .lineNo(invoiceLine.getLineNo())
                .materialNo(invoiceLine.getMaterialNo())
                .matchedDeclarationManagementNo(matchedDecl != null ? matchedDecl.getManagementNo() : null)
                .matchedDeclarationLineNo(matchedDecl != null ? matchedDecl.getLineNo() : null)
                .matchedDeclarationRowNo(matchedDecl != null ? matchedDecl.getRowNo() : null)
                .lineMatched(matchedDecl != null)
                .quantity(buildNumericCompare(invoiceLine.getQuantity(), declarationQty))
                .quantityUnit(buildTextCompare(
                        invoiceLine.getUom(),
                        matchedDecl != null ? matchedDecl.getItemQuantityUnit() : null
                ))
                .origin(buildTextCompare(
                        invoiceLine.getCoo(),
                        matchedDecl != null ? matchedDecl.getOriginCountryCode() : null
                ))
                .unitPrice(buildNumericCompare(invoiceLine.getUnitPrice(), declarationUnitPrice))
                .amount(buildNumericCompare(resolveInvoiceExtendedPrice(invoiceLine), declarationAmount))
                .hsCode(buildTextCompare(
                        invoiceLine.getHsCode(),
                        matchedDecl != null ? matchedDecl.getHsCode() : null
                ))
                .build();
    }

    private ImportDeclarationCompareSource findMatchedDeclaration(
            String materialNo,
            List<ImportDeclarationCompareSource> declarations,
            Set<Long> usedDeclarationIds
    ) {
        String normalizedMaterialNo = normalizeKey(materialNo);
        if (!StringUtils.hasText(normalizedMaterialNo)) {
            return null;
        }

        return declarations.stream()
                .filter(row -> row.getId() == null || !usedDeclarationIds.contains(row.getId()))
                .filter(row -> normalizedMaterialNo.equalsIgnoreCase(normalizeKey(row.getMaterialNo())))
                .findFirst()
                .orElse(null);
    }

    private String resolveInvoiceExtendedPrice(InvoiceOcr invoiceLine) {
        if (StringUtils.hasText(invoiceLine.getExtendedPrice())) {
            return invoiceLine.getExtendedPrice().trim();
        }
        BigDecimal qty = fieldEquivalencePolicy.parseDecimal(invoiceLine.getQuantity());
        BigDecimal unitPrice = fieldEquivalencePolicy.parseDecimal(invoiceLine.getUnitPrice());
        if (qty == null || unitPrice == null) {
            return null;
        }
        return fieldEquivalencePolicy.formatDecimal(qty.multiply(unitPrice));
    }

    private InvDeclCompareRes.NumericCompare buildNumericCompare(String invoiceValue, String declarationValue) {
        BigDecimal invoiceDecimal = fieldEquivalencePolicy.parseDecimal(invoiceValue);
        BigDecimal declarationDecimal = fieldEquivalencePolicy.parseDecimal(declarationValue);
        boolean exactMatched = invoiceDecimal != null
                && declarationDecimal != null
                && invoiceDecimal.compareTo(declarationDecimal) == 0;

        String diffAmount = null;
        String diffPercent = null;
        if (invoiceDecimal != null && declarationDecimal != null) {
            BigDecimal diff = invoiceDecimal.subtract(declarationDecimal).abs();
            diffAmount = fieldEquivalencePolicy.formatDecimal(diff);

            if (declarationDecimal.compareTo(BigDecimal.ZERO) != 0) {
                BigDecimal ratio = diff
                        .multiply(BigDecimal.valueOf(100))
                        .divide(declarationDecimal.abs(), 4, RoundingMode.HALF_UP);
                diffPercent = fieldEquivalencePolicy.formatDecimal(ratio);
            }
        }

        return InvDeclCompareRes.NumericCompare.builder()
                .invoiceValue(invoiceValue)
                .declarationValue(declarationValue)
                .exactMatched(exactMatched)
                .differenceAmount(diffAmount)
                .differencePercent(diffPercent)
                .build();
    }

    private InvDeclCompareRes.TextCompare buildTextCompare(String invoiceValue, String declarationValue) {
        return InvDeclCompareRes.TextCompare.builder()
                .invoiceValue(invoiceValue)
                .declarationValue(declarationValue)
                .exactMatched(fieldEquivalencePolicy.equivalentText(invoiceValue, declarationValue))
                .build();
    }

    private static String normalizeKey(String value) {
        return StringUtils.hasText(value) ? value.trim() : null;
    }
}
