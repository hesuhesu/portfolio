package com.hanahearing_mobile.auth.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;
import lombok.Data;

@Data
public class FcmTokenSaveRequest {

    @NotBlank
    private String fcmToken;

    @NotEmpty
    private List<String> codes;
}
