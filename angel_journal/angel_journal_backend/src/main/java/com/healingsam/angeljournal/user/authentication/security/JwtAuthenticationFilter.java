package com.healingsam.angeljournal.user.authentication.security;


import com.healingsam.angeljournal.user.auth.enums.Role;
import com.healingsam.angeljournal.user.auth.enums.TokenType;
import com.healingsam.angeljournal.user.auth.service.RedisTokenService;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.TokenException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Slf4j
@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final TokenProvider tokenProvider;
    private final RedisTokenService redisTokenService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
        FilterChain filterChain)
        throws ServletException, IOException {

        String servletPath = request.getServletPath();

        if (hasAccessToken(request)) { // 헤더에 토큰이 존재하는 경우
            String token = request.getHeader("Authorization").substring(7);

            if (!(token.equals("null") || token.isEmpty())) {
                // 블랙리스트 확인
                if (redisTokenService.isAccessTokenBlacklisted(token)) {
                    log.warn("블랙리스트에 등록된 토큰 접근 시도");
                    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                    response.setContentType("application/json;charset=UTF-8");
                    String json = "{"
                        + "\"code\": \"TOKEN_BLACKLISTED\", "
                        + "\"message\": \"로그아웃된 토큰입니다.\", "
                        + "\"type\": \"ACCESS\""
                        + "}";
                    response.getWriter().write(json);
                    return;
                }

                Map<String, Object> tokenClaims = null;
                try {
                    tokenClaims = tokenProvider.getClaimsFromToken(token, TokenType.ACCESS);

                } catch (TokenException e) {
                    if (servletPath.contains("/api/auth/")) {
                        filterChain.doFilter(request, response);
                        return;
                    }

                    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                    response.setContentType("application/json;charset=UTF-8");

                    String json = "{"
                        + "\"code\": \"" + e.getCode() + "\", "
                        + "\"message\": \"" + e.getMessage().replace("\"", "\\\"") + "\", "
                        + "\"type\": \"ACCESS\""
                        + "}";

                    response.getWriter().write(json);
                    return;
                } catch (Exception e) {
                    filterChain.doFilter(request, response);
                    return;
                }
//                Map<String, Object> tokenClaims = tokenProvider.getClaimsFromToken(token);

                if (tokenClaims == null) {
                    throw new TokenException(ExceptionCode.INVALID_TOKEN, TokenType.ACCESS);
                }

                AuthenticationObject ao = AuthenticationObject.builder().build();

                Member member = new Member();
                member.setOid(Integer.parseInt(tokenClaims.get("1004IlgUserOid").toString()));
                member.setBang1004MemberOid(
                    Integer.parseInt(tokenClaims.get("1004bangUserOid").toString()));
                member.setMemberId(tokenClaims.get("loginId").toString());
                member.setMemberName(tokenClaims.get("name").toString());
                member.setEmail(tokenClaims.get("email").toString());
                member.setTel(tokenClaims.get("mobilePhone").toString());
                member.setLevel(Integer.parseInt(tokenClaims.get("level").toString()));
                member.setAuthLevel(tokenClaims.get("authLevel").toString());
                member.setAdminYn(tokenClaims.get("adminYn").toString());

                List<School> schoolList = new ArrayList<>();

                List<Map<String, Object>> schools = (List<Map<String, Object>>) tokenClaims.get(
                    "schoolList");

                for (Map<String, Object> school : schools) {
                    schoolList.add(School.builder()
                        .oid(school.get("oid") != null ? Integer.parseInt(
                            school.get("oid").toString()) : null)
                        .schoolName(
                            school.get("schoolName") != null ? school.get("schoolName").toString()
                                : null)
                        .type(school.get("type") != null ? school.get("type").toString() : null)
                        .schoolSub(
                            school.get("schoolSub") != null ? school.get("schoolSub").toString()
                                : null)
                        .businessNum(
                            school.get("businessNum") != null ? school.get("businessNum").toString()
                                : null)
                        .zip(school.get("zip") != null ? school.get("zip").toString() : null)
                        .addr1(school.get("addr1") != null ? school.get("addr1").toString() : null)
                        .addr2(school.get("addr2") != null ? school.get("addr2").toString() : null)
                        .memo1Name(
                            school.get("memo1Name") != null ? school.get("memo1Name").toString()
                                : null)
                        .memo2Name(
                            school.get("memo2Name") != null ? school.get("memo2Name").toString()
                                : null)
                        .memo3Name(
                            school.get("memo3Name") != null ? school.get("memo3Name").toString()
                                : null)
                        .memo4Name(
                            school.get("memo4Name") != null ? school.get("memo4Name").toString()
                                : null)
                        .region01(school.get("region01") != null ? school.get("region01").toString()
                            : null)
                        .region02(school.get("region02") != null ? school.get("region02").toString()
                            : null)
                        .paidYn(
                            school.get("paidYn") != null ? school.get("paidYn").toString() : null)
                        .caution(
                            school.get("caution") != null ? school.get("caution").toString() : null)
                        .build());
                }

                ao.setMember(member);
                ao.setSchoolList(schoolList);
                ao.setMasterYn(
                    tokenClaims.get("masterYn") != null ? tokenClaims.get("masterYn").toString()
                        : "N");

                Role role =
                    tokenClaims.get("role").toString().equals("owner") ? Role.OWNER
                        : tokenClaims.get("role").toString().equals("admin") ? Role.ADMIN
                            : Role.USER;

                Collection<? extends GrantedAuthority> roles = List.of(
                    new SimpleGrantedAuthority("ROLE_" + role.name()));

                UsernamePasswordAuthenticationToken authToken
                    = new UsernamePasswordAuthenticationToken(ao, null,
                    roles);

                SecurityContextHolder.getContext().setAuthentication(authToken);
            }

        }

        filterChain.doFilter(request, response);
    }


    @Data
    @Builder
    public static class AuthenticationObject {

        private Member member;
        private List<School> schoolList;
        private String masterYn;
    }

    private boolean hasAccessToken(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        return header != null && header.startsWith("Bearer ");
    }
}


