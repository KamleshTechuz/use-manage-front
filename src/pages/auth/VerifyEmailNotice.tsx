import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import AuthService from './service'
import { ROUTES, statusMessages } from '@/shared/utils/constant'
import { showError, showSuccess } from '@/shared/utils/helper'
import type { AxiosError } from 'axios'

const VerifyEmailNotice = () => {
    let { email } = useParams()
    if (email) email = decodeURIComponent(email);
    const navigate = useNavigate()

    useEffect(() => {
        if (!email) navigate('/signup')
    }, [email, navigate])

    const onResendEmail = async () => {
        try {
            const { message }: any = await AuthService.resendEmailVerification({ email })
            showSuccess(message);
        } catch (err) {
            const e = err as AxiosError<{ message: string }>
            showError(e?.message || statusMessages.wentWrong)
        }
    }

    if (!email) return null

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
            <h1 className="text-3xl font-semibold mb-4">Verify Your Email</h1>
            <p className="text-lg text-gray-600 mb-6">
                We’ve sent a verification link to <span className="font-medium">{email}</span>. Please check your inbox and verify your account.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <button onClick={onResendEmail} className="cursor-pointer bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                    Resend Email
                </button>
                <button onClick={() => navigate(ROUTES.login)} className="cursor-pointer bg-gray-200 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-300">
                    Back to Login
                </button>
            </div>
        </div>
    )
}

export default VerifyEmailNotice
