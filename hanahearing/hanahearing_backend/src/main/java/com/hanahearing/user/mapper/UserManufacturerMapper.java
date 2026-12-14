package com.hanahearing.user.mapper;

import com.hanahearing.domain.UserManufacturer;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface UserManufacturerMapper {

    /**
     * 사용자의 제조사 목록 조회
     *
     * @param userId 사용자 ID
     * @return 제조사 목록
     */
    List<UserManufacturer> selectManufacturersByUserId(@Param("userId") Integer userId);

    /**
     * 사용자-제조사 매핑 등록 (여러 개)
     *
     * @param userId 사용자 ID
     * @param manufacturerIds 제조사 ID 목록
     */
    void insertUserManufacturers(@Param("userId") Integer userId,
                                  @Param("manufacturerIds") List<Integer> manufacturerIds);

    /**
     * 사용자의 모든 제조사 매핑 삭제
     *
     * @param userId 사용자 ID
     */
    void deleteByUserId(@Param("userId") Integer userId);
}
