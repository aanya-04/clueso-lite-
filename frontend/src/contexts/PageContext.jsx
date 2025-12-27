import { createContext, useContext, useState } from 'react';

const PageContext = createContext();

export const PageProvider = ({ children }) => {
  const [page, setPage] = useState('login');
  const [pageData, setPageData] = useState({});
  
  const navigate = (newPage, data = {}) => {
    setPage(newPage);
    setPageData(data);
  };

  return (
    <PageContext.Provider value={{ page, pageData, navigate }}>
      {children}
    </PageContext.Provider>
  );
};

export const useGlobalPage = () => {
  const { page, pageData, navigate } = useContext(PageContext);
  return [page, navigate, pageData];
};