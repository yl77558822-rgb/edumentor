package com.edumentor.domain.entity.jpa;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "plan_progress")
public class PlanProgress {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "plan_id", nullable = false)
    private StudyPlan plan;
    
    @Column(nullable = false)
    private LocalDate progressDate;
    
    private Integer actualMinutes = 0; // 实际学习分钟
    
    private Integer actualSessions = 0; // 实际学习次数
    
    private Boolean isGoalMet = false; // 是否达成当日目标
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public StudyPlan getPlan() { return plan; }
    public void setPlan(StudyPlan plan) { this.plan = plan; }
    
    public LocalDate getProgressDate() { return progressDate; }
    public void setProgressDate(LocalDate progressDate) { this.progressDate = progressDate; }
    
    public Integer getActualMinutes() { return actualMinutes; }
    public void setActualMinutes(Integer actualMinutes) { this.actualMinutes = actualMinutes; }
    
    public Integer getActualSessions() { return actualSessions; }
    public void setActualSessions(Integer actualSessions) { this.actualSessions = actualSessions; }
    
    public Boolean getIsGoalMet() { return isGoalMet; }
    public void setIsGoalMet(Boolean isGoalMet) { this.isGoalMet = isGoalMet; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
