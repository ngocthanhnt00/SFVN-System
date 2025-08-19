interface IBaseResponse {
    status: boolean,
    code: number,
    message: string
}

export interface IApiSuccessResponse<T> extends IBaseResponse {
    data: T
}

export interface IApiErrorResponse<E> extends IBaseResponse {
    errors: E
}

export interface IApiMessageResponse extends IBaseResponse{
    message: string
}

export type IApiResponse<T, E> = IApiSuccessResponse<T> | IApiErrorResponse<E> | IApiMessageResponse

export type IApiSuccessAndMessage<T> = IApiSuccessResponse<T> | IApiMessageResponse


export interface ILink {
    url: null | string,
    label: string,
    active: boolean
}
export interface IPaginate <T> {
    current_page: number,
    data: T[],
    first_page_url: string,
    from: number,
    last_page: number,
    last_page_url: string,
    links: ILink[],
    next_page_url: null | string,
    path: string,
    per_page: number,
    prev_page_url: string,
    to: number,
    total: number
}

export type TUnProcessableEntity<P> = {
    [key in keyof P]: string[]
}
