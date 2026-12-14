package com.hanahearing.authentication.service;

import static com.hanahearing.exception.handler.UserExceptionHandler.validateLoginUserStatus;

import com.hanahearing.authentication.dto.LoginRequest;
import com.hanahearing.authentication.dto.LoginResultRes;
import com.hanahearing.authentication.dto.ReissueRequest;
import com.hanahearing.authentication.security.TokenProvider;
import com.hanahearing.common.utils.RequestUtils;
import com.hanahearing.domain.User;
import com.hanahearing.exception.InvalidIDException;
import com.hanahearing.exception.InvalidPWException;
import com.hanahearing.exception.TokenException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchiseprintauthority.dto.response.GetFranchisePrintAuthorityRes;
import com.hanahearing.franchiseprintauthority.service.FranchisePrintAuthorityService;
import com.hanahearing.user.mapper.UserMapper;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class AuthenticationService {

	private final UserMapper userMapper;
	private final PasswordEncoder passwordEncoder;
	private final TokenProvider tokenProvider;
	private final FranchisePrintAuthorityService franchisePrintAuthorityService;

	public LoginResultRes login(LoginRequest req) {
		/// ID 존재여부 검증
		Integer userId = userMapper.readUserByLoginId(req.getLoginId());
		if (userId == null) {
			throw new InvalidIDException(); // ID 없음
		}

		User user = Optional.ofNullable(userMapper.getUserInfo(userId))
				.orElseThrow(InvalidIDException::new);
		if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
			throw new InvalidPWException();
		}

		validateLoginUserStatus(user); /// login 권한 검증

		user = userMapper.findById(user.getUserId());

		List<GetFranchisePrintAuthorityRes> getFranchisePrintAuthorityResList = new ArrayList<>();

		user.getFranchiseIds().forEach(franchiseId -> {
			GetFranchisePrintAuthorityRes getFranchisePrintAuthorityRes
					= franchisePrintAuthorityService.getFranchisePrintAuthority(
					Long.valueOf(franchiseId));

			getFranchisePrintAuthorityResList.add(getFranchisePrintAuthorityRes);
		});

		String accessToken = tokenProvider.generateToken(user, 60 * 60 * 24,
				getFranchisePrintAuthorityResList);
//        String accessToken = tokenProvider.generateToken(user, 30); 테스트용
		String refreshToken = tokenProvider.generateToken(user, 60 * 60 * 24 * 30,
				getFranchisePrintAuthorityResList); // 1일

		return new LoginResultRes(accessToken, refreshToken);
	}

	public LoginResultRes testToken(String testAlias) {
		Integer userId = userMapper.readUserByLoginId(testAlias);
		if (userId == 0) {
			throw new InvalidIDException();
		}

		User user = userMapper.getUserInfo(userId);
		user = userMapper.findById(user.getUserId());

		List<GetFranchisePrintAuthorityRes> getFranchisePrintAuthorityResList = new ArrayList<>();

		user.getFranchiseIds().forEach(franchiseId -> {
			GetFranchisePrintAuthorityRes getFranchisePrintAuthorityRes
					= franchisePrintAuthorityService.getFranchisePrintAuthority(
					Long.valueOf(franchiseId));

			getFranchisePrintAuthorityResList.add(getFranchisePrintAuthorityRes);
		});

		String accessToken = tokenProvider.generateToken(user, 60 * 60 * 24,
				getFranchisePrintAuthorityResList); // 한달
		String refreshToken = tokenProvider.generateToken(user, 60 * 60 * 24 * 30,
				getFranchisePrintAuthorityResList);

		return new LoginResultRes(accessToken, refreshToken);
	}

	public LoginResultRes reissue(HttpServletRequest request, ReissueRequest body) {
		String token = "";

		// 1. Try cookie first (for prod environment)
		Cookie[] cookies = request.getCookies();
		if (cookies != null) {
			for (Cookie cookie : cookies) {
				if ("hanahearing_refreshToken".equals(cookie.getName())) {
					token = cookie.getValue();
					break;
				}
			}
		}

		// 2. If no cookie, try request body (for local/dev environment)
		if ((token == null || token.isEmpty()) && body != null && body.getRefreshToken() != null) {
			token = body.getRefreshToken();
		}

		if (token == null || token.isEmpty()) {
			throw new TokenException(ExceptionCode.REFRESH_TOKEN_REQUIRED);
		}

		Map<String, Object> tokenClaims = tokenProvider.getClaimsFromToken(token);

		int userId = Integer.parseInt(tokenClaims.get("userId").toString());

		User user = userMapper.getUserInfo(userId);
		user = userMapper.findById(user.getUserId());

		List<GetFranchisePrintAuthorityRes> getFranchisePrintAuthorityResList = new ArrayList<>();

		user.getFranchiseIds().forEach(franchiseId -> {
			GetFranchisePrintAuthorityRes getFranchisePrintAuthorityRes
					= franchisePrintAuthorityService.getFranchisePrintAuthority(
					Long.valueOf(franchiseId));

			getFranchisePrintAuthorityResList.add(getFranchisePrintAuthorityRes);
		});

		String accessToken = tokenProvider.generateToken(user, 60 * 60 * 24,
				getFranchisePrintAuthorityResList);
//        String accessToken = tokenProvider.generateToken(user, 30); 테스트용
		String refreshToken = tokenProvider.generateToken(user, 60 * 60 * 24 * 30,
				getFranchisePrintAuthorityResList);

		return new LoginResultRes(accessToken, refreshToken);
	}

	// 클라이언트 IP 주소 추출 (회원가입 서명용)
	public String extractClientIp(HttpServletRequest request) {
		return RequestUtils.extractClientIp(request);
	}
}
