package com.material.common.util;

import com.material.member.enums.Level;
import com.material.member.mapper.MemberMapper;
import com.material.team.mapper.TeamMapper;
import com.material.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/**
 * 지급/구매 요청 시 request_team 값을 DB 소속 기준으로 확정.
 * 클라이언트가 "null" 문자열·빈 값을 보내도 서버에서 보정한다.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class RequestTeamResolver {

    private final MemberMapper memberMapper;
    private final TeamMapper teamMapper;

    public String resolve(LoginRes user, Long siteId, String clientRequestTeam) {
        String sanitizedClient = sanitize(clientRequestTeam);
        String role = memberMapper.getMemberRoleInThisSite(user.getUid(), siteId);

        if (Level.LEVEL3.getLevel().equals(role)) {
            return "책임관리자";
        }
        if (Level.LEVEL4.getLevel().equals(role)) {
            return "일반관리자";
        }

        String teamName = sanitize(teamMapper.getTeamNameByUserAndSite(user.getUid(), siteId));
        if (!teamName.isEmpty()) {
            return teamName;
        }

        if (!sanitizedClient.isEmpty()) {
            log.warn(
                    "요청팀 DB 미매칭 — 클라이언트 값 사용 uid={}, siteId={}, role={}, client={}",
                    user.getUid(),
                    siteId,
                    role,
                    sanitizedClient
            );
            return sanitizedClient;
        }

        log.warn(
                "요청팀 해석 실패 — 팀 소속 없음 uid={}, siteId={}, role={}, client={}",
                user.getUid(),
                siteId,
                role,
                clientRequestTeam
        );
        return "";
    }

    public static String sanitize(String value) {
        if (value == null) {
            return "";
        }
        String trimmed = value.trim();
        if (trimmed.isEmpty()
                || "null".equalsIgnoreCase(trimmed)
                || "undefined".equalsIgnoreCase(trimmed)) {
            return "";
        }
        return trimmed;
    }
}
