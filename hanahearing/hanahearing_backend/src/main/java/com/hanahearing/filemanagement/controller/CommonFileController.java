package com.hanahearing.filemanagement.controller;

import com.hanahearing.filemanagement.Service.CommonFileService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class CommonFileController {
    private final CommonFileService commonFileService;

    @GetMapping("/hanahearingFile/{domain}/{key}")
    public ResponseEntity<Resource> serve_file(
            @PathVariable(value = "domain") String domain,
            @PathVariable(value = "key") String key,
            @RequestParam(required = false, defaultValue = "0") int page) throws Exception {
        return commonFileService.serveFile(domain, key, page);
    }
}
