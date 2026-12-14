package com.hanahearing.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.web.client.RestClient;

@Configuration
public class SlackConfig {

    @Bean
    public RestClient slackRestClient(
            @Value("${slack.bot-token}") String botToken
    ) {
        return RestClient.builder()
                .baseUrl("https://slack.com/api")
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + botToken)
                .build();
    }
}
