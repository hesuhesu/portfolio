package com.ctl.daily.properties;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "daily-report")
public class DailyReportProperties {

    private Mail mail;
    private Scheduler scheduler;
    private Condition condition;

    @Getter
    @Setter
    public static class Mail {
        private String host;
        private int port;
        private String username;
        private String password;
        private String folder;
    }

    @Getter
    @Setter
    public static class Scheduler {
        private String cron;
    }

    @Getter
    @Setter
    public static class Condition {
        private String subjectPrefix;
        private String from;
    }
}