package com.edumentor.domain.dto.plan;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class StudyPlanDTO {
    private Long id;
    private String planName;
    private String description;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer dailyGoalMinutes;
    private Integer weeklyGoalSessions;
    private List<String> targetSubjects;
    private Boolean isActive;
    private Boolean isCompleted;
    private LocalDateTime completedAt;
    private Integer totalDays;
    private Integer completedDays;
    private Double progressPercentage;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getPlanName() { return planName; }
    public void setPlanName(String planName) { this.planName = planName; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    
    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    
    public Integer getDailyGoalMinutes() { return dailyGoalMinutes; }
    public void setDailyGoalMinutes(Integer dailyGoalMinutes) { this.dailyGoalMinutes = dailyGoalMinutes; }
    
    public Integer getWeeklyGoalSessions() { return weeklyGoalSessions; }
    public void setWeeklyGoalSessions(Integer weeklyGoalSessions) { this.weeklyGoalSessions = weeklyGoalSessions; }
    
    public List<String> getTargetSubjects() { return targetSubjects; }
    public void setTargetSubjects(List<String> targetSubjects) { this.targetSubjects = targetSubjects; }
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public Boolean getIsCompleted() { return isCompleted; }
    public void setIsCompleted(Boolean isCompleted) { this.isCompleted = isCompleted; }
    
    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
    
    public Integer getTotalDays() { return totalDays; }
    public void setTotalDays(Integer totalDays) { this.totalDays = totalDays; }
    
    public Integer getCompletedDays() { return completedDays; }
    public void setCompletedDays(Integer completedDays) { this.completedDays = completedDays; }
    
    public Double getProgressPercentage() { return progressPercentage; }
    public void setProgressPercentage(Double progressPercentage) { this.progressPercentage = progressPercentage; }
}
