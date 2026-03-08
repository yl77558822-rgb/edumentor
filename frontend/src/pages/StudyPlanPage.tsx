import React, { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { api } from '@/services/api-client';
import { motion } from 'framer-motion';
import {
  ChartBarIcon,
  CalendarIcon,
  CheckCircleIcon,
  PencilIcon,
  PlusIcon,
  TrophyIcon,
  ClockIcon,
  BookOpenIcon,
  FireIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

interface StudyPlan {
  id: number;
  planName: string;
  description: string;
  startDate: string;
  endDate: string;
  dailyGoalMinutes: number;
  weeklyGoalSessions: number;
  targetSubjects: string[];
  isActive: boolean;
  isCompleted: boolean;
  totalDays: number;
  completedDays: number;
  progressPercentage: number;
}

interface DailyProgress {
  date: string;
  goalMinutes: number;
  actualMinutes: number;
  goalSessions: number;
  actualSessions: number;
  isGoalMet: boolean;
  dayOfWeek: number;
}

interface MonthlyStats {
  totalMinutes: number;
  totalSessions: number;
  completedDays: number;
  streakDays: number;
}

export const StudyPlanPage: React.FC = () => {
  const { user } = useAuthStore();
  const [currentPlan, setCurrentPlan] = useState<StudyPlan | null>(null);
  const [weeklyProgress, setWeeklyProgress] = useState<DailyProgress[]>([]);
  const [monthlyStats, setMonthlyStats] = useState<MonthlyStats>({
    totalMinutes: 0,
    totalSessions: 0,
    completedDays: 0,
    streakDays: 0
  });
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [formData, setFormData] = useState({
    planName: '',
    description: '',
    endDate: '',
    dailyGoalMinutes: 30,
    weeklyGoalSessions: 5,
    targetSubjects: [] as string[]
  });
  const [checkInData, setCheckInData] = useState({
    minutes: 30,
    sessions: 1
  });

  const subjects = [
    { id: 'math', name: '数学', color: 'bg-blue-100 text-blue-700' },
    { id: 'physics', name: '物理', color: 'bg-purple-100 text-purple-700' },
    { id: 'chemistry', name: '化学', color: 'bg-green-100 text-green-700' },
    { id: 'biology', name: '生物', color: 'bg-pink-100 text-pink-700' },
    { id: 'english', name: '英语', color: 'bg-yellow-100 text-yellow-700' },
    { id: 'chinese', name: '语文', color: 'bg-red-100 text-red-700' },
    { id: 'history', name: '历史', color: 'bg-orange-100 text-orange-700' },
    { id: 'geography', name: '地理', color: 'bg-teal-100 text-teal-700' }
  ];

  useEffect(() => {
    fetchCurrentPlan();
  }, []);

  useEffect(() => {
    if (currentPlan) {
      calculateMonthlyStats();
    }
  }, [currentPlan, weeklyProgress]);

  const fetchCurrentPlan = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/plans/user/${user?.id}/current`);
      if (response.data) {
        setCurrentPlan(response.data);
        fetchWeeklyProgress(response.data.id);
        setFormData({
          planName: response.data.planName,
          description: response.data.description || '',
          endDate: response.data.endDate,
          dailyGoalMinutes: response.data.dailyGoalMinutes,
          weeklyGoalSessions: response.data.weeklyGoalSessions,
          targetSubjects: response.data.targetSubjects || []
        });
      }
    } catch (error) {
      console.error('Failed to fetch current plan:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeeklyProgress = async (planId: number) => {
    try {
      const response = await api.get(`/plans/${planId}/weekly`);
      setWeeklyProgress(response.data || []);
    } catch (error) {
      console.error('Failed to fetch weekly progress:', error);
    }
  };

  const calculateMonthlyStats = () => {
    if (!weeklyProgress.length) return;
    const totalMinutes = weeklyProgress.reduce((sum, day) => sum + day.actualMinutes, 0);
    const totalSessions = weeklyProgress.reduce((sum, day) => sum + day.actualSessions, 0);
    const completedDays = weeklyProgress.filter(day => day.isGoalMet).length;
    let streak = 0;
    for (let i = weeklyProgress.length - 1; i >= 0; i--) {
      if (weeklyProgress[i].isGoalMet) streak++;
      else break;
    }
    setMonthlyStats({ totalMinutes, totalSessions, completedDays, streakDays: streak });
  };

  const handleCreatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post(`/plans/user/${user?.id}`, {
        ...formData,
        startDate: new Date().toISOString().split('T')[0]
      });
      setCurrentPlan(response.data);
      setShowCreateForm(false);
      fetchWeeklyProgress(response.data.id);
    } catch (error) {
      alert('创建计划失败，请检查是否已有进行中的计划');
    }
  };

  const handleUpdatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPlan) return;
    try {
      const response = await api.put(`/plans/${currentPlan.id}`, formData);
      setCurrentPlan(response.data);
      setShowEditForm(false);
    } catch (error) {
      alert('更新计划失败');
    }
  };

  const handleCompletePlan = async () => {
    if (!currentPlan) return;
    if (!confirm('确定要完成这个学习计划吗？')) return;
    try {
      await api.post(`/plans/${currentPlan.id}/complete`);
      setCurrentPlan(null);
      setWeeklyProgress([]);
    } catch (error) {
      alert('完成计划失败');
    }
  };

  const handleCheckIn = async () => {
    if (!currentPlan || !selectedDate) return;
    try {
      await api.post(`/plans/${currentPlan.id}/progress?date=${selectedDate}&minutes=${checkInData.minutes}&sessions=${checkInData.sessions}`);
      setShowCheckInModal(false);
      fetchWeeklyProgress(currentPlan.id);
      setCheckInData({ minutes: 30, sessions: 1 });
    } catch (error) {
      alert('打卡失败');
    }
  };

  const formatMinutes = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}小时${mins}分钟` : `${mins}分钟`;
  };

  const getWeekDays = () => ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay() || 7;
    const days = [];
    for (let i = 1; i < startingDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return days;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return currentMonth.getMonth() === today.getMonth() &&
           currentMonth.getFullYear() === today.getFullYear() &&
           day === today.getDate();
  };

  const hasProgress = (day: number) => {
    if (!weeklyProgress.length) return false;
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return weeklyProgress.some(p => p.date === dateStr && p.actualMinutes > 0);
  };

  const isGoalMet = (day: number) => {
    if (!weeklyProgress.length) return false;
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return weeklyProgress.some(p => p.date === dateStr && p.isGoalMet);
  };

  const openCheckInModal = (day?: number) => {
    const date = day
      ? `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      : new Date().toISOString().split('T')[0];
    setSelectedDate(date);
    setShowCheckInModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <CalendarIcon className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">学习计划</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {currentPlan ? currentPlan.planName : '制定计划，让学习更有目标'}
                </p>
              </div>
            </div>
            <div className="flex space-x-3">
              {currentPlan && (
                <>
                  <button onClick={() => openCheckInModal()} className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    <CheckCircleIcon className="w-5 h-5" />
                    <span>今日打卡</span>
                  </button>
                  <button onClick={() => setShowEditForm(true)} className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                    <PencilIcon className="w-5 h-5" />
                    <span>编辑</span>
                  </button>
                </>
              )}
              {!currentPlan && !showCreateForm && (
                <button onClick={() => setShowCreateForm(true)} className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <PlusIcon className="w-5 h-5" />
                  <span>创建计划</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showCreateForm ? (
          <PlanForm formData={formData} setFormData={setFormData} subjects={subjects} onSubmit={handleCreatePlan} onCancel={() => setShowCreateForm(false)} title="创建学习计划" />
        ) : showEditForm && currentPlan ? (
          <PlanForm formData={formData} setFormData={setFormData} subjects={subjects} onSubmit={handleUpdatePlan} onCancel={() => setShowEditForm(false)} title="编辑学习计划" />
        ) : currentPlan ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard icon={<ClockIcon className="w-6 h-6" />} title="本周学习" value={formatMinutes(monthlyStats.totalMinutes)} color="blue" />
              <StatCard icon={<BookOpenIcon className="w-6 h-6" />} title="学习次数" value={`${monthlyStats.totalSessions}次`} color="green" />
              <StatCard icon={<CheckCircleIcon className="w-6 h-6" />} title="达标天数" value={`${monthlyStats.completedDays}天`} color="purple" />
              <StatCard icon={<FireIcon className="w-6 h-6" />} title="连续打卡" value={`${monthlyStats.streakDays}天`} color="orange" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">计划详情</h2>
                  <button onClick={handleCompletePlan} className="text-sm text-green-600 hover:text-green-700">完成计划</button>
                </div>
                <div className="space-y-4">
                  <div><p className="text-sm text-gray-500">计划名称</p><p className="text-base font-medium">{currentPlan.planName}</p></div>
                  {currentPlan.description && <div><p className="text-sm text-gray-500">描述</p><p className="text-base">{currentPlan.description}</p></div>}
                  <div className="grid grid-cols-2 gap-4">
                    <div><p className="text-sm text-gray-500">开始日期</p><p className="text-base">{currentPlan.startDate}</p></div>
                    <div><p className="text-sm text-gray-500">结束日期</p><p className="text-base">{currentPlan.endDate}</p></div>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">总体进度</span>
                      <span className="font-medium">{Math.round(currentPlan.progressPercentage || 0)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full" style={{ width: `${currentPlan.progressPercentage || 0}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold mb-6">本周进度</h2>
                {weeklyProgress.length > 0 ? (
                  <div className="space-y-4">
                    {weeklyProgress.map((day, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-14 text-sm font-medium text-gray-600">{getWeekDays()[index]}</div>
                        <div className="w-20 text-xs text-gray-500">{day.date.slice(5)}</div>
                        <div className="flex-1 mx-4">
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className={`h-2.5 rounded-full ${day.isGoalMet ? 'bg-green-500' : day.actualMinutes > 0 ? 'bg-yellow-400' : 'bg-gray-300'}`} style={{ width: `${Math.min(100, (day.actualMinutes / day.goalMinutes) * 100)}%` }} />
                          </div>
                        </div>
                        <div className="w-20 text-right text-sm">{day.isGoalMet ? '✓ 达标' : day.actualMinutes > 0 ? '进行中' : '-'}</div>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-center py-8 text-gray-500">暂无本周数据</p>}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold">打卡日历</h2>
                <div className="flex items-center space-x-2">
                  <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}><ChevronLeftIcon className="w-5 h-5" /></button>
                  <span>{currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月</span>
                  <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}><ChevronRightIcon className="w-5 h-5" /></button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {['一','二','三','四','五','六','日'].map(d => <div key={d} className="text-center text-sm font-medium text-gray-500 py-2">周{d}</div>)}
                {getDaysInMonth().map((day, idx) => (
                  <div key={idx} className="aspect-square">
                    {day ? (
                      <button onClick={() => openCheckInModal(day)} className={`w-full h-full rounded-lg flex items-center justify-center ${isToday(day) ? 'ring-2 ring-blue-500 bg-blue-50' : isGoalMet(day) ? 'bg-green-100' : hasProgress(day) ? 'bg-yellow-100' : 'bg-gray-50'}`}>
                        <span className={isToday(day) ? 'text-blue-600 font-medium' : 'text-gray-700'}>{day}</span>
                      </button>
                    ) : <div className="w-full h-full" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h2 className="text-2xl font-bold mb-2">还没有学习计划</h2>
            <p className="text-gray-600 mb-6">创建学习计划，让学习更有目标</p>
            <button onClick={() => setShowCreateForm(true)} className="px-6 py-3 bg-blue-600 text-white rounded-lg">立即创建</button>
          </div>
        )}
      </main>

      {showCheckInModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">学习打卡</h3>
            <p className="text-gray-600 mb-6">日期: {selectedDate}</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">学习时长（分钟）</label>
                <input type="number" min="1" max="480" value={checkInData.minutes} onChange={(e) => setCheckInData({ ...checkInData, minutes: parseInt(e.target.value) || 0 })} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">学习次数</label>
                <input type="number" min="1" max="10" value={checkInData.sessions} onChange={(e) => setCheckInData({ ...checkInData, sessions: parseInt(e.target.value) || 1 })} className="w-full px-4 py-2 border rounded-lg" />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button onClick={handleCheckIn} className="flex-1 py-2 bg-blue-600 text-white rounded-lg">确认打卡</button>
              <button onClick={() => setShowCheckInModal(false)} className="flex-1 py-2 bg-gray-200 rounded-lg">取消</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ icon, title, value, color }: any) => {
  const colors: any = { blue: 'bg-blue-50 text-blue-600', green: 'bg-green-50 text-green-600', purple: 'bg-purple-50 text-purple-600', orange: 'bg-orange-50 text-orange-600' };
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-lg ${colors[color]}`}>{icon}</div>
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </div>
    </div>
  );
};

const PlanForm = ({ formData, setFormData, subjects, onSubmit, onCancel, title }: any) => {
  const toggleSubject = (id: string) => {
    setFormData((prev: any) => ({
      ...prev,
      targetSubjects: prev.targetSubjects.includes(id) ? prev.targetSubjects.filter((s: string) => s !== id) : [...prev.targetSubjects, id]
    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-6">{title}</h2>
      <form onSubmit={onSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">计划名称</label>
          <input type="text" required value={formData.planName} onChange={(e) => setFormData({ ...formData, planName: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="例如：中考冲刺计划" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">计划描述</label>
          <textarea rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="简单描述你的学习目标..." />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">结束日期</label>
          <input type="date" required value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">每日目标（分钟）</label>
            <input type="number" min="15" max="480" value={formData.dailyGoalMinutes} onChange={(e) => setFormData({ ...formData, dailyGoalMinutes: parseInt(e.target.value) })} className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">每周次数</label>
            <input type="number" min="1" max="21" value={formData.weeklyGoalSessions} onChange={(e) => setFormData({ ...formData, weeklyGoalSessions: parseInt(e.target.value) })} className="w-full px-4 py-2 border rounded-lg" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">目标学科</label>
          <div className="grid grid-cols-4 gap-3">
            {subjects.map((s: any) => (
              <label key={s.id} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" checked={formData.targetSubjects.includes(s.id)} onChange={() => toggleSubject(s.id)} className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm">{s.name}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="flex space-x-3">
          <button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded-lg">保存</button>
          <button type="button" onClick={onCancel} className="flex-1 py-2 bg-gray-200 rounded-lg">取消</button>
        </div>
      </form>
    </div>
  );
};
