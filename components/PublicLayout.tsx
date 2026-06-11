import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import API from '../services/api';
import Header from './Header';
import Footer from './Footer';

const PublicLayout = () => {
  const [cms, setCms] = useState<any>({});

  useEffect(() => {
    const fetchCMS = async () => {
      try {
        const { data } = await API.get('/cms');
        const cmsMap: any = {};
        data.forEach((item: any) => {
          cmsMap[item.key] = item.value;
        });
        setCms(cmsMap);
      } catch (err) {
        console.error('Failed to fetch CMS in PublicLayout');
      }
    };
    fetchCMS();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative">
      <Header />
      <main className="flex-1">
        <Outlet context={{ cms }} />
      </main>
      <Footer cms={cms} />
    </div>
  );
};

export default PublicLayout;
