import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from 'formik'
import { AxiosError } from 'axios'
import initFormValues from '@/shared/utils/initForms'
import validators from '@/shared/utils/validations'
import AuthService from './service'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/shared/utils/constant'

type InitValueType = typeof initFormValues.resetPass;

const Reset = () => {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [show, setShow] = useState(false)
  const navigate = useNavigate();

  const handleSubmit = async (values: InitValueType, { setSubmitting, resetForm }: FormikHelpers<InitValueType>) => {
    setError('')
    setSuccess('')
    try {
      const { data } = await AuthService.resetPassword(values)
      setSuccess(data.message || 'Password reset successful')
      resetForm()
      navigate(ROUTES.login);
    } catch (err) {
      const e = err as AxiosError<{ message: string }>
      setError(e.response?.data?.message || 'Reset failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='bg-white p-8 rounded-xl shadow-md w-full max-w-sm space-y-6'>
      <h2 className='text-2xl font-bold text-center text-gray-800'>Reset Password</h2>
      <Formik
        initialValues={initFormValues.resetPass}
        validationSchema={validators.resetPass}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className='space-y-4'>
            <div>
              <label className='block mb-1 text-sm text-gray-700'>New Password</label>
              <div className='relative'>
                <Field
                  name='password'
                  type={show ? 'text' : 'password'}
                  className='w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300'
                />
                <span
                  className='absolute right-3 top-2.5 cursor-pointer text-sm text-gray-600'
                  onClick={() => setShow(!show)}
                >
                  {show ? 'Hide' : 'Show'}
                </span>
              </div>
              <ErrorMessage name='password' component='div' className='text-red-500 text-sm mt-1' />
            </div>
            <div>
              <label className='block mb-1 text-sm text-gray-700'>Confirm Password</label>
              <Field
                name='confirm'
                type={show ? 'text' : 'password'}
                className='w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300'
              />
              <ErrorMessage name='confirm' component='div' className='text-red-500 text-sm mt-1' />
            </div>
            {error && <div className='text-red-600 text-sm text-center'>{error}</div>}
            {success && <div className='text-green-600 text-sm text-center'>{success}</div>}
            <button
              type='submit'
              disabled={isSubmitting}
              className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700'
            >
              {isSubmitting ? 'Resetting...' : 'Reset Password'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  )
}

export default Reset
