package com.edumentor.common.exception;

public class BusinessException extends RuntimeException {
    private final int code;

    public BusinessException(int code, String message) {
        super(message);
        this.code = code;
    }

    public int getCode() {
        return code;
    }

    public static BusinessException userNotFound(Long userId) {
        return new BusinessException(1001, "用户不存在: " + userId);
    }

    public static BusinessException emailAlreadyExists() {
        return new BusinessException(2001, "邮箱已被注册");
    }
}
