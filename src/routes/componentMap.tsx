import { lazy } from "react";

export const componentMap: any = {
  Home: lazy(() => import("../pages/Home")),
  Login: lazy(() => import("../features/auth/components/Login")),
  Admin: lazy(() => import("../features/dashboard/Admin")),
  Profile: () => <p>Profile Page</p>,
  CreatePost: () => <p>Create Post</p>,
  Dashboard: () => <p>Dashboard</p>,
  Unauthorized: () => <p>Unauthorized</p>,
  NotFound: lazy(() => import("../pages/NotFound")),
  PostList: lazy(() => import("../features/posts/components/PostList")),
};