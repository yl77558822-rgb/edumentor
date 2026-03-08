package com.edumentor.repository.jpa;

import com.edumentor.domain.entity.jpa.StudyPlan;
import com.edumentor.domain.entity.jpa.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudyPlanRepository extends JpaRepository<StudyPlan, Long> {
    List<StudyPlan> findByUser(UserEntity user);
    List<StudyPlan> findByUserAndIsActiveTrue(UserEntity user);
    List<StudyPlan> findByUserAndIsCompletedFalse(UserEntity user);
    Optional<StudyPlan> findByUserAndIsActiveTrueAndIsCompletedFalse(UserEntity user);
}
