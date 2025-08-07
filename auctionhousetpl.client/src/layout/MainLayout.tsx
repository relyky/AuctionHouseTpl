import { Container, MenuItem, Select, } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import type { FC } from 'react'
import { Outlet, NavLink, useNavigation } from "react-router";

const navStyle = {
  display: 'flex',
  gap: 8,
};

export default function MainLayout() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  return (
    <Container>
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
        <NavLink to="/auction">
          拍賣官
        </NavLink>
        <NavLink to="/broadcast">
          拍賣廣播
        </NavLink>
      </nav>

      <ModeSwitcher />

      <main>
        {isNavigating && <GlobalSpinner />}
        <Outlet />
      </main>
    </Container>
  );
}

//=============================================================================
const GlobalSpinner: FC = () => (
  <p style={{ fontSize: '3em', textAlign: 'center' }}>
    載入畫面中...
  </p>
)

//=============================================================================
const ModeSwitcher: FC = () => {
  const { mode, setMode } = useColorScheme();
  if (!mode) {
    return null;
  }
  return (
    <Select
      value={mode}
      onChange={(event) =>
        setMode(event.target.value as 'system' | 'light' | 'dark')
      }
      sx={{ minWidth: 120 }}
    >
      <MenuItem value="system">System</MenuItem>
      <MenuItem value="light">Light</MenuItem>
      <MenuItem value="dark">Dark</MenuItem>
    </Select>
  );
}