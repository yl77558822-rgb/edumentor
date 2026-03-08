package com.edumentor.repository.jpa;

import com.edumentor.domain.entity.jpa.UserAchievement;
import com.edumentor.domain.entity.jpa.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserAchievementRepository extends JpaRepository<UserAchievement, Long> {
    List<UserAchievement> findByUser(UserEntity user);
    Optional<UserAchievement> findByUserAndAchievement_AchievementId(UserEntity user, String achievementId);
    List<UserAchievement> findByUserAndIsUnlockedTrue(UserEntity user);
    List<UserAchievement> findByUserAndIsNewTrue(UserEntity user);
}
