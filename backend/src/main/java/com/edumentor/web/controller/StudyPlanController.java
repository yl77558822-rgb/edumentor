package com.edumentor.web.controller;

import com.edumentor.domain.dto.ApiResponse;
import com.edumentor.domain.dto.plan.DailyProgressDTO;
import com.edumentor.domain.dto.plan.StudyPlanDTO;
import com.edumentor.service.plan.StudyPlanService;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/plans")
public class StudyPlanController {

    private final StudyPlanService studyPlanService;

    public StudyPlanController(StudyPlanService studyPlanService) {
        this.studyPlanService = studyPlanService;
    }

    @PostMapping("/user/{userId}")
    public ApiResponse<StudyPlanDTO> createPlan(
            @PathVariable Long userId,
            @RequestBody StudyPlanDTO planDTO) {
        StudyPlanDTO created = studyPlanService.createPlan(userId, planDTO);
        return ApiResponse.success("学习计划创建成功", created);
    }

    @GetMapping("/user/{userId}/current")
    public ApiResponse<StudyPlanDTO> getCurrentPlan(@PathVariable Long userId) {
        StudyPlanDTO plan = studyPlanService.getCurrentPlan(userId);
        return ApiResponse.success(plan);
    }

    @PostMapping("/{planId}/progress")
    public ApiResponse<StudyPlanDTO> updateProgress(
            @PathVariable Long planId,
            @RequestParam LocalDate date,
            @RequestParam int minutes,
            @RequestParam int sessions) {
        StudyPlanDTO updated = studyPlanService.updateProgress(planId, date, minutes, sessions);
        return ApiResponse.success("进度更新成功", updated);
    }

    @GetMapping("/{planId}/weekly")
    public ApiResponse<List<DailyProgressDTO>> getWeeklyProgress(@PathVariable Long planId) {
        List<DailyProgressDTO> progress = studyPlanService.getWeeklyProgress(planId);
        return ApiResponse.success(progress);
    }

    @PostMapping("/{planId}/complete")
    public ApiResponse<Void> completePlan(@PathVariable Long planId) {
        studyPlanService.completePlan(planId);
        return ApiResponse.success("计划已完成", null);
    }

    @PutMapping("/{planId}")
    public ApiResponse<StudyPlanDTO> updatePlan(
            @PathVariable Long planId,
            @RequestBody StudyPlanDTO planDTO) {
        StudyPlanDTO updated = studyPlanService.updatePlan(planId, planDTO);
        return ApiResponse.success("计划更新成功", updated);
    }
}
