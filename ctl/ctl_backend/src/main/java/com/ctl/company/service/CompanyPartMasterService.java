package com.ctl.company.service;

import com.ctl.common.entity.PartMaster;
import com.ctl.common.entity.PartMasterColumnDef;
import com.ctl.common.entity.PartMasterRow;
import com.ctl.common.entity.PartMasterValue;
import com.ctl.common.entity.enums.PartMasterColumnDataType;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.common.search.SearchFieldItem;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.company.dto.req.PartMasterColumnCreateItemReq;
import com.ctl.company.dto.req.PartMasterColumnCreateReq;
import com.ctl.company.dto.req.PartMasterColumnUpdateReq;
import com.ctl.company.dto.req.PartMasterRowCreateReq;
import com.ctl.company.dto.req.PartMasterRowListReq;
import com.ctl.company.dto.req.PartMasterRowValueItemReq;
import com.ctl.company.dto.res.PartMasterColumnNonNullCountRes;
import com.ctl.company.dto.res.PartMasterColumnRes;
import com.ctl.company.dto.res.PartMasterRowRes;
import com.ctl.company.dto.res.PartMasterRowValueRes;
import com.ctl.company.dto.res.PartMasterUploadRes;
import com.ctl.company.mapper.CompanyPartMasterMapper;
import com.ctl.company.support.PartMasterExcelParseResult;
import com.ctl.company.support.PartMasterExcelParser;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;
import static com.ctl.common.exception.enums.ExceptionEnum.PART_MASTER_COLUMN_LABEL_DUPLICATE;
import static com.ctl.common.exception.enums.ExceptionEnum.PART_MASTER_VALUE_TYPE_MISMATCH;

@Service
@RequiredArgsConstructor
@Slf4j
public class CompanyPartMasterService {

    private final CompanyPartMasterMapper companyPartMasterMapper;
    private final PartMasterExcelParser partMasterExcelParser;
    private final SearchFieldParser searchFieldParser;

    /** 업체 파트마스터 컬럼 정의 목록 조회 */
    @Transactional(readOnly = true)
    public List<PartMasterColumnRes> getColumns(Long companyId) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);
        return companyPartMasterMapper.findColumnsByPartMasterId(partMaster.getId());
    }

    /** 업체 파트마스터 데이터 목록 조회 (페이징·검색) */
    @Transactional(readOnly = true)
    public PageRes<PartMasterRowRes> getRows(Long companyId, PartMasterRowListReq req) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);

        PartMasterRowListReq pageReq = req != null ? req : new PartMasterRowListReq();
        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;
        String searchKeyword = normalizeSearchKeyword(pageReq.getSearchKeyword());

        List<PartMasterColumnRes> columnDefs =
                companyPartMasterMapper.findColumnsByPartMasterId(partMaster.getId());
        List<ResolvedSearchField> searchFields = resolvePartMasterRowSearchFields(
                pageReq.getSearchField(),
                columnDefs
        );

        int totalCount = companyPartMasterMapper.countRowsByPartMasterId(
                partMaster.getId(),
                searchKeyword,
                searchFields
        );
        if (totalCount == 0) {
            return PageRes.of(List.of(), page, size, totalCount);
        }

        List<PartMasterRowRes> rows = companyPartMasterMapper.findRowsByPartMasterId(
                partMaster.getId(),
                searchKeyword,
                searchFields,
                (page - 1) * size,
                size
        );

        List<Long> rowIds = rows.stream().map(PartMasterRowRes::getId).toList();
        List<PartMasterRowValueRes> batchValues = rowIds.isEmpty()
                ? List.of()
                : companyPartMasterMapper.findRowValueResByRowIds(rowIds);
        attachValues(rows, columnDefs, batchValues);

        return PageRes.of(rows, page, size, totalCount);
    }

    /** 업체 파트마스터에 컬럼 정의를 일괄 추가 */
    @Transactional
    public List<PartMasterColumnRes> createColumns(Long companyId, PartMasterColumnCreateReq req) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);

        validateUniqueLabels(partMaster.getId(), req.getColumns());

        List<Long> createdIds = new ArrayList<>();
        for (PartMasterColumnCreateItemReq item : req.getColumns()) {
            String label = item.getLabel().trim();
            PartMasterColumnDataType dataType = item.getDataType() != null
                    ? item.getDataType()
                    : PartMasterColumnDataType.STRING;

            PartMasterColumnDef columnDef = PartMasterColumnDef.builder()
                    .partMasterId(partMaster.getId())
                    .label(label)
                    .dataType(dataType)
                    .build();
            companyPartMasterMapper.insertPartMasterColumnDef(columnDef);
            createdIds.add(columnDef.getId());
        }

        List<PartMasterColumnRes> saved = companyPartMasterMapper.findColumnResByIds(createdIds);
        if (saved.size() != createdIds.size()) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        log.info("파트마스터 컬럼 등록 완료 - companyId={}, partMasterId={}, count={}",
                companyId, partMaster.getId(), saved.size());

        return saved;
    }

    /** 파트마스터 컬럼 정의 라벨 수정 */
    @Transactional
    public PartMasterColumnRes updateColumn(
            Long companyId,
            Long columnDefId,
            PartMasterColumnUpdateReq req
    ) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);

        PartMasterColumnRes existing = companyPartMasterMapper
                .findColumnResById(partMaster.getId(), columnDefId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        String label = req.getLabel().trim();
        if (companyPartMasterMapper.existsByPartMasterIdAndLabelExcludingId(
                partMaster.getId(), label, columnDefId)) {
            log.warn("파트마스터 컬럼 라벨 중복 - partMasterId={}, columnDefId={}, label={}",
                    partMaster.getId(), columnDefId, label);
            throw new CommonExceptions(PART_MASTER_COLUMN_LABEL_DUPLICATE);
        }

        if (label.equals(existing.getLabel())) {
            return existing;
        }

        companyPartMasterMapper.updatePartMasterColumnDef(PartMasterColumnDef.builder()
                .id(columnDefId)
                .partMasterId(partMaster.getId())
                .label(label)
                .build());

        PartMasterColumnRes saved = companyPartMasterMapper
                .findColumnResById(partMaster.getId(), columnDefId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        log.info("파트마스터 컬럼 수정 완료 - companyId={}, partMasterId={}, columnDefId={}, label={}",
                companyId, partMaster.getId(), columnDefId, label);

        return saved;
    }

    /** 컬럼의 null이 아닌 값 개수 조회 (공백만 있는 값 포함) */
    @Transactional(readOnly = true)
    public PartMasterColumnNonNullCountRes getColumnNonNullCount(Long companyId, Long columnDefId) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);

        PartMasterColumnRes column = companyPartMasterMapper
                .findColumnResById(partMaster.getId(), columnDefId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        int nonNullCount = companyPartMasterMapper.countNonNullValuesByColumnDefId(columnDefId);

        return PartMasterColumnNonNullCountRes.builder()
                .columnDefId(column.getId())
                .label(column.getLabel())
                .nonNullCount(nonNullCount)
                .build();
    }

    /** 컬럼 정의 삭제 (해당 컬럼의 value 일괄 삭제 후 컬럼 삭제) */
    @Transactional
    public void deleteColumn(Long companyId, Long columnDefId) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);

        companyPartMasterMapper.findColumnResById(partMaster.getId(), columnDefId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        int deletedValues = companyPartMasterMapper.deleteValuesByColumnDefId(columnDefId);
        int deletedColumn = companyPartMasterMapper.deleteColumnDefById(partMaster.getId(), columnDefId);
        if (deletedColumn == 0) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        log.info("파트마스터 컬럼 삭제 완료 - companyId={}, partMasterId={}, columnDefId={}, deletedValues={}",
                companyId, partMaster.getId(), columnDefId, deletedValues);
    }

    /** 단일 행 등록 */
    @Transactional
    public PartMasterRowRes createRow(Long companyId, PartMasterRowCreateReq req, Member member) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);

        List<PartMasterColumnRes> columnDefs =
                companyPartMasterMapper.findColumnsByPartMasterId(partMaster.getId());
        if (columnDefs.isEmpty()) {
            throw new CommonExceptions(INVALID_PARAMETER, " [등록된 파트마스터 컬럼 정의가 없습니다]");
        }

        Map<Long, String> rowValues = validateAndNormalizeRowValues(partMaster.getId(), columnDefs, req.getValues());
        Long actorId = member != null ? member.getId() : resolveCurrentMemberId();

        Long rowId = persistRow(partMaster.getId(), actorId, rowValues);
        PartMasterRowRes saved = requireRowRes(partMaster.getId(), rowId);

        log.info("파트마스터 단일 행 등록 완료 - companyId={}, partMasterId={}, rowId={}",
                companyId, partMaster.getId(), rowId);

        return saved;
    }

    /** 단일 행 수정 */
    @Transactional
    public PartMasterRowRes updateRow(
            Long companyId,
            Long rowId,
            PartMasterRowCreateReq req,
            Member member
    ) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);

        companyPartMasterMapper.findRowResById(partMaster.getId(), rowId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        List<PartMasterColumnRes> columnDefs =
                companyPartMasterMapper.findColumnsByPartMasterId(partMaster.getId());
        if (columnDefs.isEmpty()) {
            throw new CommonExceptions(INVALID_PARAMETER, " [등록된 파트마스터 컬럼 정의가 없습니다]");
        }

        Map<Long, String> rowValues = validateAndNormalizeRowValues(partMaster.getId(), columnDefs, req.getValues());
        Long actorId = member != null ? member.getId() : resolveCurrentMemberId();

        companyPartMasterMapper.updatePartMasterRow(PartMasterRow.builder()
                .id(rowId)
                .partMasterId(partMaster.getId())
                .updatedBy(actorId)
                .build());

        for (Map.Entry<Long, String> entry : rowValues.entrySet()) {
            companyPartMasterMapper.upsertPartMasterValue(PartMasterValue.builder()
                    .partMasterRowId(rowId)
                    .columnDefId(entry.getKey())
                    .value(entry.getValue())
                    .build());
        }

        PartMasterRowRes saved = requireRowRes(partMaster.getId(), rowId);

        log.info("파트마스터 단일 행 수정 완료 - companyId={}, partMasterId={}, rowId={}",
                companyId, partMaster.getId(), rowId);

        return saved;
    }

    /** 단일 행 삭제 */
    @Transactional
    public void deleteRow(Long companyId, Long rowId) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);

        companyPartMasterMapper.findRowResById(partMaster.getId(), rowId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        int deleted = companyPartMasterMapper.deletePartMasterRowById(partMaster.getId(), rowId);
        if (deleted == 0) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }

        log.info("파트마스터 단일 행 삭제 완료 - companyId={}, partMasterId={}, rowId={}",
                companyId, partMaster.getId(), rowId);
    }

    /** 엑셀 업로드: 헤더↔컬럼정의 매핑 후 row/value 누적 저장 */
    @Transactional
    public PartMasterUploadRes upload(Long companyId, MultipartFile file, Member member) {
        requireCompany(companyId);
        PartMaster partMaster = requirePartMasterOfCompany(companyId);

        List<PartMasterColumnRes> columnDefs =
                companyPartMasterMapper.findColumnsByPartMasterId(partMaster.getId());

        PartMasterExcelParseResult parseResult = partMasterExcelParser.parse(file, columnDefs);

        Long actorId = member != null ? member.getId() : resolveCurrentMemberId();

        int valueCount = 0;
        for (Map<Long, String> rowValues : parseResult.getRows()) {
            validateRowValueTypes(columnDefs, rowValues);
            persistRow(partMaster.getId(), actorId, rowValues);
            valueCount += rowValues.size();
        }

        log.info("파트마스터 업로드 완료 - companyId={}, partMasterId={}, rowCount={}, valueCount={}",
                companyId, partMaster.getId(), parseResult.getRows().size(), valueCount);

        return PartMasterUploadRes.builder()
                .fileName(file.getOriginalFilename())
                .partMasterId(partMaster.getId())
                .rowCount(parseResult.getRows().size())
                .valueCount(valueCount)
                .build();
    }

    private Map<Long, String> validateAndNormalizeRowValues(
            Long partMasterId,
            List<PartMasterColumnRes> columnDefs,
            List<PartMasterRowValueItemReq> values
    ) {
        Map<Long, PartMasterColumnRes> columnDefById = columnDefs.stream()
                .collect(Collectors.toMap(PartMasterColumnRes::getId, columnDef -> columnDef));

        Map<Long, String> rowValues = new LinkedHashMap<>();
        Set<Long> seenColumnDefIds = new HashSet<>();

        for (PartMasterRowValueItemReq item : values) {
            Long columnDefId = item.getColumnDefId();
            if (!seenColumnDefIds.add(columnDefId)) {
                log.warn("파트마스터 행 값 중복 columnDefId - partMasterId={}, columnDefId={}",
                        partMasterId, columnDefId);
                throw new CommonExceptions(INVALID_PARAMETER, " [중복된 컬럼 정의 PK]");
            }
            PartMasterColumnRes columnDef = columnDefById.get(columnDefId);
            if (columnDef == null) {
                log.warn("파트마스터 행 값 유효하지 않은 columnDefId - partMasterId={}, columnDefId={}",
                        partMasterId, columnDefId);
                throw new CommonExceptions(INVALID_PARAMETER, " [유효하지 않은 컬럼 정의 PK]");
            }

            String value = normalizeCellValue(item.getValue());
            validateValueType(columnDef, value);
            rowValues.put(columnDefId, value);
        }

        return rowValues;
    }

    private void validateRowValueTypes(
            List<PartMasterColumnRes> columnDefs,
            Map<Long, String> rowValues
    ) {
        Map<Long, PartMasterColumnRes> columnDefById = columnDefs.stream()
                .collect(Collectors.toMap(PartMasterColumnRes::getId, columnDef -> columnDef));

        for (Map.Entry<Long, String> entry : rowValues.entrySet()) {
            PartMasterColumnRes columnDef = columnDefById.get(entry.getKey());
            if (columnDef == null) {
                throw new CommonExceptions(INVALID_PARAMETER, " [유효하지 않은 컬럼 정의 PK]");
            }
            validateValueType(columnDef, entry.getValue());
        }
    }

    private void validateValueType(PartMasterColumnRes columnDef, String value) {
        if (value == null || columnDef.getDataType() != PartMasterColumnDataType.NUMBER) {
            return;
        }
        try {
            new BigDecimal(value.replace(",", ""));
        } catch (NumberFormatException e) {
            log.warn("파트마스터 NUMBER 타입 불일치 - columnDefId={}, label={}, value={}",
                    columnDef.getId(), columnDef.getLabel(), value);
            throw new CommonExceptions(
                    PART_MASTER_VALUE_TYPE_MISMATCH,
                    " [컬럼: " + columnDef.getLabel() + ", 값: " + value + "]"
            );
        }
    }

    private Long persistRow(Long partMasterId, Long actorId, Map<Long, String> rowValues) {
        PartMasterRow row = PartMasterRow.builder()
                .partMasterId(partMasterId)
                .createdBy(actorId)
                .updatedBy(actorId)
                .build();
        companyPartMasterMapper.insertPartMasterRow(row);

        if (!rowValues.isEmpty()) {
            List<PartMasterValue> values = new ArrayList<>();
            for (Map.Entry<Long, String> entry : rowValues.entrySet()) {
                values.add(PartMasterValue.builder()
                        .partMasterRowId(row.getId())
                        .columnDefId(entry.getKey())
                        .value(entry.getValue())
                        .build());
            }
            companyPartMasterMapper.insertPartMasterValues(values);
        }

        return row.getId();
    }

    private PartMasterRowRes requireRowRes(Long partMasterId, Long rowId) {
        PartMasterRowRes row = companyPartMasterMapper.findRowResById(partMasterId, rowId)
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        List<PartMasterColumnRes> columnDefs =
                companyPartMasterMapper.findColumnsByPartMasterId(partMasterId);
        List<PartMasterRowValueRes> batchValues =
                companyPartMasterMapper.findRowValueResByRowIds(List.of(rowId));
        attachValues(List.of(row), columnDefs, batchValues);
        return row;
    }

    private void attachValues(
            List<PartMasterRowRes> rows,
            List<PartMasterColumnRes> columnDefs,
            List<PartMasterRowValueRes> batchValues
    ) {
        // Collectors.toMap은 value null을 허용하지 않음 → put으로 적재
        Map<Long, Map<Long, String>> valuesByRowId = new HashMap<>();
        for (PartMasterRowValueRes cell : batchValues) {
            valuesByRowId
                    .computeIfAbsent(cell.getPartMasterRowId(), id -> new HashMap<>())
                    .put(cell.getColumnDefId(), cell.getValue());
        }

        for (PartMasterRowRes row : rows) {
            Map<Long, String> rowValues = valuesByRowId.getOrDefault(row.getId(), Map.of());
            List<PartMasterRowValueRes> merged = columnDefs.stream()
                    .map(columnDef -> PartMasterRowValueRes.builder()
                            .partMasterRowId(row.getId())
                            .columnDefId(columnDef.getId())
                            .label(columnDef.getLabel())
                            .dataType(columnDef.getDataType())
                            .value(rowValues.get(columnDef.getId()))
                            .build())
                    .toList();
            row.setValues(merged);
        }
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (!StringUtils.hasText(searchKeyword)) {
            return null;
        }
        return searchKeyword.trim();
    }

    /**
     * 파트마스터 행 searchField 해석.
     * updatedAt 은 고정 컬럼, column-{id} 는 해당 partMaster 소속 컬럼 정의만 허용.
     */
    private List<ResolvedSearchField> resolvePartMasterRowSearchFields(
            String searchFieldJson,
            List<PartMasterColumnRes> columnDefs
    ) {
        List<SearchFieldItem> items = searchFieldParser.parseItems(searchFieldJson);
        if (items.isEmpty()) {
            return List.of();
        }

        Set<Long> allowedColumnDefIds = columnDefs.stream()
                .map(PartMasterColumnRes::getId)
                .collect(Collectors.toSet());

        List<ResolvedSearchField> resolved = new ArrayList<>();
        for (SearchFieldItem item : items) {
            if (item == null) {
                continue;
            }
            String key = item.getKey() != null ? item.getKey().trim() : "";
            String value = item.getValue() != null ? item.getValue().trim() : "";
            if (!StringUtils.hasText(key) || !StringUtils.hasText(value)) {
                continue;
            }

            if ("updatedAt".equals(key)) {
                resolved.add(new ResolvedSearchField("CAST(r.updated_at AS CHAR)", value));
                continue;
            }

            if (key.startsWith("column-")) {
                Long columnDefId = parseColumnDefIdKey(key);
                if (!allowedColumnDefIds.contains(columnDefId)) {
                    throw new CommonExceptions(INVALID_PARAMETER, " [searchField.key=" + key + "]");
                }
                resolved.add(new ResolvedSearchField(null, value, columnDefId));
                continue;
            }

            throw new CommonExceptions(INVALID_PARAMETER, " [searchField.key=" + key + "]");
        }
        return resolved;
    }

    private static Long parseColumnDefIdKey(String key) {
        String idPart = key.substring("column-".length());
        try {
            return Long.parseLong(idPart);
        } catch (NumberFormatException e) {
            throw new CommonExceptions(INVALID_PARAMETER, " [searchField.key=" + key + "]");
        }
    }

    private static String normalizeCellValue(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }

    /** 요청 내·기존 DB 컬럼 라벨 중복 검증 */
    private void validateUniqueLabels(Long partMasterId, List<PartMasterColumnCreateItemReq> columns) {
        Set<String> labelsInRequest = new HashSet<>();
        for (PartMasterColumnCreateItemReq item : columns) {
            String label = item.getLabel().trim();
            if (!labelsInRequest.add(label)) {
                log.warn("파트마스터 컬럼 라벨 요청 중복 - partMasterId={}, label={}", partMasterId, label);
                throw new CommonExceptions(PART_MASTER_COLUMN_LABEL_DUPLICATE);
            }
            if (companyPartMasterMapper.existsByPartMasterIdAndLabel(partMasterId, label)) {
                log.warn("파트마스터 컬럼 라벨 DB 중복 - partMasterId={}, label={}", partMasterId, label);
                throw new CommonExceptions(PART_MASTER_COLUMN_LABEL_DUPLICATE);
            }
        }
    }

    private void requireCompany(Long companyId) {
        if (!companyPartMasterMapper.existsCompanyById(companyId)) {
            log.warn("업체 조회 실패 - companyId={}", companyId);
            throw new CommonExceptions(DATA_NOT_FOUND, " [업체]");
        }
    }

    private PartMaster requirePartMasterOfCompany(Long companyId) {
        return companyPartMasterMapper.findPartMasterByCompanyId(companyId)
                .orElseThrow(() -> {
                    log.warn("파트마스터 조회 실패 - companyId={}", companyId);
                    return new CommonExceptions(DATA_NOT_FOUND, " [파트마스터]");
                });
    }

    private Long resolveCurrentMemberId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof Member m) {
            return m.getId();
        }
        return null;
    }
}
