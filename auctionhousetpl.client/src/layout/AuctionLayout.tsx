import { Box, CircularProgress } from '@mui/material';
import type { FC } from 'react'
import { Outlet, NavLink, useNavigation } from "react-router";

const navStyle = {
  display: 'flex',
  gap: 8,
};

export default function AuctionLayout() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  return (
    <div>
      <nav style={navStyle}>
        <NavLink to="/">
          首頁
        </NavLink>
        <NavLink to="/auction/auc2010">
          AUC2010
        </NavLink>
        <NavLink to="/auction/auc2020">
          AUC2020
        </NavLink>
        <NavLink to="/auction/auc2030">
          AUC2040
        </NavLink>
        <NavLink to="/auction/auc2040">
          AUC2040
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
  <Box sx={{ textAlign: 'center', my: '3rem' }}>
    <CircularProgress color='info' size="5rem" />
  </Box>
)
