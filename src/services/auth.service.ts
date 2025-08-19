import apiClient from "@/config/axios/axios";
import { PUBLIC_ENDPOINTS } from "@/types/common";
import { IApiSuccessResponse } from "@/types/interfaces/api-response.interface";
import { IForgotPasswordPayload, ILoginPayload, ILoginResponse, IRegisterPayload, IRegisterResponse, IResetPasswordPayload } from "@/types/interfaces/auth.interface";
import { responseJson } from "@/utils/response/responseJson";


class AuthService {
    private baseUrl = "/auth";
    async login(payload: ILoginPayload): Promise<IApiSuccessResponse<ILoginResponse>> {
        const response = await apiClient.post(`${this.baseUrl}${PUBLIC_ENDPOINTS.AUTH.LOGIN}`, payload);
        return response.data;
    }
    async register(payload: IRegisterPayload): Promise<IApiSuccessResponse<IRegisterResponse>> {
        const response = await apiClient.post(`${this.baseUrl}${PUBLIC_ENDPOINTS.AUTH.REGISTER}`, payload);
        return response.data;
    }
    async logout(): Promise<void> {
        const response = await apiClient.post(`${this.baseUrl}${PUBLIC_ENDPOINTS.AUTH.LOGOUT}`);
        return response.data;
    }
    async forgotPassword(payload: IForgotPasswordPayload): Promise<void> {
        const response = await apiClient.post(`${this.baseUrl}${PUBLIC_ENDPOINTS.AUTH.FORGOT_PASSWORD}`, payload);
        return response.data;
    }
    async resetPassword(payload: IResetPasswordPayload): Promise<void> {
        const response = await apiClient.post(`${this.baseUrl}${PUBLIC_ENDPOINTS.AUTH.RESET_PASSWORD}`, payload);
        return response.data;
    }

}

const authService = new AuthService();
export default authService;
