package com.healingsam.angeljournal.user.bizno.service;

import com.healingsam.angeljournal.common.config.RestTemplateService;
import com.healingsam.angeljournal.user.bizno.dto.res.BiznoRes;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class BiznoService {

    private final RestTemplateService restTemplateService;
    @Value("${bizno.net.api.key}")
    private String biznoApiKey;

    @Value("${bizno.net.api.host}")
    private String biznoApiHost;

    // 사업장 이름으로 검색
    public BiznoRes searchCompany(String companyName) {

        Map<String, String> params = new HashMap<>();

        params.put("type", "json");
        params.put("key", biznoApiKey);
        params.put("gb", "3");
        params.put("q", companyName);

        ResponseEntity<BiznoRes> responseEntity = restTemplateService.get(biznoApiHost,
            params, BiznoRes.class);

        if (responseEntity.getStatusCode() != HttpStatus.OK) {
            log.error("비즈노 API 요청 실패");
            throw new CommonException(ExceptionCode.INTERNAL_SERVER_ERROR);
        }

        BiznoRes response = responseEntity.getBody();

        if (!Objects.requireNonNull(response).getResultCode().equals("0")) {
            log.error("비즈노 API 오류 : {}", params.get("resultCode"));
            throw new CommonException(ExceptionCode.INVALID_CONDITION);
        }

        return response;
    }

    // 사업장 이름, 지역으로 검색
    public BiznoRes searchCompanyAndArea(String companyName, String area) {

        Map<String, String> params = new HashMap<>();

        params.put("type", "json");
        params.put("key", biznoApiKey);
        params.put("gb", "3");
        params.put("q", companyName);

        if (area != null) {
            params.put("area", area);
        }

        ResponseEntity<BiznoRes> responseEntity = restTemplateService.get(biznoApiHost,
            params, BiznoRes.class);

        if (responseEntity.getStatusCode() != HttpStatus.OK) {
            log.error("비즈노 API 요청 실패");
            throw new CommonException(ExceptionCode.INTERNAL_SERVER_ERROR);
        }

        BiznoRes response = responseEntity.getBody();

        if (!Objects.requireNonNull(response).getResultCode().equals("0")) {
            log.error("비즈노 API 오류 : {}", params.get("resultCode"));
            throw new CommonException(ExceptionCode.INVALID_CONDITION);
        }

        return response;
    }
}
