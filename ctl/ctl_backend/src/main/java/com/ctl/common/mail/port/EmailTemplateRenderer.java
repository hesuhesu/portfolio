package com.ctl.common.mail.port;

import java.util.Map;

/** Thymeleaf 등으로 메일 본문 HTML/text 렌더링 */
public interface EmailTemplateRenderer {

    String renderHtml(String templateBaseName, Map<String, Object> variables);

    String renderText(String templateBaseName, Map<String, Object> variables);
}
