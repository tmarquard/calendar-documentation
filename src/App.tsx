import { useState } from 'react';
import Sidebar from './components/Sidebar';
import OverviewPage from './components/OverviewPage';
import AuthPage from './components/AuthPage';
import FlowPage from './components/FlowPage';
import UrlParamsPage from './components/UrlParamsPage';
import GroupPage from './components/GroupPage';

type Section = 'overview' | 'auth' | 'flow' | 'urlparams' | string;

export default function App() {
  const [section, setSection] = useState<Section>('overview');

  const renderContent = () => {
    switch (section) {
      case 'overview':  return <OverviewPage />;
      case 'auth':      return <AuthPage />;
      case 'flow':      return <FlowPage />;
      case 'urlparams': return <UrlParamsPage />;
      default:          return <GroupPage groupId={section} />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      <Sidebar active={section} onSelect={setSection} />
      <main style={{ flex: 1, overflowY: 'auto', padding: '36px 40px', maxWidth: 900 }}>
        {renderContent()}
      </main>
    </div>
  );
}
