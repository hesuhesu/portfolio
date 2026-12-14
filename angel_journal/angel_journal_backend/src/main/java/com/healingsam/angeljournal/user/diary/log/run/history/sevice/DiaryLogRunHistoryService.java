package com.healingsam.angeljournal.user.diary.log.run.history.sevice;

import com.healingsam.angeljournal.user.diary.log.run.history.mapper.DiaryLogRunHistoryMapper;
import com.healingsam.angeljournal.user.domain.DiaryLogRunHistory;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import java.time.LocalDateTime;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class DiaryLogRunHistoryService {

    private final MemberMapper memberMapper;
    private final DiaryLogRunHistoryMapper diaryLogRunHistoryMapper;

    // 로그 생성
    public void insertHistory(List<DiaryLogRunHistory> diaryLogRunHistory, int diaryOid) {

        if (diaryLogRunHistory == null || diaryLogRunHistory.isEmpty()) {
            log.error("실행 기록 저장 오류 - 입력 데이터 없음");
            throw new CommonException(ExceptionCode.DIARY_LOG_RUN_HISTORY_INSERT_ERROR);
        }

        LocalDateTime now = LocalDateTime.now();

        Integer memberOid = diaryLogRunHistory.getFirst().getMemberOid();
        Member member = memberMapper.selectByOid(memberOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));

        // 5개 이상 여부 체크
        boolean isFull = diaryLogRunHistoryMapper.checkFull(memberOid, diaryOid);

        if (isFull) { // 5개가 저장되어 있으면
            List<DiaryLogRunHistory> earlyHistory = diaryLogRunHistoryMapper.selectEarlyHistory(
                memberOid, diaryOid);
            for (DiaryLogRunHistory history : earlyHistory) {

                // 삭제
                diaryLogRunHistoryMapper.deleteByOid(history.getOid());
            }
        }

        for (DiaryLogRunHistory d : diaryLogRunHistory) {
            d.setRegistDt(now);
            d.setUpdateDt(now);

            int result = diaryLogRunHistoryMapper.insertHistory(d);

            if (result != 1) {
                throw new CommonException(ExceptionCode.DIARY_LOG_RUN_HISTORY_INSERT_ERROR);
            }
        }
    }
}
