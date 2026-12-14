package com.healingsam.angeljournal.user.external.person.service;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.ExternalPerson;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonHealthModifyReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonModifyReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonSaveReq;
import com.healingsam.angeljournal.user.external.person.dto.res.ExternalPersonDeleteCheckRes;
import com.healingsam.angeljournal.user.external.person.dto.res.ExternalPersonRes;
import com.healingsam.angeljournal.user.external.person.dto.res.ExternalPersonSaveRes;
import com.healingsam.angeljournal.user.external.person.enums.ExternalType;
import com.healingsam.angeljournal.user.external.person.mapper.ExternalPersonMapper;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.student.dto.res.RemoveCheckRes;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class ExternalPersonService {

    private final SchoolMapper schoolMapper;
    private final ExternalPersonMapper externalPersonMapper;
    private final AuthUtils authUtils;

    // 외부학생/기타외부인 목록 조회
    public List<ExternalPersonRes> externalPersonList(ExternalPersonReq request) {
        return externalPersonMapper.selectAll(request);
    }

    @Transactional
    public List<ExternalPersonSaveRes> saveAlExternalPerson(List<ExternalPersonSaveReq> request) {

        List<Integer> schoolOidList = request.stream().map(ExternalPersonSaveReq::getSchoolOid)
            .distinct()
            .toList();

        for (int scOid : schoolOidList) {
            authUtils.isSchoolMemberBySchoolOid(scOid);
        }

        List<ExternalPersonSaveRes> response = new ArrayList<>();

        for (ExternalPersonSaveReq externalPersonSaveReq : request) {
            response.add(saveExternalPerson(externalPersonSaveReq));
        }

        return response;
    }

    // 외부학생/기타외부인 등록
    @Transactional
    public ExternalPersonSaveRes saveExternalPerson(ExternalPersonSaveReq request) {

        if (request.getTocareYn() == null) {
            request.setTocareYn(YN.N);
        }
        if (request.getSpecialYn() == null) {
            request.setSpecialYn(YN.N);
        }
        // 외부 학생의 경우, 학년 정보 필수
        if (request.getType() == ExternalType.ES) {
            if (request.getGrade() == null || request.getGrade()
                .isEmpty()) {
                throw new CommonException(ExceptionCode.EXTERNAL_PERSON_GRADE_MISS);
            }

            // 외부학생은 반 정보 고정
            request.setClassName("외부학생");
        }

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 학교 구분 유효성 체크
        boolean subValid = false;
        String schoolType = school.getType();

        if (schoolType.equals("A")) {
            String[] schoolSubList = school.getSchoolSub().split(",");
            for (String sub : schoolSubList) {
                if (sub.equals(request.getSchoolSub().name())) {
                    subValid = true;
                    break;
                }
            }
        } else {
            if (schoolType.equals(request.getSchoolSub().name())) {
                subValid = true;
            }
        }

        if (!subValid) {
            throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
        }

        String gradeForDup =
            request.getType() == ExternalType.ES ? request.getGrade() : null;
        int dup = externalPersonMapper.countDuplicateForRegister(request.getSchoolOid(),
            request.getSchoolSub(), request.getYear(), request.getType(), gradeForDup,
            request.getName(), request.getGender().name());
        if (dup > 0) {
            throw new CommonException(
                request.getType() == ExternalType.ES ? ExceptionCode.EXTERNAL_PERSON_DUPLICATE_ES
                    : ExceptionCode.EXTERNAL_PERSON_DUPLICATE_EP);
        }

        ExternalPerson entity = request.toEntity();

        int result = externalPersonMapper.insertExternalPerson(entity);

        if (result < 1) {
            log.error("외부인 정보 생성 실패 - 이름: {}", request.getName());
            throw new CommonException(ExceptionCode.EXTERNAL_PERSON_INSERT_ERROR,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }

        return ExternalPersonSaveRes.builder().oid(entity.getOid()).name(entity.getName())
            .build();
    }

    // 건상 상태 / 주의사항 수정
    public void modifyHealth(ExternalPersonHealthModifyReq request) {

        ExternalPerson externalPerson = externalPersonMapper.selectByOid(
                request.getExternalPersonOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.EXTERNAL_PERSON_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(externalPerson.getSchoolOid());

        externalPersonMapper.updateExternalPersonHealth(request);
    }

    @Transactional
    public void modifyExternalPerson(List<ExternalPersonModifyReq> requests) {

        List<Integer> scOidList = requests.stream().map(ExternalPersonModifyReq::getSchoolOid)
            .distinct()
            .toList();

        for (int scOid : scOidList) {
            authUtils.isSchoolMemberBySchoolOid(scOid);
        }

        for (ExternalPersonModifyReq req : requests) {
            externalPersonMapper.selectByOidAndSchoolOid(req.getExternalPersonOid(),
                    req.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.EXTERNAL_PERSON_NOT_FOUND));
            externalPersonMapper.updateExternalPerson(req);
        }
    }

    // ⚡ 최적화된 삭제 체크 (2단계 접근법으로 성능 개선)
    public RemoveCheckRes removeCheck(List<Integer> oid) {
        long startTime = System.currentTimeMillis();

        RemoveCheckRes response = RemoveCheckRes.builder().build();
        response.setOid(new ArrayList<>());

        // 🚀 1단계: 일지 기록이 있는 학생 OID만 빠르게 조회
        List<ExternalPersonDeleteCheckRes> externalPersonDeleteCheckResList = externalPersonMapper.selectExternalPersonsWithRecords(
            oid);

        List<Integer> scOidList = externalPersonDeleteCheckResList.stream().map(
                ExternalPersonDeleteCheckRes::getSchoolOid)
            .distinct().toList();

        for (int scOid : scOidList) {
            authUtils.isSchoolMemberBySchoolOid(scOid);
        }

        List<Integer> externalPersonsWithRecords = externalPersonDeleteCheckResList.stream()
            .map(ExternalPersonDeleteCheckRes::getPatientOid).distinct().toList();

        if (externalPersonsWithRecords.isEmpty()) {
            // 모두 삭제 가능
            response.setIsPossible(YN.Y);
            log.info("⚡ 삭제 체크 완료 - 전체 삭제 가능, 시간: {}ms, 대상: {}명",
                System.currentTimeMillis() - startTime, oid.size());
            return response;
        }

        // 🚀 2단계: 일지 기록이 있는 학생들의 기본 정보만 조회
        List<ExternalPerson> externalPersonsWithRecordsInfo = externalPersonMapper.selectBasicByOidList(
            externalPersonsWithRecords);

        List<Integer> scOidList2 = externalPersonsWithRecordsInfo.stream().map(
                ExternalPerson::getSchoolOid)
            .distinct().toList();

        for (int scOid : scOidList2) {
            authUtils.isSchoolMemberBySchoolOid(scOid);
        }

        StringBuilder sb = new StringBuilder();
        for (ExternalPerson ep : externalPersonsWithRecordsInfo) {
            response.getOid().add(ep.getOid());
            if (!sb.isEmpty()) {
                sb.append(", ");
            }

            if (ep.getType() != null) {
                if (ep.getType() == ExternalType.EP) {
                    sb.append("기타외부인 ").append(ep.getName());
                } else {
                    sb.append(ep.getGrade() == null ? "" : ep.getGrade())
                        .append("학년 외부학생 ").append(ep.getName());
                }
            }
        }

        sb.insert(0, "'");
        sb.append("' 의\n일지 기록이 있으므로,\n나머지 명단만 삭제됩니다.");

        response.setIsPossible(YN.N);
        response.setMessage(sb.toString());

        log.info("⚡ 삭제 체크 완료 - 일부 삭제 불가, 시간: {}ms, 전체: {}명, 삭제불가: {}명",
            System.currentTimeMillis() - startTime, oid.size(),
            externalPersonsWithRecords.size());

        return response;
    }

    @Transactional
    public void removeExternalPerson(List<Integer> oids, Integer schoolOid) {
        AuthenticationObject ao = authUtils.getPrincipal();

        // removeCheck에서 이미 검증했으므로 바로 삭제 가능한 OID만 필터링
        RemoveCheckRes checkResult = removeCheck(oids);

        if (checkResult.getIsPossible() == YN.Y) {
            log.info("외부학생/기타외부인 삭제 시작 - memberOid: {}, size: {}", ao.getMember().getOid(),
                oids.size());

            // 모든 학생 삭제 가능
            externalPersonMapper.deleteByOidList(schoolOid, oids);

            log.info("외부학생/기타외부인 삭제 종료 - memberOid: {}, size: {}", ao.getMember().getOid(),
                oids.size());
        } else {

            // 일부만 삭제 가능 - 삭제 불가능한 OID 제외
            List<Integer> removableOids = oids.stream()
                .filter(oid -> !checkResult.getOid().contains(oid)).toList();

            log.info("외부학생/기타외부인 삭제 시작 - memberOid: {}, size: {}", ao.getMember().getOid(),
                removableOids.size());

            if (!removableOids.isEmpty()) {
                externalPersonMapper.deleteByOidList(schoolOid, removableOids);
            }

            log.info("외부학생/기타외부인 삭제 종료 - memberOid: {}, size: {}", ao.getMember().getOid(),
                removableOids.size());
        }
    }
}
