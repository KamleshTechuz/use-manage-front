export const ROUTES = {
    // auth routes
    login: '/auth/login',
    signup: '/auth/signup',
    signupSuccess: '/auth/signup-success',
    forgetPass: '/auth/forget-password',
    resetPass: '/auth/reset-password',

    // dashboard
    dashboard: '/dashboard',
    profile: '/profile',
    settings: '/settings',
}

export const CONSTANT = {
    ACCESS_TOKEN: "accessToken",
    USER_DATA: "user-data",
    s3Url: import.meta.env.VITE_S3_URL || '',
}

export const ROLES: {[key: string | number]: number | string;} = {
    admin: 1,
    user: 2,
    1: 'admin',
    2: 'user',
}

export const statusMessages = {
    wentWrong: 'Something went wrong, please try again later.',
}