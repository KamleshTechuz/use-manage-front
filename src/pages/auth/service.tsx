import { httpServices } from "@/shared/services/http.service";

const prefix = 'auth';

const AuthService = {
  login: async (values: any) => {
    try {
      return await httpServices.postData(`/${prefix}/login`, values);
    } catch (error) {
      throw error;
    }
  },
  signup: async (data: ObjType) => {
    try {
      return await httpServices.postData(`${prefix}/signup`, data);
    } catch (error) {
      throw error;
    }
  },
  verifyEmail: async (code: any) => {
    try {
      return await httpServices.getData(`${prefix}/email-verify/${code}`);
    } catch (error) {
      throw error;
    }
  },
  resetPassword: async (values: any) => {
    try {
      return await httpServices.putData(`/${prefix}/reset-password`, values);
    } catch (error) {
      throw error;
    }
  },
  verifyCode: async (code: any) => {
    try {
      return await httpServices.putData(`/${prefix}/reset-password/${code}`, {});
    } catch (error) {
      throw error;
    }
  },
  forgotPassword: async (values: any) => {
    try {
      return await httpServices.putData(`/${prefix}/forget-password`, values);
    } catch (error) {
      throw error;
    }
  },
  resendEmailVerification: async (data = {}) => {
    try {
      return await httpServices.postData(`/${prefix}/resend-mail-verification`, data);
    } catch (error) {
      throw error;
    }
  },
};

export default AuthService;