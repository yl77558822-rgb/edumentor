package com.edumentor.config;

import com.edumentor.domain.entity.jpa.Achievement;
import com.edumentor.repository.jpa.AchievementRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final AchievementRepository achievementRepository;

    public DataInitializer(AchievementRepository achievementRepository) {
        this.achievementRepository = achievementRepository;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        // 检查是否已有数据
        if (achievementRepository.count() == 0) {
            createAchievements();
        }
    }

    private void createAchievements() {
        createAchievement("FIRST_LOGIN", "初次见面", "首次登录应用", "👋", "LOGIN", 1, 10, false);
        createAchievement("WEEK_STREAK", "七日之约", "连续学习7天", "🔥", "STREAK", 7, 50, false);
        createAchievement("MONTH_STREAK", "持之以恒", "连续学习30天", "⭐", "STREAK", 30, 200, false);
        createAchievement("MATH_MASTER_10", "数学新手", "掌握10个数学知识点", "📐", "MASTERY_MATH", 10, 20, false);
        createAchievement("MATH_MASTER_50", "数学小达人", "掌握50个数学知识点", "🏆", "MASTERY_MATH", 50, 100, false);
        createAchievement("PERFECT_REVIEW_10", "完美主义", "完成10次完美复习", "💯", "PERFECT_REVIEW", 10, 30, false);
        createAchievement("EARLY_BIRD", "早起鸟", "早晨6点前学习3次", "🐦", "EARLY_STUDY", 3, 25, false);
        createAchievement("NIGHT_OWL", "夜猫子", "晚上11点后学习5次", "🦉", "NIGHT_STUDY", 5, 25, false);
        createAchievement("STUDY_TIME_10H", "学习达人", "总学习时间达到10小时", "⏰", "STUDY_TIME", 36000, 50, false);
        createAchievement("STUDY_TIME_50H", "学习狂人", "总学习时间达到50小时", "⌛", "STUDY_TIME", 180000, 200, false);
        createAchievement("REVIEW_100", "温故知新", "完成100次复习", "🔄", "REVIEW_COUNT", 100, 100, false);
        createAchievement("FIRST_MASTERY", "初露锋芒", "首次掌握知识点", "🎯", "FIRST_MASTERY", 1, 15, false);
        createAchievement("FIVE_MASTERY", "学有所成", "掌握5个知识点", "📚", "MASTERY_COUNT", 5, 30, false);
        createAchievement("TWENTY_MASTERY", "博学多才", "掌握20个知识点", "🎓", "MASTERY_COUNT", 20, 100, false);
        createAchievement("SOCIAL_BUTTERFLY", "社交达人", "加入3个学习小组", "🦋", "JOIN_GROUP", 3, 30, true);
    }

    private void createAchievement(String achievementId, String name, String description, 
                                   String icon, String conditionType, int conditionTarget, 
                                   int rewardPoints, boolean isHidden) {
        Achievement achievement = new Achievement();
        achievement.setAchievementId(achievementId);
        achievement.setName(name);
        achievement.setDescription(description);
        achievement.setIcon(icon);
        achievement.setConditionType(conditionType);
        achievement.setConditionTarget(conditionTarget);
        achievement.setRewardPoints(rewardPoints);
        achievement.setIsHidden(isHidden);
        achievement.setCreatedAt(LocalDateTime.now());
        achievement.setUpdatedAt(LocalDateTime.now());
        
        achievementRepository.save(achievement);
        System.out.println("Created achievement: " + name);
    }
}
