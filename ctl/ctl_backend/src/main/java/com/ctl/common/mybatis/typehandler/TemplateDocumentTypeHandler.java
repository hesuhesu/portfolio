package com.ctl.common.mybatis.typehandler;

import com.ctl.common.entity.enums.TemplateDocumentType;
import java.sql.CallableStatement;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Arrays;
import org.apache.ibatis.type.BaseTypeHandler;
import org.apache.ibatis.type.JdbcType;
import org.apache.ibatis.type.MappedTypes;

/**
 * template.type 컬럼 ↔ TemplateDocumentType 매핑.
 * DB 저장값은 B/L, INV, P/L 이다. 레거시 BL/PL 값도 조회 시 호환한다.
 */
@MappedTypes(TemplateDocumentType.class)
public class TemplateDocumentTypeHandler extends BaseTypeHandler<TemplateDocumentType> {

    @Override
    public void setNonNullParameter(
            PreparedStatement ps,
            int i,
            TemplateDocumentType parameter,
            JdbcType jdbcType
    ) throws SQLException {
        // DB에는 표시명(B/L, INV, P/L) 저장
        ps.setString(i, parameter.getDesc());
    }

    @Override
    public TemplateDocumentType getNullableResult(ResultSet rs, String columnName) throws SQLException {
        return toTemplateDocumentType(rs.getString(columnName));
    }

    @Override
    public TemplateDocumentType getNullableResult(ResultSet rs, int columnIndex) throws SQLException {
        return toTemplateDocumentType(rs.getString(columnIndex));
    }

    @Override
    public TemplateDocumentType getNullableResult(CallableStatement cs, int columnIndex) throws SQLException {
        return toTemplateDocumentType(cs.getString(columnIndex));
    }

    private TemplateDocumentType toTemplateDocumentType(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }

        String trimmed = value.trim();
        return Arrays.stream(TemplateDocumentType.values())
                .filter(type -> type.name().equalsIgnoreCase(trimmed)
                        || type.getDesc().equalsIgnoreCase(trimmed))
                .findFirst()
                .orElse(null);
    }
}
