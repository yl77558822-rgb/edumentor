package com.edumentor.domain.dto.plan;

import java.time.LocalDate;

public class DailyProgressDTO {
    private LocalDate date;
    private Integer goalMinutes;
    private Integer actualMinutes;
    private Integer goalSessions;
    private Integer actualSessions;
    private Boolean isGoalMet;
    private Integer dayOfWeek;

    // Getters and Setters
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    
    public Integer getGoalMinutes() { return goalMinutes; }
    public void setGoalMinutes(Integer goalMinutes) { this.goalMinutes = goalMinutes; }
    
    public Integer getActualMinutes() { return actualMinutes; }
    public void setActualMinutes(Integer actualMinutes) { this.actualMinutes = actualMinutes; }
    
    public Integer getGoalSessions() { return goalSessions; }
    public void setGoalSessions(Integer goalSessions) { this.goalSessions = goalSessions; }
    
    public Integer getActualSessions() { return actualSessions; }
    public void setActualSessions(Integer actualSessions) { this.actualSessions = actualSessions; }
    
    public Boolean getIsGoalMet() { return isGoalMet; }
    public void setIsGoalMet(Boolean isGoalMet) { this.isGoalMet = isGoalMet; }
    
    public Integer getDayOfWeek() { return dayOfWeek; }
    public void setDayOfWeek(Integer dayOfWeek) { this.dayOfWeek = dayOfWeek; }
}
