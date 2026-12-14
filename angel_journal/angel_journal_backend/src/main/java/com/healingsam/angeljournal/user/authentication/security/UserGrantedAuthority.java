package com.healingsam.angeljournal.user.authentication.security;

import java.io.Serializable;
import org.springframework.security.core.GrantedAuthority;

public final class UserGrantedAuthority implements GrantedAuthority, Serializable {

    private final String role;

    public UserGrantedAuthority(String role) {
        if (role == null || role.trim().isEmpty()) {
            throw new IllegalArgumentException("권한 문자열은 비어 있을 수 없습니다.");
        }
        this.role = role;
    }

    @Override
    public String getAuthority() {
        return role;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj instanceof UserGrantedAuthority other) {
            return this.role.equals(other.role);
        }
        return false;
    }

    @Override
    public int hashCode() {
        return this.role.hashCode();
    }

    @Override
    public String toString() {
        return this.role;
    }
}
