import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from 'formik'
import { AxiosError } from 'axios'
import initFormValues from '@/shared/utils/initForms'
import validators from '@/shared/utils/validations'
import AuthService from './service'

type InitValueType = typeof initFormValues.forget;

const Forget = () => {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (values: InitValueType, { setSubmitting, resetForm }: FormikHelpers<InitValueType>) => {
    setError('')
    setSuccess('')
    try {
      const { data } = await AuthService.forgotPassword(values)
      setSuccess(data.message || 'Reset link sent to your email')
      resetForm()
    } catch (err) {
      const e = err as AxiosError<{ message: string }>
      setError(e.response?.data?.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className='bg-white p-8 rounded-xl shadow-md w-full max-w-sm space-y-6'>
      <h2 className='text-2xl font-bold text-center text-gray-800'>Forgot Password</h2>
      <Formik
        initialValues={initFormValues.forget}
        validationSchema={validators.forget}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className='space-y-4'>
            <div>
              <label className='block mb-1 text-sm text-gray-700'>Email</label>
              <Field
                name='email'
                type='email'
                className='w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300'
              />
              <ErrorMessage name='email' component='div' className='text-red-500 text-sm mt-1' />
            </div>
            {error && <div className='text-red-600 text-sm text-center'>{error}</div>}
            {success && <div className='text-green-600 text-sm text-center'>{success}</div>}
            <button
              type='submit'
              disabled={isSubmitting}
              className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700'
            >
              {isSubmitting ? 'Submitting...' : 'Send Reset Link'}
            </button>
          </Form>
        )}
      </Formik>
      <p className='text-sm text-center text-gray-600'>
        Remembered? <a href='/login' className='text-blue-600 hover:underline'>Login</a>
      </p>
    </div>
  )
}

export default Forget
