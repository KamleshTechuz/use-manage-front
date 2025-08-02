import { httpServices } from "@/shared/services/http.service";

const prefix = 'profile';

const profileService = {
    update: async (values: any) => {
        try {
            const headers: any = { "Content-Type": "multipart/form-data" };
            return await httpServices.postData(prefix, values, headers);
        } catch (error) {
            throw error;
        }
    },
    changePassword: async (values: any) => {
        try {
            return await httpServices.postData(`${prefix}/pass`, values);
        } catch (error) {
            throw error;
        }
    },
};

export default profileService;