import type { FC } from 'react'
import { Outlet, NavLink , useNavigation } from "react-router";

export default function MainLayout() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  return (
    <div>
      <nav>
        <NavLink to="/">
          首頁
        </NavLink>
        <NavLink to="/demo01">
          Demo01
        </NavLink>
      </nav>
      <main>
        {isNavigating && <GlobalSpinner />}
        <Outlet />
      </main>
    </div>
  );
}

//=============================================================================
const GlobalSpinner: FC = () => (
  <p style={{ fontSize: '3em', textAlign: 'center' }}>
    載入畫面中...
  </p>
)
