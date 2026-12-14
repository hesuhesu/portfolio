package com.healingsam.angeljournal.user.usage.status.dto.req;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.healingsam.angeljournal.common.utils.MapperUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.domain.HealthConsultationCard;
import com.healingsam.angeljournal.user.domain.HealthConsultationCard.ExtendInfo;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.lang.reflect.Field;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Data;

import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Schema(title = "건강관리 및 상담카드 등록 요청 DTO")
public class HealthConsultationCardReq {

    @Schema(description = "PK(수정 시 필요)")
    private Integer oid;

    @Schema(description = "diary_log oid", required = true)
    @NotNull
    private Integer diaryLogOid;

    @Schema(description = "학생명")
    private String studentName;

    @Schema(description = "학년반")
    private String gradeClass;

    @Schema(description = "학생 번호")
    private String studentNumber;

    @Schema(description = "카드 번호(상단)")
    private Integer number;

    @Schema(description = "성별")
    private String gender;

    @Schema(description = "보호자1 성명")
    private String guardian1Name;

    @Schema(description = "보호자1 연락처")
    private String guardian1Tel;

    @Schema(description = "보호자2 성명")
    private String guardian2Name;

    @Schema(description = "보호자2 연락처")
    private String guardian2Tel;

    @Schema(description = "진료 의료기관 - 병원명")
    private String hospitalName;

    @Schema(description = "진료 의료기관 - 해당과")
    private String hospitalDepartment;

    @Schema(description = "치료 내용")
    private String treatment;

    @Schema(description = "현재 건강상태")
    private String healthMemo;

    @Schema(description = "주의사항")
    private String caution;

    @Schema(description = "병명")
    private String diseaseName;

    @Schema(description = "병력")
    private String diseaseHistory;

    @Schema(description = "비고")
    private String memo;

    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult1Date;         // 상담 내용 1행 날짜
    private String consult1Content;             // 상담 내용 1행 내용
    private String consult1Memo;                // 상담 내용 1행 비고

    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult2Date;
    private String consult2Content;
    private String consult2Memo;

    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult3Date;
    private String consult3Content;
    private String consult3Memo;

    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult4Date;
    private String consult4Content;
    private String consult4Memo;

    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult5Date;
    private String consult5Content;
    private String consult5Memo;

    //    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult6Date;
    private String consult6Content;
    private String consult6Memo;

    //    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult7Date;
    private String consult7Content;
    private String consult7Memo;

    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult8Date;
    private String consult8Content;
    private String consult8Memo;

    //    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult9Date;
    private String consult9Content;
    private String consult9Memo;

    //    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult10Date;
    private String consult10Content;
    private String consult10Memo;

    //    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult11Date;
    private String consult11Content;
    private String consult11Memo;

    //    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult12Date;
    private String consult12Content;
    private String consult12Memo;

    //    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult13Date;
    private String consult13Content;
    private String consult13Memo;

    //    // @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String consult14Date;
    private String consult14Content;
    private String consult14Memo;

    private List<ExtendInfo> extendList = new ArrayList<>();

    // 동적 consult{N}{Date|Content|Memo} 수신용
    private Map<String, Object> dynamicFields = new HashMap<>();

    @JsonAnySetter
    public void setDynamicField(String name, Object value) {
        if (name != null && name.startsWith("consult")) {
            dynamicFields.put(name, value);
        }
    }

    public void emptyStringToNull() throws NoSuchFieldException, IllegalAccessException {

        if (StringProcessingUtils.isBlankOrNull(studentName)) {
            studentName = null;
        }
        if (StringProcessingUtils.isBlankOrNull(gradeClass)) {
            gradeClass = null;
        }
        if (StringProcessingUtils.isBlankOrNull(studentNumber)) {
            studentNumber = null;
        }
//        if (StringProcessingUtils.isBlankOrNull(number)) {
//            number = null;
//        }
        if (StringProcessingUtils.isBlankOrNull(gender)) {
            gender = null;
        }

        if (StringProcessingUtils.isBlankOrNull(guardian1Name)) {
            guardian1Name = null;
        }
        if (StringProcessingUtils.isBlankOrNull(guardian1Tel)) {
            guardian1Tel = null;
        }
        if (StringProcessingUtils.isBlankOrNull(guardian2Name)) {
            guardian2Name = null;
        }
        if (StringProcessingUtils.isBlankOrNull(guardian2Tel)) {
            guardian2Tel = null;
        }

        if (StringProcessingUtils.isBlankOrNull(hospitalName)) {
            hospitalName = null;
        }
        if (StringProcessingUtils.isBlankOrNull(hospitalDepartment)) {
            hospitalDepartment = null;
        }

        if (StringProcessingUtils.isBlankOrNull(treatment)) {
            treatment = null;
        }
        if (StringProcessingUtils.isBlankOrNull(healthMemo)) {
            healthMemo = null;
        }
        if (StringProcessingUtils.isBlankOrNull(caution)) {
            caution = null;
        }

        if (StringProcessingUtils.isBlankOrNull(diseaseName)) {
            diseaseName = null;
        }
        if (StringProcessingUtils.isBlankOrNull(diseaseHistory)) {
            diseaseHistory = null;
        }
        if (StringProcessingUtils.isBlankOrNull(memo)) {
            memo = null;
        }

        for (int i = 1; i <= 14; i++) {
            Field dateField = this.getClass().getDeclaredField("consult" + i + "Date");
            Field contentField = this.getClass().getDeclaredField("consult" + i + "Content");
            Field memoField = this.getClass().getDeclaredField("consult" + i + "Memo");

            dateField.setAccessible(true);
            contentField.setAccessible(true);
            memoField.setAccessible(true);

            String date = (String) dateField.get(this);
            String content = (String) contentField.get(this);
            String memo = (String) memoField.get(this);

            if (StringProcessingUtils.isBlankOrNull(content) && StringProcessingUtils.isBlankOrNull(
                memo)) {

                dateField.set(this, null);
                contentField.set(this, null);
                memoField.set(this, null);

            } else {

                if (StringProcessingUtils.isBlankOrNull(date)) {
                    dateField.set(this, null);
                }
                if (StringProcessingUtils.isBlankOrNull(content)) {
                    contentField.set(this, null);
                }
                if (StringProcessingUtils.isBlankOrNull(memo)) {
                    memoField.set(this, null);
                }
            }
        }

        // 동적 consult15+를 extendList로 변환
        buildExtendListFromDynamic();
        // 저장 전 상담행을 날짜 기준으로 정렬(날짜 없는 행은 뒤로)
        normalizeConsultRowsByDate();
    }


    public HealthConsultationCard toEntity() {
        HealthConsultationCard entity = new HealthConsultationCard();
        entity.setOid(this.oid);
        entity.setDiaryLogOid(this.diaryLogOid);
        entity.setStudentName(this.studentName);
        entity.setGradeClass(this.gradeClass);
        entity.setStudentNumber(this.studentNumber);
        entity.setNumber(this.number);
        entity.setGender(this.gender);
        entity.setGuardian1Name(this.guardian1Name);
        entity.setGuardian1Tel(this.guardian1Tel);
        entity.setGuardian2Name(this.guardian2Name);
        entity.setGuardian2Tel(this.guardian2Tel);
        entity.setHospitalName(this.hospitalName);
        entity.setHospitalDepartment(this.hospitalDepartment);
        entity.setTreatment(this.treatment);
        entity.setHealthMemo(this.healthMemo);
        entity.setCaution(this.caution);
        entity.setDiseaseName(this.diseaseName);
        entity.setDiseaseHistory(this.diseaseHistory);
        entity.setMemo(this.memo);
        entity.setConsult1Date(this.consult1Date);
        entity.setConsult1Content(this.consult1Content);
        entity.setConsult1Memo(this.consult1Memo);
        entity.setConsult2Date(this.consult2Date);
        entity.setConsult2Content(this.consult2Content);
        entity.setConsult2Memo(this.consult2Memo);
        entity.setConsult3Date(this.consult3Date);
        entity.setConsult3Content(this.consult3Content);
        entity.setConsult3Memo(this.consult3Memo);
        entity.setConsult4Date(this.consult4Date);
        entity.setConsult4Content(this.consult4Content);
        entity.setConsult4Memo(this.consult4Memo);
        entity.setConsult5Date(this.consult5Date);
        entity.setConsult5Content(this.consult5Content);
        entity.setConsult5Memo(this.consult5Memo);
        entity.setConsult6Date(this.consult6Date);
        entity.setConsult6Content(this.consult6Content);
        entity.setConsult6Memo(this.consult6Memo);
        entity.setConsult7Date(this.consult7Date);
        entity.setConsult7Content(this.consult7Content);
        entity.setConsult7Memo(this.consult7Memo);
        entity.setConsult8Date(this.consult8Date);
        entity.setConsult8Content(this.consult8Content);
        entity.setConsult8Memo(this.consult8Memo);
        entity.setConsult8Date(this.consult8Date);
        entity.setConsult8Content(this.consult8Content);
        entity.setConsult8Memo(this.consult8Memo);
        entity.setConsult9Date(this.consult9Date);
        entity.setConsult9Content(this.consult9Content);
        entity.setConsult9Memo(this.consult9Memo);
        entity.setConsult10Date(this.consult10Date);
        entity.setConsult10Content(this.consult10Content);
        entity.setConsult10Memo(this.consult10Memo);
        entity.setConsult11Date(this.consult11Date);
        entity.setConsult11Content(this.consult11Content);
        entity.setConsult11Memo(this.consult11Memo);
        entity.setConsult12Date(this.consult12Date);
        entity.setConsult12Content(this.consult12Content);
        entity.setConsult12Memo(this.consult12Memo);
        entity.setConsult13Date(this.consult13Date);
        entity.setConsult13Content(this.consult13Content);
        entity.setConsult13Memo(this.consult13Memo);
        entity.setConsult14Date(this.consult14Date);
        entity.setConsult14Content(this.consult14Content);
        entity.setConsult14Memo(this.consult14Memo);

        // 보장: emptyStringToNull에서 동적 필드가 extendList로 반영됨
        entity.setExtendData(MapperUtils.toJSON(this.extendList));
        return entity;
    }

    private void buildExtendListFromDynamic() {
        if (dynamicFields == null || dynamicFields.isEmpty()) return;

        // consult{N}{Part} 파싱
        Map<Integer, ExtendInfo> temp = new HashMap<>();

        for (Map.Entry<String, Object> e : dynamicFields.entrySet()) {
            String key = e.getKey();
            Object raw = e.getValue();
            String value = raw == null ? null : String.valueOf(raw);

            // 키 형식 매칭
            // 예: consult15Date, consult20Content, consult21Memo
            int len = key.length();
            // find number between "consult" and suffix
            // strip prefix
            String rest = key.substring("consult".length());
            int idx = 0;
            while (idx < rest.length() && Character.isDigit(rest.charAt(idx))) idx++;
            if (idx == 0) continue;
            String numStr = rest.substring(0, idx);
            String suffix = rest.substring(idx);
            int n;
            try {
                n = Integer.parseInt(numStr);
            } catch (NumberFormatException ex) {
                continue;
            }
            if (n < 15) continue; // 1~14는 본문 필드로 관리

            ExtendInfo info = temp.computeIfAbsent(n, k -> new ExtendInfo());
            if ("Date".equalsIgnoreCase(suffix)) {
                info.setConsultDate(StringProcessingUtils.isBlankOrNull(value) ? null : value);
            } else if ("Content".equalsIgnoreCase(suffix)) {
                info.setConsultContent(StringProcessingUtils.isBlankOrNull(value) ? null : value);
            } else if ("Memo".equalsIgnoreCase(suffix)) {
                info.setConsultMemo(StringProcessingUtils.isBlankOrNull(value) ? null : value);
            }
        }

        if (temp.isEmpty()) return;

        // 번호 순으로 정렬 및 유효행만 추가(내용+메모 모두 비어있고 날짜도 비어있으면 스킵하지 않고 서버 정책에 맞게 허용/스킵 선택)
        // 기존 정책과 맞추어 content/memo 모두 비어있으면 해당 행 무시
        List<Integer> keys = new ArrayList<>(temp.keySet());
        keys.sort(Comparator.naturalOrder());

        List<ExtendInfo> built = new ArrayList<>();
        for (Integer n : keys) {
            ExtendInfo info = temp.get(n);
            boolean allEmpty =
                StringProcessingUtils.isBlankOrNull(info.getConsultContent()) &&
                StringProcessingUtils.isBlankOrNull(info.getConsultMemo()) &&
                StringProcessingUtils.isBlankOrNull(info.getConsultDate());
            if (allEmpty) continue;
            built.add(info);
        }

        if (built.isEmpty()) return;

        // 동적 키가 존재하는 경우에는 extendList를 동적 기반으로 재구성하여 덮어쓴다(중복 방지)
        this.extendList = built;
    }

    private void normalizeConsultRowsByDate() throws NoSuchFieldException, IllegalAccessException {
        class ConsultRow {
            private final String date;
            private final String content;
            private final String memo;
            private final int order;

            private ConsultRow(String date, String content, String memo, int order) {
                this.date = date;
                this.content = content;
                this.memo = memo;
                this.order = order;
            }
        }

        List<ConsultRow> rows = new ArrayList<>();
        int order = 0;

        // 고정 1~14행 수집
        for (int i = 1; i <= 14; i++) {
            Field dateField = this.getClass().getDeclaredField("consult" + i + "Date");
            Field contentField = this.getClass().getDeclaredField("consult" + i + "Content");
            Field memoField = this.getClass().getDeclaredField("consult" + i + "Memo");

            dateField.setAccessible(true);
            contentField.setAccessible(true);
            memoField.setAccessible(true);

            String date = (String) dateField.get(this);
            String content = (String) contentField.get(this);
            String memo = (String) memoField.get(this);

            boolean allEmpty =
                StringProcessingUtils.isBlankOrNull(date)
                    && StringProcessingUtils.isBlankOrNull(content)
                    && StringProcessingUtils.isBlankOrNull(memo);
            if (allEmpty) {
                continue;
            }

            rows.add(new ConsultRow(date, content, memo, order++));
        }

        // extend 행 수집
        if (this.extendList != null) {
            for (ExtendInfo ex : this.extendList) {
                if (ex == null) {
                    continue;
                }
                boolean allEmpty =
                    StringProcessingUtils.isBlankOrNull(ex.getConsultDate())
                        && StringProcessingUtils.isBlankOrNull(ex.getConsultContent())
                        && StringProcessingUtils.isBlankOrNull(ex.getConsultMemo());
                if (allEmpty) {
                    continue;
                }
                rows.add(
                    new ConsultRow(ex.getConsultDate(), ex.getConsultContent(), ex.getConsultMemo(), order++));
            }
        }

        rows.sort(
            Comparator.comparing((ConsultRow r) -> parseDateOrNull(r.date), Comparator.nullsLast(Comparator.naturalOrder()))
                .thenComparingInt(r -> r.order)
        );

        // 기존 1~14행 초기화
        for (int i = 1; i <= 14; i++) {
            Field dateField = this.getClass().getDeclaredField("consult" + i + "Date");
            Field contentField = this.getClass().getDeclaredField("consult" + i + "Content");
            Field memoField = this.getClass().getDeclaredField("consult" + i + "Memo");
            dateField.setAccessible(true);
            contentField.setAccessible(true);
            memoField.setAccessible(true);
            dateField.set(this, null);
            contentField.set(this, null);
            memoField.set(this, null);
        }

        List<ExtendInfo> newExtend = new ArrayList<>();
        for (int idx = 0; idx < rows.size(); idx++) {
            ConsultRow row = rows.get(idx);
            int target = idx + 1;
            if (target <= 14) {
                Field dateField = this.getClass().getDeclaredField("consult" + target + "Date");
                Field contentField = this.getClass().getDeclaredField("consult" + target + "Content");
                Field memoField = this.getClass().getDeclaredField("consult" + target + "Memo");
                dateField.setAccessible(true);
                contentField.setAccessible(true);
                memoField.setAccessible(true);
                dateField.set(this, row.date);
                contentField.set(this, row.content);
                memoField.set(this, row.memo);
            } else {
                ExtendInfo ex = new ExtendInfo();
                ex.setConsultDate(row.date);
                ex.setConsultContent(row.content);
                ex.setConsultMemo(row.memo);
                newExtend.add(ex);
            }
        }

        this.extendList = newExtend;
    }

    private LocalDate parseDateOrNull(String date) {
        if (StringProcessingUtils.isBlankOrNull(date)) {
            return null;
        }
        try {
            return LocalDate.parse(date);
        } catch (DateTimeParseException ignored) {
            return null;
        }
    }
}
