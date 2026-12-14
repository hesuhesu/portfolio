package com.ctl.member.service;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Department;
import com.ctl.common.model.Member;
import com.ctl.common.model.MemberInfo;
import com.ctl.common.model.MemberRole;
import com.ctl.common.model.MemberStatus;
import com.ctl.common.model.Position;
import com.ctl.common.excel.ExcelExportRequest;
import com.ctl.common.excel.ExcelExporter;
import com.ctl.common.page.PageSortResolver;
import com.ctl.common.page.res.PageRes;
import com.ctl.common.search.SearchFieldParser;
import com.ctl.member.dto.MemberListSearchCondition;
import com.ctl.member.dto.MemberUpdateTarget;
import com.ctl.member.support.MemberListExcelColumns;
import com.ctl.member.support.MemberListSearchColumns;
import com.ctl.member.support.MemberListSortColumns;
import com.ctl.member.dto.req.MemberCreateReq;
import com.ctl.member.dto.req.MemberDetailReq;
import com.ctl.member.dto.req.MemberListReq;
import com.ctl.member.dto.req.MemberUpdateReq;
import com.ctl.member.dto.req.MemberMenuPermissionReq;
import com.ctl.member.dto.res.MemberCreateRes;
import com.ctl.member.dto.res.MemberDetailRes;
import com.ctl.member.dto.res.MemberListItemRes;
import com.ctl.member.mapper.MemberManagementMapper;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.ALREADY_SIGNED_UP;
import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;

@Service
@RequiredArgsConstructor
@Slf4j
public class MemberManagementService {

    private static final String DEFAULT_PASSWORD = "1234";

    private final MemberManagementMapper memberManagementMapper;
    private final PasswordEncoder passwordEncoder;
    private final ExcelExporter excelExporter;
    private final SearchFieldParser searchFieldParser;

    @Transactional(readOnly = true)
    public List<Department> getDepartments() {
        return memberManagementMapper.findAllDepartments();
    }

    @Transactional(readOnly = true)
    public List<Position> getPositions() {
        return memberManagementMapper.findAllPositions();
    }

    @Transactional(readOnly = true)
    public PageRes<MemberListItemRes> getMembers(MemberListReq req) {
        MemberListReq pageReq = req != null ? req : new MemberListReq();

        int page = Math.max(pageReq.getPage(), 1);
        int size = pageReq.getSize() > 0 ? pageReq.getSize() : 20;
        pageReq.setPage(page);
        pageReq.setSize(size);

        MemberListSearchCondition condition = resolveSearchCondition(pageReq);

        int totalCount = memberManagementMapper.countMembers(
                condition.getStatus(),
                condition.getSearchKeyword(),
                condition.getPositionId(),
                condition.getSearchFields()
        );
        List<MemberListItemRes> contents = memberManagementMapper.findMembers(
                condition.getStatus(),
                condition.getSearchKeyword(),
                condition.getPositionId(),
                condition.getSearchFields(),
                pageReq.getOffset(),
                size,
                condition.getOrderBy()
        );

        return PageRes.of(contents, page, size, totalCount);
    }

    @Transactional(readOnly = true)
    public byte[] exportMembers(MemberListReq req) {
        MemberListSearchCondition condition = resolveSearchCondition(req);
        List<MemberListItemRes> members = memberManagementMapper.findAllMembers(
                condition.getStatus(),
                condition.getSearchKeyword(),
                condition.getPositionId(),
                condition.getSearchFields(),
                condition.getOrderBy()
        );

        return excelExporter.export(
                ExcelExportRequest.<MemberListItemRes>builder()
                        .sheetName(MemberListExcelColumns.SHEET_NAME)
                        .fileName(MemberListExcelColumns.FILE_NAME)
                        .columns(MemberListExcelColumns.columns())
                        .rows(members)
                        .build()
        );
    }

    private MemberListSearchCondition resolveSearchCondition(MemberListReq req) {
        MemberListReq listReq = req != null ? req : new MemberListReq();
        return new MemberListSearchCondition(
                listReq.getStatus(),
                normalizeSearchKeyword(listReq.getSearchKeyword()),
                listReq.getPositionId(),
                searchFieldParser.resolve(listReq.getSearchField(), MemberListSearchColumns.ALLOWED),
                PageSortResolver.resolveOrderBy(
                        listReq.getSortBy(),
                        listReq.getSortDirection(),
                        MemberListSortColumns.ALLOWED,
                        MemberListSortColumns.DEFAULT_SORT_BY,
                        MemberListSortColumns.DEFAULT_DIRECTION
                )
        );
    }

    private static String normalizeSearchKeyword(String searchKeyword) {
        if (searchKeyword == null || searchKeyword.isBlank()) {
            return null;
        }
        return searchKeyword.trim();
    }

    @Transactional(readOnly = true)
    public MemberDetailRes getMemberDetail(MemberDetailReq req) {
        MemberDetailRes memberDetail = memberManagementMapper.findMemberDetail(
                        req.getId(),
                        req.getIdentifyKey().trim()
                )
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        memberDetail.setMenuPermissions(
                memberManagementMapper.findMemberMenuPermissions(req.getId())
        );

        return memberDetail;
    }

    @Transactional
    public MemberDetailRes updateMember(MemberUpdateReq req) {
        MemberUpdateTarget target = memberManagementMapper.findMemberUpdateTarget(
                        req.getId(),
                        req.getIdentifyKey().trim()
                )
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        String loginId = req.getLoginId().trim();
        if (memberManagementMapper.existsByLoginIdExcludingMember(loginId, req.getId())) {
            throw new CommonExceptions(ALREADY_SIGNED_UP);
        }

        if (!memberManagementMapper.existsDepartmentById(req.getDepartmentId())) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [부서]");
        }

        if (!memberManagementMapper.existsPositionById(req.getPositionId())) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [직책]");
        }

        memberManagementMapper.updateMemberInfo(
                target.getMemberInfoId(),
                req.getName().trim(),
                req.getEmail().trim(),
                req.getPhone() != null ? req.getPhone().trim() : "",
                req.getJoinDate(),
                req.getPositionId(),
                req.getDepartmentId()
        );

        memberManagementMapper.updateMember(
                req.getId(),
                loginId,
                req.getStatus()
        );

        updateMenuPermissions(req.getId(), req.getMenuPermissions());

        MemberDetailReq detailReq = new MemberDetailReq();
        detailReq.setId(req.getId());
        detailReq.setIdentifyKey(req.getIdentifyKey().trim());
        return getMemberDetail(detailReq);
    }

    @Transactional
    public void resetMemberPassword(MemberDetailReq req) {
        memberManagementMapper.findMemberUpdateTarget(
                        req.getId(),
                        req.getIdentifyKey().trim()
                )
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        memberManagementMapper.resetMemberPassword(
                req.getId(),
                req.getIdentifyKey().trim(),
                passwordEncoder.encode(DEFAULT_PASSWORD)
        );
    }

    private void updateMenuPermissions(Long memberId, List<MemberMenuPermissionReq> menuPermissions) {
        if (menuPermissions == null || menuPermissions.isEmpty()) {
            return;
        }

        for (MemberMenuPermissionReq permission : menuPermissions) {
            if (permission == null || permission.getMenuId() == null) {
                throw new CommonExceptions(DATA_NOT_FOUND, " [메뉴]");
            }

            if (!memberManagementMapper.existsMenuById(permission.getMenuId())) {
                throw new CommonExceptions(DATA_NOT_FOUND, " [메뉴]");
            }

            Long role = permission.getRole() != null ? permission.getRole() : 0L;
            memberManagementMapper.upsertMenuRole(memberId, permission.getMenuId(), role);
        }
    }

    @Transactional
    public MemberCreateRes createMember(MemberCreateReq req) {
        String loginId = req.getLoginId().trim();

        if (memberManagementMapper.existsByLoginId(loginId)) {
            throw new CommonExceptions(ALREADY_SIGNED_UP);
        }

        if (!memberManagementMapper.existsDepartmentById(req.getDepartmentId())) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [부서]");
        }

        if (!memberManagementMapper.existsPositionById(req.getPositionId())) {
            throw new CommonExceptions(DATA_NOT_FOUND, " [직책]");
        }

        MemberInfo memberInfo = MemberInfo.builder()
                .name(req.getName().trim())
                .email(req.getEmail().trim())
                .phone(req.getPhone() != null ? req.getPhone().trim() : "")
                .joinDate(req.getJoinDate() != null ? req.getJoinDate() : LocalDate.now())
                .positionId(req.getPositionId())
                .departmentId(req.getDepartmentId())
                .build();

        memberManagementMapper.insertMemberInfo(memberInfo);

        String identifyKey = UUID.randomUUID().toString();

        Member member = Member.builder()
                .loginId(loginId)
                .password(passwordEncoder.encode(DEFAULT_PASSWORD))
                .memberInfoId(memberInfo.getId())
                .role(MemberRole.USER)
                .identifyKey(identifyKey)
                .status(MemberStatus.ACTIVE)
                .build();

        memberManagementMapper.insertMember(member);

        return MemberCreateRes.builder()
                .id(member.getId())
                .identifyKey(identifyKey)
                .loginId(loginId)
                .name(memberInfo.getName())
                .build();
    }
}
