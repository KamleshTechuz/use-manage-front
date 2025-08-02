import * as Yup from 'yup'

const login = Yup.object({
    email: Yup.string().email('Invalid email').required('Email required'),
    password: Yup.string().min(6, 'Minimum 6 characters').required('Password required')
})

const signup = Yup.object({
    name: Yup.string().required('Name required'),
    email: Yup.string().email('Invalid email').required('Email required'),
    password: Yup.string().min(6, 'Minimum 6 characters').required('Password required')
})

const forget = Yup.object({
    email: Yup.string().email('Invalid email').required('Email required')
})

const resetPass = Yup.object({
    password: Yup.string().min(6, 'Minimum 6 characters').required('New password required'),
    confirm: Yup.string().oneOf([Yup.ref('password')], 'Passwords must match').required('Confirm password')
})

const profile = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email required'),
})

const password = Yup.object().shape({
    currentPassword: Yup.string().required('Current password required'),
    newPassword: Yup.string().min(8, 'Minimum 8 characters').required('New password required'),
    confirmPassword: Yup.string().oneOf([Yup.ref('newPassword')], 'Passwords must match').required('Confirm password required'),
})

const validators = { login, signup, forget, resetPass, profile, password }

export default validators
