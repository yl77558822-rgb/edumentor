import React, { useEffect, useState, useCallback } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { api } from '@/services/api-client';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrophyIcon,
  LockClosedIcon,
  LockOpenIcon,
  ShareIcon,
  XMarkIcon,
  FunnelIcon,
  FireIcon,
  StarIcon,
  ClockIcon,
  SunIcon,
  MoonIcon,
  CheckCircleIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

interface Achievement {
  id: number;
  achievementId: string;
  name: string;
  description: string;
  icon: string;
  conditionType: string;
  conditionTarget: number;
  rewardPoints: number;
  category: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface UserAchievement {
  id: number;
  achievement: Achievement;
  progress: number;
  isUnlocked: boolean;
  unlockedAt: string | null;
  isNew: boolean;
}

interface Notification {
  id: string;
  achievement: Achievement;
  show: boolean;
}

const categories = [
  { id: 'all', name: '全部', icon: TrophyIcon },
  { id: 'streak', name: '连续学习', icon: FireIcon },
  { id: 'mastery', name: '知识掌握', icon: StarIcon },
  { id: 'time', name: '学习时间', icon: ClockIcon },
  { id: 'habit', name: '学习习惯', icon: CheckCircleIcon },
  { id: 'special', name: '特殊成就', icon: SparklesIcon }
];

const rarityColors = {
  common: { bg: 'bg-gray-100', border: 'border-gray-300', text: 'text-gray-600', gradient: 'from-gray-400 to-gray-500' },
  rare: { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-600', gradient: 'from-blue-400 to-blue-600' },
  epic: { bg: 'bg-purple-50', border: 'border-purple-300', text: 'text-purple-600', gradient: 'from-purple-400 to-purple-600' },
  legendary: { bg: 'bg-yellow-50', border: 'border-yellow-400', text: 'text-yellow-600', gradient: 'from-yellow-400 to-orange-500' }
};

const rarityNames = {
  common: '普通',
  rare: '稀有',
  epic: '史诗',
  legendary: '传说'
};

export const AchievementsPage: React.FC = () => {
  const { user } = useAuthStore();
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [userAchievements, setUserAchievements] = useState<UserAchievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [newlyUnlocked, setNewlyUnlocked] = useState<number[]>([]);

  useEffect(() => {
    fetchData();
    // 定期检查新解锁的成就
    const interval = setInterval(checkNewAchievements, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [allAchievements, userAchievementsData] = await Promise.all([
        api.get('/achievements'),
        api.get(`/achievements/user/${user?.id}`)
      ]);
      setAchievements(allAchievements.data || []);
      setUserAchievements(userAchievementsData.data || []);
    } catch (error) {
      console.error('Failed to fetch achievements:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkNewAchievements = async () => {
    try {
      const response = await api.get(`/achievements/user/${user?.id}/new`);
      const newAchievements = response.data || [];
      
      if (newAchievements.length > 0) {
        // 显示通知
        newAchievements.forEach((ua: UserAchievement, index: number) => {
          setTimeout(() => {
            showNotification(ua.achievement);
          }, index * 500);
        });
        
        // 标记为已查看
        await api.post(`/achievements/user/${user?.id}/mark-viewed`);
        
        // 刷新数据
        fetchData();
      }
    } catch (error) {
      // 忽略错误
    }
  };

  const showNotification = (achievement: Achievement) => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, achievement, show: true }]);
    
    // 3秒后自动关闭
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const getFilteredAchievements = () => {
    let filtered = achievements;
    
    // 按分类筛选
    if (activeCategory !== 'all') {
      filtered = filtered.filter(a => a.category === activeCategory);
    }
    
    // 按解锁状态筛选
    if (activeTab !== 'all') {
      const userAchievementIds = new Set(
        userAchievements
          .filter(ua => ua.isUnlocked)
          .map(ua => ua.achievement.id)
      );
      
      if (activeTab === 'unlocked') {
        filtered = filtered.filter(a => userAchievementIds.has(a.id));
      } else {
        filtered = filtered.filter(a => !userAchievementIds.has(a.id));
      }
    }
    
    return filtered;
  };

  const getUserProgress = (achievementId: number) => {
    const ua = userAchievements.find(ua => ua.achievement.id === achievementId);
    return ua?.progress || 0;
  };

  const isUnlocked = (achievementId: number) => {
    return userAchievements.some(ua => ua.achievement.id === achievementId && ua.isUnlocked);
  };

  const getUnlockedDate = (achievementId: number) => {
    const ua = userAchievements.find(ua => ua.achievement.id === achievementId);
    return ua?.unlockedAt;
  };

  const handleShare = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    setShowShareModal(true);
  };

  const shareToSocial = (platform: string) => {
    if (!selectedAchievement) return;
    
    const text = `我在 EduMentor 解锁了「${selectedAchievement.name}」成就！${selectedAchievement.description}`;
    const url = window.location.href;
    
    let shareUrl = '';
    switch (platform) {
      case 'wechat':
        alert('请截图分享到微信朋友圈');
        return;
      case 'weibo':
        shareUrl = `https://service.weibo.com/share/share.php?title=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
        break;
      case 'qq':
        shareUrl = `https://connect.qq.com/widget/shareqq/index.html?title=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
    
    setShowShareModal(false);
  };

  const copyToClipboard = () => {
    if (!selectedAchievement) return;
    
    const text = `我在 EduMentor 解锁了「${selectedAchievement.name}」成就！${selectedAchievement.description}`;
    navigator.clipboard.writeText(text).then(() => {
      alert('已复制到剪贴板');
      setShowShareModal(false);
    });
  };

  const getTotalPoints = () => {
    return userAchievements
      .filter(ua => ua.isUnlocked)
      .reduce((sum, ua) => sum + ua.achievement.rewardPoints, 0);
  };

  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.icon : TrophyIcon;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const filteredAchievements = getFilteredAchievements();
  const unlockedCount = userAchievements.filter(ua => ua.isUnlocked).length;
  const totalPoints = getTotalPoints();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 通知弹窗 */}
      <AnimatePresence>
        {notifications.map(notification => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: -100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.8 }}
            className="fixed top-4 right-4 z-50"
          >
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl shadow-2xl p-6 max-w-sm">
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: 2 }}
                  className="text-4xl"
                >
                  {notification.achievement.icon}
                </motion.div>
                <div>
                  <p className="font-bold text-lg">解锁新成就！</p>
                  <p className="text-white/90">{notification.achievement.name}</p>
                  <p className="text-sm text-white/80">+{notification.achievement.rewardPoints} 经验</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <TrophyIcon className="w-8 h-8 text-yellow-500" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">成就系统</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  已解锁 {unlockedCount}/{achievements.length} 个成就 · {totalPoints} 经验值
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 分类筛选 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <FunnelIcon className="w-5 h-5 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">分类筛选</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                    activeCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 状态标签页 */}
        <div className="bg-white dark:bg-gray-800 rounded-t-xl shadow-sm border-b border-gray-200 dark:border-gray-700 mb-6">
          <nav className="flex">
            {(['all', 'unlocked', 'locked'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-6 py-3 text-sm font-medium transition ${
                  activeTab === tab
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                }`}
              >
                {tab === 'all' ? '全部成就' : tab === 'unlocked' ? '已解锁' : '未解锁'}
              </button>
            ))}
          </nav>
        </div>

        {/* 成就列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredAchievements.map((achievement, index) => {
              const unlocked = isUnlocked(achievement.id);
              const progress = getUserProgress(achievement.id);
              const progressPercent = Math.min(100, (progress / achievement.conditionTarget) * 100);
              const rarity = rarityColors[achievement.rarity || 'common'];
              const isNewlyUnlocked = newlyUnlocked.includes(achievement.id);

              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    scale: isNewlyUnlocked ? [1, 1.05, 1] : 1
                  }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden ${
                    unlocked ? `border-2 ${rarity.border}` : 'border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {/* 稀有度标签 */}
                  <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${rarity.bg} ${rarity.text}`}>
                    {rarityNames[achievement.rarity || 'common']}
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <motion.div
                        animate={unlocked ? {
                          rotate: [0, -10, 10, -10, 10, 0],
                          scale: [1, 1.2, 1]
                        } : {}}
                        transition={{ duration: 0.5 }}
                        className="text-5xl"
                      >
                        {achievement.icon}
                      </motion.div>
                      {unlocked ? (
                        <LockOpenIcon className="w-5 h-5 text-green-500" />
                      ) : (
                        <LockClosedIcon className="w-5 h-5 text-gray-400" />
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {achievement.name}
                    </h3>

                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {achievement.description}
                    </p>

                    {/* 进度条 */}
                    {!unlocked && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600 dark:text-gray-400">进度</span>
                          <span className="text-gray-900 dark:text-white">
                            {progress}/{achievement.conditionTarget}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all duration-500 bg-gradient-to-r ${rarity.gradient}`}
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* 底部信息 */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-1">
                        <StarIcon className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          +{achievement.rewardPoints}
                        </span>
                      </div>

                      {unlocked ? (
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500">
                            {new Date(getUnlockedDate(achievement.id) || '').toLocaleDateString()} 解锁
                          </span>
                          <button
                            onClick={() => handleShare(achievement)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition"
                            title="分享成就"
                          >
                            <ShareIcon className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">未解锁</span>
                      )}
                    </div>
                  </div>

                  {/* 解锁动画遮罩 */}
                  <AnimatePresence>
                    {isNewlyUnlocked && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 pointer-events-none"
                      />
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredAchievements.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏆</div>
            <p className="text-gray-500 dark:text-gray-400">暂无符合条件的成就</p>
          </div>
        )}
      </main>

      {/* 分享弹窗 */}
      {showShareModal && selectedAchievement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md mx-4"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">分享成就</h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{selectedAchievement.icon}</div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{selectedAchievement.name}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{selectedAchievement.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                onClick={() => shareToSocial('wechat')}
                className="flex items-center justify-center space-x-2 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                <span>微信</span>
              </button>
              <button
                onClick={() => shareToSocial('weibo')}
                className="flex items-center justify-center space-x-2 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                <span>微博</span>
              </button>
              <button
                onClick={() => shareToSocial('qq')}
                className="flex items-center justify-center space-x-2 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                <span>QQ</span>
              </button>
              <button
                onClick={() => shareToSocial('twitter')}
                className="flex items-center justify-center space-x-2 py-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition"
              >
                <span>Twitter</span>
              </button>
            </div>

            <button
              onClick={copyToClipboard}
              className="w-full py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            >
              复制分享文本
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};
