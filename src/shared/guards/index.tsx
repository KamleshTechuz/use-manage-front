import type { ReactNode } from "react"
import { getLocalUser } from "../utils/helper.ts"
import { Navigate } from "react-router-dom";
import { ROUTES } from "../utils/constant.ts";

export const AuthGuard = ({ ele: children }: { ele: ReactNode }) => {
    const { token } = getLocalUser();
    return !token ? children : <Navigate to={ROUTES.dashboard} />
}

export const PageGuard = ({ ele: children }: { ele: ReactNode }) => {
    const { token } = getLocalUser();
    return token ? children : <Navigate to={ROUTES.login} />
}