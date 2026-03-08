package com.edumentor.service.achievement;

import com.edumentor.domain.entity.jpa.*;
import com.edumentor.domain.dto.achievement.*;
import com.edumentor.repository.jpa.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AchievementService {
    
    private final AchievementRepository achievementRepository;
    private final UserAchievementRepository userAchievementRepository;
    private final UserRepository userRepository;

    public AchievementService(
            AchievementRepository achievementRepository,
            UserAchievementRepository userAchievementRepository,
            UserRepository userRepository) {
        this.achievementRepository = achievementRepository;
        this.userAchievementRepository = userAchievementRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<AchievementDTO> getAllAchievements() {
        return achievementRepository.findByIsHiddenFalse().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<UserAchievementDTO> getUserAchievements(Long userId) {
        UserEntity user = userRepository.findById(userId).orElse(null);
        if (user == null) return List.of();
        
        return userAchievementRepository.findByUser(user).stream()
                .map(this::convertToUserDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public void checkAndUnlockAchievements(Long userId, String eventType, int value) {
        UserEntity user = userRepository.findById(userId).orElse(null);
        if (user == null) return;

        List<Achievement> achievements = achievementRepository.findAll();
        
        for (Achievement achievement : achievements) {
            if (achievement.getConditionType().equals(eventType)) {
                UserAchievement userAchievement = userAchievementRepository
                        .findByUserAndAchievement_AchievementId(user, achievement.getAchievementId())
                        .orElse(new UserAchievement());
                
                if (userAchievement.getIsUnlocked() != null && userAchievement.getIsUnlocked()) {
                    continue;
                }

                userAchievement.setUser(user);
                userAchievement.setAchievement(achievement);
                userAchievement.setProgress(value);
                
                if (value >= achievement.getConditionTarget()) {
                    userAchievement.setIsUnlocked(true);
                    userAchievement.setUnlockedAt(LocalDateTime.now());
                    System.out.println("Achievement unlocked: " + achievement.getName() + " for user: " + userId);
                }
                
                userAchievementRepository.save(userAchievement);
            }
        }
    }

    private AchievementDTO convertToDTO(Achievement achievement) {
        AchievementDTO dto = new AchievementDTO();
        dto.setId(achievement.getId());
        dto.setAchievementId(achievement.getAchievementId());
        dto.setName(achievement.getName());
        dto.setDescription(achievement.getDescription());
        dto.setIcon(achievement.getIcon());
        dto.setConditionType(achievement.getConditionType());
        dto.setConditionTarget(achievement.getConditionTarget());
        dto.setRewardPoints(achievement.getRewardPoints());
        dto.setIsHidden(achievement.getIsHidden());
        dto.setCategory(achievement.getCategory());
        dto.setRarity(achievement.getRarity());
        return dto;
    }

    private UserAchievementDTO convertToUserDTO(UserAchievement ua) {
        UserAchievementDTO dto = new UserAchievementDTO();
        dto.setId(ua.getId());
        dto.setAchievement(convertToDTO(ua.getAchievement()));
        dto.setProgress(ua.getProgress());
        dto.setIsUnlocked(ua.getIsUnlocked());
        dto.setUnlockedAt(ua.getUnlockedAt());
        dto.setIsNew(ua.getIsNew());
        return dto;
    }

    @Transactional(readOnly = true)
    public List<UserAchievementDTO> getNewAchievements(Long userId) {
        UserEntity user = userRepository.findById(userId).orElse(null);
        if (user == null) return List.of();
        
        return userAchievementRepository.findByUserAndIsNewTrue(user).stream()
                .map(this::convertToUserDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public void markAchievementsAsViewed(Long userId) {
        UserEntity user = userRepository.findById(userId).orElse(null);
        if (user == null) return;
        
        List<UserAchievement> newAchievements = userAchievementRepository.findByUserAndIsNewTrue(user);
        for (UserAchievement ua : newAchievements) {
            ua.setIsNew(false);
            userAchievementRepository.save(ua);
        }
    }
}
