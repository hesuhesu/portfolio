package com.ctl.common.ai;

import com.ctl.common.exception.CommonExceptions;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.client.MultipartBodyBuilder;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.io.File;
import java.util.List;
import java.util.function.BiFunction;

import static com.ctl.common.exception.enums.ExceptionEnum.API_CALL_FAILED;
import static com.ctl.common.exception.enums.ExceptionEnum.API_INVALID_RESPONSE;

@Component
@RequiredArgsConstructor
@Slf4j
public class OpenAiClient {
    @Value("${openai.api-key}")
    private String apiKey;

    @Value("${openai.model}")
    private String model;

    private final WebClient.Builder webClientBuilder;
    private final ObjectMapper objectMapper;

    public String uploadImageFile(File imageFile) {
        WebClient webClient = webClientBuilder
                .baseUrl("https://api.openai.com/v1")
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                .build();

        MultipartBodyBuilder builder = new MultipartBodyBuilder();

        builder.part("purpose", "vision");
        builder.part("file", new FileSystemResource(imageFile))
                .filename(imageFile.getName())
                .contentType(MediaType.IMAGE_PNG);

        try {
            JsonNode response = webClient.post()
                    .uri("/files")
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .body(BodyInserters.fromMultipartData(builder.build()))
                    .retrieve()
                    .bodyToMono(JsonNode.class)
                    .block();

            return response.get("id").asText();

        } catch (Exception e) {
            log.error("OpenAI 이미지 파일 업로드 실패 - fileName: {}, errorMessage: {}",
                    imageFile.getName(), e.getMessage(), e);
            throw new CommonExceptions(API_CALL_FAILED);
        }
    }

    /**
     * OCR 등에 올린 vision file을 OpenAI에서 삭제한다.
     * 실패해도 OCR 결과에는 영향 없게 로그만 남긴다.
     */
    public void deleteUploadedFileQuietly(String fileId) {
        if (fileId == null || fileId.isBlank()) {
            return;
        }
        WebClient webClient = webClientBuilder
                .baseUrl("https://api.openai.com/v1")
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                .build();
        try {
            webClient.delete()
                    .uri("/files/{fileId}", fileId)
                    .retrieve()
                    .toBodilessEntity()
                    .block();
        } catch (Exception e) {
            log.warn("OpenAI 업로드 파일 삭제 실패 - fileId: {}, errorMessage: {}",
                    fileId, e.getMessage());
        }
    }

    public String askWithImages(String prompt, List<String> imageFileIds) {
        return ask(prompt, imageFileIds);
    }

    public String askText(String prompt) {
        ObjectNode body = objectMapper.createObjectNode();
        body.put("model", model);

        ArrayNode input = body.putArray("input");

        ObjectNode userMessage = input.addObject();
        userMessage.put("role", "user");

        ArrayNode content = userMessage.putArray("content");

        ObjectNode text = content.addObject();
        text.put("type", "input_text");
        text.put("text", prompt);

        return callResponsesApi(body);
    }

    public String askTextWithFunctionTools(
            String prompt,
            ArrayNode tools,
            BiFunction<String, JsonNode, String> functionExecutor
    ) {
        return askTextWithFunctionTools(null, null, prompt, tools, functionExecutor);
    }

    /**
     * @param instructions OpenAI instructions (사전/시스템 프롬프트). null/blank면 생략
     * @param temperature  null이면 생략
     * @param userPrompt   룰·증거 등 사용자 메시지
     */
    public String askTextWithFunctionTools(
            String instructions,
            Double temperature,
            String userPrompt,
            ArrayNode tools,
            BiFunction<String, JsonNode, String> functionExecutor
    ) {
        ObjectNode body = objectMapper.createObjectNode();
        body.put("model", model);
        applyGenerationOptions(body, instructions, temperature);
        body.set("tools", tools);

        ArrayNode input = body.putArray("input");
        ObjectNode userMessage = input.addObject();
        userMessage.put("role", "user");
        ArrayNode content = userMessage.putArray("content");
        ObjectNode text = content.addObject();
        text.put("type", "input_text");
        text.put("text", userPrompt);

        JsonNode response = callResponsesApiRaw(body);

        int maxTurns = 8;
        for (int turn = 0; turn < maxTurns; turn++) {
            ArrayNode functionOutputs = objectMapper.createArrayNode();
            JsonNode output = response.path("output");
            if (output.isArray()) {
                for (JsonNode item : output) {
                    if (!"function_call".equals(item.path("type").asText())) {
                        continue;
                    }
                    String functionName = item.path("name").asText();
                    String callId = item.path("call_id").asText();
                    String argsText = item.path("arguments").asText("{}");
                    JsonNode arguments;
                    try {
                        arguments = objectMapper.readTree(argsText);
                    } catch (Exception parseEx) {
                        arguments = objectMapper.createObjectNode();
                    }

                    String functionResult = functionExecutor.apply(functionName, arguments);
                    ObjectNode outputItem = functionOutputs.addObject();
                    outputItem.put("type", "function_call_output");
                    outputItem.put("call_id", callId);
                    outputItem.put("output", functionResult == null ? "{}" : functionResult);
                }
            }

            if (functionOutputs.isEmpty()) {
                return extractOutputText(response);
            }

            ObjectNode nextBody = objectMapper.createObjectNode();
            nextBody.put("model", model);
            applyGenerationOptions(nextBody, null, temperature);
            nextBody.put("previous_response_id", response.path("id").asText());
            nextBody.set("tools", tools);
            nextBody.set("input", functionOutputs);
            response = callResponsesApiRaw(nextBody);
        }

        log.warn("함수 호출 루프가 최대 반복을 초과했습니다. response: {}", response);
        throw new CommonExceptions(API_INVALID_RESPONSE, " [function tool loop exceeded]");
    }

    private String ask(String prompt, List<String> imageFileIds) {
        ObjectNode body = objectMapper.createObjectNode();
        body.put("model", model);

        ArrayNode input = body.putArray("input");

        ObjectNode userMessage = input.addObject();
        userMessage.put("role", "user");

        ArrayNode content = userMessage.putArray("content");

        ObjectNode text = content.addObject();
        text.put("type", "input_text");
        text.put("text", prompt);

        for (String fileId : imageFileIds) {
            ObjectNode image = content.addObject();
            image.put("type", "input_image");
            image.put("file_id", fileId);
        }

        return callResponsesApi(body);
    }

    private String callResponsesApi(ObjectNode body) {
        JsonNode response = callResponsesApiRaw(body);
        return extractOutputText(response);
    }

    private static void applyGenerationOptions(ObjectNode body, String instructions, Double temperature) {
        if (instructions != null && !instructions.isBlank()) {
            body.put("instructions", instructions.trim());
        }
        if (temperature != null) {
            body.put("temperature", temperature);
        }
    }

    private JsonNode callResponsesApiRaw(ObjectNode body) {
        WebClient webClient = webClientBuilder
                .baseUrl("https://api.openai.com/v1")
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .build();

        try {
            return webClient.post()
                    .uri("/responses")
                    .bodyValue(body)
                    .retrieve()
                    .bodyToMono(JsonNode.class)
                    .block();

        } catch (CommonExceptions e) {
            throw e;
        } catch (WebClientResponseException e) {
            String responseBody = e.getResponseBodyAsString();
            log.error("OpenAI GPT 호출 실패 - status={}, body={}, errorMessage={}",
                    e.getStatusCode(), responseBody, e.getMessage(), e);
            // temperature 미지원 모델: 파라미터 제거하고 1회 재시도
            if (e.getStatusCode().value() == 400
                    && body.has("temperature")
                    && responseBody != null
                    && responseBody.toLowerCase().contains("temperature")) {
                log.warn("OpenAI temperature 미지원 — temperature 제거 후 재시도");
                body.remove("temperature");
                try {
                    return webClient.post()
                            .uri("/responses")
                            .bodyValue(body)
                            .retrieve()
                            .bodyToMono(JsonNode.class)
                            .block();
                } catch (Exception retryEx) {
                    log.error("OpenAI GPT 재시도 실패 - errorMessage: {}", retryEx.getMessage(), retryEx);
                    throw new CommonExceptions(API_CALL_FAILED, " [OpenAI: " + truncateForMessage(responseBody) + "]");
                }
            }
            throw new CommonExceptions(API_CALL_FAILED, " [OpenAI: " + truncateForMessage(responseBody) + "]");
        } catch (Exception e) {
            log.error("OpenAI GPT 호출 실패 - errorMessage: {}", e.getMessage(), e);
            throw new CommonExceptions(API_CALL_FAILED);
        }
    }

    private static String truncateForMessage(String body) {
        if (body == null || body.isBlank()) {
            return "empty body";
        }
        String trimmed = body.replaceAll("\\s+", " ").trim();
        return trimmed.length() <= 300 ? trimmed : trimmed.substring(0, 300) + "...";
    }

    private String extractOutputText(JsonNode response) {
        JsonNode output = response.get("output");

        for (JsonNode item : output) {
            if ("message".equals(item.path("type").asText())) {
                JsonNode content = item.get("content");

                for (JsonNode c : content) {
                    if ("output_text".equals(c.path("type").asText())) {
                        return c.path("text").asText();
                    }
                }
            }
        }

        log.warn("GPT 응답에서 output_text를 찾을 수 없습니다. response: {}", response);
        throw new CommonExceptions(API_INVALID_RESPONSE);
    }
}
