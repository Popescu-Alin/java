package com.example.backend.model;

public class AuthResponse {
    private boolean success;
    private String token;
    private String email;
    private String role;
    private boolean notApproved;
    private Integer userId;

    public AuthResponse() {
    }

    public AuthResponse(boolean success, String token) {
        this.success = success;
        this.token = token;
    }

    public AuthResponse(boolean success, String token, String email, String role, boolean notApproved, Integer userId) {
        this.success = success;
        this.token = token;
        this.email = email;
        this.role = role;
        this.notApproved = notApproved;
        this.userId = userId;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public boolean getNotApproved() {
        return notApproved;
    }

    public void setNotApproved(boolean notApproved) {
        this.notApproved = notApproved;
    }

    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }
}
