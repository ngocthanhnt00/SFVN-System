const TOKEN_KEY = "accessToken";
// const REFRESH_TOKEN_KEY = "refreshToken";

// Helper to set cookie
function setCookie(name: string, value: string) {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/`;
}

// Helper to get cookie
function getCookie(name: string): string | null {
    return document.cookie.split("; ").reduce((r, v) => {
        const parts = v.split("=");
        return parts[0] === name ? decodeURIComponent(parts[1]) : r;
    }, null as string | null);
}

// Helper to remove cookie
function removeCookie(name: string) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

export const setToken = (token: string): void => {
    try {
        setCookie(TOKEN_KEY, token);
    } catch (error) {
        console.error("Error setting token:", error);
    }
};

export const getToken = (): string | null => {
    try {
        return getCookie(TOKEN_KEY);
    } catch (error) {
        console.error("Error getting token:", error);
        return null;
    }
};

export const removeToken = (): void => {
    try {
        removeCookie(TOKEN_KEY);
    } catch (error) {
        console.error("Error removing token:", error);
    }
};

export const hasToken = (): boolean => {
    return !!getToken();
};
