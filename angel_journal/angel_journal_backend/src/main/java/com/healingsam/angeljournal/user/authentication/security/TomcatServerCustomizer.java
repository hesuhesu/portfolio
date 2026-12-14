package com.healingsam.angeljournal.user.authentication.security;

import org.apache.coyote.http11.AbstractHttp11Protocol;
import org.springframework.boot.web.embedded.tomcat.TomcatServletWebServerFactory;
import org.springframework.boot.web.server.WebServerFactoryCustomizer;
import org.springframework.stereotype.Component;

//@Component
public class TomcatServerCustomizer implements WebServerFactoryCustomizer<TomcatServletWebServerFactory> {

    @Override
    public void customize(TomcatServletWebServerFactory factory) {
        factory.addConnectorCustomizers(connector -> {
            if (connector.getProtocolHandler() instanceof AbstractHttp11Protocol) {
                AbstractHttp11Protocol<?> protocol = (AbstractHttp11Protocol<?>) connector.getProtocolHandler();

                int headerSize = 640 * 1024; // 640KB

                // 3가지 다 설정
                protocol.setMaxHttpHeaderSize(headerSize);
                protocol.setMaxHttpRequestHeaderSize(headerSize);
                protocol.setMaxHttpResponseHeaderSize(headerSize);
            }
        });
    }
}