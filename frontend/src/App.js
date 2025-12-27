// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
import { useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import { useGlobalPage } from './contexts/PageContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import CreateProjectPage from './pages/CreateProjectPage';
import ProjectDetailPage from './pages/ProjectDetailPage';

const App = () => {
  const [page, navigate] = useGlobalPage();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && (page === 'login' || page === 'signup')) {
      navigate('dashboard');
    }
  }, [isAuthenticated, page, navigate]);

  const renderPage = () => {
    switch (page) {
      case 'login':
        return <LoginPage />;

      case 'signup':
        return <SignupPage />;

      case 'dashboard':
        return (
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        );

      case 'create-project':
        return (
          <ProtectedRoute>
            <CreateProjectPage />
          </ProtectedRoute>
        );

      case 'project-detail':
        return (
          <ProtectedRoute>
            <ProjectDetailPage />
          </ProtectedRoute>
        );

      default:
        return <LoginPage />;
    }
  };

  return <div className="min-h-screen">{renderPage()}</div>;
};

export default App;  // ✅ This was missing!