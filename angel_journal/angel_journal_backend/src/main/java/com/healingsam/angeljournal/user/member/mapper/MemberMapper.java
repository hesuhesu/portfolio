package com.healingsam.angeljournal.user.member.mapper;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.common.enums.MenuInfo;
import com.healingsam.angeljournal.user.domain.MainExcelOption;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.MemberSchool;
import com.healingsam.angeljournal.user.member.dto.req.MemberLoginLogReq;
import com.healingsam.angeljournal.user.member.dto.res.MemberLoginLogRes;
import com.healingsam.angeljournal.user.member.dto.res.MemberRes;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface MemberMapper {

    Optional<Member> selectByOid(int oid);

    Optional<Member> selectByLoginId(String loginId);

    List<MemberSchool> selectByMemberOidAndSchoolOid(int memberOid, int schoolOid);

    Optional<MemberRes> selectMemberDetail(int memberOid);

    /**
     * 작성자 상세 일괄 조회 (Q&A 목록 등). selectMemberDetail과 동일 컬럼/UNION 구조.
     */
    List<MemberRes> selectMemberDetailsByOids(@Param("memberOids") List<Integer> memberOids);

    List<MemberLoginLogRes> selectMemberLoginLog(MemberLoginLogReq request, @Param("page")
    PaginationReq paginationReq);

    boolean checkBelong(int memberOid, int schoolOid, SchoolSubType schoolSub);

    int insertQuitFeedback(int bang1004MemberOid, String feedback);

    int updateMember(Member member);

    int updateUsingMenu(int oid, MenuInfo usingMenu);

    int updateAll(Member member);

    int deleteByMemberOid(int oid);

    int updateMemberState(int oid, String state);

    int updateAdminMemo(@Param("oid") Integer oid, @Param("adminMemo") String adminMemo);

    /**
     * 시스템 관리자 목록 조회 (전화번호 복호화 포함)
     *
     * 시스템 관리자(admin_yn='Y')이며 승인된 회원 목록을 조회합니다.
     * 전화번호는 DB에서 AES 복호화되어 조회됩니다.
     *
     * @return 시스템 관리자 목록 (전화번호 복호화됨)
     */
    List<Member> selectSystemAdmins();

    /**
     * 온라인 상태인 회원 목록 조회
     * 
     * @param thresholdMinutes 오프라인으로 간주할 임계값 (분)
     * @return 온라인 상태인 회원 목록
     */
    List<Member> selectOnlineMembers(@Param("thresholdMinutes") int thresholdMinutes);

    /**
     * 하트비트용 회원 상태 업데이트
     * 
     * @param memberOid 회원 OID
     * @param currentPage 현재 페이지
     * @return 업데이트된 행 수
     */
    void updateMemberHeartbeat(@Param("memberOid") Integer memberOid, @Param("currentPage") String currentPage);

    /**
     * 로그아웃용 회원 상태 업데이트
     * 
     * @param memberOid 회원 OID
     * @return 업데이트된 행 수
     */
    int updateMemberLogout(@Param("memberOid") Integer memberOid);

    /**
     * 오프라인 상태로 회원 상태 업데이트
     * 
     * @param memberOid 회원 OID
     * @return 업데이트된 행 수
     */
    int updateMemberOffline(@Param("memberOid") Integer memberOid);

    /**
     * 비활성 사용자 목록 조회 (DB 기반)
     * 
     * @param thresholdMinutes 비활성으로 간주할 임계값 (분)
     * @return 비활성 사용자 목록
     */
    List<Member> selectInactiveMembers(@Param("thresholdMinutes") int thresholdMinutes);

    /**
     * 비활성 사용자들을 일괄 오프라인 처리
     * 
     * @param thresholdMinutes 비활성으로 간주할 임계값 (분)
     * @return 업데이트된 행 수
     */
    int updateInactiveMembersToOffline(@Param("thresholdMinutes") int thresholdMinutes);

    /**
     * 테스트용: 모든 사용자의 상태 조회
     * 
     * @return 모든 사용자 목록
     */
    List<Member> selectAllMembersForDebug();

    int insertMainExcelOption(int memberOid);

    Optional<MainExcelOption> selectMainExcelOption(int memberOid);

    int updateMainExcelOption(MainExcelOption mainExcelOption);
}
