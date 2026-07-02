import { Bell, Search } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'おはようございます';
  if (h < 17) return 'こんにちは';
  return 'こんばんは';
}

export default function Header({ title, subtitle }: HeaderProps) {
  const { profile } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-10">
      <div>
        {subtitle ? (
          <>
            <p className="text-xs text-gray-400">{subtitle}</p>
            <h1 className="text-lg font-bold text-gray-800 leading-tight">{title}</h1>
          </>
        ) : (
          <h1 className="text-lg font-bold text-gray-800">{title}</h1>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" style={{ width: 15, height: 15 }} />
          <input
            type="text"
            placeholder="検索..."
            className="pl-8 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition w-48"
          />
        </div>
        <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition">
          <Bell style={{ width: 18, height: 18 }} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2.5 pl-2 border-l border-gray-100">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
            {profile?.name?.charAt(0) ?? 'U'}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-gray-700 leading-tight">{profile?.name ?? 'ゲスト'} さん</p>
            <p className="text-[10px] text-gray-400">{greeting()}！</p>
          </div>
        </div>
      </div>
    </header>
  );
}
