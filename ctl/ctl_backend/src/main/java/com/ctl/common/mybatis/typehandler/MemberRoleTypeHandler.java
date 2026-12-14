package com.ctl.common.mybatis.typehandler;

import com.ctl.common.model.MemberRole;
import java.sql.CallableStatement;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import org.apache.ibatis.type.BaseTypeHandler;
import org.apache.ibatis.type.JdbcType;
import org.apache.ibatis.type.MappedTypes;

@MappedTypes(MemberRole.class)
public class MemberRoleTypeHandler extends BaseTypeHandler<MemberRole> {

    @Override
    public void setNonNullParameter(PreparedStatement ps, int i, MemberRole role, JdbcType jdbcType)
            throws SQLException {
        ps.setString(i, role.getCode());
    }

    @Override
    public MemberRole getNullableResult(ResultSet rs, String columnName) throws SQLException {
        return toMemberRole(rs.getString(columnName));
    }

    @Override
    public MemberRole getNullableResult(ResultSet rs, int columnIndex) throws SQLException {
        return toMemberRole(rs.getString(columnIndex));
    }

    @Override
    public MemberRole getNullableResult(CallableStatement cs, int columnIndex) throws SQLException {
        return toMemberRole(cs.getString(columnIndex));
    }

    private MemberRole toMemberRole(String code) {
        return code == null ? null : MemberRole.fromCode(code);
    }
}
