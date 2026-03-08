package com.edumentor.domain.entity.neo4j;

import org.springframework.data.neo4j.core.schema.*;
import java.time.LocalDateTime;
import java.util.Set;

@Node("KnowledgeNode")
public class KnowledgeNode {
    @Id
    @GeneratedValue
    private Long id;
    
    @Property("node_id")
    private String nodeId;
    
    private String name;
    private String subject;
    private Integer grade;
    private Double difficulty;
    private Integer estimatedTime;
    private String contentSummary;
    private String knowledgeType;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    @Relationship(type = "PREREQUISITE")
    private Set<KnowledgeNode> prerequisites;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getNodeId() { return nodeId; }
    public void setNodeId(String nodeId) { this.nodeId = nodeId; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    
    public Integer getGrade() { return grade; }
    public void setGrade(Integer grade) { this.grade = grade; }
    
    public Double getDifficulty() { return difficulty; }
    public void setDifficulty(Double difficulty) { this.difficulty = difficulty; }
    
    public Integer getEstimatedTime() { return estimatedTime; }
    public void setEstimatedTime(Integer estimatedTime) { this.estimatedTime = estimatedTime; }
    
    public String getContentSummary() { return contentSummary; }
    public void setContentSummary(String contentSummary) { this.contentSummary = contentSummary; }
    
    public String getKnowledgeType() { return knowledgeType; }
    public void setKnowledgeType(String knowledgeType) { this.knowledgeType = knowledgeType; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    
    public Set<KnowledgeNode> getPrerequisites() { return prerequisites; }
    public void setPrerequisites(Set<KnowledgeNode> prerequisites) { this.prerequisites = prerequisites; }
}
