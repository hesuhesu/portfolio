package com.healingsam.angeljournal.common.config;

import jakarta.annotation.PreDestroy;
import lombok.RequiredArgsConstructor;
import org.jodconverter.core.office.OfficeException;
import org.jodconverter.local.office.LocalOfficeManager;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class LibreOfficeLifeCycle {

    private final LocalOfficeManager officeManager;

    @PreDestroy
    public void shutdown() throws OfficeException {
        if (officeManager.isRunning()) {
            officeManager.stop();
        }
    }
}
