-- 添加成就分类和稀有度字段
ALTER TABLE achievements ADD COLUMN IF NOT EXISTS category VARCHAR(50) DEFAULT 'special';
ALTER TABLE achievements ADD COLUMN IF NOT EXISTS rarity VARCHAR(20) DEFAULT 'common';

-- 添加用户成就 is_new 字段
ALTER TABLE user_achievements ADD COLUMN IF NOT EXISTS is_new BOOLEAN DEFAULT false;

-- 更新现有成就数据
UPDATE achievements SET category = 'streak', rarity = 'rare' WHERE condition_type = 'STREAK';
UPDATE achievements SET category = 'mastery', rarity = 'epic' WHERE condition_type = 'MASTERY';
UPDATE achievements SET category = 'time', rarity = 'rare' WHERE condition_type = 'STUDY_TIME';
UPDATE achievements SET category = 'habit', rarity = 'common' WHERE condition_type IN ('EARLY_BIRD', 'NIGHT_OWL');
UPDATE achievements SET category = 'special', rarity = 'legendary' WHERE condition_type = 'PERFECT_REVIEW';

-- 设置首个登录成就
UPDATE achievements SET category = 'special', rarity = 'common' WHERE achievement_id = 'FIRST_LOGIN';
