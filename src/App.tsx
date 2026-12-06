import { Suspense, lazy, useEffect } from 'react';
import { trackView } from './services/analytics';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Toasts } from './components/Toasts';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Dashboard } from './pages/Dashboard';
import { Practice } from './pages/Practice';
import { Leaderboard } from './pages/Leaderboard';
import { Profile } from './pages/Profile';
import { ProgressPage } from './pages/ProgressPage';
import { Settings } from './pages/Settings';
import { Onboarding } from './pages/Onboarding';
import { NotFound } from './pages/NotFound';
import { Account } from './pages/Account';
// Placement ships with onboarding anyway, so it is not split out.
import { Placement } from './pages/Placement';
import { actions, useProgress } from './state/store';
import { useMediaQuery } from './utils/hooks';
import { startLiveSync } from './services/liveSync';
import { startProgressSync } from './services/progressSync';

// Heavier screens load on demand.
const LessonPage = lazy(() => import('./pages/LessonPage').then((m) => ({ default: m.LessonPage })));
const PracticeSession = lazy(() => import('./pages/PracticeSession').then((m) => ({ default: m.PracticeSession })));
const UnitSessionPage = lazy(() => import('./pages/UnitSessionPage').then((m) => ({ default: m.UnitSessionPage })));
const Guidebook = lazy(() => import('./pages/Guidebook').then((m) => ({ default: m.Guidebook })));
const UserProfile = lazy(() => import('./pages/UserProfile').then((m) => ({ default: m.UserProfile })));
const GroupChat = lazy(() => import('./pages/GroupChat').then((m) => ({ default: m.GroupChat })));
const GroupJoin = lazy(() => import('./pages/GroupJoin').then((m) => ({ default: m.GroupJoin })));
const Lab = lazy(() => import('./pages/Lab').then((m) => ({ default: m.Lab })));
const Workspace = lazy(() => import('./lab/Workspace').then((m) => ({ default: m.Workspace })));
const Formulas = lazy(() => import('./pages/Formulas').then((m) => ({ default: m.Formulas })));
const FormulaDetail = lazy(() => import('./pages/Formulas').then((m) => ({ default: m.FormulaDetail })));
const Solver = lazy(() => import('./pages/Solver').then((m) => ({ default: m.Solver })));
const Tutor = lazy(() => import('./pages/Tutor').then((m) => ({ default: m.Tutor })));
const Plans = lazy(() => import('./pages/Plans').then((m) => ({ default: m.Plans })));
const LeaderboardCertificatePage = lazy(() => import('./pages/LeaderboardCertificates').then((m) => ({ default: m.LeaderboardCertificatePage })));
const Projects = lazy(() => import('./pages/Projects').then((m) => ({ default: m.Projects })));
const ProjectPage = lazy(() => import('./pages/Projects').then((m) => ({ default: m.ProjectPage })));
const ChallengePage = lazy(() => import('./pages/ChallengePage').then((m) => ({ default: m.ChallengePage })));
const Battle = lazy(() => import('./pages/Battle').then((m) => ({ default: m.Battle })));
const Achievements = lazy(() => import('./pages/Achievements').then((m) => ({ default: m.Achievements })));
const CertificatePage = lazy(() => import('./pages/Achievements').then((m) => ({ default: m.CertificatePage })));
const Friends = lazy(() => import('./pages/Friends').then((m) => ({ default: m.Friends })));
const InviteRoute = lazy(() => import('./pages/Friends').then((m) => ({ default: () => <m.InvitePage token={useParams().token ?? ''} /> })));
const Chat = lazy(() => import('./pages/Chat').then((m) => ({ default: m.Chat })));
const BattleRoom = lazy(() => import('./pages/BattleRoom').then((m) => ({ default: m.BattleRoom })));
const Meet = lazy(() => import('./pages/Meet').then((m) => ({ default: m.Meet })));
const OlympiadHome = lazy(() => import('./pages/Olympiad').then((m) => ({ default: m.OlympiadHome })));
const IphoPaperPage = lazy(() => import('./pages/Ipho').then((m) => ({ default: m.IphoPaperPage })));
const OlympiadProblem = lazy(() => import('./pages/Olympiad').then((m) => ({ default: m.OlympiadProblem })));
const Suggestions = lazy(() => import('./pages/Support').then((m) => ({ default: m.Suggestions })));
const MyReports = lazy(() => import('./pages/Support').then((m) => ({ default: m.MyReports })));
const Admin = lazy(() => import('./pages/Admin').then((m) => ({ default: m.Admin })));
const Help = lazy(() => import('./pages/Help').then((m) => ({ default: m.Help })));
const Credits = lazy(() => import('./pages/Credits').then((m) => ({ default: m.Credits })));

// Opened directly as a file (no server): use hash URLs so navigation works.
const Router = typeof location !== 'undefined' && location.protocol === 'file:' ? HashRouter : BrowserRouter;

function useThemeSync() {
  const { settings } = useProgress();
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const prefersReduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  useEffect(() => {
    const theme = settings.theme === 'system' ? (prefersDark ? 'dark' : 'light') : settings.theme;
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.motion = settings.reducedMotion || prefersReduced ? 'reduced' : 'full';
    root.lang = settings.language;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0e1412' : '#0f766e');
  }, [settings.theme, settings.reducedMotion, settings.language, prefersDark, prefersReduced]);
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    trackView(pathname);
  }, [pathname]);
  return null;
}

/** Re-mount session screens when their address changes, so each starts with fresh state. */
/** Narration never carries over to another screen. */
function StopNarrationOnNavigate() {
  const { pathname } = useLocation();
  const lang = useProgress().settings.language;
  useEffect(() => {
    void import('./services/narration').then((m) => {
      m.stop();
      void m.pikoVoiceLanguages();
    });
  }, [pathname, lang]);
  return null;
}

function Keyed({ children }: { children: React.ReactNode }) {
  const { pathname, search } = useLocation();
  return <div key={pathname + search}>{children}</div>;
}

/** v11: /create/:id → /projects/:id. */
function LegacyProject() {
  const { projectId } = useParams();
  return <Navigate to={`/projects/${projectId ?? ''}`} replace />;
}

/** v1 addresses keep working: /simulations/:id → /lab/:id. */
function LegacySim() {
  const { simId } = useParams();
  return <Navigate to={`/lab/${simId}`} replace />;
}

export default function App() {
  useThemeSync();
  const { onboarded } = useProgress();

  // Report this student's weekly XP to the live league (only when signed in and joined).
  useEffect(startLiveSync, []);
  useEffect(() => startProgressSync(), []);

  // Hearts regenerate, streaks settle, quests and league weeks roll over while the app is open.
  useEffect(() => {
    const id = setInterval(() => actions.tick(), 60_000);
    const onVisible = () => document.visibilityState === 'visible' && actions.tick();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  if (!onboarded) {
    return (
      <ErrorBoundary>
        <Toasts />
        <Onboarding />
      </ErrorBoundary>
    );
  }

  return (
    <Router>
      <ScrollToTop />
      <StopNarrationOnNavigate />
      <Toasts />
      <ErrorBoundary>
        <Suspense fallback={<div className="page" aria-busy="true" />}>
          <Routes>
            <Route path="/lesson/:lessonId" element={<Keyed><LessonPage /></Keyed>} />
            <Route path="/practice/session" element={<Keyed><PracticeSession /></Keyed>} />
            <Route path="/unit/:unitId/:kind" element={<Keyed><UnitSessionPage /></Keyed>} />
            <Route path="/challenge/daily" element={<Keyed><ChallengePage kind="daily" /></Keyed>} />
            <Route path="/challenge/weekly" element={<Keyed><ChallengePage kind="weekly" /></Keyed>} />
            <Route path="/course/:courseId/final" element={<Keyed><ChallengePage kind="final" /></Keyed>} />
            <Route element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="/lab" element={<Lab />} />
              <Route path="/lab/:simId" element={<Workspace />} />
              <Route path="/practice" element={<Practice />} />
              <Route path="/practice/olympiad" element={<OlympiadHome />} />
              <Route path="/practice/olympiad/ipho/:paperId" element={<Keyed><IphoPaperPage /></Keyed>} />
              <Route path="/practice/olympiad/:problemId" element={<Keyed><OlympiadProblem /></Keyed>} />
              <Route path="/friends" element={<Friends />} />
              <Route path="/friends/chat/:uid" element={<Keyed><Chat /></Keyed>} />
              <Route path="/u/:name" element={<Keyed><UserProfile /></Keyed>} />
              <Route path="/friends/group/:groupId" element={<Keyed><GroupChat /></Keyed>} />
              <Route path="/invite/:token" element={<InviteRoute />} />
              <Route path="/join/:token" element={<Keyed><GroupJoin /></Keyed>} />
              <Route path="/battle/room/:roomId" element={<Keyed><BattleRoom /></Keyed>} />
              <Route path="/meet" element={<Meet />} />
              <Route path="/help" element={<Help />} />
              <Route path="/credits" element={<Credits />} />
              <Route path="/help/suggest" element={<Suggestions />} />
              <Route path="/help/reports" element={<MyReports />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/solver" element={<Solver />} />
              <Route path="/guide/:unitId" element={<Keyed><Guidebook /></Keyed>} />
              <Route path="/formulas" element={<Formulas />} />
              <Route path="/formulas/:slug" element={<FormulaDetail />} />
              <Route path="/tutor" element={<Tutor />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:projectId" element={<Keyed><ProjectPage /></Keyed>} />
              {/* v11: the old addresses keep working. */}
              <Route path="/create" element={<Navigate to="/projects" replace />} />
              <Route path="/create/:projectId" element={<LegacyProject />} />
              <Route path="/compete" element={<Leaderboard />} />
              <Route path="/battle" element={<Battle />} />
              <Route path="/achievements" element={<Achievements tab="achievements" />} />
              <Route path="/certificates" element={<Achievements tab="certificates" />} />
              <Route path="/certificates/lb/:certId" element={<LeaderboardCertificatePage />} />
              <Route path="/certificates/:certId" element={<CertificatePage />} />
              <Route path="/placement" element={<Placement />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/account" element={<Account />} />
              {/* v1 routes */}
              <Route path="/simulations" element={<Navigate to="/lab" replace />} />
              <Route path="/simulations/:simId" element={<LegacySim />} />
              <Route path="/leaderboard" element={<Navigate to="/compete" replace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
}
