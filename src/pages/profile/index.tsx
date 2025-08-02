import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from 'formik'
import { Camera, Eye, EyeOff, Save } from 'lucide-react'
import { getLocalUser, setLocalStorageItem, showError, showSuccess } from '@/shared/utils/helper'
import validators from '@/shared/utils/validations'
import initFormValues from '@/shared/utils/initForms'
import profileService from './service'
import { CONSTANT, statusMessages } from '@/shared/utils/constant'
import type { AxiosError } from 'axios'

const Profile = () => {
  const { user } = getLocalUser()
  const [avatarPreview, setAvatarPreview] = useState(user?.image_url ? CONSTANT.s3Url + user?.image_url : '')
  const [avatarFile, setAvatarFile] = useState(user?.avatar)
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [initValues] = useState(initFormValues.profile(user))

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = e => setAvatarPreview(e.target?.result as string)
      reader.readAsDataURL(file)
      setAvatarFile(file);
    }
  }

  const handleProfileSubmit = async (values: typeof initValues, { setSubmitting }: FormikHelpers<typeof initValues>) => {
    try {
      const formData = new FormData()
      Object.entries(values).forEach(([k, v]) => formData.append(k, k === 'avatar' && avatarFile ? avatarFile : v))
      const { data, message }: any = await profileService.update(formData)

      const userInfo = window.btoa(JSON.stringify({ ...user, ...data }));
      setLocalStorageItem(CONSTANT.USER_DATA, userInfo);

      showSuccess(message);
      window.location.reload();
    } catch (err) {
      const e = err as AxiosError<{ message: string }>
      showError(e?.message || statusMessages.wentWrong)
    } finally {
      setSubmitting(false)
    }
  }

  const handlePasswordSubmit = async (values: any, { setSubmitting, resetForm }: FormikHelpers<any>) => {
    try {
      const { message }: any = await profileService.changePassword(values)
      showSuccess(message)
      resetForm()
    } catch (err) {
      const e = err as AxiosError<{ message: string }>
      showError(e?.message || statusMessages.wentWrong)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Profile</h1>
      <p className="text-gray-500">Manage your account settings and preferences</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="border p-6 rounded-lg shadow text-center">
          <h2 className="text-lg font-medium mb-2">Profile Picture</h2>
          <p className="text-sm text-gray-500 mb-4">Upload a new profile picture</p>
          <div className="relative inline-block">
            {avatarPreview ? (
              <img src={avatarPreview} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md" />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold shadow-md">
                {initValues.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
            <label htmlFor="avatar" className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-2 cursor-pointer hover:bg-blue-700">
              <Camera className="w-4 h-4" />
              <input id="avatar" type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
            </label>
          </div>
        </div>

        <div className="lg:col-span-2 border p-6 rounded-lg shadow">
          <h2 className="text-lg font-medium mb-2">Personal Information</h2>
          <Formik initialValues={initValues} validationSchema={validators.profile} onSubmit={handleProfileSubmit}>
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1" htmlFor="name">Full Name</label>
                    <Field name="name" className="w-full border px-3 py-2 rounded" />
                    <ErrorMessage name="name" component="p" className="text-red-500 text-sm mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm mb-1" htmlFor="email">Email</label>
                    <Field name="email" type="email" disabled className="w-full bg-gray-100 border px-3 py-2 rounded" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button type="submit" disabled={isSubmitting} className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
                    {isSubmitting ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                    Save Changes
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>

      <div className="border p-6 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-2">Change Password</h2>
        <Formik initialValues={initFormValues.password} validationSchema={validators.password} onSubmit={handlePasswordSubmit}>
          {({ isSubmitting }) => (
            <Form className="space-y-6">
              <div className="space-y-4">
                <div className="relative">
                  <label className="block text-sm mb-1" htmlFor="currentPassword">Current Password</label>
                  <Field name="currentPassword" type={showCurrent ? 'text' : 'password'} className="w-full border px-3 py-2 rounded pr-10" />
                  <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute top-[38px] right-3 text-gray-500">
                    {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <ErrorMessage name="currentPassword" component="p" className="text-red-500 text-sm mt-1" />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="block text-sm mb-1" htmlFor="newPassword">New Password</label>
                    <Field name="newPassword" type={showNew ? 'text' : 'password'} className="w-full border px-3 py-2 rounded pr-10" />
                    <button type="button" onClick={() => setShowNew(!showNew)} className="absolute top-[38px] right-3 text-gray-500">
                      {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <ErrorMessage name="newPassword" component="p" className="text-red-500 text-sm mt-1" />
                  </div>

                  <div className="relative">
                    <label className="block text-sm mb-1" htmlFor="confirmPassword">Confirm Password</label>
                    <Field name="confirmPassword" type={showConfirm ? 'text' : 'password'} className="w-full border px-3 py-2 rounded pr-10" />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute top-[38px] right-3 text-gray-500">
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <ErrorMessage name="confirmPassword" component="p" className="text-red-500 text-sm mt-1" />
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" disabled={isSubmitting} className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
                  {isSubmitting ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                  Update Password
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}

export default Profile
