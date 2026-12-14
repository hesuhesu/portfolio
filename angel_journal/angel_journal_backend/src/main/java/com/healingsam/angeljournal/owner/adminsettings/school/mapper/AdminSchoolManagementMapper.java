package com.healingsam.angeljournal.owner.adminsettings.school.mapper;

import com.healingsam.angeljournal.user.domain.MemberSchoolWaiting;
import java.util.List;

import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolSaveReq;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.res.AdminSchoolSearchRes;

@Mapper
public interface AdminSchoolManagementMapper {

    /**
     * 학교 검색
     *
     * @param request 검색 조건 (keyword, dbsts, limit, offset)
     * @return 검색된 학교 목록
     */
    List<AdminSchoolSearchRes> searchSchools(AdminSchoolSearchReq request);

    /**
     * 검색 조건에 맞는 전체 학교 수 조회
     *
     * @param request 검색 조건 (keyword, dbsts)
     * @return 전체 학교 수
     */
    int countSchools(AdminSchoolSearchReq request);

    /**
     * 학교 상세정보 조회
     *
     * @param memberOids
     * @return 학교 정보
     */
    void saveSchool(AdminSchoolSaveReq schoolInfo);

    /**
     * 학교 상세정보 조회
     *
     * @param memberOids
     * @return 학교 정보
     */
    AdminSchoolSearchRes searchDetail(Integer schoolOids);

    /**
     * 학교 정보 업데이트
     *
     * @param schoolInfo 학교 정보
     * @return 업데이트된 행 수
     */
    int updateSchool(Integer schoolOid, AdminSchoolUpdateReq schoolInfo);

    /**
     * 학교 중복확인
     *
     * @param businessNum 사업자번호
     * @return 업데이트된 행 수
     */
    int selectCountBusinessNum(String businessNum, Integer oid);

    List<MemberSchoolWaiting> selectWaitingList(String keyword);

    boolean selectWaitingListCheck();

    Optional<MemberSchoolWaiting> selectWaitingByMemberAndSchool(int memberOid, int schoolOid);

    Optional<MemberSchoolWaiting> selectWaitingByOid(int oid);

    int allowSchool(int oid);

    int insertWaiting(MemberSchoolWaiting memberSchoolWaiting);

    int updateWaitingByOid(MemberSchoolWaiting memberSchoolWaiting);

    int deleteWaitingByOid(int oid);

    int deleteWaitingByMemberOid(int memberOid);

    /**
     * 학교명과 주소로 중복 체크
     *
     * @param schoolName 학교명
     * @param addr1 주소
     * @return 중복 학교 수
     */
    int countSchoolsByNameAndAddress(@Param("schoolName") String schoolName, @Param("addr1") String addr1);

}
