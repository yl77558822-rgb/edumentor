package com.edumentor.service.plan;

import com.edumentor.domain.dto.plan.DailyProgressDTO;
import com.edumentor.domain.dto.plan.StudyPlanDTO;
import com.edumentor.domain.entity.jpa.StudyPlan;
import com.edumentor.domain.entity.jpa.StudyPlanProgress;
import com.edumentor.domain.entity.jpa.UserEntity;
import com.edumentor.repository.jpa.StudyPlanProgressRepository;
import com.edumentor.repository.jpa.StudyPlanRepository;
import com.edumentor.repository.jpa.UserRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;

@Service
@Transactional
public class StudyPlanService {

    private final StudyPlanRepository studyPlanRepository;
    private final StudyPlanProgressRepository progressRepository;
    private final UserRepository userRepository;
    private final ObjectMapper objectMapper;

    public StudyPlanService(StudyPlanRepository studyPlanRepository,
                           StudyPlanProgressRepository progressRepository,
                           UserRepository userRepository,
                           ObjectMapper objectMapper) {
        this.studyPlanRepository = studyPlanRepository;
        this.progressRepository = progressRepository;
        this.userRepository = userRepository;
        this.objectMapper = objectMapper;
    }

    public StudyPlanDTO createPlan(Long userId, StudyPlanDTO planDTO) {
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        // 检查是否已有活跃计划
        studyPlanRepository.findByUserAndIsActiveTrueAndIsCompletedFalse(user)
                .ifPresent(plan -> {
                    throw new RuntimeException("已有进行中的学习计划");
                });

        StudyPlan plan = new StudyPlan();
        plan.setUser(user);
        plan.setPlanName(planDTO.getPlanName());
        plan.setDescription(planDTO.getDescription());
        plan.setStartDate(LocalDate.now());
        plan.setEndDate(planDTO.getEndDate());
        plan.setDailyGoalMinutes(planDTO.getDailyGoalMinutes());
        plan.setWeeklyGoalSessions(planDTO.getWeeklyGoalSessions());
        plan.setIsActive(true);
        plan.setIsCompleted(false);
        plan.setCreatedAt(LocalDateTime.now());
        plan.setUpdatedAt(LocalDateTime.now());

        // 处理目标学科
        if (planDTO.getTargetSubjects() != null && !planDTO.getTargetSubjects().isEmpty()) {
            try {
                plan.setTargetSubjects(objectMapper.writeValueAsString(planDTO.getTargetSubjects()));
            } catch (JsonProcessingException e) {
                plan.setTargetSubjects("[]");
            }
        }

        StudyPlan saved = studyPlanRepository.save(plan);
        return convertToDTO(saved);
    }

    public StudyPlanDTO getCurrentPlan(Long userId) {
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("用户不存在"));

        return studyPlanRepository.findByUserAndIsActiveTrueAndIsCompletedFalse(user)
                .map(this::convertToDTO)
                .orElse(null);
    }

    public StudyPlanDTO updateProgress(Long planId, LocalDate date, int minutes, int sessions) {
        StudyPlan plan = studyPlanRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("学习计划不存在"));

        StudyPlanProgress progress = progressRepository
                .findByStudyPlanAndRecordDate(plan, date)
                .orElseGet(() -> {
                    StudyPlanProgress newProgress = new StudyPlanProgress();
                    newProgress.setStudyPlan(plan);
                    newProgress.setRecordDate(date);
                    newProgress.setCreatedAt(LocalDateTime.now());
                    return newProgress;
                });

        progress.setActualMinutes(minutes);
        progress.setActualSessions(sessions);
        progress.setIsGoalMet(minutes >= plan.getDailyGoalMinutes());
        progress.setUpdatedAt(LocalDateTime.now());

        progressRepository.save(progress);

        // 更新计划统计
        updatePlanStatistics(plan);

        return convertToDTO(plan);
    }

    public List<DailyProgressDTO> getWeeklyProgress(Long planId) {
        StudyPlan plan = studyPlanRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("学习计划不存在"));

        LocalDate today = LocalDate.now();
        LocalDate weekStart = today.with(DayOfWeek.MONDAY);
        LocalDate weekEnd = today.with(DayOfWeek.SUNDAY);

        List<StudyPlanProgress> progressList = progressRepository
                .findByStudyPlanAndRecordDateBetween(plan, weekStart, weekEnd);

        List<DailyProgressDTO> result = new ArrayList<>();
        for (int i = 0; i < 7; i++) {
            LocalDate date = weekStart.plusDays(i);
            DailyProgressDTO dto = new DailyProgressDTO();
            dto.setDate(date);
            dto.setGoalMinutes(plan.getDailyGoalMinutes());
            dto.setGoalSessions(plan.getWeeklyGoalSessions() != null ? plan.getWeeklyGoalSessions() / 7 : 1);
            dto.setDayOfWeek(i + 1);

            StudyPlanProgress progress = progressList.stream()
                    .filter(p -> p.getRecordDate().equals(date))
                    .findFirst()
                    .orElse(null);

            if (progress != null) {
                dto.setActualMinutes(progress.getActualMinutes());
                dto.setActualSessions(progress.getActualSessions());
                dto.setIsGoalMet(progress.getIsGoalMet());
            } else {
                dto.setActualMinutes(0);
                dto.setActualSessions(0);
                dto.setIsGoalMet(false);
            }

            result.add(dto);
        }

        return result;
    }

    public void completePlan(Long planId) {
        StudyPlan plan = studyPlanRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("学习计划不存在"));

        plan.setIsCompleted(true);
        plan.setIsActive(false);
        plan.setCompletedAt(LocalDateTime.now());
        plan.setUpdatedAt(LocalDateTime.now());

        studyPlanRepository.save(plan);
    }

    public StudyPlanDTO updatePlan(Long planId, StudyPlanDTO planDTO) {
        StudyPlan plan = studyPlanRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("学习计划不存在"));

        plan.setPlanName(planDTO.getPlanName());
        plan.setDescription(planDTO.getDescription());
        plan.setEndDate(planDTO.getEndDate());
        plan.setDailyGoalMinutes(planDTO.getDailyGoalMinutes());
        plan.setWeeklyGoalSessions(planDTO.getWeeklyGoalSessions());
        plan.setUpdatedAt(LocalDateTime.now());

        if (planDTO.getTargetSubjects() != null) {
            try {
                plan.setTargetSubjects(objectMapper.writeValueAsString(planDTO.getTargetSubjects()));
            } catch (JsonProcessingException e) {
                // ignore
            }
        }

        StudyPlan saved = studyPlanRepository.save(plan);
        return convertToDTO(saved);
    }

    private void updatePlanStatistics(StudyPlan plan) {
        List<StudyPlanProgress> allProgress = progressRepository.findByStudyPlan(plan);

        long completedDays = allProgress.stream()
                .filter(StudyPlanProgress::getIsGoalMet)
                .count();

        long totalDays = ChronoUnit.DAYS.between(plan.getStartDate(), 
                plan.getEndDate() != null ? plan.getEndDate() : LocalDate.now()) + 1;

        plan.setUpdatedAt(LocalDateTime.now());
        studyPlanRepository.save(plan);
    }

    private StudyPlanDTO convertToDTO(StudyPlan plan) {
        StudyPlanDTO dto = new StudyPlanDTO();
        dto.setId(plan.getId());
        dto.setPlanName(plan.getPlanName());
        dto.setDescription(plan.getDescription());
        dto.setStartDate(plan.getStartDate());
        dto.setEndDate(plan.getEndDate());
        dto.setDailyGoalMinutes(plan.getDailyGoalMinutes());
        dto.setWeeklyGoalSessions(plan.getWeeklyGoalSessions());
        dto.setIsActive(plan.getIsActive());
        dto.setIsCompleted(plan.getIsCompleted());
        dto.setCompletedAt(plan.getCompletedAt());

        // 解析目标学科
        if (plan.getTargetSubjects() != null) {
            try {
                List<String> subjects = objectMapper.readValue(plan.getTargetSubjects(), 
                        new TypeReference<List<String>>() {});
                dto.setTargetSubjects(subjects);
            } catch (JsonProcessingException e) {
                dto.setTargetSubjects(new ArrayList<>());
            }
        } else {
            dto.setTargetSubjects(new ArrayList<>());
        }

        // 计算进度统计
        List<StudyPlanProgress> allProgress = progressRepository.findByStudyPlan(plan);
        long completedDays = allProgress.stream()
                .filter(StudyPlanProgress::getIsGoalMet)
                .count();

        long totalDays = ChronoUnit.DAYS.between(plan.getStartDate(),
                plan.getEndDate() != null ? plan.getEndDate() : LocalDate.now()) + 1;

        dto.setTotalDays((int) totalDays);
        dto.setCompletedDays((int) completedDays);
        dto.setProgressPercentage(totalDays > 0 ? (completedDays * 100.0 / totalDays) : 0);

        return dto;
    }
}
