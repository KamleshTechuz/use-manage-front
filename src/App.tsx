import { useRoutes } from "react-router-dom"
import { AUTH_ROUTES, PAGE_ROUTES } from "./pages/router";
import { AuthGuard, PageGuard } from "./shared/guards";
import { ContentLayout, FullLayout } from "./layouts";

const App = () => useRoutes([
  {
    path: '', element: <PageGuard ele={<FullLayout />} />,
    children: PAGE_ROUTES
  },
  {
    path: 'auth', element: <AuthGuard ele={<ContentLayout />} />,
    children: AUTH_ROUTES
  },
]);

export default App