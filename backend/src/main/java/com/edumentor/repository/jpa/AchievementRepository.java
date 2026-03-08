package com.edumentor.repository.jpa;

import com.edumentor.domain.entity.jpa.Achievement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface AchievementRepository extends JpaRepository<Achievement, Long> {
    Optional<Achievement> findByAchievementId(String achievementId);
    List<Achievement> findByIsHiddenFalse();
}
