package com.ctl.progress.service;

import com.ctl.common.entity.InvoiceOcr;
import com.ctl.progress.comparison.mapper.OriginDataComparisonMapper;
import com.ctl.progress.comparison.policy.FieldEquivalencePolicy;
import com.ctl.progress.dto.PartMasterHsCompareSource;
import com.ctl.progress.dto.RecentImportDeclarationMatchSource;
import com.ctl.progress.dto.res.InvDeclCompareRes;
import com.ctl.progress.dto.res.RecentDeclarationHsCodeCompareRes;
import com.ctl.progress.dto.res.WorkProgressRecentDeclarationMatchRes;
import com.ctl.progress.mapper.DeclPmHsCompareResponseMapper;
import com.ctl.progress.mapper.RuleToolMapper;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

/** 최근 수입 신고(오늘-1년) 규격1 ↔ INV material_no 매칭 */
@Service
@RequiredArgsConstructor
public class RecentImportDeclarationMatchService {

    private final OriginDataComparisonMapper originDataComparisonMapper;
    private final RuleToolMapper ruleToolMapper;
    private final FieldEquivalencePolicy fieldEquivalencePolicy;

    public WorkProgressRecentDeclarationMatchRes matchByInvoiceNo(String invoiceNo, Long companyId) {
        LocalDate toDate = LocalDate.now();
        LocalDate fromDate = toDate.minusYears(1);

        if (!StringUtils.hasText(invoiceNo)) {
            return emptyResult(fromDate, toDate);
        }

        List<InvoiceOcr> invoiceLines = originDataComparisonMapper.findInvoiceOcrByInvoiceNo(invoiceNo);
        if (invoiceLines.isEmpty()) {
            return emptyResult(fromDate, toDate);
        }

        List<String> materialNos = invoiceLines.stream()
                .map(InvoiceOcr::getMaterialNo)
                .filter(StringUtils::hasText)
                .map(String::trim)
                .distinct()
                .toList();

        Map<String, RecentImportDeclarationMatchSource> latestBySpec1 = new HashMap<>();
        if (!materialNos.isEmpty()) {
            List<RecentImportDeclarationMatchSource> recentDeclarations =
                    originDataComparisonMapper.findRecentImportDeclarationsBySpec1(
                            invoiceNo,
                            materialNos,
                            fromDate,
                            toDate
                    );
            for (RecentImportDeclarationMatchSource row : recentDeclarations) {
                String key = normalizeKey(row.getSpec1());
                if (key == null || latestBySpec1.containsKey(key)) {
                    continue;
                }
                // SQL이 최신순이므로 첫 행만 채택
                latestBySpec1.put(key, row);
            }
        }

        Map<String, String> partMasterHsByPartNumber = loadPartMasterHsByPartNumber(
                companyId,
                latestBySpec1
        );

        List<WorkProgressRecentDeclarationMatchRes.Item> items = new ArrayList<>();
        int matchedCount = 0;

        for (InvoiceOcr line : invoiceLines) {
            String materialNo = StringUtils.hasText(line.getMaterialNo()) ? line.getMaterialNo().trim() : null;
            RecentImportDeclarationMatchSource matched = findMatch(materialNo, latestBySpec1);

            boolean matchedFlag = matched != null;
            if (matchedFlag) {
                matchedCount++;
            }

            String declarationUnitPrice = matched != null
                    ? fieldEquivalencePolicy.formatDecimal(matched.getUnitPrice())
                    : null;

            String partMasterHs = null;
            if (matched != null) {
                String specKey = normalizeKey(matched.getSpec1());
                if (specKey != null) {
                    partMasterHs = partMasterHsByPartNumber.get(specKey);
                }
            }

            items.add(WorkProgressRecentDeclarationMatchRes.Item.builder()
                    .lineNo(line.getLineNo())
                    .materialNo(materialNo)
                    .matched(matchedFlag)
                    .matchedSpec1(matched != null ? matched.getSpec1() : null)
                    .declarationNo(matched != null ? matched.getDeclarationNo() : null)
                    .managementNo(matched != null ? matched.getManagementNo() : null)
                    .approvalDate(matched != null ? matched.getApprovalDate() : null)
                    .declarationLineNo(matched != null ? matched.getLineNo() : null)
                    .declarationRowNo(matched != null ? matched.getRowNo() : null)
                    .unitPrice(buildNumericCompare(line.getUnitPrice(), declarationUnitPrice))
                    .hsCode(buildHsCodeCompare(
                            partMasterHs,
                            matched != null ? matched.getHsCode() : null
                    ))
                    .build());
        }

        return WorkProgressRecentDeclarationMatchRes.builder()
                .fromDate(fromDate)
                .toDate(toDate)
                .invoiceMaterialCount(invoiceLines.size())
                .matchedCount(matchedCount)
                .items(items)
                .build();
    }

    private Map<String, String> loadPartMasterHsByPartNumber(
            Long companyId,
            Map<String, RecentImportDeclarationMatchSource> latestBySpec1
    ) {
        Map<String, String> indexed = new HashMap<>();
        if (companyId == null || latestBySpec1.isEmpty()) {
            return indexed;
        }

        List<String> partNumbers = latestBySpec1.values().stream()
                .map(RecentImportDeclarationMatchSource::getSpec1)
                .filter(StringUtils::hasText)
                .map(String::trim)
                .distinct()
                .toList();
        if (partNumbers.isEmpty()) {
            return indexed;
        }

        List<PartMasterHsCompareSource> partMasters =
                ruleToolMapper.findPartMasterHsByCompanyIdAndPartNumbers(
                        companyId,
                        DeclPmHsCompareResponseMapper.PART_NUMBER_LABEL,
                        DeclPmHsCompareResponseMapper.HS_CODE_LABEL,
                        partNumbers
                );

        for (PartMasterHsCompareSource row : partMasters) {
            String key = normalizeKey(row.getPartNumber());
            if (key == null || indexed.containsKey(key)) {
                continue;
            }
            indexed.put(key, row.getHsCode());
        }
        return indexed;
    }

    private RecentImportDeclarationMatchSource findMatch(
            String materialNo,
            Map<String, RecentImportDeclarationMatchSource> latestBySpec1
    ) {
        String key = normalizeKey(materialNo);
        if (key == null) {
            return null;
        }
        return latestBySpec1.get(key);
    }

    private WorkProgressRecentDeclarationMatchRes emptyResult(LocalDate fromDate, LocalDate toDate) {
        return WorkProgressRecentDeclarationMatchRes.builder()
                .fromDate(fromDate)
                .toDate(toDate)
                .invoiceMaterialCount(0)
                .matchedCount(0)
                .items(List.of())
                .build();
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

    private RecentDeclarationHsCodeCompareRes buildHsCodeCompare(
            String partMasterValue,
            String declarationValue
    ) {
        return RecentDeclarationHsCodeCompareRes.builder()
                .partMasterValue(partMasterValue)
                .declarationValue(declarationValue)
                .exactMatched(fieldEquivalencePolicy.equivalentText(partMasterValue, declarationValue))
                .build();
    }

    private static String normalizeKey(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim().toLowerCase(Locale.ROOT);
    }
}
