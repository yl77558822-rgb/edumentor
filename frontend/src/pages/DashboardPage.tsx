import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { Link } from 'react-router-dom';
import { api } from '@/services/api-client';

export const DashboardPage: React.FC = () => {
  const { user, logout } = useAuthStore();
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    fetchReviewCount();
  }, []);

  const fetchReviewCount = async () => {
    try {
      const response = await api.get('/study/review/today');
      setReviewCount(response.data?.length || 0);
    } catch (error) {
      console.error('Failed to fetch review count:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">EduMentor</h1>
            <div className="flex items-center space-x-6">
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">仪表盘</Link>
              <Link to="/knowledge-graph" className="text-gray-700 hover:text-blue-600">知识图谱</Link>
              <Link to="/review" className="text-gray-700 hover:text-blue-600">复习</Link>
              <Link to="/statistics" className="text-gray-700 hover:text-blue-600">统计</Link>
              <Link to="/achievements" className="text-gray-700 hover:text-blue-600">成就</Link>
              <Link to="/study-plan" className="text-gray-700 hover:text-blue-600">学习计划</Link>
              <Link to="/profile" className="text-gray-700 hover:text-blue-600">个人中心</Link>
              <span className="text-gray-600">欢迎, {user?.username}</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                退出
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 欢迎语 */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">欢迎回来，{user?.username}！</h2>
          <p className="text-gray-600 mt-2">继续你的学习之旅</p>
        </div>

        {/* 功能卡片区域 - 5列布局 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* 今日复习卡片 */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">今日复习</h3>
            <p className="text-4xl font-bold text-blue-600 mb-4">{reviewCount}</p>
            <p className="text-gray-600 mb-4">个知识点待复习</p>
            <Link
              to="/review"
              className="inline-block w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-center transition"
            >
              开始复习
            </Link>
          </div>

          {/* 知识图谱卡片 */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">知识图谱</h3>
            <p className="text-gray-600 mb-4">探索知识点之间的关联</p>
            <Link
              to="/knowledge-graph"
              className="inline-block w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-center transition"
            >
              前往探索
            </Link>
          </div>

          {/* 学习统计卡片 */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">学习统计</h3>
            <p className="text-gray-600 mb-4">查看学习进度和成就</p>
            <Link
              to="/statistics"
              className="inline-block w-full px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 text-center transition"
            >
              查看统计
            </Link>
          </div>

          {/* 成就系统卡片 */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">成就系统</h3>
            <p className="text-gray-600 mb-4">查看已解锁的成就</p>
            <Link
              to="/achievements"
              className="inline-block w-full px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 text-center transition"
            >
              查看成就
            </Link>
          </div>

          {/* 学习计划卡片 - 新添加的 */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">学习计划</h3>
            <p className="text-gray-600 mb-4">制定学习计划，跟踪每日进度</p>
            <Link
              to="/study-plan"
              className="inline-block w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-center transition"
            >
              查看计划
            </Link>
          </div>
        </div>

        {/* 最近活动 - 可选 */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">最近活动</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b">
              <div>
                <p className="font-medium">学习了「一元二次方程」</p>
                <p className="text-sm text-gray-500">2小时前</p>
              </div>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">掌握度 85%</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <div>
                <p className="font-medium">复习了「平方根」</p>
                <p className="text-sm text-gray-500">昨天</p>
              </div>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">掌握度 60%</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium">完成了「因式分解」练习</p>
                <p className="text-sm text-gray-500">3天前</p>
              </div>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">掌握度 92%</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
