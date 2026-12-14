package com.healingsam.angeljournal.owner.adminsettings.symptom.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.owner.adminsettings.common.AdminExcelUtils;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByRegionReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByTargetCategoryReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomRegionDataRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomTargetDataRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomTop10Res;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.SymptomDetailRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.excel.TargetExcelSheetBuilder;
import com.healingsam.angeljournal.owner.adminsettings.symptom.excel.RegionExcelSheetBuilder;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res.AdminTreatmentSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res.SchoolSubStatRes;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res.TreatmentStatDataRes;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import jakarta.servlet.http.HttpServletResponse;
import java.io.ByteArrayOutputStream;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminSymptomExcelService {

    private final AdminSymptomService adminSymptomService;

    private final TargetExcelSheetBuilder targetBuilder = new TargetExcelSheetBuilder();
    private final RegionExcelSheetBuilder regionBuilder = new RegionExcelSheetBuilder();
    private final FileUtils fileUtils;

    /**
     * 증상별 집계 엑셀 다운로드
     */
    public byte[] downloadExcel(AdminSymptomSearchReq request, HttpServletResponse response)
        throws IOException {
        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        try {
            String fileName = "기간별_병명_누적_집계.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            workbook.removeSheetAt(request.getUseGender() ? 1 : 0);

            Sheet sheet = workbook.getSheetAt(0);

            AdminSymptomSearchWrapperRes data = adminSymptomService.findSymptomUsageStats(
                request);

            AdminSymptomTargetDataRes byTargetSummary = data.getByTargetSummary();

            ExcelUtils.setCellData(sheet, 5, "A", byTargetSummary.getVisitorCount().toString(),
                "0");
            ExcelUtils.setCellData(sheet, 5, request.getUseGender() ? "C" : "B",
                byTargetSummary.getTotalCount().toString(), "0");

            int col = request.getUseGender() ? 3 : 2;
            for (SymptomDetailRes sy : byTargetSummary.getSymptoms()) {
                ExcelUtils.setCellData(sheet, 5, col, sy.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, 5, col + 1,
                    sy.getRatio() != null ? sy.getRatio().toString() + "%" : null, "0%");
                col += 2;
            }

            int row = 6;
            for (AdminSymptomTargetDataRes target : data.getByTarget()) {

                ExcelUtils.setCellData(sheet, row, "A",
                    target.getTargetType() + "\n(" + target.getVisitorCount() + ")",
                    "-");

                if (request.getUseGender()) {
                    ExcelUtils.setCellData(sheet, row, "B", target.getGender().equals("M") ? "남"
                            : target.getGender().equals("F") ? "여" : "계",
                        "-");
                } else {
                    ExcelUtils.setCellData(sheet, row, "B", target.getTotalCount().toString(),
                        "0");
                }
                ExcelUtils.setCellData(sheet, row, "C", target.getTotalCount().toString(),
                    "0");

                col = request.getUseGender() ? 3 : 2;
                for (SymptomDetailRes sy : target.getSymptoms()) {
                    ExcelUtils.setCellData(sheet, row, col, sy.getCount().toString(), "0");
                    ExcelUtils.setCellData(sheet, row, col + 1,
                        sy.getRatio() != null ? sy.getRatio() + "%" : null, "0%");
                    col += 2;
                }

                if (request.getUseGender() && !target.getGender().equals("M") && !target.getGender()
                    .equals("F")) {

                    ExcelUtils.setRowBold(sheet.getRow(row - 1));
                }

                row++;
            }

            row++;

            ExcelUtils.copyRowsWithAllStyles(workbook, request.getUseGender() ? 1 : 2, 0, 4, 0,
                row - 1);

            ExcelUtils.setCellData(sheet, row, 0, "기간별 병명 누적 집계 - 지역별", "");

            row += 4;

            col = request.getUseGender() ? 3 : 2;
            AdminSymptomRegionDataRes byRegionSummary = data.getByRegionSummary();

            ExcelUtils.setCellData(sheet, row, "A", byRegionSummary.getVisitorCount().toString(),
                "0");
            ExcelUtils.setCellData(sheet, row, request.getUseGender() ? "C" : "B",
                byRegionSummary.getTotalCount().toString(), "0");

            for (SymptomDetailRes sy : byRegionSummary.getSymptoms()) {
                ExcelUtils.setCellData(sheet, row, col, sy.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, row, col + 1,
                    sy.getRatio() != null ? sy.getRatio().toString() + "%" : null, "0%");
                ExcelUtils.setCellData(sheet, row, col + 2,
                    sy.getRegionRatio() != null ? sy.getRegionRatio().toString() + "%" : null,
                    "0%");
                col += 3;
            }

            row++;

            for (AdminSymptomRegionDataRes target : data.getByRegion()) {

                ExcelUtils.setCellData(sheet, row, "A",
                    target.getRegion() + "\n(" + target.getVisitorCount() + ")",
                    "-");
                if (request.getUseGender()) {
                    ExcelUtils.setCellData(sheet, row, "B", target.getGender().equals("M") ? "남"
                            : target.getGender().equals("F") ? "여" : "계",
                        "-");
                } else {
                    ExcelUtils.setCellData(sheet, row, "B", target.getTotalCount().toString(),
                        "0");
                }
                ExcelUtils.setCellData(sheet, row, "C", target.getTotalCount().toString(),
                    "0");

                col = request.getUseGender() ? 3 : 2;
                for (SymptomDetailRes sy : target.getSymptoms()) {
                    ExcelUtils.setCellData(sheet, row, col, sy.getCount().toString(), "0");
                    ExcelUtils.setCellData(sheet, row, col + 1,
                        sy.getRatio() != null ? sy.getRatio() + "%" : null, "0%");
                    ExcelUtils.setCellData(sheet, row, col + 2,
                        sy.getRegionRatio() != null ? sy.getRegionRatio() + "%" : null, "0%");
                    col += 3;
                }

                if (request.getUseGender() && !target.getGender().equals("M") && !target.getGender()
                    .equals("F")) {
                    ExcelUtils.setRowBold(sheet.getRow(row - 1));
                }

                row++;
            }

            workbook.removeSheetAt(1);
            workbook.removeSheetAt(1);
            workbook.setSheetName(0, "통계");

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    public byte[] downloadExcelTop10ByCategory(AdminSymptomTop10ByTargetCategoryReq request)
        throws IOException {
        try {
            String fileName = "기간별_병명_누적_집계_top.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0);

            List<AdminSymptomTop10Res> data = adminSymptomService.findTop10ByTargetCategory(
                request);

            ExcelUtils.setCellData(sheet, 1, "A", "기간별 병명 누적 집계 - 학교급 Top 10", "");

            String symptomCategory = Constant.SC_USED.get(request.getSympCatcode());

            int count = 0;

            int row = 6;
            for(AdminSymptomTop10Res sy : data) {
                ExcelUtils.setCellData(sheet, row, "A", sy.getSymptomName(), "-");
                ExcelUtils.setCellData(sheet, row, "B", sy.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, row, "C",
                    sy.getRatio() == null ? null : sy.getRatio() + "%", "0%");
                row++;
                count += sy.getCount();
            }

            ExcelUtils.setCellData(sheet, 5, "B", symptomCategory + "(" + count + ")", "-");

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    public byte[] downloadExcelTop10ByRegion(AdminSymptomTop10ByRegionReq request)
        throws IOException {
        try {
            String fileName = "기간별_병명_누적_집계_top.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0);

            List<AdminSymptomTop10Res> data = adminSymptomService.findTop10ByRegion(
                request);

            ExcelUtils.setCellData(sheet, 1, "A", "기간별 병명 누적 집계 - 지역 Top 10", "");

            String symptomCategory = Constant.SC_USED.get(request.getSympCatcode());

            int count = 0;

            int row = 6;
            for(AdminSymptomTop10Res sy : data) {
                ExcelUtils.setCellData(sheet, row, "A", sy.getSymptomName(), "-");
                ExcelUtils.setCellData(sheet, row, "B", sy.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, row, "C",
                    sy.getRatio() == null ? null : sy.getRatio() + "%", "0%");
                row++;
                count += sy.getCount();
            }

            ExcelUtils.setCellData(sheet, 5, "B", symptomCategory + "(" + count + ")", "-");

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    /**
     * 파일명 생성
     */
    private String generateFileName(AdminSymptomSearchReq request) {
        return String.format("증상별_집계_%s_%s.xlsx",
            request.getStartDate(),
            request.getEndDate()
        );
    }
}
