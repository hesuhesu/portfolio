package com.straumann.common;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class IndexController {
    @GetMapping({
            "/",
            "/error",
            "/not_found/**",
            "/not_found",
            "/publish/**",
            "/login",
            "/login/**",
            "/dashboard",
            "/balance",
            "/balance/**",
            "/transaction",
            "/transaction/**",
            "/tax/**",
            "/tax",
            "/contract/search/**",
            "/contract/search",
            "/contract/management/**",
            "/contract/management",
            "/board/**",
            "/board",
            "/user/account/**",
            "/user/account",
            "/user/connection/**",
            "/user/connection",
            "/banner",
            "/banner/**",
            "/admin",
            "/admin/**",
    })

    public String forward() {
        return "forward:/index.html";
    }
}
