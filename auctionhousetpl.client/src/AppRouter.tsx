/**
 * ­t³dµù¥U routing ³W«h¡C
 */

import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./layout/MainLayout";
import Home from './pages/home/AppForm'
import Demo01 from './pages/Demo01/AppForm';
import type { ShouldRevalidateFunctionArgs } from "react-router";

function shouldRevalidate(
  args: ShouldRevalidateFunctionArgs,
) {
  console.log('shouldRevalidate', args)
  return true; // false
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    shouldRevalidate: shouldRevalidate,
    children: [
      { index: true, element: <Home /> },
      { path: "demo01", element: <Demo01 /> },
    ]
  },
]);

export default function AppRouter() {
  return (
    <RouterProvider router={router} />
  ) 
}
