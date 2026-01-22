package com.example.backend.model;

public class RegisterResponse {
    private boolean success;
    private boolean emailAlreadyExist;

    public RegisterResponse() {
    }

    public RegisterResponse(boolean success, boolean emailAlreadyExist) {
        this.success = success;
        this.emailAlreadyExist = emailAlreadyExist;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public boolean isEmailAlreadyExist() {
        return emailAlreadyExist;
    }

    public void setEmailAlreadyExist(boolean emailAlreadyExist) {
        this.emailAlreadyExist = emailAlreadyExist;
    }
}

