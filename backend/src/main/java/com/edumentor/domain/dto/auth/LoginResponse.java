package com.edumentor.domain.dto.auth;

public class LoginResponse {
    private String token;
    private String tokenType;
    private long expiresIn;
    private UserInfo user;

    public LoginResponse() {}

    public static class UserInfo {
        private Long id;
        private String username;
        private String email;
        private String avatar;
        private String role;
        private int streakDays;

        public UserInfo() {}

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        
        public String getAvatar() { return avatar; }
        public void setAvatar(String avatar) { this.avatar = avatar; }
        
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
        
        public int getStreakDays() { return streakDays; }
        public void setStreakDays(int streakDays) { this.streakDays = streakDays; }
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    
    public String getTokenType() { return tokenType; }
    public void setTokenType(String tokenType) { this.tokenType = tokenType; }
    
    public long getExpiresIn() { return expiresIn; }
    public void setExpiresIn(long expiresIn) { this.expiresIn = expiresIn; }
    
    public UserInfo getUser() { return user; }
    public void setUser(UserInfo user) { this.user = user; }
}
