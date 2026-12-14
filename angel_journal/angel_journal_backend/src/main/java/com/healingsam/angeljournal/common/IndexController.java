package com.healingsam.angeljournal.common;

import org.springframework.boot.web.servlet.error.ErrorController;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class IndexController implements ErrorController {


    @GetMapping(value = {
        "/error",
        "/",
        "/login",
        "/login/**",
        "/home",
        "/health-check",
        "/kio",
        "/Kio/**",
        "/publish/**",
        "/menu/**",
        "/basic-data/**",
        "/medicine-management/**",
        "/tocare-special-management/**",
        "/usage-status/**",
        "/search-total/**",
        "/community/**",
        "/admin-page/**",
        "/survey/**",
        "/privacy",
    })
    public String forward() {
        return "forward:index.html";
    }
}
