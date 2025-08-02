import { Auth } from "./auth"
import Dashboard from "./dashboard"
import Profile from "./profile"
import Users from "./users"

export const AUTH_ROUTES = [
    { path: 'login', element: <Auth.Login /> },
    { path: 'signup', element: <Auth.Signup /> },
    { path: 'signup-success/:email', element: <Auth.VerifyEmailNotice /> },
    { path: 'forget-password', element: <Auth.Forget /> },
    { path: 'reset-password/:token', element: <Auth.Reset /> },
]

export const PAGE_ROUTES = [
    { path: 'dashboard', element: <Dashboard /> },
    { path: 'profile', element: <Profile /> },
    { path: 'users', element: <Users /> },
]