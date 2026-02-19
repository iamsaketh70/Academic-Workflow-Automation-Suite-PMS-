import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import AIAssistant from '../AI/AIAssistant';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-page)' }}>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />

      <div style={{ marginLeft: '240px', paddingTop: '64px', minHeight: '100vh' }}
        className="max-lg:!ml-0">
        <div style={{ padding: '32px 40px' }}>
          <Outlet />
        </div>
      </div>

      <AIAssistant />
    </div>
  );
}
