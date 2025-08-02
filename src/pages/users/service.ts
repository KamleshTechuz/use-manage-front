import { httpServices } from "@/shared/services/http.service";

const prefix = 'users';

const usersService = {
    allUsers: async (values: any) => {
        try {
            return await httpServices.getData(`${prefix}/all`, values);
        } catch (error) {
            throw error;
        }
    },
    deleteUser: async (id: any) => {
        try {
            return await httpServices.deleteData(`${prefix}/${id}`);
        } catch (error) {
            throw error;
        }
    },
};

export default usersService;