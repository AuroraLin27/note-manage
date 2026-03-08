import { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import AuthRoute from "../components/AuthRoute";

// const Layout = lazy(() => import("@/pages/Layout"));
// const Login = lazy(() => import("@/pages/Login"));
import Layout from "@/pages/Layout";
import Login from "@/pages/Login";
import NoteManage from "../pages/NoteManage";
import NoteCategory from "../pages/NoteCategory";
import UserInfo from "../pages/UserInfo";
import UserAvatar from "../pages/UserAvatar";
import UserResetPassword from "../pages/UserResetPassword";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthRoute>
        <Layout />
      </AuthRoute>
    ),
    children: [
      {
        index: true,
        element: <NoteManage />,
      },
      {
        path: "note/category",
        element: <NoteCategory />,
      },
      {
        path: "user/info",
        element: <UserInfo />,
      },
      {
        path: "user/avatar",
        element: <UserAvatar />,
      },
      {
        path: "user/resetPassword",
        element: <UserResetPassword />,
      },
    ],
  },
  {
    path: "/login",
    element: (
      // <Suspense fallback={<>loading...</>}>
      <Login />
      // </Suspense>
    ),
  },
]);

export default router;
