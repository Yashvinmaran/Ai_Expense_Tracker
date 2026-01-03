
package com.expensetracker.profile.util;

public final class FileNameUtil {
    private FileNameUtil() {}
    public static String getExtension(String name) {
        if (name == null) return "";
        int idx = name.lastIndexOf('.');
        if (idx == -1) return "";
        return name.substring(idx + 1);
    }
}
