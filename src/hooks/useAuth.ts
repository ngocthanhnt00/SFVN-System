import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/auth.store";
import { setToken } from "@/utils/token";
import authService from "@/services/auth.service";
import { ILoginPayload } from "@/types/interfaces/auth.interface";
import { IApiSuccessResponse } from "@/types/interfaces/api-response.interface";
import { UserBasicType } from "@/types/shared/user-basic.type";

export const useAuth = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>("");
    const setUser = useUserStore((state) => state.setUser);
    const router = useRouter();

    const login = async (credentials: ILoginPayload) => {
        try {
            setIsLoading(true);
            setError("");

            const response = await authService.login(credentials);

            if (isValidLoginResponse(response)) {
                // Lưu token
                setToken(response.data.accessToken);

                // Cập nhật user info
                setUser(response.data.user);

                // Redirect với delay nhỏ để UX tốt hơn
                setTimeout(() => {
                    router.push("/");
                }, 100);

                return { success: true };
            }

            throw new Error("Response không hợp lệ");

        } catch (err: any) {
            const errorMessage = getErrorMessage(err);
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (userData: any) => {
        try {
            setIsLoading(true);
            setError("");

            const response = await authService.register(userData);

            if (response) {
                return { success: true };
            }

            throw new Error("Đăng ký thất bại");

        } catch (err: any) {
            const errorMessage = getErrorMessage(err);
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        try {
            setIsLoading(true);
            await authService.logout();
            // Xóa token và user info
            setToken("");
            setUser(null);
            router.push("/login");
        } catch (err: any) {
            console.error("Logout error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        login,
        register,
        logout,
        isLoading,
        error,
        setError
    };
};

// Helper functions
const isValidLoginResponse = (response: any): response is IApiSuccessResponse<UserBasicType> => {
    return response?.status && response?.code && response.data.user; // Kiểm tra các field cần thiết
};

const getErrorMessage = (err: any): string => {
    // Xử lý các loại error khác nhau
    if (err?.response?.data?.message) {
        return err.response.data.message;
    }

    if (err?.response?.status === 401) {
        return "Email hoặc mật khẩu không đúng";
    }

    if (err?.response?.status === 422) {
        return "Dữ liệu không hợp lệ";
    }

    if (err?.response?.status === 500) {
        return "Lỗi server. Vui lòng thử lại sau";
    }

    if (err?.code === 'NETWORK_ERROR' || err?.message?.includes('Network Error')) {
        return "Không thể kết nối đến server. Vui lòng kiểm tra internet.";
    }

    if (err?.message) {
        return err.message;
    }

    return "Đã xảy ra lỗi. Vui lòng thử lại.";
};
