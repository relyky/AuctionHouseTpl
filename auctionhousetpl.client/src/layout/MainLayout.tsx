import type { FC } from 'react'
import { Outlet, NavLink , useNavigation } from "react-router";

const navStyle = {
  display: 'flex',
  gap: 8,
};

export default function MainLayout() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  return (
    <div>
      <nav style={navStyle}>
        <NavLink to="/">
          首頁
        </NavLink>
        <NavLink to="/demo01">
          Demo01
        </NavLink>
        <NavLink to="/lots">
          拍品展覽
        </NavLink>
        <NavLink to="/bidder">
          競標人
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
