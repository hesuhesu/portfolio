package com.material.member.dto.res;

import java.time.LocalDateTime;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetMemberRes {

    @Schema(description = "유저 PK")
    private Long uid;

    @Schema(description = "이름")
    private String uname;

    @Schema(description = "연락처")
    private String uphone;

    @Schema(description = "이메일")
    private String uemail;

    @Schema(description = "승인 상태(1 : 대기, 2 : 승인, 3 : 반려)")
    private String status;

    @Schema(description = "직무(account_site.job)")
    private String job;

    @Schema(description = "사이트 역할(MEMBER / ADMIN)")
    private String siteRole;

    @Schema(description = "현장 가입일")
    private LocalDateTime siteJoinedAt;

    /** 팀 정보 */
    @Schema(description = "팀 ID(없으면 null)")
    private Long teamId;

    @Schema(description = "팀명")
    private String teamName;

    @Schema(description = "팀 역할")
    private String teamRole;

    @Schema(description = "팀 가입일")
    private LocalDateTime teamJoinedAt;

    /** 현장 정보 */
    @Schema(description = "현장 ID")
    private Long siteId;

    @Schema(description = "현장명")
    private String siteName;
    
    /** 승인 정보 */
    @Schema(description = "승인자 ID")
    private Long acceptedUid;
    
    @Schema(description = "승인자")
    private String acceptedName;

    /** 유저 레벨 **/
    @Schema(description = "유저 레벨")
    private String role;

    @Schema(description = "단가·금액 조회(DB 저장값, Lv4/Lv5)")
    private Boolean canViewPrice;

}
