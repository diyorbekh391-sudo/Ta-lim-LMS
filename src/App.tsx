/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LmsProvider, useLms } from './context/LmsContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { OverviewDashboard } from './components/OverviewDashboard';
import { CourseList } from './components/courses/CourseList';
import { CurriculumManager } from './components/curriculum/CurriculumManager';
import { EBookLibrary } from './components/textbooks/EBookLibrary';
import { VideoLessonsManager } from './components/videos/VideoLessonsManager';
import { AssignmentsManager } from './components/assignments/AssignmentsManager';
import { QuizManager } from './components/quizzes/QuizManager';
import { GroupManager } from './components/groups/GroupManager';
import { GradebookTable } from './components/gradebook/GradebookTable';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { CommunicationHub } from './components/communication/CommunicationHub';
import { AdminPanel } from './components/admin/AdminPanel';
import { AuthPage } from './components/auth/AuthPage';
import { ZoomLessonModal } from './components/groups/ZoomLessonModal';

const MainLmsContent: React.FC = () => {
  const { activeTab } = useLms();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewDashboard />;
      case 'courses':
        return <CourseList />;
      case 'curriculum':
        return <CurriculumManager />;
      case 'textbooks':
        return <EBookLibrary />;
      case 'videos':
        return <VideoLessonsManager />;
      case 'assignments':
        return <AssignmentsManager />;
      case 'quizzes':
        return <QuizManager />;
      case 'groups':
        return <GroupManager />;
      case 'gradebook':
        return <GradebookTable />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'communication':
        return <CommunicationHub />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
      {renderActiveView()}
    </main>
  );
};

const LmsShell: React.FC = () => {
  const { currentUser } = useLms();

  if (!currentUser) {
    return <AuthPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-150">
      <Header />
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />
        <MainLmsContent />
      </div>
      <ZoomLessonModal />
    </div>
  );
};

export default function App() {
  return (
    <LmsProvider>
      <LmsShell />
    </LmsProvider>
  );
}
