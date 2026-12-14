package com.healingsam.angeljournal.user.bang1004.service;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.common.utils.PBKDF2Util;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils.HangulRange;
import com.healingsam.angeljournal.user.auth.mapper.AuthMapper;
import com.healingsam.angeljournal.user.bang1004.dto.req.DrugItemReq;
import com.healingsam.angeljournal.user.bang1004.dto.res.DrugItemRes;
import com.healingsam.angeljournal.user.bang1004.dto.res.PlanFormSummaryListRes;
import com.healingsam.angeljournal.user.bang1004.dto.res.DrugQnaSummaryListRes;
import com.healingsam.angeljournal.user.bang1004.mapper.Bang1004Mapper;
import com.healingsam.angeljournal.user.medicine.mapper.MedicineMapper;
import com.healingsam.angeljournal.user.medicine.dto.res.MedicineRes;
import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.domain.bang1004.G5Write1004Doc;
import com.healingsam.angeljournal.user.domain.bang1004.G5Write1004Drug;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.dto.req.MemberModifyReq;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class Bang1004Service {

    private final Bang1004Mapper bang1004Mapper;
    private final AuthMapper authMapper;
    private final MedicineMapper medicineMapper;

    // PK로 조회
    public G5Member findById(int mbNo) {
        CustomRoutingDataSource.setTenant();

        return bang1004Mapper.selectById(mbNo)
            .orElseThrow(() -> new CommonException(ExceptionCode.BANG_1004_MEMBER_NOT_FOUND));
    }

    // 정보 수정 준비
    public G5Member readyUpdatePassword(int mbNo, MemberModifyReq request) {
        CustomRoutingDataSource.setTenant();

        G5Member g5Member = bang1004Mapper.selectById(mbNo)
            .orElseThrow(() -> new CommonException(ExceptionCode.BANG_1004_MEMBER_NOT_FOUND));

//        g5Member.setMbName(request.getName());
        g5Member.setMbHp(request.getMobilePhone());
        g5Member.setMbEmail(request.getEmail());

        //
        try {
            // 비밀번호 인코딩
            String newPasswordHash = PBKDF2Util.createHash(request.getNewPassword());

            g5Member.setMbPassword(newPasswordHash);
        } catch (NoSuchAlgorithmException | InvalidKeySpecException e) {
            e.printStackTrace();
            log.error("비밀번호 변경 준비 실패 - 인코딩 중 오류 발생");
            throw new CommonException(ExceptionCode.AUTH_PASSWORD_UPDATE_FAILED);
        }

        return g5Member;
    }

    public void updateMember(G5Member g5Member) {
        CustomRoutingDataSource.setTenant();

        bang1004Mapper.updateInfo(g5Member);
    }

    public G5Member findByMemberId(String memberId) {
        CustomRoutingDataSource.setTenant();

        return bang1004Mapper.selectByMemberId(memberId, null)
            .orElseThrow(() -> new CommonException(
                ExceptionCode.BANG_1004_MEMBER_ID_NOT_FOUND));
    }

    // 최근 천사방 의약품 QnA 목록 조회
    public List<DrugQnaSummaryListRes> findRecentDrugQnaList(int limit) {
        CustomRoutingDataSource.setTenant();

        List<G5Write1004Drug> qnaList = bang1004Mapper.selectRecentDrugQnaList(
            limit);

        List<DrugQnaSummaryListRes> response = new ArrayList<>();
        for (G5Write1004Drug qna : qnaList) {
            DrugQnaSummaryListRes qnaSummary = DrugQnaSummaryListRes.builder().oid(qna.getWrId())
                .title(qna.getWrSubject())
                .createDt(qna.getWrDatetime()).build();

            String url =
                "https://www.1004bang.net/bbs/board.php?bo_table=1004_drug&wr_id=" + qna.getWrId();
            qnaSummary.setUrl(url);

            response.add(qnaSummary);
        }

        CustomRoutingDataSource.clear();

        return response;
    }

    // 최근 천사방 계회서식 게시물 목록 조회
    public List<PlanFormSummaryListRes> findRecentPlanFormList(int limit) {
        CustomRoutingDataSource.setTenant();

        List<G5Write1004Doc> planFormList = bang1004Mapper.selectRecentPlanFormList(
            limit);

        List<PlanFormSummaryListRes> response = new ArrayList<>();
        for (G5Write1004Doc doc : planFormList) {
            PlanFormSummaryListRes planFormSummary = PlanFormSummaryListRes.builder()
                .oid(doc.getWrId())
                .title(doc.getWrSubject())
                .createDt(doc.getWrDatetime()).build();

            String url =
                "https://www.1004bang.net/bbs/board.php?bo_table=1004_doc&wr_id=" + doc.getWrId();
            planFormSummary.setUrl(url);

            response.add(planFormSummary);
        }

        CustomRoutingDataSource.clear();

        return response;
    }

    // 의약품/의약외품 목록 조회
    public List<DrugItemRes> findDrugList(DrugItemReq drugListReq, PaginationReq paginationReq) {

        // 1. 천사방 DB에서 전체 약품 목록 조회
        CustomRoutingDataSource.setTenant();

        //  ㄱ~ㅎ 검색 처리
        boolean isChoseong = StringProcessingUtils.isKoreanInitial(drugListReq.getKeyword());

        drugListReq.setIsChoseong(isChoseong);

        if (isChoseong) {
            HangulRange hangulRange = StringProcessingUtils.getHangulRange(
                drugListReq.getKeyword());

            drugListReq.setStartStr(hangulRange.getStart());
            drugListReq.setEndStr(hangulRange.getEnd());
        }

        List<DrugItemRes> drugList = bang1004Mapper.selectMedicineList(drugListReq, paginationReq);

        // 2. schoolOid가 있는 경우 등록 여부 확인
        if (drugListReq.getSchoolOid() != null && !drugList.isEmpty()) {
            // 메인 DB로 테넌트 변경
            CustomRoutingDataSource.clear();
            
            try {
                // 해당 학교에 등록된 약품 목록 조회
                List<MedicineRes> registeredMedicines = medicineMapper.findMedicinesBySchool(drugListReq.getSchoolOid());
                
                // 등록된 약품의 bang1004ItemOid를 Set으로 변환
                Set<String> registeredItemOids = registeredMedicines.stream()
                    .map(MedicineRes::getBang1004ItemOid)
                    .filter(Objects::nonNull)
                    .collect(Collectors.toSet());
                
                // 각 약품의 등록 여부 설정
                for (DrugItemRes drug : drugList) {
                    drug.setIsRegistered(registeredItemOids.contains(drug.getOid()));
                }
            } finally {
                // 다시 천사방 DB로 테넌트 설정 (원래 상태로 복원)
                CustomRoutingDataSource.setTenant();
            }
        } else {
            // schoolOid가 없는 경우 모든 약품을 등록 가능으로 설정
            for (DrugItemRes drug : drugList) {
                drug.setIsRegistered(false);
            }
        }

        return drugList;
    }
}
