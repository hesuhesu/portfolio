package com.ctl.member.mapper;

import com.ctl.common.model.Department;
import com.ctl.common.model.Member;
import com.ctl.common.model.MemberInfo;
import com.ctl.common.model.MemberStatus;
import com.ctl.common.model.Position;
import com.ctl.common.search.ResolvedSearchField;
import com.ctl.member.dto.MemberUpdateTarget;
import com.ctl.member.dto.res.MemberDetailRes;
import com.ctl.member.dto.res.MemberListItemRes;
import com.ctl.member.dto.res.MemberMenuPermissionRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface MemberManagementMapper {

    List<Department> findAllDepartments();

    List<Position> findAllPositions();

    boolean existsByLoginId(@Param("loginId") String loginId);

    boolean existsDepartmentById(@Param("departmentId") Long departmentId);

    boolean existsPositionById(@Param("positionId") Long positionId);

    void insertMemberInfo(MemberInfo memberInfo);

    void insertMember(Member member);

    int countMembers(
            @Param("status") MemberStatus status,
            @Param("searchKeyword") String searchKeyword,
            @Param("positionId") Long positionId,
            @Param("searchFields") List<ResolvedSearchField> searchFields
    );

    List<MemberListItemRes> findMembers(
            @Param("status") MemberStatus status,
            @Param("searchKeyword") String searchKeyword,
            @Param("positionId") Long positionId,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("offset") int offset,
            @Param("size") int size,
            @Param("orderBy") String orderBy
    );

    List<MemberListItemRes> findAllMembers(
            @Param("status") MemberStatus status,
            @Param("searchKeyword") String searchKeyword,
            @Param("positionId") Long positionId,
            @Param("searchFields") List<ResolvedSearchField> searchFields,
            @Param("orderBy") String orderBy
    );

    Optional<MemberDetailRes> findMemberDetail(
            @Param("id") Long id,
            @Param("identifyKey") String identifyKey
    );

    List<MemberMenuPermissionRes> findMemberMenuPermissions(@Param("memberId") Long memberId);

    Optional<MemberUpdateTarget> findMemberUpdateTarget(
            @Param("id") Long id,
            @Param("identifyKey") String identifyKey
    );

    boolean existsByLoginIdExcludingMember(
            @Param("loginId") String loginId,
            @Param("memberId") Long memberId
    );

    boolean existsMenuById(@Param("menuId") Long menuId);

    void updateMemberInfo(
            @Param("memberInfoId") Long memberInfoId,
            @Param("name") String name,
            @Param("email") String email,
            @Param("phone") String phone,
            @Param("joinDate") java.time.LocalDate joinDate,
            @Param("positionId") Long positionId,
            @Param("departmentId") Long departmentId
    );

    void updateMember(
            @Param("id") Long id,
            @Param("loginId") String loginId,
            @Param("status") MemberStatus status
    );

    void upsertMenuRole(
            @Param("memberId") Long memberId,
            @Param("menuId") Long menuId,
            @Param("role") Long role
    );

    void resetMemberPassword(
            @Param("id") Long id,
            @Param("identifyKey") String identifyKey,
            @Param("password") String password
    );
}
