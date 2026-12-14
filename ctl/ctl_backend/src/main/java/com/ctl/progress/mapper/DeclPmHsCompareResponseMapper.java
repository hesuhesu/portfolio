package com.ctl.progress.mapper;

import com.ctl.progress.dto.ImportDeclarationCompareSource;
import com.ctl.progress.dto.PartMasterHsCompareSource;
import com.ctl.progress.dto.res.DeclPmHsCompareRes;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

/**
 * 신고서 규격1(세번) ↔ 파트마스터 EAV HS CODE 비교.
 * 동일 규격1(spec_1)이 여러 건이면 approval_date(수리일자)가 가장 최신인 건만 사용.
 */
@Component
public class DeclPmHsCompareResponseMapper {

    public static final String PART_NUMBER_LABEL = "Part number";
    public static final String HS_CODE_LABEL = "HS CODE";

    public DeclPmHsCompareRes toRes(
            String invoiceNo,
            Long companyId,
            List<ImportDeclarationCompareSource> declarations,
            List<PartMasterHsCompareSource> partMasters
    ) {
        Map<String, String> hsByPartNumber = indexHsByPartNumber(partMasters);
        List<ImportDeclarationCompareSource> uniqueDeclarations =
                uniqueByMaterialNoLatestApproval(declarations);

        List<DeclPmHsCompareRes.LineCompareItem> lines = uniqueDeclarations.stream()
                .map(decl -> mapLineComparison(decl, hsByPartNumber))
                .toList();

        int matchedCount = (int) lines.stream().filter(DeclPmHsCompareRes.LineCompareItem::isLineMatched).count();
        boolean fullyMatched = !uniqueDeclarations.isEmpty()
                && lines.stream().allMatch(item -> item.isLineMatched() && item.isHsMatched());

        return DeclPmHsCompareRes.builder()
                .invoiceNo(invoiceNo)
                .companyId(companyId)
                .fullyMatched(fullyMatched)
                .declarationLineCount(uniqueDeclarations.size())
                .partMasterMatchedCount(matchedCount)
                .lines(lines)
                .build();
    }

    private DeclPmHsCompareRes.LineCompareItem mapLineComparison(
            ImportDeclarationCompareSource decl,
            Map<String, String> hsByPartNumber
    ) {
        String materialKey = normalizeKey(decl.getMaterialNo());
        boolean lineMatched = materialKey != null && hsByPartNumber.containsKey(materialKey);
        String partMasterHs = lineMatched ? hsByPartNumber.get(materialKey) : null;
        String declarationHs = decl.getHsCode();

        return DeclPmHsCompareRes.LineCompareItem.builder()
                .managementNo(decl.getManagementNo())
                .lineNo(decl.getLineNo())
                .rowNo(decl.getRowNo())
                .materialNo(decl.getMaterialNo())
                .matchedPartMasterMaterialNumber(lineMatched ? decl.getMaterialNo() : null)
                .lineMatched(lineMatched)
                .declarationHs(declarationHs)
                .partMasterHs(partMasterHs)
                .hsMatched(equivalentTrimmed(declarationHs, partMasterHs))
                .build();
    }

    /** 동일 규격1은 수리일자(YYYYMMDD) 최신 건만 남긴다. 동일이면 id 큰 쪽. */
    private static List<ImportDeclarationCompareSource> uniqueByMaterialNoLatestApproval(
            List<ImportDeclarationCompareSource> declarations
    ) {
        Map<String, ImportDeclarationCompareSource> unique = new LinkedHashMap<>();
        for (ImportDeclarationCompareSource decl : declarations) {
            String key = normalizeKey(decl.getMaterialNo());
            if (key == null) {
                continue;
            }
            ImportDeclarationCompareSource existing = unique.get(key);
            if (existing == null || isPreferableByApprovalDate(decl, existing)) {
                unique.put(key, decl);
            }
        }
        return new ArrayList<>(unique.values());
    }

    private static boolean isPreferableByApprovalDate(
            ImportDeclarationCompareSource candidate,
            ImportDeclarationCompareSource existing
    ) {
        int dateCmp = compareApprovalDate(candidate.getApprovalDate(), existing.getApprovalDate());
        if (dateCmp != 0) {
            return dateCmp > 0;
        }
        Long candidateId = candidate.getId();
        Long existingId = existing.getId();
        if (candidateId != null && existingId != null) {
            return candidateId > existingId;
        }
        return false;
    }

    /** YYYYMMDD 문자열 비교. 유효한 날짜가 없는 쪽보다 있는 쪽을 우선. */
    private static int compareApprovalDate(String left, String right) {
        boolean leftOk = isYyyyMmDd(left);
        boolean rightOk = isYyyyMmDd(right);
        if (leftOk && rightOk) {
            return left.trim().compareTo(right.trim());
        }
        if (leftOk) {
            return 1;
        }
        if (rightOk) {
            return -1;
        }
        return 0;
    }

    private static boolean isYyyyMmDd(String value) {
        return StringUtils.hasText(value) && value.trim().matches("^[0-9]{8}$");
    }

    private static Map<String, String> indexHsByPartNumber(List<PartMasterHsCompareSource> partMasters) {
        Map<String, String> indexed = new HashMap<>();
        if (partMasters == null) {
            return indexed;
        }
        for (PartMasterHsCompareSource row : partMasters) {
            String key = normalizeKey(row.getPartNumber());
            if (key == null || indexed.containsKey(key)) {
                continue;
            }
            indexed.put(key, row.getHsCode());
        }
        return indexed;
    }

    /** 매칭/비교용 키 — trim만 적용 (대소문자 유지) */
    private static String normalizeKey(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }

    /** 세번 비교 — trim 후 완전 일치 (대소문자 구분) */
    private static boolean equivalentTrimmed(String left, String right) {
        if (left == null || right == null) {
            return false;
        }
        return left.trim().equals(right.trim());
    }
}
