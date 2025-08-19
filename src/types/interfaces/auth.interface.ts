import { UserBasicType } from "../shared/user-basic.type";

export interface ILoginPayload {
    email: string;
    password: string;
}
export interface ILoginResponse {
    accessToken: string;
    user: UserBasicType;
}

export interface IRegisterPayload {
    name: string;
    email: string;
    password: string;
}
export interface IRegisterResponse {
    user: UserBasicType;
}
export interface IForgotPasswordPayload {
    email: string;
}

export interface IResetPasswordPayload {
    email: string;
    password: string;
    token: string;
}
