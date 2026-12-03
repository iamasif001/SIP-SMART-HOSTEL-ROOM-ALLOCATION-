import { useEffect } from 'react';
import { AppProvider, useApp } from './store/AppContext';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import HostelManagement from './pages/admin/HostelManagement';
import RoomManagement from './pages/admin/RoomManagement';
import StudentManagement from './pages/admin/StudentManagement';
import AllocationManagement from './pages/admin/AllocationManagement';
import PaymentManagement from './pages/admin/PaymentManagement';
import ComplaintManagement from './pages/admin/ComplaintManagement';
import NoticeManagement from './pages/admin/NoticeManagement';
import ReportsPage from './pages/admin/ReportsPage';
import WardenDashboard from './pages/warden/WardenDashboard';
import StudentDashboard from './pages/student/StudentDashboard';

const PAGE_TITLES: Record<string, string> = {
  landing: 'Smart Hostel Room Allocation System | Marwadi University SIP',
  login: 'Sign In | Smart Hostel Room Allocation System',
  'admin-dashboard': 'Admin Dashboard | Smart Hostel',
  'hostel-management': 'Hostel Management | Smart Hostel',
  'room-management': 'Room Management | Smart Hostel',
  'student-management': 'Student Management | Smart Hostel',
  'allocation-management': 'Room Allocation | Smart Hostel',
  'payment-management': 'Payment Management | Smart Hostel',
  'complaint-management': 'Complaint Management | Smart Hostel',
  'notice-management': 'Notice Management | Smart Hostel',
  reports: 'Reports & Analytics | Smart Hostel',
  'warden-dashboard': 'Warden Dashboard | Smart Hostel',
  'student-dashboard': 'Student Dashboard | Smart Hostel',
  'student-profile': 'My Profile | Smart Hostel',
  'student-allocation': 'My Room | Smart Hostel',
  'student-complaints': 'My Complaints | Smart Hostel',
  'student-payments': 'My Payments | Smart Hostel',
  'student-notices': 'Notices | Smart Hostel',
};


function Router() {
  const { state } = useApp();
  const page = state.currentPage;

  useEffect(() => {
    document.title = PAGE_TITLES[page] ?? 'Smart Hostel Room Allocation System';
  }, [page]);

  // Public pages
  if (page === 'landing') return <LandingPage />;
  if (page === 'login') return <LoginPage />;

  // Auth guard
  if (!state.currentUser) return <LandingPage />;

  // Admin pages
  if (state.currentUser.role === 'admin') {
    switch (page) {
      case 'admin-dashboard': return <AdminDashboard />;
      case 'hostel-management': return <HostelManagement />;
      case 'room-management': return <RoomManagement />;
      case 'student-management': return <StudentManagement />;
      case 'allocation-management': return <AllocationManagement />;
      case 'payment-management': return <PaymentManagement />;
      case 'complaint-management': return <ComplaintManagement />;
      case 'notice-management': return <NoticeManagement />;
      case 'reports': return <ReportsPage />;
      default: return <AdminDashboard />;
    }
  }

  // Warden pages
  if (state.currentUser.role === 'warden') {
    switch (page) {
      case 'warden-dashboard': return <WardenDashboard />;
      case 'allocation-management': return <AllocationManagement />;
      case 'complaint-management': return <ComplaintManagement />;
      default: return <WardenDashboard />;
    }
  }

  // Student pages — all render StudentDashboard; tab is driven by page
  if (state.currentUser.role === 'student') {
    return <StudentDashboard />;
  }

  return <LandingPage />;
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
