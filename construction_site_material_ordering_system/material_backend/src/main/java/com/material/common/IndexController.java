package com.material.common;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class IndexController {

    @GetMapping({
            "/",
            "/error",
            "/not_found",
            "/index",
            "/login",
            "/login/**",
            "/auth/**",
            "/publish/**",
            "/m/**",
            "/landing",
            "/mypage/**",
            "/material-request/**",
            "/material-register/**",
            "/purchase-request/**",
            "/account-management/**",
            "/company-management/**",
            "/worksite-management/**",
            "/contact/**",
            "/dashboard/**",
            "/landing/**",
            "/experience-dashboard/**",
            "/experience-material-request/**",
            "/experience-material-register/**",
            "/experience-purchase-request/**",
            "/experience-worksite-management/**",
            "/search-management/**",
            "/auth/kakao/callback",
            "/material/auth/kakao/callback",
    })
    public String forward() {
        return "forward:/index.html";
    }
}

