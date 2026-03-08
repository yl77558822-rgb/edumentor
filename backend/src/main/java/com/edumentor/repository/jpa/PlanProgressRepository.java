package com.edumentor.repository.jpa;

import com.edumentor.domain.entity.jpa.PlanProgress;
import com.edumentor.domain.entity.jpa.StudyPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface PlanProgressRepository extends JpaRepository<PlanProgress, Long> {
    List<PlanProgress> findByPlan(StudyPlan plan);
    Optional<PlanProgress> findByPlanAndProgressDate(StudyPlan plan, LocalDate date);
    List<PlanProgress> findByPlanAndProgressDateBetween(StudyPlan plan, LocalDate start, LocalDate end);
}
