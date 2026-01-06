
import React, { useState, useEffect, useCallback } from 'react';
import { GeminiService } from './services/geminiService';
import { SearchResult, LeadHistory } from './types';

// Components
const SidebarItem: React.FC<{ icon: string; label: string; active?: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      active ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
    }`}
  >
    <span className="text-xl">{icon}</span>
    <span className="font-medium">{label}</span>
  </button>
);

const App: React.FC = () => {
  const [region, setRegion] = useState('Global');
  const [isLoading, setIsLoading] = useState(false);
  const [currentResult, setCurrentResult] = useState<SearchResult | null>(null);
  const [history, setHistory] = useState<LeadHistory[]>([]);
  const [activeTab, setActiveTab] = useState('search');

  const gemini = new GeminiService();

  const handleSearch = async () => {
    if (!region.trim()) return;
    setIsLoading(true);
    try {
      const result = await gemini.findGazeboCommunities(region);
      setCurrentResult(result);
      const newLead: LeadHistory = {
        id: Math.random().toString(36).substr(2, 9),
        keyword: region,
        results: result
      };
      setHistory(prev => [newLead, ...prev]);
      setActiveTab('results');
    } catch (error) {
      alert("Search failed. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const presetRegions = [
    { name: 'Middle East (Dubai/Saudi)', lang: 'Arabic/English' },
    { name: 'North America (USA/Canada)', lang: 'English' },
    { name: 'Europe (Germany/UK/France)', lang: 'English/German/French' },
    { name: 'Southeast Asia (Thailand/Vietnam)', lang: 'English/Local' },
    { name: 'Australia & NZ', lang: 'English' }
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-6 flex-shrink-0">
        <div className="flex items-center space-x-2 mb-8">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white text-2xl">
            🛖
          </div>
          <h1 className="text-xl font-bold tracking-tight">GazeboConnect</h1>
        </div>
        
        <nav className="space-y-2">
          <SidebarItem icon="🔍" label="发现社群" active={activeTab === 'search'} onClick={() => setActiveTab('search')} />
          <SidebarItem icon="📊" label="搜索结果" active={activeTab === 'results'} onClick={() => setActiveTab('results')} />
          <SidebarItem icon="📜" label="历史记录" active={activeTab === 'history'} onClick={() => setActiveTab('history')} />
        </nav>

        <div className="mt-auto pt-8 border-t border-slate-100 mt-8">
          <div className="bg-emerald-50 p-4 rounded-xl">
            <h3 className="text-sm font-semibold text-emerald-800 mb-1">工厂专属助手</h3>
            <p className="text-xs text-emerald-600">利用 AI 搜索全球凉亭贸易线索与 WhatsApp 资源。</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          
          {activeTab === 'search' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <header className="text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-slate-900">寻找全球凉亭商机</h2>
                <p className="text-slate-500 mt-2 text-lg">输入目标区域或市场，我们将为您检索相关的行业社群与社媒资源。</p>
              </header>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <label className="block text-sm font-medium text-slate-700 mb-2">输入目标国家或区域</label>
                <div className="flex flex-col md:flex-row gap-4">
                  <input 
                    type="text" 
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    placeholder="例如: 美国德克萨斯州, 中东, 欧洲户外用品..."
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  />
                  <button 
                    onClick={handleSearch}
                    disabled={isLoading}
                    className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center min-w-[140px]"
                  >
                    {isLoading ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        搜索中...
                      </span>
                    ) : '开始搜索'}
                  </button>
                </div>

                <div className="mt-6">
                  <p className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">常用目标市场</p>
                  <div className="flex flex-wrap gap-2">
                    {presetRegions.map((p) => (
                      <button 
                        key={p.name}
                        onClick={() => { setRegion(p.name); handleSearch(); }}
                        className="px-4 py-2 bg-slate-100 hover:bg-emerald-100 hover:text-emerald-700 rounded-full text-sm font-medium transition-colors text-slate-600"
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="text-emerald-600 mb-4 text-3xl font-bold">01</div>
                  <h4 className="font-bold mb-2">精准检索</h4>
                  <p className="text-sm text-slate-500">定位全球园林、景观设计师及户外家具批发商聚集的社群。</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="text-emerald-600 mb-4 text-3xl font-bold">02</div>
                  <h4 className="font-bold mb-2">获取链接</h4>
                  <p className="text-sm text-slate-500">通过 Google 实时搜索获取最新的 Facebook 群组及行业论坛邀请入口。</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="text-emerald-600 mb-4 text-3xl font-bold">03</div>
                  <h4 className="font-bold mb-2">避坑指南</h4>
                  <p className="text-sm text-slate-500">AI 自动生成针对不同国家市场的营销礼仪与合规建议。</p>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'results' && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">搜索结果: {currentResult ? region : '请先搜索'}</h2>
                <button 
                  onClick={() => setActiveTab('search')}
                  className="text-emerald-600 font-semibold hover:underline"
                >
                  返回重新搜索
                </button>
              </div>

              {currentResult ? (
                <div className="space-y-6">
                  <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
                    <div className="prose prose-slate max-w-none">
                      <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-lg">
                        {currentResult.text}
                      </div>
                    </div>
                  </div>

                  {currentResult.sources.length > 0 && (
                    <div className="bg-white p-6 rounded-3xl border border-slate-100">
                      <h3 className="text-lg font-bold mb-4 flex items-center">
                        <span className="mr-2">🔗</span> 参考资源与社群入口
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentResult.sources.map((source, idx) => (
                          <a 
                            key={idx}
                            href={source.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-4 border border-slate-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
                          >
                            <div className="font-bold text-slate-900 group-hover:text-emerald-700 line-clamp-1">{source.title}</div>
                            <div className="text-xs text-slate-400 mt-1 truncate">{source.uri}</div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white p-20 text-center rounded-3xl border border-dashed border-slate-300">
                  <div className="text-6xl mb-4">🔦</div>
                  <p className="text-slate-500">尚未进行搜索，请在首页输入目标区域。</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">搜索历史记录</h2>
              {history.length > 0 ? (
                <div className="space-y-4">
                  {history.map((item) => (
                    <div 
                      key={item.id} 
                      className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => {
                        setCurrentResult(item.results);
                        setRegion(item.keyword);
                        setActiveTab('results');
                      }}
                    >
                      <div>
                        <div className="font-bold text-lg text-slate-900">{item.keyword}</div>
                        <div className="text-sm text-slate-400 mt-1">
                          {new Date(item.results.timestamp).toLocaleString()} • {item.results.sources.length} 个资源
                        </div>
                      </div>
                      <div className="text-emerald-600 font-bold">查看详情 →</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-12 text-center rounded-2xl border border-slate-100">
                  <p className="text-slate-400">暂无历史记录。</p>
                </div>
              )}
            </div>
          )}

        </div>
      </main>
      
      {/* Sticky Quick Contact for Desktop */}
      <div className="hidden lg:block fixed bottom-8 right-8">
        <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl max-w-[200px]">
          <p className="text-xs text-slate-400 font-bold uppercase mb-2">💡 操作提示</p>
          <p className="text-xs leading-relaxed">
            找到 WhatsApp 群组后，建议先观察群规。发送精美的凉亭目录(PDF)前，先建立信任。
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
