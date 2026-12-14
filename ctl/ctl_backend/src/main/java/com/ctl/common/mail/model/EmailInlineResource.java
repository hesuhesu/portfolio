package com.ctl.common.mail.model;

import org.springframework.core.io.Resource;

/**
 * HTML 메일 본문에서 cid: 로 참조하는 인라인 이미지.
 */
public record EmailInlineResource(
        String contentId,
        Resource resource
) {
}
