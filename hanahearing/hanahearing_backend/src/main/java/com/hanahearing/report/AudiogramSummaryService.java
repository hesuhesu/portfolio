package com.hanahearing.report;

import com.hanahearing.domain.Audiogram;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class AudiogramSummaryService {
    public AudiogramSummary summarize(Audiogram audiogram) {
        if (audiogram == null) {
            return AudiogramSummary.builder().build();
        }

        Double rightPta = calcPta(audiogram.getRClick());
        Double leftPta = calcPta(audiogram.getLClick());

        return AudiogramSummary.builder()
                .rightPta(rightPta)
                .rightGrade(toGrade(rightPta))
                .rightPattern(detectPattern(audiogram.getRClick()))
                .leftPta(leftPta)
                .leftGrade(toGrade(leftPta))
                .leftPattern(detectPattern(audiogram.getLClick()))
                .diff(calcDiff(rightPta, leftPta))
                .remark(blankToDefault(audiogram.getRemark(), "없음"))
                .inspectDate(audiogram.getInspectDt() == null ? null : audiogram.getInspectDt().toString())
                .build();
    }

    private Double calcPta(String clickData) {
        List<Double> values = parse(clickData);
        if (values.size() < 9) {
            return null;
        }

        // 가정: 125,250,500,750,1000,1500,2000,3000,4000,6000,8000
        // index 2=500, 4=1000, 6=2000, 8=4000
        Double v500 = values.get(2);
        Double v1000 = values.get(4);
        Double v2000 = values.get(6);
        Double v4000 = values.get(8);

        return average(v500, v1000, v2000, v4000);
    }

    private String toGrade(Double pta) {
        if (pta == null) return "ANOS 참조";
        if (pta <= 25) return "정상";
        if (pta <= 40) return "경도";
        if (pta <= 55) return "중등도";
        if (pta <= 70) return "중고도";
        if (pta <= 90) return "고도";
        return "심도";
    }

    private String detectPattern(String clickData) {
        List<Double> values = parse(clickData);
        if (values.size() < 10) {
            return "판별 어려움";
        }

        Double lowAvg = average(values.get(2), values.get(4));   // 500,1000
        Double highAvg = average(values.get(8), values.get(9));  // 4000,6000

        if (lowAvg == null || highAvg == null) {
            return "판별 어려움";
        }

        double diff = highAvg - lowAvg;

        if (diff >= 15) return "고주파 하강형";
        if (diff <= -15) return "저주파 하강형";
        return "평탄형";
    }

    private Double calcDiff(Double right, Double left) {
        if (right == null || left == null) {
            return null;
        }
        return round1(Math.abs(right - left));
    }

    private List<Double> parse(String raw) {
        if (raw == null || raw.isBlank()) {
            return List.of();
        }

        return Arrays.stream(raw.split(",", -1))
                .map(String::trim)
                .map(this::toNullableDouble)
                .toList();
    }

    private Double toNullableDouble(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }

        try {
            return Double.parseDouble(value);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private Double average(Double... values) {
        double sum = 0;
        int count = 0;

        for (Double value : values) {
            if (value != null) {
                sum += value;
                count++;
            }
        }

        if (count == 0) {
            return null;
        }

        return round1(sum / count);
    }

    private Double round1(double value) {
        return Math.round(value * 10.0) / 10.0;
    }

    private String blankToDefault(String value, String defaultValue) {
        return value == null || value.isBlank() ? defaultValue : value;
    }
}
