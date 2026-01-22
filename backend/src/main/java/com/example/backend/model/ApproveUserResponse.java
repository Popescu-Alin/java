package com.example.backend.model;

public class ApproveUserResponse {
    private boolean success;

    public ApproveUserResponse() {
    }

    public ApproveUserResponse(boolean success) {
        this.success = success;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }
}

