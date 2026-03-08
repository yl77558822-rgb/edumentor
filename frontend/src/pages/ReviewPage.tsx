import React, { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { api } from '@/services/api-client';

interface ReviewItem {
  nodeId: string;
  nodeName: string;
  subject: string;
  masteryLevel: number;
  nextReviewAt: string;
}

export const ReviewPage: React.FC = () => {
  const { user } = useAuthStore();
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quality, setQuality] = useState<number | null>(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      // 调用获取复习列表的 API
      const response = await api.get('/study/review/today');
      setReviews(response.data || []);
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuality = async () => {
    if (quality === null) return;

    try {
      await api.post('/study/review/submit', {
        nodeId: reviews[currentIndex].nodeId,
        quality: quality
      });

      if (currentIndex < reviews.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setShowAnswer(false);
        setQuality(null);
      } else {
        // 复习完成
        alert('恭喜！今日复习已完成！');
        window.location.href = '/dashboard';
      }
    } catch (error) {
      console.error('Failed to submit review:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">今日没有复习任务</h2>
          <p className="text-gray-600 mb-8">可以去学习新的知识点！</p>
          <button
            onClick={() => window.location.href = '/knowledge-graph'}
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            前往知识图谱
          </button>
        </div>
      </div>
    );
  }

  const currentReview = reviews[currentIndex];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">今日复习</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">
                进度: {currentIndex + 1}/{reviews.length}
              </span>
              <span className="text-gray-600">欢迎, {user?.username}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">{currentReview.nodeName}</h2>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                {currentReview.subject}
              </span>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">当前掌握程度</span>
                <span className="text-gray-900">{Math.round(currentReview.masteryLevel * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${currentReview.masteryLevel * 100}%` }}
                ></div>
              </div>
            </div>

            {!showAnswer ? (
              <button
                onClick={() => setShowAnswer(true)}
                className="w-full py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition mb-4"
              >
                查看答案
              </button>
            ) : (
              <>
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700">
                    这里是知识点的详细内容...（需要从后端获取）
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">复习质量评分</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[0, 1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        onClick={() => setQuality(value)}
                        className={`p-3 border rounded-md transition ${
                          quality === value
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {value === 0 && '完全忘记'}
                        {value === 1 && '很困难'}
                        {value === 2 && '中等困难'}
                        {value === 3 && '良好'}
                        {value === 4 && '容易'}
                        {value === 5 && '完美'}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleSubmitQuality}
                  disabled={quality === null}
                  className={`w-full py-3 rounded-md transition ${
                    quality !== null
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  提交评分
                </button>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
