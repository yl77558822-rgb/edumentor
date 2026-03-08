package com.edumentor.domain.entity.jpa;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "study_records")
public class StudyRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Long userId;
    private String nodeId;
    private Double masteryLevel = 0.0;
    private Integer studyCount = 0;
    private LocalDateTime lastStudyAt;
    private LocalDateTime nextReviewAt;
    private Integer reviewInterval = 0;
    private Double efFactor = 2.5;
    private Boolean isMastered = false;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    
    public String getNodeId() { return nodeId; }
    public void setNodeId(String nodeId) { this.nodeId = nodeId; }
    
    public Double getMasteryLevel() { return masteryLevel; }
    public void setMasteryLevel(Double masteryLevel) { this.masteryLevel = masteryLevel; }
    
    public Integer getStudyCount() { return studyCount; }
    public void setStudyCount(Integer studyCount) { this.studyCount = studyCount; }
    
    public LocalDateTime getLastStudyAt() { return lastStudyAt; }
    public void setLastStudyAt(LocalDateTime lastStudyAt) { this.lastStudyAt = lastStudyAt; }
    
    public LocalDateTime getNextReviewAt() { return nextReviewAt; }
    public void setNextReviewAt(LocalDateTime nextReviewAt) { this.nextReviewAt = nextReviewAt; }
    
    public Integer getReviewInterval() { return reviewInterval; }
    public void setReviewInterval(Integer reviewInterval) { this.reviewInterval = reviewInterval; }
    
    public Double getEfFactor() { return efFactor; }
    public void setEfFactor(Double efFactor) { this.efFactor = efFactor; }
    
    public Boolean getIsMastered() { return isMastered; }
    public void setIsMastered(Boolean isMastered) { this.isMastered = isMastered; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
