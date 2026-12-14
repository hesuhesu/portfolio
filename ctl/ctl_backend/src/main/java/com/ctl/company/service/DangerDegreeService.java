package com.ctl.company.service;

import com.ctl.common.entity.DangerDegree;
import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.company.dto.req.DangerDegreeUpsertItemReq;
import com.ctl.company.dto.req.DangerDegreeUpsertReq;
import com.ctl.company.dto.res.DangerDegreeRes;
import com.ctl.company.mapper.CompanyRuleMapper;
import com.ctl.company.mapper.DangerDegreeMapper;
import java.util.EnumSet;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;

@Service
@RequiredArgsConstructor
@Slf4j
public class DangerDegreeService {

    /** D0~D3 각 1건씩만 허용 */
    private static final Set<ProgressDegree> REQUIRED_DEGREES = EnumSet.allOf(ProgressDegree.class);

    private final DangerDegreeMapper dangerDegreeMapper;
    private final CompanyRuleMapper companyRuleMapper;

    /** D0~D3 조회 시 누락 등급은 기본값으로 자동 등록 */
    @Transactional
    public List<DangerDegreeRes> getCommonDangerDegrees() {
        ensureMissingDegreesInserted(null);
        return dangerDegreeMapper.findByCompanyId(null);
    }

    /** 공통 위험도 등급(D0~D3) 일괄 upsert */
    @Transactional
    public List<DangerDegreeRes> upsertCommonDangerDegrees(DangerDegreeUpsertReq req) {
        upsertDangerDegrees(null, req);
        return dangerDegreeMapper.findByCompanyId(null);
    }

    /** D0~D3 조회 시 누락 등급은 기본값으로 자동 등록 */
    @Transactional
    public List<DangerDegreeRes> getCompanyDangerDegrees(Long companyId) {
        requireCompany(companyId);
        ensureMissingDegreesInserted(companyId);
        return dangerDegreeMapper.findByCompanyId(companyId);
    }

    /** 업체별 위험도 등급(D0~D3) 일괄 upsert */
    @Transactional
    public List<DangerDegreeRes> upsertCompanyDangerDegrees(Long companyId, DangerDegreeUpsertReq req) {
        requireCompany(companyId);
        upsertDangerDegrees(companyId, req);
        return dangerDegreeMapper.findByCompanyId(companyId);
    }

    /**
     * D0~D3 각 등급별로 존재 여부를 확인한 뒤
     * 없으면 INSERT, 있으면 UPDATE 처리한다.
     */
    private void upsertDangerDegrees(Long companyId, DangerDegreeUpsertReq req) {
        validateUpsertItems(req.getItems());
        Long actorId = resolveCurrentMemberId();

        for (DangerDegreeUpsertItemReq item : req.getItems()) {
            DangerDegree existing = dangerDegreeMapper
                    .findByCompanyIdAndDegree(companyId, item.getDegree())
                    .orElse(null);

            if (existing == null) {
                dangerDegreeMapper.insertDangerDegree(DangerDegree.builder()
                        .scoreBoundary(item.getScoreBoundary())
                        .weightBoundary(item.getWeightBoundary())
                        .degree(item.getDegree())
                        .companyId(companyId)
                        .createdBy(actorId)
                        .updatedBy(actorId)
                        .build());
                log.info("위험도 등급 등록 - companyId={}, degree={}, actorId={}",
                        companyId, item.getDegree(), actorId);
                continue;
            }

            dangerDegreeMapper.updateDangerDegree(DangerDegree.builder()
                    .id(existing.getId())
                    .scoreBoundary(item.getScoreBoundary())
                    .weightBoundary(item.getWeightBoundary())
                    .degree(item.getDegree())
                    .companyId(companyId)
                    .updatedBy(actorId)
                    .build());
            log.info("위험도 등급 수정 - companyId={}, degree={}, id={}, actorId={}",
                    companyId, item.getDegree(), existing.getId(), actorId);
        }
    }

    /**
     * D0~D3 중 DB에 없는 등급을 boundary null로 INSERT한다.
     * 조회 API 호출 시 항상 4건이 보장되도록 한다.
     */
    private void ensureMissingDegreesInserted(Long companyId) {
        Long actorId = resolveCurrentMemberId();

        for (ProgressDegree degree : REQUIRED_DEGREES) {
            boolean exists = dangerDegreeMapper
                    .findByCompanyIdAndDegree(companyId, degree)
                    .isPresent();

            if (exists) {
                continue;
            }

            dangerDegreeMapper.insertDangerDegree(DangerDegree.builder()
                    .degree(degree)
                    .scoreBoundary(null)
                    .weightBoundary(null)
                    .companyId(companyId)
                    .createdBy(actorId)
                    .updatedBy(actorId)
                    .build());
            log.info("위험도 등급 기본값 등록 - companyId={}, degree={}, actorId={}",
                    companyId, degree, actorId);
        }
    }

    /** D0~D3가 각각 1건씩 포함됐는지 검증 */
    private void validateUpsertItems(List<DangerDegreeUpsertItemReq> items) {
        Set<ProgressDegree> requestedDegrees = new HashSet<>();

        for (DangerDegreeUpsertItemReq item : items) {
            if (!REQUIRED_DEGREES.contains(item.getDegree())) {
                log.warn("허용되지 않은 위험도 등급 요청 - degree={}", item.getDegree());
                throw new CommonExceptions(INVALID_PARAMETER, " [위험도 등급은 D0~D3만 설정할 수 있습니다.]");
            }

            if (!requestedDegrees.add(item.getDegree())) {
                log.warn("중복된 위험도 등급 요청 - degree={}", item.getDegree());
                throw new CommonExceptions(INVALID_PARAMETER, " [동일한 위험도 등급은 한 번만 설정할 수 있습니다.]");
            }
        }

        if (!requestedDegrees.containsAll(REQUIRED_DEGREES)) {
            log.warn("위험도 등급 누락 - requestedDegrees={}", requestedDegrees);
            throw new CommonExceptions(INVALID_PARAMETER, " [D0~D3 위험도 등급을 모두 설정해 주세요.]");
        }
    }

    private void requireCompany(Long companyId) {
        if (!companyRuleMapper.existsCompanyById(companyId)) {
            log.warn("업체 조회 실패 - companyId={}", companyId);
            throw new CommonExceptions(DATA_NOT_FOUND, " [업체]");
        }
    }

    /** 현재 로그인한 회원 ID(조회·저장 시 created_by/updated_by에 사용) */
    private Long resolveCurrentMemberId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof Member member) {
            return member.getId();
        }
        return null;
    }
}
