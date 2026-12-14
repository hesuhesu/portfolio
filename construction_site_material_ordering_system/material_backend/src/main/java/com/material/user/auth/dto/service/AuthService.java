package com.material.user.auth.dto.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.material.common.exception.CommonExceptions;
import com.material.common.exception.enums.ExceptionEnum;
import com.material.mypage.dto.req.GetMypageReq;
import com.material.mypage.dto.res.GetMypageRes;
import com.material.mypage.mapper.MypageMapper;
import com.material.security.JwtTokenProvider;
import com.material.user.auth.dto.req.SignInWithKakaoReq;
import com.material.user.auth.dto.req.SignUpWithKakaoReq;
import com.material.user.auth.dto.res.LoginRes;
import com.material.user.auth.mapper.AuthMapper;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final AuthMapper authMapper;
    private final JwtTokenProvider jwtTokenProvider;
    private final KakaoAuthService kakaoAuthService;
    private final MypageMapper mypageMapper;
    
    public LoginRes signInWithKakao(SignInWithKakaoReq request, HttpServletRequest servletRequest) {

        String code = request.getAuthorizationCode();

        try {
            // 1. 카카오 토큰 요청
            Map<String, Object> tokenResponse = kakaoAuthService.getKakaoToken(code);
            String kakaoToken = (String) tokenResponse.get("access_token");

            // 2. 사용자 정보 요청
            Map<String, Object> userInfo = kakaoAuthService.getKakaoUserInfo(kakaoToken);
            String kakaoId = userInfo.get("id").toString();

            // 3. DB 조회
            LoginRes response = authMapper.signInWithKakao(kakaoId);

            // 4. 회원가입 필요
            if (response == null) {
                Map<String, Object> data = new HashMap<>();
                data.put("access_token", kakaoToken);

                throw new CommonExceptions(ExceptionEnum.EMPTY_LOGIN_INFO, data);
            }
            
            GetMypageReq req = new GetMypageReq();
            req.setUid(kakaoId);
            
            int hasCount = authMapper.checkUserHasCompany(kakaoId);
            
            if(hasCount > 0) {
        		response.setHasCompany(true);
            }

            String userJwt = jwtTokenProvider.generateToken(kakaoId);
            response.setAccessToken(userJwt);
            return response;

        } catch (CommonExceptions ce) {
            // 기존 정보 그대로 전달 (map 포함됨)
            throw ce;

        } catch (Exception e) {
            log.error("카카오 로그인 처리 중 오류", e);
            throw new CommonExceptions(ExceptionEnum.EMPTY_LOGIN_INFO);
        }
    }

    
    public LoginRes signUpWithKakao(String accessToken, SignUpWithKakaoReq signUpReq) {

        // 1. 카카오 사용자 정보 조회
        Map<String, Object> userInfo = kakaoAuthService.getKakaoUserInfo(accessToken);

        String kakaoId = userInfo.get("id").toString();

        Map<String, Object> kakaoAccount =
            (Map<String, Object>) userInfo.get("kakao_account");

        String uemail = (String) kakaoAccount.get("email");

        Map<String, Object> profile =
            (Map<String, Object>) kakaoAccount.get("profile");

//        String nickname = (String) profile.get("nickname");

        // 2. 이미 가입된 사람인지 확인
        LoginRes exist = authMapper.signInWithKakao(kakaoId);
        if (exist != null && exist.getUid() != null) {
            throw new CommonExceptions(ExceptionEnum.ALREADY_SIGNED_UP);
        }
        
        // 3. DB INSERT
        authMapper.signUpWithKakao(kakaoId, uemail, signUpReq.getUname(), signUpReq.getUphone());

        // 4. 다시 조회
        LoginRes newUser = authMapper.signInWithKakao(kakaoId);

        // 5. JWT 발급
        String jwt = jwtTokenProvider.generateToken(newUser.getUid().toString());
        newUser.setAccessToken(jwt);

        return newUser;
    }

    public LoginRes signInForTest(HttpServletRequest servletRequest) {
        String kakaoId = "99999999999";
        LoginRes response = authMapper.signInWithKakao(kakaoId);
        String userJwt = jwtTokenProvider.generateToken(kakaoId);
        response.setAccessToken(userJwt);
        return response;
    }
}
