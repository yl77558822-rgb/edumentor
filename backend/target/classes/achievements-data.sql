-- 插入成就数据
INSERT INTO achievements (achievement_id, name, description, icon, condition_type, condition_target, reward_points, is_hidden, created_at, updated_at) VALUES
('FIRST_LOGIN', '初次见面', '首次登录应用', '👋', 'LOGIN', 1, 10, false, NOW(), NOW()),
('WEEK_STREAK', '七日之约', '连续学习7天', '🔥', 'STREAK', 7, 50, false, NOW(), NOW()),
('MONTH_STREAK', '持之以恒', '连续学习30天', '⭐', 'STREAK', 30, 200, false, NOW(), NOW()),
('MATH_MASTER_10', '数学新手', '掌握10个数学知识点', '📐', 'MASTERY_MATH', 10, 20, false, NOW(), NOW()),
('MATH_MASTER_50', '数学小达人', '掌握50个数学知识点', '🏆', 'MASTERY_MATH', 50, 100, false, NOW(), NOW()),
('PERFECT_REVIEW_10', '完美主义', '完成10次完美复习', '💯', 'PERFECT_REVIEW', 10, 30, false, NOW(), NOW()),
('EARLY_BIRD', '早起鸟', '早晨6点前学习3次', '🐦', 'EARLY_STUDY', 3, 25, false, NOW(), NOW()),
('NIGHT_OWL', '夜猫子', '晚上11点后学习5次', '🦉', 'NIGHT_STUDY', 5, 25, false, NOW(), NOW()),
('STUDY_TIME_10H', '学习达人', '总学习时间达到10小时', '⏰', 'STUDY_TIME', 36000, 50, false, NOW(), NOW()),
('STUDY_TIME_50H', '学习狂人', '总学习时间达到50小时', '⌛', 'STUDY_TIME', 180000, 200, false, NOW(), NOW()),
('REVIEW_100', '温故知新', '完成100次复习', '🔄', 'REVIEW_COUNT', 100, 100, false, NOW(), NOW()),
('FIRST_MASTERY', '初露锋芒', '首次掌握知识点', '🎯', 'FIRST_MASTERY', 1, 15, false, NOW(), NOW()),
('FIVE_MASTERY', '学有所成', '掌握5个知识点', '📚', 'MASTERY_COUNT', 5, 30, false, NOW(), NOW()),
('TWENTY_MASTERY', '博学多才', '掌握20个知识点', '🎓', 'MASTERY_COUNT', 20, 100, false, NOW(), NOW()),
('SOCIAL_BUTTERFLY', '社交达人', '加入3个学习小组', '🦋', 'JOIN_GROUP', 3, 30, true, NOW(), NOW()); -- 隐藏成就
