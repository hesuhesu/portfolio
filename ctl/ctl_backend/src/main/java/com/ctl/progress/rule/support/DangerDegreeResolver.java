package com.ctl.progress.rule.support;

import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.company.dto.res.DangerDegreeRes;
import com.ctl.company.mapper.DangerDegreeMapper;
import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DangerDegreeResolver {

    private static final List<ProgressDegree> DEGREE_ORDER = List.of(
            ProgressDegree.D3,
            ProgressDegree.D2,
            ProgressDegree.D1,
            ProgressDegree.D0
    );

    private final DangerDegreeMapper dangerDegreeMapper;

    public ProgressDegree resolve(Long companyId, BigDecimal riskScore, BigDecimal weightedScore) {
        List<DangerDegreeRes> boundaries = loadBoundaries(companyId);
        Map<ProgressDegree, DangerDegreeRes> byDegree = boundaries.stream()
                .collect(Collectors.toMap(DangerDegreeRes::getDegree, Function.identity(), (a, b) -> a));

        BigDecimal safeRiskScore = riskScore != null ? riskScore : BigDecimal.ZERO;
        BigDecimal safeWeightedScore = weightedScore != null ? weightedScore : BigDecimal.ZERO;

        for (ProgressDegree degree : DEGREE_ORDER) {
            DangerDegreeRes boundary = byDegree.get(degree);
            if (boundary == null) {
                continue;
            }
            if (matchesBoundary(boundary.getScoreBoundary(), safeRiskScore)
                    || matchesBoundary(boundary.getWeightBoundary(), safeWeightedScore)) {
                return degree;
            }
        }
        return ProgressDegree.D0;
    }

    private List<DangerDegreeRes> loadBoundaries(Long companyId) {
        List<DangerDegreeRes> companyBoundaries = dangerDegreeMapper.findByCompanyId(companyId);
        if (companyId != null && hasAnyBoundary(companyBoundaries)) {
            return sorted(companyBoundaries);
        }
        return sorted(dangerDegreeMapper.findByCompanyId(null));
    }

    private boolean hasAnyBoundary(List<DangerDegreeRes> boundaries) {
        return boundaries.stream().anyMatch(boundary ->
                boundary.getScoreBoundary() != null || boundary.getWeightBoundary() != null);
    }

    private List<DangerDegreeRes> sorted(List<DangerDegreeRes> boundaries) {
        return boundaries.stream()
                .sorted(Comparator.comparingInt(boundary -> degreeOrder(boundary.getDegree())))
                .toList();
    }

    private boolean matchesBoundary(BigDecimal boundary, BigDecimal actual) {
        return boundary != null && actual.compareTo(boundary) >= 0;
    }

    private int degreeOrder(ProgressDegree degree) {
        return switch (degree) {
            case D0 -> 0;
            case D1 -> 1;
            case D2 -> 2;
            case D3 -> 3;
        };
    }
}
