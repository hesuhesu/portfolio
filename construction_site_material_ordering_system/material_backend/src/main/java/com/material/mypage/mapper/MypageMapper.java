package com.material.mypage.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.material.mypage.dto.req.GetMypageReq;
import com.material.mypage.dto.res.GetMypageRes;
import com.material.mypage.dto.res.GetMypageSiteListRes;


@Mapper
public interface MypageMapper {

    /** 기본정보 조회 */
    GetMypageRes getMypageBaseInfo(GetMypageReq req);

    /** 소속현장 총 개수 조회 */
    Integer getMemberListCount(GetMypageReq req);

    /** 소속현장 목록 조회 */
    List<GetMypageSiteListRes> getMemberList(GetMypageReq req);
}
