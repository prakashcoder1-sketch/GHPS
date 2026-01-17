
import React, { useState, useEffect } from 'react';
import { UserRole, User } from './types';
import { 
  SCHOOL_NAME, 
  SCHOOL_DESCRIPTION, 
  ADMIN_DEFAULT_USER, 
  ADMIN_DEFAULT_PASS, 
  PRINCIPAL_DEFAULT_USER, 
  PRINCIPAL_DEFAULT_PASS 
} from './constants';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import DashboardLayout from './components/DashboardLayout';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'login' | 'dashboard'>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [schoolName, setSchoolName] = useState(SCHOOL_NAME);
  const [schoolDescription, setSchoolDescription] = useState(SCHOOL_DESCRIPTION);
  const [schoolLogo, setSchoolLogo] = useState<string | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('landing');
  };

  return (
    <div className="min-h-screen">
      {view === 'landing' && (
        <LandingPage 
          name={schoolName} 
          description={schoolDescription} 
          onGoToLogin={() => setView('login')} 
        />
      )}
      {view === 'login' && (
        <LoginPage 
          onLogin={handleLogin} 
          onBack={() => setView('landing')} 
        />
      )}
      {view === 'dashboard' && currentUser && (
        <DashboardLayout 
          user={currentUser} 
          onLogout={handleLogout}
          schoolDetails={{ name: schoolName, description: schoolDescription, logo: schoolLogo }}
          onUpdateSchool={(name, desc, logo) => {
            setSchoolName(name);
            setSchoolDescription(desc);
            if (logo !== undefined) setSchoolLogo(logo);
          }}
        />
      )}
    </div>
  );
};

export default App;
