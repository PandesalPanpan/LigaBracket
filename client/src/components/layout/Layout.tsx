import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const { pathname } = useLocation();
  const isLanding = pathname === '/';
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className={isLanding ? '' : 'mx-auto w-full max-w-[1240px] px-6 py-12 flex-1'}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
