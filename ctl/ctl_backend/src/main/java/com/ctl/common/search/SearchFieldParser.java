package com.ctl.common.search;

import com.ctl.common.exception.CommonExceptions;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;

/**
 * 컬럼별 다중 필터(searchField) JSON 파서.
 *
 * <p>흐름
 * <ul>
 *   <li>JSON 배열 [{key,value},...] 을 ObjectMapper로 파싱</li>
 *   <li>key 를 도메인별 ALLOWED 맵으로 SQL 컬럼 표현식으로 변환 (화이트리스트)</li>
 *   <li>빈 key·value 는 skip, 미허용 key 는 INVALID_PARAMETER</li>
 * </ul>
 *
 * <p>여러 도메인 목록 API에서 공용으로 사용한다.
 * 각 도메인은 자체 ALLOWED 맵을 전달만 하면 되고, SQL 조립은
 * MyBatis {@code <foreach>} 로 `${field.column}` + `#{field.value}` 형태로 처리한다.
 */
@Component
@RequiredArgsConstructor
public class SearchFieldParser {

    private final ObjectMapper objectMapper;

    /**
     * searchField JSON 문자열을 화이트리스트 컬럼 필터 리스트로 해석한다.
     *
     * @param searchFieldJson 컨트롤러에서 받은 원문 JSON (nullable)
     * @param allowed         도메인별 허용 key → SQL 컬럼 표현식 매핑
     * @return AND 로 이어 붙일 필터 목록 (빈 입력이면 empty)
     */
    public List<ResolvedSearchField> resolve(String searchFieldJson, Map<String, String> allowed) {
        List<SearchFieldItem> items = parseItems(searchFieldJson);
        if (items.isEmpty()) {
            return Collections.emptyList();
        }

        List<ResolvedSearchField> resolved = new ArrayList<>();
        for (SearchFieldItem item : items) {
            if (item == null) {
                continue;
            }
            String key = item.getKey() != null ? item.getKey().trim() : "";
            String value = item.getValue() != null ? item.getValue().trim() : "";
            // 빈 key/value 는 필터 미적용으로 간주하고 skip
            if (!StringUtils.hasText(key) || !StringUtils.hasText(value)) {
                continue;
            }

            String column = allowed.get(key);
            if (column == null) {
                // 화이트리스트 밖의 key 는 SQL 인젝션 위험이 있으므로 즉시 예외
                throw new CommonExceptions(INVALID_PARAMETER, " [searchField.key=" + key + "]");
            }
            resolved.add(new ResolvedSearchField(column, value));
        }
        return resolved;
    }

    /**
     * searchField JSON 문자열을 SearchFieldItem 리스트로만 파싱한다.
     * 화이트리스트 resolve 없이 커스텀 키(예: column-{id})를 처리하는 도메인에서 사용한다.
     */
    public List<SearchFieldItem> parseItems(String searchFieldJson) {
        if (!StringUtils.hasText(searchFieldJson)) {
            return Collections.emptyList();
        }
        String trimmed = searchFieldJson.trim();
        try {
            List<SearchFieldItem> parsed = objectMapper.readValue(
                    trimmed,
                    new TypeReference<List<SearchFieldItem>>() {
                    }
            );
            return parsed != null ? parsed : Collections.emptyList();
        } catch (Exception e) {
            throw new CommonExceptions(INVALID_PARAMETER, " [searchField]");
        }
    }
}
