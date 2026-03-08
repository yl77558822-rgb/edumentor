import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { api } from '@/services/api-client';

interface Statistics {
  totalStudyTime: number;
  totalSessions: number;
  masteredNodes: number;
  totalNodes: number;
  streakDays: number;
  weeklyActivity: number[];
  subjectProgress: {
    subject: string;
    mastered: number;
    total: number;
  }[];
}

export const StatisticsPage: React.FC = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  useEffect(() => {
    fetchStatistics();
  }, [timeRange]);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      // 这里调用后端 API 获取统计数据
      // 模拟数据
      const mockStats: Statistics = {
        totalStudyTime: 36000, // 10小时
        totalSessions: 45,
        masteredNodes: 23,
        totalNodes: 156,
        streakDays: 7,
        weeklyActivity: [2, 3, 1, 4, 5, 3, 2],
        subjectProgress: [
          { subject: '数学', mastered: 15, total: 50 },
          { subject: '物理', mastered: 8, total: 30 },
          { subject: '化学', mastered: 5, total: 25 },
          { subject: '英语', mastered: 12, total: 40 },
          { subject: '语文', mastered: 10, total: 35 },
        ],
      };
      setStats(mockStats);
    } catch (error) {
      console.error('Failed to fetch statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}小时${minutes}分钟`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">学习统计</h1>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="week">本周</option>
                <option value="month">本月</option>
                <option value="year">本年</option>
              </select>
              <span className="text-gray-600">欢迎, {user?.username}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">总学习时间</h3>
            <p className="text-3xl font-bold text-gray-900">{formatTime(stats?.totalStudyTime || 0)}</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">学习次数</h3>
            <p className="text-3xl font-bold text-gray-900">{stats?.totalSessions}</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">掌握知识点</h3>
            <p className="text-3xl font-bold text-gray-900">
              {stats?.masteredNodes}/{stats?.totalNodes}
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">连续学习</h3>
            <p className="text-3xl font-bold text-gray-900">{stats?.streakDays} 天</p>
          </div>
        </div>

        {/* 本周活跃度图表 */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">本周学习活跃度</h2>
          <div className="h-64 flex items-end justify-between space-x-2">
            {stats?.weeklyActivity.map((value, index) => {
              const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
              const maxValue = Math.max(...(stats?.weeklyActivity || [1]));
              const height = (value / maxValue) * 100;
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-blue-100 rounded-t-lg relative" style={{ height: '160px' }}>
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-blue-600 rounded-t-lg transition-all"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="mt-2 text-sm text-gray-600">{days[index]}</span>
                  <span className="text-xs text-gray-500">{value}次</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 学科进度 */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">学科掌握进度</h2>
          <div className="space-y-4">
            {stats?.subjectProgress.map((subject, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-700">{subject.subject}</span>
                  <span className="text-sm text-gray-600">
                    {subject.mastered}/{subject.total} 知识点
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full transition-all"
                    style={{ width: `${(subject.mastered / subject.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
