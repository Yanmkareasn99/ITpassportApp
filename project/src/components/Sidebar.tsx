import { BookOpen, Home, Layers, Trophy, BarChart2, MessageCircle, Settings, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navItems = [
  { icon: Home, label: 'ホーム', page: 'home' as Page },
  { icon: Layers, label: '問題演習', page: 'practice-list' as Page },
  { icon: BarChart2, label: '模擬試験', page: 'mock-exam' as Page },
  { icon: Trophy, label: '対戦', page: 'battle' as Page },
  { icon: MessageCircle, label: 'AIチャット', page: 'ai-chat' as Page },
];

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { profile, isAdmin, signOut } = useAuth();

  return (
    <aside className="w-56 h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0 z-20">
      {/* Logo */}
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-gray-100">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <BookOpen className="w-4.5 h-4.5 text-white" style={{ width: 18, height: 18 }} />
        </div>
        <span className="text-xl font-bold text-blue-600 tracking-tight">マナビ</span>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
            {profile?.name?.charAt(0) ?? 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">{profile?.name ?? 'ゲスト'}</p>
            <p className="text-xs text-gray-400 truncate">{profile?.student_id ? `学籍: ${profile.student_id}` : profile?.role === 'teacher' ? '教師' : '学生'}</p>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, page }) => {
          const active = currentPage === page || (page === 'practice-list' && currentPage === 'practice-question');
          return (
            <button
              key={page}
              onClick={() => {
                console.debug('[Nav] Sidebar click:', page);
                onNavigate(page);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
              }`}
            >
              <Icon className={`w-4.5 h-4.5 shrink-0 ${active ? 'text-blue-600' : 'text-gray-400'}`} style={{ width: 18, height: 18 }} />
              {label}
              {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600" />}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 space-y-1 border-t border-gray-100 pt-3">
        {isAdmin && (
          <button
            onClick={() => onNavigate('admin')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
              currentPage === 'admin'
                ? 'bg-amber-50 text-amber-600'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <ShieldCheck style={{ width: 18, height: 18 }} className={currentPage === 'admin' ? 'text-amber-600' : 'text-gray-400'} />
            管理画面
            {currentPage === 'admin' && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-500" />}
          </button>
        )}
        <button
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
            currentPage === 'settings'
              ? 'bg-blue-50 text-blue-600'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
          }`}
        >
          <Settings style={{ width: 18, height: 18 }} className={currentPage === 'settings' ? 'text-blue-600' : 'text-gray-400'} />
          設定
          {currentPage === 'settings' && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600" />}
        </button>
        <button
          onClick={signOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition"
        >
          <LogOut style={{ width: 18, height: 18 }} />
          ログアウト
        </button>
      </div>
    </aside>
  );
}
