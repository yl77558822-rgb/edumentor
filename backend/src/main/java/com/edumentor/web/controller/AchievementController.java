package com.edumentor.web.controller;

import com.edumentor.domain.dto.ApiResponse;
import com.edumentor.domain.dto.achievement.AchievementDTO;
import com.edumentor.domain.dto.achievement.UserAchievementDTO;
import com.edumentor.service.achievement.AchievementService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/achievements")
public class AchievementController {

    private final AchievementService achievementService;

    public AchievementController(AchievementService achievementService) {
        this.achievementService = achievementService;
    }

    @GetMapping
    public ApiResponse<List<AchievementDTO>> getAllAchievements() {
        List<AchievementDTO> achievements = achievementService.getAllAchievements();
        return ApiResponse.success(achievements);
    }

    @GetMapping("/user/{userId}")
    public ApiResponse<List<UserAchievementDTO>> getUserAchievements(@PathVariable Long userId) {
        List<UserAchievementDTO> achievements = achievementService.getUserAchievements(userId);
        return ApiResponse.success(achievements);
    }

    @GetMapping("/user/{userId}/new")
    public ApiResponse<List<UserAchievementDTO>> getNewAchievements(@PathVariable Long userId) {
        List<UserAchievementDTO> achievements = achievementService.getNewAchievements(userId);
        return ApiResponse.success(achievements);
    }

    @PostMapping("/user/{userId}/mark-viewed")
    public ApiResponse<Void> markAchievementsAsViewed(@PathVariable Long userId) {
        achievementService.markAchievementsAsViewed(userId);
        return ApiResponse.success("已标记为已查看", null);
    }
}
