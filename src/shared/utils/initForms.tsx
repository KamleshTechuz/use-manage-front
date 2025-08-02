const loginForm = { email: '', password: '' };

const signupForm = { name: '', email: '', password: '' };

const forget = { email: '' };

const resetPass = { password: '', confirm: '' };

const profile = (user: LocalUser) => ({
    name: user.name,
    email: user.email,
    avatar: user?.image_url || '',
})

const password = { currentPassword: '', newPassword: '', confirmPassword: '' };

const initFormValues = {
    loginForm, signupForm, forget, resetPass, profile, password
}

export default initFormValues