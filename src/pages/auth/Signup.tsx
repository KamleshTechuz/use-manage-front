import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from 'formik'
import { AxiosError } from 'axios'
import initFormValues from '@/shared/utils/initForms'
import validators from '@/shared/utils/validations'
import { Link, useNavigate } from 'react-router-dom'
import { ROUTES, statusMessages } from '@/shared/utils/constant'
import AuthService from './service'
import { showError, showSuccess } from '@/shared/utils/helper'

type InitValueType = typeof initFormValues.signupForm;

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate();

  const handleSubmit = async (values: InitValueType, { setSubmitting, resetForm }: FormikHelpers<InitValueType>) => {
    try {
      const { message }: any = await AuthService.signup(values);
      showSuccess(message)
      resetForm()
      navigate(ROUTES.signupSuccess+`/${encodeURIComponent(values.email)}`);
    } catch (err) {
      const e = err as AxiosError<{ message: string }>
      showError(e?.message || statusMessages.wentWrong)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='bg-white p-8 rounded-xl shadow-md w-full max-w-sm space-y-6'>
      <h2 className='text-2xl font-bold text-center text-gray-800'>Create your account</h2>
      <Formik
        initialValues={initFormValues.signupForm}
        validationSchema={validators.signup}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className='space-y-4'>
            <div>
              <label className='block mb-1 text-sm text-gray-700'>Name</label>
              <Field
                name='name'
                type='text'
                className='w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300'
              />
              <ErrorMessage name='name' component='div' className='text-red-500 text-sm mt-1' />
            </div>
            <div>
              <label className='block mb-1 text-sm text-gray-700'>Email</label>
              <Field
                name='email'
                type='email'
                className='w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300'
              />
              <ErrorMessage name='email' component='div' className='text-red-500 text-sm mt-1' />
            </div>
            <div>
              <label className='block mb-1 text-sm text-gray-700'>Password</label>
              <div className='relative'>
                <Field
                  name='password'
                  type={showPassword ? 'text' : 'password'}
                  className='w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300'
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
            <button
              type='submit'
              disabled={isSubmitting}
              className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700'
            >
              {isSubmitting ? 'Creating account...' : 'Sign Up'}
            </button>
          </Form>
        )}
      </Formik>
      <p className='text-sm text-center text-gray-600'>
        Already have an account? <Link to={ROUTES.login} className='text-blue-600 hover:underline'>Login</Link>
      </p>
    </div>
  )
}

export default Signup
