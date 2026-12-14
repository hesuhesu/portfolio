/**
 * 권한 기능 — 트랜스크립트 패치 실패분 최종 상태 직접 반영
 */
import fs from 'fs';
import path from 'path';

const REPO = 'D:\\gitlab_repository\\construction_site_material_ordering_system';
const p = (rel) => path.join(REPO, rel.replace(/\//g, path.sep));

function read(rel) {
  return fs.readFileSync(p(rel), 'utf8');
}
function write(rel, content) {
  fs.writeFileSync(p(rel), content, 'utf8');
}
function patch(rel, oldStr, newStr, label) {
  const c = read(rel);
  if (!c.includes(oldStr)) {
    console.warn(`SKIP ${label}: old_string not found in ${rel}`);
    return false;
  }
  write(rel, c.replace(oldStr, newStr));
  console.log(`OK ${label}`);
  return true;
}

// 중복 import 제거
for (const rel of [
  'material_backend/src/main/java/com/material/member/service/MemberService.java',
  'material_backend/src/main/java/com/material/mypage/service/MypageService.java',
  'material_backend/src/main/java/com/material/mypage/dto/res/MyWorkSiteRes.java',
  'material_backend/src/main/java/com/material/material/service/MaterialRequestService.java',
  'material_backend/src/main/java/com/material/purchase/service/PurchaseService.java',
  'material_backend/src/main/java/com/material/material/controller/MaterialRequestController.java',
  'material_backend/src/main/java/com/material/purchase/controller/PurchaseController.java',
  'material_backend/src/main/java/com/material/material/service/MaterialDataService.java',
]) {
  let c = read(rel);
  const lines = c.split('\n');
  const seen = new Set();
  const out = [];
  for (const line of lines) {
    const t = line.trim();
    if (t.startsWith('import ') && seen.has(t)) continue;
    if (t.startsWith('import ')) seen.add(t);
    out.push(line);
  }
  // duplicate field declarations
  const fieldSeen = new Set();
  const out2 = [];
  for (const line of out) {
    const m = line.match(/private final (\w+) (\w+);/);
    if (m) {
      const key = `${m[1]} ${m[2]}`;
      if (fieldSeen.has(key)) continue;
      fieldSeen.add(key);
    }
    out2.push(line);
  }
  write(rel, out2.join('\n'));
}

patch(
  'material_backend/src/main/java/com/material/member/dto/req/UpdMemberRoleReq.java',
  `    @Schema(description = "바꿀 팀 pk (권한이 5일때만 가능)")
    private Long teamId;
}`,
  `    @Schema(description = "바꿀 팀 pk (권한이 5일때만 가능)")
    private Long teamId;
    @Schema(description = "단가·금액 조회(Lv4/Lv5, role 유지 시만 적용)")
    private Boolean canViewPrice;
    @Schema(description = "엑셀 다운로드(Lv4/Lv5, role 유지 시만 적용)")
    private Boolean canDownloadExcel;
}`,
  'UpdMemberRoleReq fields',
);

patch(
  'material_backend/src/main/java/com/material/member/dto/res/GetMemberRes.java',
  `    /** 유저 레벨 **/
    @Schema(description = "유저 레벨")
    private String role;
    
}`,
  `    /** 유저 레벨 **/
    @Schema(description = "유저 레벨")
    private String role;

    @Schema(description = "단가·금액 조회(DB 저장값, Lv4/Lv5)")
    private Boolean canViewPrice;

    @Schema(description = "엑셀 다운로드(DB 저장값, Lv4/Lv5)")
    private Boolean canDownloadExcel;

}`,
  'GetMemberRes fields',
);

patch(
  'material_backend/src/main/java/com/material/mypage/dto/MySiteDto.java',
  `    @Schema(description = "현장 생성 시각")
    private LocalDateTime createdAt;
}`,
  `    @Schema(description = "현장 생성 시각")
    private LocalDateTime createdAt;
    @Schema(description = "단가·금액 조회(DB 저장값)")
    private Boolean canViewPrice;
    @Schema(description = "엑셀 다운로드(DB 저장값)")
    private Boolean canDownloadExcel;
}`,
  'MySiteDto fields',
);

patch(
  'material_backend/src/main/java/com/material/mypage/dto/MyTeamDto.java',
  `    @Schema(description = "현장 생성 시각")
    private LocalDateTime createdAt;
}`,
  `    @Schema(description = "현장 생성 시각")
    private LocalDateTime createdAt;
    @Schema(description = "단가·금액 조회(DB 저장값)")
    private Boolean canViewPrice;
    @Schema(description = "엑셀 다운로드(DB 저장값)")
    private Boolean canDownloadExcel;
}`,
  'MyTeamDto fields',
);

patch(
  'material_backend/src/main/java/com/material/mypage/dto/res/MyWorkSiteRes.java',
  `    @Schema(description = "현장 생성 시각")
    private LocalDateTime createdAt;
}`,
  `    @Schema(description = "현장 생성 시각")
    private LocalDateTime createdAt;
    @Schema(description = "실제 적용 노출 권한(Lv3 이하 전부 true)")
    private SitePermissionsRes permissions;
}`,
  'MyWorkSiteRes permissions',
);

patch(
  'material_backend/src/main/java/com/material/member/mapper/MemberMapper.java',
  `import com.material.mypage.dto.req.UpdCEONameReq;`,
  `import com.material.member.dto.MemberExposurePermissionsDto;
import com.material.mypage.dto.req.UpdCEONameReq;`,
  'MemberMapper import',
);

patch(
  'material_backend/src/main/java/com/material/member/mapper/MemberMapper.java',
  `    int updateCEOName(@Param("uid") String uid, @Param("req") UpdCEONameReq req);
}`,
  `    int updateCEOName(@Param("uid") String uid, @Param("req") UpdCEONameReq req);

    MemberExposurePermissionsDto getMemberStoredPermissions(@Param("uid") String uid, @Param("siteId") Long siteId);
}`,
  'MemberMapper method',
);

patch(
  'material_backend/src/main/resources/mapper/member/Member.xml',
  `\t<select id="getMemberCount" resultType="Long">`,
  `\t<select id="getMemberStoredPermissions" resultType="com.material.member.dto.MemberExposurePermissionsDto">
\t\tSELECT
\t\t\tacs.can_view_price AS canViewPrice,
\t\t\tacs.can_download_excel AS canDownloadExcel
\t\tFROM account_site acs
\t\tWHERE acs.user_id = #{uid} AND acs.site_id = #{siteId}
\t\tUNION ALL
\t\tSELECT
\t\t\tatm.can_view_price AS canViewPrice,
\t\t\tatm.can_download_excel AS canDownloadExcel
\t\tFROM account_team atm
\t\tJOIN team t ON atm.team_id = t.team_id
\t\tWHERE atm.user_id = #{uid} AND t.site_id = #{siteId}
\t\tLIMIT 1
\t</select>

\t<select id="getMemberCount" resultType="Long">`,
  'Member.xml getMemberStoredPermissions',
);

patch(
  'material_backend/src/main/java/com/material/site/mapper/SiteMapper.java',
  `    int updateMemberSiteRole(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("role") String role, @Param("status") String status, @Param("job") String job, @Param("updaterUid") String updaterUid);

    String getAccountSiteStatus(@Param("uid") String uid, @Param("siteId") Long siteId);

    void addAccountSite(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("job") String job, @Param("role") String role, @Param("status") String status, @Param("updaterUid") String updaterUid);`,
  `    int updateMemberSiteRole(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("role") String role, @Param("status") String status, @Param("job") String job, @Param("updaterUid") String updaterUid, @Param("canViewPrice") boolean canViewPrice, @Param("canDownloadExcel") boolean canDownloadExcel);

    String getAccountSiteStatus(@Param("uid") String uid, @Param("siteId") Long siteId);

    void addAccountSite(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("job") String job, @Param("role") String role, @Param("status") String status, @Param("updaterUid") String updaterUid, @Param("canViewPrice") boolean canViewPrice, @Param("canDownloadExcel") boolean canDownloadExcel);`,
  'SiteMapper signatures',
);

patch(
  'material_backend/src/main/java/com/material/team/mapper/TeamMapper.java',
  `    void addAccountTeam(@Param("uid") String uid, @Param("teamId") Long teamId, @Param("job") String job, @Param("status") String status, @Param("role") String role, @Param("updaterUid") String updaterUid);

    String getAccountTeamStatus(@Param("uid") String uid, @Param("teamId") Long teamId);

    void deleteAccountTeam(@Param("uid") String uid, @Param("siteId") Long siteId);

    int updateAccountTeam(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("changeTeamId") Long teamId, @Param("status") String status, @Param("job") String job, @Param("updaterUid") String updaterUid);`,
  `    void addAccountTeam(@Param("uid") String uid, @Param("teamId") Long teamId, @Param("job") String job, @Param("status") String status, @Param("role") String role, @Param("updaterUid") String updaterUid, @Param("canViewPrice") boolean canViewPrice, @Param("canDownloadExcel") boolean canDownloadExcel);

    String getAccountTeamStatus(@Param("uid") String uid, @Param("teamId") Long teamId);

    void deleteAccountTeam(@Param("uid") String uid, @Param("siteId") Long siteId);

    int updateAccountTeam(@Param("uid") String uid, @Param("siteId") Long siteId, @Param("changeTeamId") Long teamId, @Param("status") String status, @Param("job") String job, @Param("updaterUid") String updaterUid, @Param("canViewPrice") boolean canViewPrice, @Param("canDownloadExcel") boolean canDownloadExcel);`,
  'TeamMapper signatures',
);

const memberServiceOld = `        if(req.getRole().equals(LEVEL3.getLevel()) || req.getRole().equals(LEVEL4.getLevel())) {
            teamMapper.deleteAccountTeam(req.getUid(), req.getSiteId());
            int updCount = siteMapper.updateMemberSiteRole(req.getUid(), req.getSiteId(), req.getRole(), MemberStatus.APPROVED.getStatusCode(), req.getJob(), user.getUid());
            if(updCount <= 0) {
                siteMapper.addAccountSite(req.getUid(), req.getSiteId(), req.getJob(), req.getRole(), MemberStatus.APPROVED.getStatusCode(), user.getUid());
            }
        }
        if(req.getRole().equals(LEVEL5.getLevel())) {
            if(req.getTeamId() == null) {
                log.warn("권한 수정 에러[updateRole] : {} (팀 ID가 누락되었습니다.) - 시간 : {}, user : {}, req : {}, 유저의 레벨 : {}",  MISSING_REQUIRED_FIELD.getMessage(), LocalDateTime.now() ,user, req, userRole);
                throw new CommonExceptions(MISSING_REQUIRED_FIELD);
            }
            if(!teamMapper.getSiteId(req.getTeamId()).equals(req.getSiteId())) {
                log.warn("권한 수정 에러[updateRole] : {} (고르려는 팀과 현장이 매칭이 되지 않습니다.) - 시간 : {}, user : {}, req : {}, 유저의 레벨 : {}", SITE_HAS_NOT_THIS_TEAM.getMessage(), LocalDateTime.now(), user, req, userRole);
                throw new CommonExceptions(SITE_HAS_NOT_THIS_TEAM);
            }
            int updCount = teamMapper.updateAccountTeam(req.getUid(), req.getSiteId(), req.getTeamId(), MemberStatus.APPROVED.getStatusCode(), req.getJob(), user.getUid());
            if(updCount <= 0) {
                siteMapper.deleteAccountSite(req.getUid(), req.getSiteId());
                try {
                    teamMapper.addAccountTeam(req.getUid(), req.getTeamId(), req.getJob(), MemberStatus.APPROVED.getStatusCode(), req.getRole(), user.getUid());
                }`;

const memberServiceNew = `        if(req.getRole().equals(LEVEL3.getLevel()) || req.getRole().equals(LEVEL4.getLevel())) {
            teamMapper.deleteAccountTeam(req.getUid(), req.getSiteId());
            String targetOldRole = memberMapper.getMemberRoleInThisSite(req.getUid(), req.getSiteId());
            SitePermissionsRes stored = SitePermissionUtil.resolveStoredForUpdate(
                    req.getRole(),
                    targetOldRole,
                    req.getCanViewPrice(),
                    req.getCanDownloadExcel()
            );
            int updCount = siteMapper.updateMemberSiteRole(
                    req.getUid(),
                    req.getSiteId(),
                    req.getRole(),
                    MemberStatus.APPROVED.getStatusCode(),
                    req.getJob(),
                    user.getUid(),
                    stored.isViewPrice(),
                    stored.isDownloadExcel()
            );
            if(updCount <= 0) {
                siteMapper.addAccountSite(
                        req.getUid(),
                        req.getSiteId(),
                        req.getJob(),
                        req.getRole(),
                        MemberStatus.APPROVED.getStatusCode(),
                        user.getUid(),
                        stored.isViewPrice(),
                        stored.isDownloadExcel()
                );
            }
        }
        if(req.getRole().equals(LEVEL5.getLevel())) {
            if(req.getTeamId() == null) {
                log.warn("권한 수정 에러[updateRole] : {} (팀 ID가 누락되었습니다.) - 시간 : {}, user : {}, req : {}, 유저의 레벨 : {}",  MISSING_REQUIRED_FIELD.getMessage(), LocalDateTime.now() ,user, req, userRole);
                throw new CommonExceptions(MISSING_REQUIRED_FIELD);
            }
            if(!teamMapper.getSiteId(req.getTeamId()).equals(req.getSiteId())) {
                log.warn("권한 수정 에러[updateRole] : {} (고르려는 팀과 현장이 매칭이 되지 않습니다.) - 시간 : {}, user : {}, req : {}, 유저의 레벨 : {}", SITE_HAS_NOT_THIS_TEAM.getMessage(), LocalDateTime.now(), user, req, userRole);
                throw new CommonExceptions(SITE_HAS_NOT_THIS_TEAM);
            }
            String targetOldRole = memberMapper.getMemberRoleInThisSite(req.getUid(), req.getSiteId());
            SitePermissionsRes stored = SitePermissionUtil.resolveStoredForUpdate(
                    req.getRole(),
                    targetOldRole,
                    req.getCanViewPrice(),
                    req.getCanDownloadExcel()
            );
            int updCount = teamMapper.updateAccountTeam(
                    req.getUid(),
                    req.getSiteId(),
                    req.getTeamId(),
                    MemberStatus.APPROVED.getStatusCode(),
                    req.getJob(),
                    user.getUid(),
                    stored.isViewPrice(),
                    stored.isDownloadExcel()
            );
            if(updCount <= 0) {
                siteMapper.deleteAccountSite(req.getUid(), req.getSiteId());
                try {
                    teamMapper.addAccountTeam(
                            req.getUid(),
                            req.getTeamId(),
                            req.getJob(),
                            MemberStatus.APPROVED.getStatusCode(),
                            req.getRole(),
                            user.getUid(),
                            stored.isViewPrice(),
                            stored.isDownloadExcel()
                    );
                }`;

patch('material_backend/src/main/java/com/material/member/service/MemberService.java', memberServiceOld, memberServiceNew, 'MemberService updateRole');

patch(
  'material_backend/src/main/java/com/material/mypage/service/MypageService.java',
  `                                    .updatedAt(mySiteDto.getUpdatedAt())
                                    .build());`,
  `                                    .updatedAt(mySiteDto.getUpdatedAt())
                                    .permissions(SitePermissionUtil.resolveEffective(
                                            mySiteDto.getRole(),
                                            mySiteDto.getCanViewPrice(),
                                            mySiteDto.getCanDownloadExcel()
                                    ))
                                    .build());`,
  'MypageService site permissions',
);

patch(
  'material_backend/src/main/java/com/material/mypage/service/MypageService.java',
  `                                    .updatedAt(myTeamDto.getUpdatedAt())
                                    .build());`,
  `                                    .updatedAt(myTeamDto.getUpdatedAt())
                                    .permissions(SitePermissionUtil.resolveEffective(
                                            myTeamDto.getRole(),
                                            myTeamDto.getCanViewPrice(),
                                            myTeamDto.getCanDownloadExcel()
                                    ))
                                    .build());`,
  'MypageService team permissions',
);

// Frontend interfaces
patch(
  'material_frontend/src/interface/member.ts',
  `export interface PutMemberRoleApiForm {
  siteId: number | null;
  uid: string;
  job: string;
  role: string;
  teamId: string | null;
}`,
  `export interface PutMemberRoleApiForm {
  siteId: number | null;
  uid: string;
  job: string;
  role: string;
  teamId: string | null;
  canViewPrice?: boolean;
  canDownloadExcel?: boolean;
}`,
  'PutMemberRoleApiForm',
);

patch(
  'material_frontend/src/interface/member.ts',
  `  role: string;
}`,
  `  role: string;
  canViewPrice?: boolean;
  canDownloadExcel?: boolean;
}`,
  'GetMemberFormList permissions',
);

if (!read('material_frontend/src/interface/mypage.ts').includes('SitePermissionsForm')) {
  write(
    'material_frontend/src/interface/mypage.ts',
    read('material_frontend/src/interface/mypage.ts') +
      `\nexport interface SitePermissionsForm {
  viewPrice: boolean;
  downloadExcel: boolean;
}\n`,
  );
  console.log('OK mypage SitePermissionsForm appended');
}

patch(
  'material_frontend/src/interface/mypage.ts',
  `  updatedAt: string;
}`,
  `  updatedAt: string;
  permissions?: SitePermissionsForm;
}`,
  'GetMyPageFormSitesList permissions',
);

console.log('permission manual apply done');
