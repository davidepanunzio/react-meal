import { Outlet, useLocation } from 'react-router-dom';
import TopHeader from '../components/TopHeader';

function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div>
      {!isHome && <TopHeader />}
      <Outlet />
    </div>
  );
}

export default Layout;

