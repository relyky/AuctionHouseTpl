/**
 * ­t³d routing page¡C
 */

import { createBrowserRouter, RouterProvider } from "react-router";
import Home from './pages/home/AppForm'
import Demo01 from './pages/Demo01/AppForm';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/demo01",
    element: <Demo01 />,
  },
]);

export default function App() {
  return (
    <RouterProvider router={router} />
  );
}
