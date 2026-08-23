import { ROLES } from "../constants/roles";

export const routes = [
  { path: "/", element: "Home", public: true, layout: "user" },
  { path: "/login", element: "Login", public: true, layout: "user" },

  { path: "/profile", element: "Profile", roles: [ROLES.ADMIN, ROLES.USER, ROLES.EDITOR], layout: "user" },

  { path: "/create-post", element: "CreatePost", roles: [ROLES.ADMIN, ROLES.EDITOR] },

  { path: "/dashboard", element: "Dashboard", roles: [ROLES.ADMIN, ROLES.EDITOR] },

  { path: "/admin", element: "Admin", roles: [ROLES.ADMIN], layout: "admin" },

  { path: "/unauthorized", element: "Unauthorized", public: true },
  {
  path: "*",
  element: "NotFound",
  public: true,
  layout: "user"
},
{
  path: "/posts",
  element: "PostList",
  public: true,
  layout: "user"
}
];