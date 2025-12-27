import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8 lg:p-12">
        {children}
      </main>
    </div>
  );
};

export default Layout;
