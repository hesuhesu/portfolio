package com.ctl.daily.service;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.daily.dto.DailyReportListSearchCondition;
import com.ctl.daily.dto.req.DailyReportListReq;
import com.ctl.daily.dto.res.DailyReportDuplicateKeyRes;
import com.ctl.daily.dto.res.DailyReportListItemRes;
import com.ctl.daily.dto.res.DailyReportUploadPreviewRes;
import com.ctl.daily.dto.res.DailyReportUploadRes;
import com.ctl.daily.mapper.DailyReportMapper;
import com.ctl.daily.support.DailyReportExcelParseResult;
import com.ctl.daily.support.DailyReportExcelParser;
import com.ctl.daily.support.DailyReportListSearchColumns;
import com.ctl.daily.support.DailyReportListSortColumns;
import com.ctl.daily.support.DailyReportRowKey;
import com.ctl.daily.support.DailyReportRowSupport;
import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.BLANK_FILE;

@Service
@RequiredArgsConstructor
public class DailyReportService {

    private final DailyReportExcelParser dailyReportExcelParser;
    private final DailyReportMapper dailyReportMapper;
    private final SearchFieldParser searchFieldParser;

    @Transactional(readOnly = true)
    public PageRes<DailyReportListItemRes> getDailyReports(DailyReportListReq req) {
        DailyReportListReq listReq = req != null ? req : new DailyReportListReq();
        DailyReportListSearchCondition condition = resolveSearchCondition(listReq);

        int totalCount = dailyReportMapper.countDailyReports(
                condition.getSearchKeyword(),
                condition.getSearchFields()
        );

        int page = listReq.getPage();
        int size = listReq.getSize();

        List<DailyReportListItemRes> contents = dailyReportMapper.findDailyReports(
                condition.getSearchKeyword(),
                condition.getSearchFields(),
                listReq.getOffset(),
                size,
                condition.getOrderBy()
        );

        return PageRes.of(contents, page, size, totalCount);
    }

    public DailyReportUploadPreviewRes previewUpload(MultipartFile file, Member member) throws IOException {
        LocalDateTime uploadedAt = LocalDateTime.now();

        DailyReportExcelParseResult parseResult = dailyReportExcelParser.parse(file);
        String uploaderName = dailyReportMapper.findMemberNameByMemberId(member.getId());

        List<DailyReportData> rowsToCheck = parseResult.getRows();
        List<DailyReportDuplicateKeyRes> duplicatedInDb = rowsToCheck.isEmpty()
                ? List.of()
                : findDuplicatedKeysInDb(rowsToCheck);

        boolean invDuplicated = !parseResult.getDuplicatedInFile().isEmpty()
                || !duplicatedInDb.isEmpty();

        return DailyReportUploadPreviewRes.builder()
                .fileName(file.getOriginalFilename())
                .deliveryNo(parseResult.getDeliveryNo())
                .totalDataRows(parseResult.getTotalDataRows())
                .uploadedAt(uploadedAt)
                .uploaderName(uploaderName)
                .uploadSuccess(true)
                .invDuplicated(invDuplicated)
                .duplicatedInFile(parseResult.getDuplicatedInFile())
                .duplicatedInDb(duplicatedInDb)
                .build();
    }

    @Transactional
    public DailyReportUploadRes upload(MultipartFile file, Member member) throws IOException {
        DailyReportExcelParseResult parseResult = dailyReportExcelParser.parse(file);
        return persistUpload(file.getOriginalFilename(), parseResult, member);
    }

    @Transactional
    public DailyReportUploadRes upload(String fileName, InputStream inputStream, Member member) throws IOException {
        DailyReportExcelParseResult parseResult = dailyReportExcelParser.parse(fileName, inputStream);
        return persistUpload(fileName, parseResult, member);
    }

    private DailyReportUploadRes persistUpload(
            String fileName,
            DailyReportExcelParseResult parseResult,
            Member member
    ) {
        List<DailyReportData> rows = DailyReportRowSupport.dedupeByDeliveryNoAndLineNoKeepLast(parseResult.getRows());

        if (rows.isEmpty()) {
            throw new CommonExceptions(BLANK_FILE);
        }

        Long memberId = member.getId();

        Map<DailyReportRowKey, Long> existingIdByKey = dailyReportMapper.findByDeliveryNoAndLineNos(rows).stream()
                .collect(Collectors.toMap(
                        DailyReportRowKey::from,
                        DailyReportData::getId,
                        (left, right) -> left
                ));

        List<DailyReportData> rowsToInsert = new ArrayList<>();
        List<DailyReportData> rowsToUpdate = new ArrayList<>();

        for (DailyReportData row : rows) {
            row.setUploaderId(memberId);
            row.setUpdatedBy(memberId);

            Long existingId = existingIdByKey.get(DailyReportRowKey.from(row));
            if (existingId == null) {
                row.setCreatedBy(memberId);
                rowsToInsert.add(row);
                continue;
            }

            row.setId(existingId);
            rowsToUpdate.add(row);
        }

        if (!rowsToInsert.isEmpty()) {
            dailyReportMapper.insertDailyReportData(rowsToInsert);
        }

        for (DailyReportData row : rowsToUpdate) {
            dailyReportMapper.updateDailyReportData(row);
        }

        return DailyReportUploadRes.builder()
                .fileName(fileName)
                .insertedCount(rowsToInsert.size())
                .updatedCount(rowsToUpdate.size())
                .processedCount(rows.size())
                .uploadedAt(LocalDateTime.now())
                .build();
    }

    private List<DailyReportDuplicateKeyRes> findDuplicatedKeysInDb(List<DailyReportData> rows) {
        Set<DailyReportRowKey> existingKeys = dailyReportMapper.findByDeliveryNoAndLineNos(rows).stream()
                .map(DailyReportRowKey::from)
                .collect(Collectors.toCollection(LinkedHashSet::new));

        return rows.stream()
                .map(DailyReportRowKey::from)
                .filter(existingKeys::contains)
                .distinct()
                .map(DailyReportRowKey::toRes)
                .toList();
    }

    private DailyReportListSearchCondition resolveSearchCondition(DailyReportListReq req) {
        DailyReportListReq listReq = req != null ? req : new DailyReportListReq();
        return new DailyReportListSearchCondition(
                normalizeSearchKeyword(listReq.getSearchKeyword()),
                searchFieldParser.resolve(listReq.getSearchField(), DailyReportListSearchColumns.ALLOWED),
                PageSortResolver.resolveOrderBy(
                        listReq.getSortBy(),
                        listReq.getSortDirection(),
                        DailyReportListSortColumns.ALLOWED,
                        DailyReportListSortColumns.DEFAULT_SORT_BY,
                        DailyReportListSortColumns.DEFAULT_DIRECTION
                )
        );
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (searchKeyword == null || searchKeyword.isBlank()) {
            return null;
        }
        return searchKeyword.trim();
    }
}
