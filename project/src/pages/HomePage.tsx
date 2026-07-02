import { useState, useEffect } from 'react';
import { ChevronRight, ArrowRight, ChevronLeft, Target, Layers, BarChart2, Trophy, MessageCircle, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Page, PracticeSession, ExamSession } from '../types';

interface HomePageProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

function CalendarWidget({ daysLeft }: { daysLeft: number }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(firstDay).fill(null);
  for (let i = 1; i <= daysInMonth; i++) cells.push(i);

  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];
  const isToday = (d: number | null) =>
    d !== null &&
    today.getFullYear() === year &&
    today.getMonth() === month &&
    today.getDate() === d;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      {/* Countdown */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-gray-500">試験まで</p>
          <p className="text-3xl font-bold text-blue-600">
            あと<span className="text-4xl">{daysLeft}</span>日
          </p>
        </div>
        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
          <Target className="w-6 h-6 text-blue-500" />
        </div>
      </div>

      {/* Calendar nav */}
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => setViewDate(new Date(year, month - 1, 1))} className="p-1 hover:bg-gray-100 rounded-lg transition">
          <ChevronLeft className="w-4 h-4 text-gray-500" />
        </button>
        <span className="text-sm font-semibold text-gray-700">{year}年{month + 1}月</span>
        <button onClick={() => setViewDate(new Date(year, month + 1, 1))} className="p-1 hover:bg-gray-100 rounded-lg transition">
          <ChevronRight className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {weekDays.map(d => (
          <div key={d} className={`text-center text-[10px] font-semibold py-1 ${d === '日' ? 'text-red-400' : d === '土' ? 'text-blue-400' : 'text-gray-400'}`}>
            {d}
          </div>
        ))}
        {cells.map((d, i) => (
          <div
            key={i}
            className={`aspect-square flex items-center justify-center text-xs rounded-lg transition ${
              d === null
                ? ''
                : isToday(d)
                ? 'bg-blue-600 text-white font-bold'
                : 'hover:bg-gray-50 text-gray-600 cursor-pointer'
            }`}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}

function StatsCard({ sessions, examSessions }: { sessions: PracticeSession[]; examSessions: ExamSession[] }) {
  const totalPractice = sessions.length;
  const totalCorrect = sessions.reduce((a, s) => a + s.correct_answers, 0);
  const totalQuestions = sessions.reduce((a, s) => a + s.total_questions, 0);
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const examCount = examSessions.length;
  const avgExamScore = examSessions.length > 0
    ? Math.round(examSessions.reduce((a, s) => a + (s.total_questions > 0 ? (s.correct_answers / s.total_questions) * 100 : 0), 0) / examSessions.length)
    : 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-blue-500" />
        学習統計
      </h3>
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">{totalPractice}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">演習回数</p>
        </div>
        <div className="text-center border-x border-gray-100">
          <p className="text-2xl font-bold text-emerald-500">{accuracy}%</p>
          <p className="text-[10px] text-gray-400 mt-0.5">正答率</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-amber-500">{examCount > 0 ? `${avgExamScore}%` : '—'}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">模試平均</p>
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    page: 'practice-list' as Page,
    icon: Layers,
    color: 'blue',
    title: '問題演習',
    description: '分野別の問題を繰り返し練習して、着実に実力をアップしましょう。',
    cta: '問題を解く',
    bgClass: 'from-blue-50 to-blue-100/50',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    ctaClass: 'bg-blue-600 hover:bg-blue-700',
    badgeClass: 'bg-blue-100 text-blue-600',
  },
  {
    page: 'mock-exam' as Page,
    icon: BarChart2,
    color: 'emerald',
    title: '模擬試験',
    description: '本番と同じ形式で時間を計りながら実力を確認しましょう。',
    cta: '模擬試験を受ける',
    bgClass: 'from-emerald-50 to-emerald-100/50',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    ctaClass: 'bg-emerald-600 hover:bg-emerald-700',
    badgeClass: 'bg-emerald-100 text-emerald-600',
  },
  {
    page: 'battle' as Page,
    icon: Trophy,
    color: 'amber',
    title: '対戦',
    description: '他の学生と問題を解き合い、ライバルと切磋琢磨しましょう！',
    cta: 'バトル開始',
    bgClass: 'from-amber-50 to-amber-100/50',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    ctaClass: 'bg-amber-500 hover:bg-amber-600',
    badgeClass: 'bg-amber-100 text-amber-600',
  },
  {
    page: 'ai-chat' as Page,
    icon: MessageCircle,
    color: 'violet',
    title: 'AIチャット',
    description: 'わからない問題や学習計画をAIに相談して、その場で答えを整理できます。',
    cta: '相談する',
    bgClass: 'from-violet-50 to-fuchsia-100/50',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    ctaClass: 'bg-violet-600 hover:bg-violet-700',
    badgeClass: 'bg-violet-100 text-violet-600',
  },
];

export default function HomePage({ currentPage, onNavigate }: HomePageProps) {
  const { profile } = useAuth();
  const [practiceSessions, setPracticeSessions] = useState<PracticeSession[]>([]);
  const [examSessions, setExamSessions] = useState<ExamSession[]>([]);
  const [daysLeft, setDaysLeft] = useState(92);

  useEffect(() => {
    async function load() {
      const [{ data: ps }, { data: es }] = await Promise.all([
        supabase.from('practice_sessions').select('*').order('created_at', { ascending: false }).limit(20),
        supabase.from('exam_sessions').select('*').order('created_at', { ascending: false }).limit(10),
      ]);
      if (ps) setPracticeSessions(ps);
      if (es) setExamSessions(es);

      const { data: target } = await supabase.from('exam_targets').select('target_date').maybeSingle();
      if (target?.target_date) {
        const diff = Math.ceil((new Date(target.target_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        setDaysLeft(Math.max(0, diff));
      }
    }
    load();
  }, []);

  const recentSessions = practiceSessions.slice(0, 3);

  return (
    <Layout currentPage={currentPage} onNavigate={onNavigate} title={`${profile?.name ?? 'ゲスト'} さん、おはようございます！`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-6">
          {/* Main content */}
          <div className="flex-1 space-y-5">
            {/* Feature cards */}
            {features.map(({ page, icon: Icon, title, description, cta, bgClass, iconBg, iconColor, ctaClass }) => (
              <div
                key={page}
                className={`bg-gradient-to-r ${bgClass} rounded-2xl border border-gray-100 p-6 flex items-center justify-between group cursor-pointer hover:shadow-md transition-all`}
                onClick={() => {
                  console.debug('[Nav] Feature card click:', page);
                  onNavigate(page);
                }}
              >
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 ${iconBg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-7 h-7 ${iconColor}`} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{title}</h2>
                    <p className="text-sm text-gray-500 mt-0.5 max-w-md">{description}</p>
                  </div>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); console.debug('[Nav] Feature CTA click:', page); onNavigate(page); }}
                  className={`${ctaClass} text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-2 shrink-0`}
                >
                  {cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}

            {/* Recent activity */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                最近の学習履歴
              </h3>
              {recentSessions.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Layers className="w-6 h-6 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-400">まだ学習履歴がありません</p>
                  <button onClick={() => onNavigate('practice-list')} className="mt-3 text-blue-600 text-xs font-medium hover:underline">
                    問題演習を始める →
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentSessions.map(s => {
                    const pct = s.total_questions > 0 ? Math.round((s.correct_answers / s.total_questions) * 100) : 0;
                    return (
                      <div key={s.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                        <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-700">
                            問題演習 — {s.total_questions}問
                          </p>
                          <p className="text-xs text-gray-400">
                            {new Date(s.created_at).toLocaleDateString('ja-JP')}
                          </p>
                        </div>
                        <span className={`text-sm font-bold ${pct >= 70 ? 'text-emerald-600' : pct >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                          {pct}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right column */}
          <div className="w-72 space-y-5 shrink-0">
            <CalendarWidget daysLeft={daysLeft} />
            <StatsCard sessions={practiceSessions} examSessions={examSessions} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
