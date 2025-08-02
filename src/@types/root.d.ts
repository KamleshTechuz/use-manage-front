interface ObjType { [key: string]: string | number | boolean | Object }

interface LocalUser {
    role?: number;
    name: string;
    email: string;
    image_url: string;
}

interface PasswordResetForm {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

interface Users extends LocalUser {
    id: number;
    showOpt: boolean
}