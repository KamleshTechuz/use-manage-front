import { useEffect, useState } from 'react'
import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from 'formik'

import { AxiosError } from 'axios'
import initFormValues from '#/utils/initForms'
import validators from '#/utils/validations'
import AuthService from './service'
import { setLocalStorageItem, showError, showSuccess } from '#/utils/helper'
import { CONSTANT, ROUTES, statusMessages } from '#/utils/constant'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

type InitValueType = typeof initFormValues.loginForm;

const Login = () => {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const access = searchParams.get('access') || '';

  useEffect(() => {
    if (!!access) verifyEmail(access);
  }, [access]);

  const verifyEmail = async (access: string) => {
    try {
      if (!access) return;
      const { message }: any = await AuthService.verifyEmail(access);
      showSuccess(message)
    } catch (err) {
      const e = err as AxiosError<{ message: string }>
      showError(e?.message || statusMessages.wentWrong)
    }
  }

  const handleSubmit = async (values: InitValueType, { setSubmitting, resetForm }: FormikHelpers<InitValueType>) => {
    setError('')
    setSuccess('')
    try {
      const { data, message }: any = await AuthService.login(values)
      const userInfo = window.btoa(JSON.stringify({ ...data.loginDetails }));
      setLocalStorageItem(CONSTANT.USER_DATA, userInfo);
      setLocalStorageItem(CONSTANT.ACCESS_TOKEN, data.token);
      showSuccess(message)
      resetForm()
      navigate(ROUTES.dashboard);
    } catch (err) {
      const e = err as AxiosError<{ message: string }>
      showError(e?.message || statusMessages.wentWrong)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='bg-white p-8 rounded-xl shadow-md w-full max-w-sm space-y-6'>
      <h2 className='text-2xl font-bold text-center text-gray-800'>Login to your account</h2>
      <Formik
        initialValues={initFormValues.loginForm}
        validationSchema={validators.login}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className='space-y-4'>
            <div>
              <label className='block mb-1 text-sm text-gray-700'>Email</label>
              <Field
                name='email'
                type='email'
                className='w-full px-3 py-2 border rounded'
              />
              <ErrorMessage name='email' component='div' className='text-red-500 text-sm mt-1' />
            </div>
            <div>
              <label className='block mb-1 text-sm text-gray-700'>Password</label>
              <div className='relative'>
                <Field
                  name='password'
                  type={showPassword ? 'text' : 'password'}
                  className='w-full px-3 py-2 border rounded'
                />
                <span
                  className='absolute right-3 top-2.5 cursor-pointer text-sm text-gray-600'
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </span>
              </div>
              <ErrorMessage name='password' component='div' className='text-red-500 text-sm mt-1' />
            </div>
            <div className='flex items-center justify-between text-sm'>
              <Link to={ROUTES.forgetPass} className='text-blue-600 hover:underline'>Forgot?</Link>
            </div>
            {error && <div className='text-red-600 text-sm text-center'>{error}</div>}
            {success && <div className='text-green-600 text-sm text-center'>{success}</div>}
            <button
              type='submit'
              disabled={isSubmitting}
              className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700'
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </Form>
        )}
      </Formik>
      <p className='text-sm text-center text-gray-600'>
        Don’t have an account? <Link to={ROUTES.signup} className='text-blue-600 hover:underline'>Sign up</Link>
      </p>
    </div>
  )
}

export default Login
