package com.edumentor.domain.dto.achievement;

import java.time.LocalDateTime;

public class UserAchievementDTO {
    private Long id;
    private AchievementDTO achievement;
    private Integer progress;
    private Boolean isUnlocked;
    private LocalDateTime unlockedAt;
    private Boolean isNew;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public AchievementDTO getAchievement() { return achievement; }
    public void setAchievement(AchievementDTO achievement) { this.achievement = achievement; }
    
    public Integer getProgress() { return progress; }
    public void setProgress(Integer progress) { this.progress = progress; }
    
    public Boolean getIsUnlocked() { return isUnlocked; }
    public void setIsUnlocked(Boolean isUnlocked) { this.isUnlocked = isUnlocked; }
    
    public LocalDateTime getUnlockedAt() { return unlockedAt; }
    public void setUnlockedAt(LocalDateTime unlockedAt) { this.unlockedAt = unlockedAt; }
    
    public Boolean getIsNew() { return isNew; }
    public void setIsNew(Boolean isNew) { this.isNew = isNew; }
}
