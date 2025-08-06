import type { FC } from 'react'
import { Outlet, NavLink, useNavigation } from "react-router";

export default function MainLayout() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  return (
    <div>
      <nav>
        <NavLink to="/">
          首頁
        </NavLink>
        <NavLink to="/bidder/auc1010">
          AUC1010
        </NavLink>
        <NavLink to="/bidder/auc1020">
          AUC1020
        </NavLink>
        <NavLink to="/bidder/auc1040">
          AUC1040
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
