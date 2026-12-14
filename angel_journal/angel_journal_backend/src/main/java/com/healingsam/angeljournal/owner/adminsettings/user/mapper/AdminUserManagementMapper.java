package com.healingsam.angeljournal.owner.adminsettings.user.mapper;

import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserApproveReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserSchoolUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminMemberStatusRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminUserLoginHistoryRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminUserSearchRes;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface AdminUserManagementMapper {

    /**
     * 회원 검색
     * @param request 검색 조건 (keyword, dbsts, limit, offset)
     * @return 검색된 회원 목록
     */
    List<AdminUserSearchRes> searchMembers(@Param("request") AdminUserSearchReq request);

    List<Integer> selectAllUserOid();

    List<G5Member> selectByInfo(List<Integer> list, String keyword);

    /**
     * 검색 조건에 맞는 전체 회원 수 조회
     * @param request 검색 조건 (keyword, dbsts)
     * @return 전체 회원 수
     */
    int countMembers(@Param("request") AdminUserSearchReq request);

    /**
     * 회원 다중 삭제 (소프트 삭제)
     * @param memberOids 삭제할 회원 OID 목록
     * @return 삭제된 행 수
     */
    int deleteMembers(@Param("memberOids") List<Integer> memberOids);

    /**
     * 회원 상태 조회 (oid로만 검색)
     * @param memberOid 회원 OID
     * @return 회원 상태 (memberOid, dbsts)
     */
    AdminMemberStatusRes selectMemberStatus(@Param("memberOid") Integer memberOid);

    /**
     * 회원 복구
     * @param memberOid 복구할 회원 OID
     * @return 복구된 행 수
     */
    int restoreMember(@Param("memberOid") Integer memberOid);

    /**
     * 학교 정보 업데이트
     * @param schoolInfo 학교 정보
     * @return 업데이트된 행 수
     */
    int updateSchool(@Param("schoolInfo") AdminUserSchoolUpdateReq schoolInfo);

    /**
     * 회원-학교 권한 업데이트
     * @param memberOid 회원 OID
     * @param schoolOid 학교 OID
     * @param adminYn 권한 (Y/N)
     * @return 업데이트된 행 수
     */
    int updateMemberSchoolAdminYn(@Param("memberOid") Integer memberOid,
                                   @Param("schoolOid") Integer schoolOid,
                                   @Param("adminYn") String adminYn);

    /**
     * 회원 기본 정보 업데이트 (이메일, 관리자메모)
     * @param memberOid 회원 OID
     * @param request 수정 정보
     * @return 업데이트된 행 수
     */
    int updateMemberBasicInfo(@Param("memberOid") Integer memberOid,
                              @Param("request") AdminUserUpdateReq request);

    /**
     * 회원 비밀번호 업데이트
     * @param memberOid 회원 OID
     * @param encryptedPassword 암호화된 비밀번호
     * @return 업데이트된 행 수
     */
    int updateMemberPassword(@Param("memberOid") Integer memberOid,
                             @Param("encryptedPassword") String encryptedPassword);

    /**
     * 회원 로그인 이력 조회 (최근 1년)
     * @param memberOid 회원 OID
     * @return 로그인 이력 목록 (최신순)
     */
    List<AdminUserLoginHistoryRes> selectLoginHistory(@Param("memberOid") Integer memberOid);

    int selectRealUserCount();

    boolean existsApproveWaitingInfo(AdminUserApproveReq request);

    void approveWaiting(AdminUserApproveReq request);
}
