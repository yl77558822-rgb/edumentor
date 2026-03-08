package com.edumentor.repository.jpa;

import com.edumentor.domain.entity.jpa.StudyPlan;
import com.edumentor.domain.entity.jpa.StudyPlanProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudyPlanProgressRepository extends JpaRepository<StudyPlanProgress, Long> {
    List<StudyPlanProgress> findByStudyPlan(StudyPlan studyPlan);
    List<StudyPlanProgress> findByStudyPlanAndRecordDateBetween(StudyPlan studyPlan, LocalDate startDate, LocalDate endDate);
    Optional<StudyPlanProgress> findByStudyPlanAndRecordDate(StudyPlan studyPlan, LocalDate recordDate);
}
