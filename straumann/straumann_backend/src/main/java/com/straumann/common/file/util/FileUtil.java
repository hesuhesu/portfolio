package com.straumann.common.file.util;

public class FileUtil {
    public static String getExtension(String fileName) {
        if(fileName == null || !fileName.contains(".")) {
            return "";
        }
        return fileName.substring(fileName.lastIndexOf("."));
    }

}
