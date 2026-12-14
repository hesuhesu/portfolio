package com.ctl.declaration.prevalidation;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.DeclarationPrevalidation;
import com.ctl.common.entity.DeclarationPrevalidationItem;
import com.ctl.common.entity.ProgressStatus;
import com.ctl.declaration.prevalidation.mapper.DeclarationPrevalidationMapper;
import com.ctl.declaration.support.ImportDeclarationExcelRow;
import com.ctl.progress.dto.PartMasterHsCompareSource;
import com.ctl.progress.mapper.DeclPmHsCompareResponseMapper;
import com.ctl.progress.mapper.RuleToolMapper;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

/** 사전검증 결과 저장 — 업로드 트랜잭션과 분리된 REQUIRES_NEW */
@Service
@RequiredArgsConstructor
public class DeclarationPrevalidationWriter {

    private final DeclarationPrevalidationEngine engine;
    private final DeclarationPrevalidationMapper declarationPrevalidationMapper;
    private final RuleToolMapper ruleToolMapper;

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void write(
            Long fileId,
            ProgressStatus progress,
            String invoiceNo,
            List<ImportDeclarationExcelRow> invoiceRows
    ) {
        List<DailyReportData> dailyReports = ruleToolMapper.findDailyReportByDeliveryNo(invoiceNo);

        List<String> partNumbers = collectPartNumbers(invoiceRows);
        List<PartMasterHsCompareSource> partMasterHs = List.of();
        if (progress.getCompanyId() != null && !partNumbers.isEmpty()) {
            partMasterHs = ruleToolMapper.findPartMasterHsByCompanyIdAndPartNumbers(
                    progress.getCompanyId(),
                    DeclPmHsCompareResponseMapper.PART_NUMBER_LABEL,
                    DeclPmHsCompareResponseMapper.HS_CODE_LABEL,
                    partNumbers
            );
        }

        List<DeclarationPrevalidationItem> items =
                engine.compare(invoiceRows, dailyReports, partMasterHs);
        boolean fullyMatched = !items.isEmpty()
                && items.stream().allMatch(item -> Boolean.TRUE.equals(item.getMatched()));

        String declarationNo = invoiceRows.stream()
                .map(row -> row.getHeader() != null ? row.getHeader().getDeclarationNo() : null)
                .filter(StringUtils::hasText)
                .map(String::trim)
                .findFirst()
                .orElse(null);

        declarationPrevalidationMapper.deleteItemsByProgressStatusId(progress.getId());
        declarationPrevalidationMapper.deleteByProgressStatusId(progress.getId());

        DeclarationPrevalidation entity = DeclarationPrevalidation.builder()
                .progressStatusId(progress.getId())
                .declarationNo(declarationNo)
                .invoiceNo(invoiceNo)
                .fileId(fileId)
                .fullyMatched(fullyMatched)
                .build();
        declarationPrevalidationMapper.insert(entity);

        for (DeclarationPrevalidationItem item : items) {
            item.setPrevalidationId(entity.getId());
            declarationPrevalidationMapper.insertItem(item);
        }
    }

    private static List<String> collectPartNumbers(List<ImportDeclarationExcelRow> rows) {
        Set<String> partNumbers = new LinkedHashSet<>();
        for (ImportDeclarationExcelRow row : rows) {
            if (row.getSpec() == null || !StringUtils.hasText(row.getSpec().getSpec1())) {
                continue;
            }
            partNumbers.add(row.getSpec().getSpec1().trim());
        }
        return new ArrayList<>(partNumbers);
    }
}
