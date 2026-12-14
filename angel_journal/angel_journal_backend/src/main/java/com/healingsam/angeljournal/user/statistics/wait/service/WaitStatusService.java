package com.healingsam.angeljournal.user.statistics.wait.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.domain.MedicalSurvey;
import com.healingsam.angeljournal.user.medical.survey.mapper.MedicalSurveyMapper;
import com.healingsam.angeljournal.user.statistics.wait.dto.req.WaitStatusSearchReq;
import com.healingsam.angeljournal.user.statistics.wait.dto.res.WaitStatusRowRes;
import com.healingsam.angeljournal.user.statistics.wait.dto.row.WaitStatusRow;
import com.healingsam.angeljournal.user.statistics.wait.mapper.WaitStatusMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 대기 현황 Service
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class WaitStatusService {

    private final WaitStatusMapper waitStatusMapper;
    private final MedicalSurveyMapper medicalSurveyMapper;
    private final AuthUtils authUtils;

    /**
     * 대기 현황 조회 (학생 + 교직원)
     *
     * @param request 검색 조건
     * @return 대기 현황 목록
     */
    public List<WaitStatusRowRes> findWaitStatusList(WaitStatusSearchReq request) {
        log.debug("대기 현황 조회 - schoolOid: {}, startDate: {}, endDate: {}",
            request.getSchoolOid(),
            request.getStartDate(),
            request.getEndDate());

        List<WaitStatusRow> rows = waitStatusMapper.selectWaitStatusList(request);

        return rows.stream()
            .map(WaitStatusRowRes::from)
            .collect(Collectors.toList());
    }

    /**
     * 대기 기록 다중 삭제
     *
     * @param waitOids 삭제할 대기 OID 목록
     * @return 삭제된 행 수
     */
    @Transactional
    public int deleteWaitStatus(List<Integer> waitOids) {
        log.info("대기 기록 삭제 시작 - count: {}", waitOids.size());

        List<Integer> schOidList = medicalSurveyMapper.selectSchoolOidListByOid(waitOids);

        for (int schOid : schOidList) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        int result = waitStatusMapper.deleteWaitStatusByOids(waitOids);

        log.info("대기 기록 삭제 완료 - deleted: {}", result);

        return result;
    }

}
