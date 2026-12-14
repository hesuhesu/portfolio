package com.ctl.common.mail.adapter;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.mail.port.EmailTemplateRenderer;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.util.Map;

import static com.ctl.common.exception.enums.ExceptionEnum.MAIL_TEMPLATE_RENDER_FAILED;

/** Thymeleaf 템플릿 → HTML / plain text 본문 */
@Component
public class ThymeleafEmailTemplateRenderer implements EmailTemplateRenderer {

    private final TemplateEngine templateEngine;
    private final TemplateEngine mailTextTemplateEngine;

    public ThymeleafEmailTemplateRenderer(
            TemplateEngine templateEngine,
            @Qualifier("mailTextTemplateEngine") TemplateEngine mailTextTemplateEngine
    ) {
        this.templateEngine = templateEngine;
        this.mailTextTemplateEngine = mailTextTemplateEngine;
    }

    @Override
    public String renderHtml(String templateBaseName, Map<String, Object> variables) {
        return render(templateEngine, templateBaseName, variables);
    }

    @Override
    public String renderText(String templateBaseName, Map<String, Object> variables) {
        return render(mailTextTemplateEngine, templateBaseName, variables);
    }

    private static String render(TemplateEngine engine, String templateBaseName, Map<String, Object> variables) {
        try {
            Context context = new Context();
            context.setVariables(variables);
            return engine.process(templateBaseName, context);
        } catch (Exception e) {
            throw new CommonExceptions(MAIL_TEMPLATE_RENDER_FAILED, " [" + templateBaseName + "]");
        }
    }
}
