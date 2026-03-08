-- 删除遗留的成就表
DROP TABLE IF EXISTS user_achievements CASCADE;
DROP TABLE IF EXISTS achievements CASCADE;

-- 创建学习计划表
CREATE TABLE IF NOT EXISTS study_plans (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    plan_name VARCHAR(100) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    daily_goal_minutes INTEGER NOT NULL DEFAULT 30,
    weekly_goal_sessions INTEGER DEFAULT 5,
    target_subjects TEXT,
    is_active BOOLEAN DEFAULT true,
    is_completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_study_plans_user FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 创建学习进度记录表
CREATE TABLE IF NOT EXISTS study_plan_progress (
    id BIGSERIAL PRIMARY KEY,
    plan_id BIGINT NOT NULL,
    record_date DATE NOT NULL,
    actual_minutes INTEGER DEFAULT 0,
    actual_sessions INTEGER DEFAULT 0,
    is_goal_met BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_progress_plan FOREIGN KEY (plan_id) REFERENCES study_plans(id),
    UNIQUE(plan_id, record_date)
);

-- 创建索引
CREATE INDEX idx_study_plans_user ON study_plans(user_id);
CREATE INDEX idx_study_plans_active ON study_plans(is_active);
CREATE INDEX idx_plan_progress_plan ON study_plan_progress(plan_id);
CREATE INDEX idx_plan_progress_date ON study_plan_progress(record_date);
