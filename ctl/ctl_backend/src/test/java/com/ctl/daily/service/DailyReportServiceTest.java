package com.ctl.daily.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.daily.dto.res.DailyReportDuplicateKeyRes;
import com.ctl.daily.dto.res.DailyReportUploadPreviewRes;
import com.ctl.daily.dto.res.DailyReportUploadRes;
import com.ctl.daily.mapper.DailyReportMapper;
import com.ctl.daily.support.DailyReportExcelParseResult;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.daily.support.DailyReportExcelParser;
import com.ctl.daily.support.DailyReportRowSupport;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockMultipartFile;

@ExtendWith(MockitoExtension.class)
@DisplayName("데일리 리포트 서비스")
class DailyReportServiceTest {

    @Mock
    private DailyReportExcelParser dailyReportExcelParser;

    @Mock
    private DailyReportMapper dailyReportMapper;

    @Spy
    private SearchFieldParser searchFieldParser = new SearchFieldParser(new ObjectMapper());

    @InjectMocks
    private DailyReportService dailyReportService;

    private final Member member = Member.builder().id(2L).loginId("hong12").build();
    private final MockMultipartFile file = new MockMultipartFile(
            "file",
            "DailyReport.xlsx",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            new byte[] {1, 2, 3}
    );

    @Nested
    @DisplayName("upload")
    class Upload {

        @Test
        @DisplayName("신규 Delivery No + Line No는 INSERT 한다")
        void insertsNewRows() throws IOException {
            DailyReportExcelParseResult parseResult = parseResult(
                    row("815864458", "10"),
                    row("815833347", "10")
            );
            when(dailyReportExcelParser.parse(file)).thenReturn(parseResult);
            when(dailyReportMapper.findByDeliveryNoAndLineNos(any())).thenReturn(List.of());

            DailyReportUploadRes result = dailyReportService.upload(file, member);

            assertThat(result.getInsertedCount()).isEqualTo(2);
            assertThat(result.getUpdatedCount()).isZero();
            assertThat(result.getProcessedCount()).isEqualTo(2);

            verify(dailyReportMapper).insertDailyReportData(argThat(rows ->
                    rows.size() == 2
                            && rows.stream().allMatch(row ->
                                    row.getUploaderId().equals(2L)
                                            && row.getCreatedBy().equals(2L)
                                            && row.getUpdatedBy().equals(2L)
                            )
            ));
            verify(dailyReportMapper, never()).updateDailyReportData(any());
        }

        @Test
        @DisplayName("DB에 있는 Delivery No + Line No는 UPDATE 한다")
        void updatesExistingRows() throws IOException {
            DailyReportExcelParseResult parseResult = parseResult(row("815864458", "20"));
            when(dailyReportExcelParser.parse(file)).thenReturn(parseResult);
            when(dailyReportMapper.findByDeliveryNoAndLineNos(any())).thenReturn(List.of(
                    DailyReportData.builder().id(10L).deliveryNo("815864458").lineNo("20").build()
            ));

            DailyReportUploadRes result = dailyReportService.upload(file, member);

            assertThat(result.getInsertedCount()).isZero();
            assertThat(result.getUpdatedCount()).isEqualTo(1);
            assertThat(result.getProcessedCount()).isEqualTo(1);

            verify(dailyReportMapper, never()).insertDailyReportData(any());
            verify(dailyReportMapper).updateDailyReportData(argThat(row ->
                    row.getId().equals(10L)
                            && row.getDeliveryNo().equals("815864458")
                            && row.getLineNo().equals("20")
                            && row.getUploaderId().equals(2L)
                            && row.getUpdatedBy().equals(2L)
            ));
        }

        @Test
        @DisplayName("파일 내 Delivery No + Line No 중복은 마지막 행으로 upsert 한다")
        void dedupesFileDuplicatesBeforeUpsert() throws IOException {
            DailyReportExcelParseResult parseResult = parseResult(
                    row("815864458", "10"),
                    row("815864458", "10"),
                    row("815833347", "10")
            );
            when(dailyReportExcelParser.parse(file)).thenReturn(parseResult);
            when(dailyReportMapper.findByDeliveryNoAndLineNos(any())).thenReturn(List.of(
                    DailyReportData.builder().id(10L).deliveryNo("815864458").lineNo("10").build()
            ));

            DailyReportUploadRes result = dailyReportService.upload(file, member);

            assertThat(result.getInsertedCount()).isEqualTo(1);
            assertThat(result.getUpdatedCount()).isEqualTo(1);
            assertThat(result.getProcessedCount()).isEqualTo(2);

            verify(dailyReportMapper).updateDailyReportData(argThat(row ->
                    row.getDeliveryNo().equals("815864458") && row.getLineNo().equals("10")
            ));
            verify(dailyReportMapper).insertDailyReportData(argThat(rows ->
                    rows.size() == 1 && rows.getFirst().getDeliveryNo().equals("815833347")
            ));
        }

        @Test
        @DisplayName("같은 Delivery No라도 Line No가 다르면 별도 행으로 처리한다")
        void keepsDifferentLineNosUnderSameDeliveryNo() throws IOException {
            DailyReportExcelParseResult parseResult = parseResult(
                    row("815864458", "10"),
                    row("815864458", "20")
            );
            when(dailyReportExcelParser.parse(file)).thenReturn(parseResult);
            when(dailyReportMapper.findByDeliveryNoAndLineNos(any())).thenReturn(List.of());

            DailyReportUploadRes result = dailyReportService.upload(file, member);

            assertThat(result.getInsertedCount()).isEqualTo(2);
            assertThat(result.getUpdatedCount()).isZero();
            assertThat(result.getProcessedCount()).isEqualTo(2);
        }

        @Test
        @DisplayName("저장할 데이터가 없으면 BLANK_FILE 예외를 던진다")
        void throwsWhenNoRows() throws IOException {
            when(dailyReportExcelParser.parse(file)).thenReturn(DailyReportExcelParseResult.builder()
                    .rows(List.of())
                    .deliveryNos(List.of())
                    .duplicatedInFile(List.of())
                    .deliveryNo("")
                    .totalDataRows(0)
                    .build());

            assertThatThrownBy(() -> dailyReportService.upload(file, member))
                    .isInstanceOf(CommonExceptions.class);
        }
    }

    @Nested
    @DisplayName("previewUpload")
    class PreviewUpload {

        @Test
        @DisplayName("파일/DB 중복 Delivery No + Line No를 함께 반환한다")
        void returnsDuplicateInfo() throws IOException {
            DailyReportExcelParseResult parseResult = parseResult(
                    row("815864458", "10"),
                    row("815864458", "10"),
                    row("815833347", "10")
            );
            when(dailyReportExcelParser.parse(file)).thenReturn(parseResult);
            when(dailyReportMapper.findMemberNameByMemberId(2L)).thenReturn("홍길동");
            when(dailyReportMapper.findByDeliveryNoAndLineNos(any())).thenReturn(List.of(
                    DailyReportData.builder().id(1L).deliveryNo("815833347").lineNo("10").build()
            ));

            DailyReportUploadPreviewRes result = dailyReportService.previewUpload(file, member);

            assertThat(result.isInvDuplicated()).isTrue();
            assertThat(result.getDuplicatedInFile()).containsExactly(
                    DailyReportDuplicateKeyRes.builder().deliveryNo("815864458").lineNo("10").build()
            );
            assertThat(result.getDuplicatedInDb()).containsExactly(
                    DailyReportDuplicateKeyRes.builder().deliveryNo("815833347").lineNo("10").build()
            );
            assertThat(result.getUploaderName()).isEqualTo("홍길동");
            assertThat(result.getTotalDataRows()).isEqualTo(3);
        }

        @Test
        @DisplayName("중복이 없으면 invDuplicated는 false 이다")
        void returnsNoDuplicateWhenKeysAreUnique() throws IOException {
            DailyReportExcelParseResult parseResult = parseResult(
                    row("815864458", "10"),
                    row("815864458", "20")
            );
            when(dailyReportExcelParser.parse(file)).thenReturn(parseResult);
            when(dailyReportMapper.findMemberNameByMemberId(2L)).thenReturn("홍길동");
            when(dailyReportMapper.findByDeliveryNoAndLineNos(any())).thenReturn(List.of());

            DailyReportUploadPreviewRes result = dailyReportService.previewUpload(file, member);

            assertThat(result.isInvDuplicated()).isFalse();
            assertThat(result.getDuplicatedInFile()).isEmpty();
            assertThat(result.getDuplicatedInDb()).isEmpty();
        }
    }

    private static DailyReportExcelParseResult parseResult(DailyReportData... rows) {
        List<DailyReportData> rowList = List.of(rows);
        List<String> deliveryNos = rowList.stream().map(DailyReportData::getDeliveryNo).toList();

        return DailyReportExcelParseResult.builder()
                .rows(rowList)
                .deliveryNos(deliveryNos)
                .deliveryNo(deliveryNos.getFirst())
                .totalDataRows(rowList.size())
                .duplicatedInFile(DailyReportRowSupport.findDuplicatedKeys(rowList))
                .build();
    }

    private static DailyReportData row(String deliveryNo, String lineNo) {
        return DailyReportData.builder()
                .deliveryNo(deliveryNo)
                .lineNo(lineNo)
                .build();
    }
}
