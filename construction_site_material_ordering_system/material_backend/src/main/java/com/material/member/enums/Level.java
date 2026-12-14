package com.material.member.enums;

public enum Level {
    /**
     * 상태 (1:요청, 2:발주완료, 3:지급완료, 4:취소, 5반려)
     */
    LEVEL1("1"),
    LEVEL2("2"),
    LEVEL3("3"),
    LEVEL4("4"),
    LEVEL5("5")
    ;

    private final String level;

    Level(String level) {
        this.level = level;
    }

    public String getLevel() {
        return level;
    }
}
