package com.ctl.declaration.prevalidation;

import com.ctl.common.entity.DeclarationPrevalidation;
import com.ctl.common.entity.DeclarationPrevalidationItem;
import com.ctl.common.entity.ProgressStatus;
import com.ctl.declaration.prevalidation.dto.DeclarationPrevalidationFieldRes;
import com.ctl.declaration.prevalidation.dto.DeclarationPrevalidationLineRes;
import com.ctl.declaration.prevalidation.dto.DeclarationPrevalidationRes;
import com.ctl.declaration.prevalidation.dto.DeclarationPrevalidationRowRes;
import com.ctl.declaration.prevalidation.mapper.DeclarationPrevalidationMapper;
import com.ctl.declaration.support.ImportDeclarationExcelRow;
import com.ctl.progress.mapper.ProgressStatusMapper;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.SECTION_COMMON;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.SECTION_LINE;
import static com.ctl.declaration.prevalidation.DeclarationPrevalidationConstants.SECTION_LINE_ROW;

@Service
@RequiredArgsConstructor
@Slf4j
public class DeclarationPrevalidationService {

    private final DeclarationPrevalidationWriter declarationPrevalidationWriter;
    private final DeclarationPrevalidationMapper declarationPrevalidationMapper;
    private final ProgressStatusMapper progressStatusMapper;

    /**
     * 신고서 업로드 커밋 이후 호출.
     * component_1(=invoiceNo)별로 COMPLETE/AUTO progress 와 매핑되면 사전검증 수행·저장.
     */
    public void runAfterUpload(Long fileId, List<ImportDeclarationExcelRow> rows) {
        if (rows == null || rows.isEmpty()) {
            return;
        }

        Map<String, List<ImportDeclarationExcelRow>> byInvoice = groupByInvoiceNo(rows);
        for (Map.Entry<String, List<ImportDeclarationExcelRow>> entry : byInvoice.entrySet()) {
            String invoiceNo = entry.getKey();
            List<ImportDeclarationExcelRow> invoiceRows = entry.getValue();

            Optional<ProgressStatus> progressOpt =
                    progressStatusMapper.findCompleteOrAutoByInvoiceNo(invoiceNo);
            if (progressOpt.isEmpty()) {
                log.debug("사전검증 skip — COMPLETE/AUTO progress 없음. invoiceNo={}", invoiceNo);
                continue;
            }

            ProgressStatus progress = progressOpt.get();
            try {
                declarationPrevalidationWriter.write(fileId, progress, invoiceNo, invoiceRows);
            } catch (Exception ex) {
                log.warn("사전검증 실패 invoiceNo={}, progressId={}", invoiceNo, progress.getId(), ex);
            }
        }
    }

    @Transactional(readOnly = true)
    public DeclarationPrevalidationRes findByProgressStatusId(Long progressStatusId) {
        if (progressStatusId == null) {
            return null;
        }
        DeclarationPrevalidation header =
                declarationPrevalidationMapper.findByProgressStatusId(progressStatusId);
        if (header == null) {
            return null;
        }
        List<DeclarationPrevalidationItem> items =
                declarationPrevalidationMapper.findItemsByPrevalidationId(header.getId());
        return toRes(header, items);
    }

    private static Map<String, List<ImportDeclarationExcelRow>> groupByInvoiceNo(
            List<ImportDeclarationExcelRow> rows
    ) {
        Map<String, List<ImportDeclarationExcelRow>> map = new LinkedHashMap<>();
        for (ImportDeclarationExcelRow row : rows) {
            String invoiceNo = row.getSpec() != null && StringUtils.hasText(row.getSpec().getComponent1())
                    ? row.getSpec().getComponent1().trim()
                    : null;
            if (invoiceNo == null) {
                continue;
            }
            map.computeIfAbsent(invoiceNo, ignored -> new ArrayList<>()).add(row);
        }
        return map;
    }

    private static DeclarationPrevalidationRes toRes(
            DeclarationPrevalidation header,
            List<DeclarationPrevalidationItem> items
    ) {
        List<DeclarationPrevalidationFieldRes> commonFields = new ArrayList<>();
        Map<String, LineBuilder> lines = new LinkedHashMap<>();

        for (DeclarationPrevalidationItem item : items) {
            DeclarationPrevalidationFieldRes field = toField(item);
            String section = item.getSection();
            if (SECTION_COMMON.equals(section)) {
                commonFields.add(field);
                continue;
            }

            String lineKey = item.getLineNo() != null ? item.getLineNo() : "";
            LineBuilder lineBuilder = lines.computeIfAbsent(lineKey, LineBuilder::new);

            if (SECTION_LINE.equals(section)) {
                lineBuilder.fields.add(field);
            } else if (SECTION_LINE_ROW.equals(section)) {
                String rowKey = item.getRowNo() != null ? item.getRowNo() : "";
                lineBuilder.rows.computeIfAbsent(rowKey, ignored -> new ArrayList<>()).add(field);
            }
        }

        List<DeclarationPrevalidationLineRes> lineRes = new ArrayList<>();
        for (LineBuilder lineBuilder : lines.values()) {
            List<DeclarationPrevalidationRowRes> rowRes = new ArrayList<>();
            for (Map.Entry<String, List<DeclarationPrevalidationFieldRes>> rowEntry
                    : lineBuilder.rows.entrySet()) {
                rowRes.add(DeclarationPrevalidationRowRes.builder()
                        .rowNo(rowEntry.getKey().isEmpty() ? null : rowEntry.getKey())
                        .fields(rowEntry.getValue())
                        .build());
            }
            lineRes.add(DeclarationPrevalidationLineRes.builder()
                    .lineNo(lineBuilder.lineNo.isEmpty() ? null : lineBuilder.lineNo)
                    .fields(lineBuilder.fields)
                    .rows(rowRes)
                    .build());
        }

        return DeclarationPrevalidationRes.builder()
                .id(header.getId())
                .declarationNo(header.getDeclarationNo())
                .invoiceNo(header.getInvoiceNo())
                .fullyMatched(Boolean.TRUE.equals(header.getFullyMatched()))
                .createdAt(header.getCreatedAt())
                .commonFields(commonFields)
                .lines(lineRes)
                .build();
    }

    private static DeclarationPrevalidationFieldRes toField(DeclarationPrevalidationItem item) {
        return DeclarationPrevalidationFieldRes.builder()
                .fieldKey(item.getFieldKey())
                .fieldLabel(item.getFieldLabel())
                .leftValue(item.getLeftValue())
                .rightValue(item.getRightValue())
                .matched(Boolean.TRUE.equals(item.getMatched()))
                .build();
    }

    private static final class LineBuilder {
        private final String lineNo;
        private final List<DeclarationPrevalidationFieldRes> fields = new ArrayList<>();
        private final Map<String, List<DeclarationPrevalidationFieldRes>> rows = new LinkedHashMap<>();

        private LineBuilder(String lineNo) {
            this.lineNo = lineNo;
        }
    }
}
