import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { api } from '@/services/api-client';

interface KnowledgeNode {
  id: string;
  name: string;
  subject: string;
  difficulty: number;
  masteryLevel?: number;
}

export const KnowledgeGraphPage: React.FC = () => {
  const { user } = useAuthStore();
  const [nodes, setNodes] = useState<KnowledgeNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  useEffect(() => {
    fetchKnowledgeNodes();
  }, [selectedSubject]);

  const fetchKnowledgeNodes = async () => {
    try {
      setLoading(true);
      // 这里调用你的后端 API
      const response = await api.get('/knowledge-graph/nodes', {
        params: { subject: selectedSubject !== 'all' ? selectedSubject : undefined }
      });
      setNodes(response.data);
    } catch (error) {
      console.error('Failed to fetch knowledge nodes:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty < 0.3) return 'bg-green-100 text-green-800';
    if (difficulty < 0.6) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getMasteryColor = (mastery?: number) => {
    if (!mastery) return 'bg-gray-200';
    if (mastery >= 0.8) return 'bg-green-500';
    if (mastery >= 0.5) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">知识图谱</h1>
            <div className="flex items-center space-x-4">
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">全部学科</option>
                <option value="math">数学</option>
                <option value="physics">物理</option>
                <option value="chemistry">化学</option>
                <option value="biology">生物</option>
              </select>
              <span className="text-gray-600">欢迎, {user?.username}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nodes.map((node) => (
              <div
                key={node.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{node.name}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(node.difficulty)}`}>
                      难度 {node.difficulty}
                    </span>
                  </div>
                  
                  <div className="mb-4">
                    <span className="text-sm text-gray-600">学科：</span>
                    <span className="text-sm font-medium text-gray-900">{node.subject}</span>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">掌握程度</span>
                      <span className="text-gray-900">{node.masteryLevel ? `${Math.round(node.masteryLevel * 100)}%` : '未学习'}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`${getMasteryColor(node.masteryLevel)} h-2 rounded-full transition-all`}
                        style={{ width: node.masteryLevel ? `${node.masteryLevel * 100}%` : '0%' }}
                      ></div>
                    </div>
                  </div>

                  <button
                    onClick={() => window.location.href = `/learn/${node.id}`}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                  >
                    开始学习
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
