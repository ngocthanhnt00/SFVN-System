const HttpStatus = {
  200: "Thành công",
  201: "Đã tạo thành công",
  204: "Không có nội dung",
  400: "Yêu cầu không hợp lệ",
  401: "Không được phép",
  403: "Bị cấm",
  404: "Không tìm thấy",
  405: "Phương thức không được phép",
  409: "Xung đột",
  500: "Lỗi máy chủ",
  502: "Cổng xấu",
  503: "Dịch vụ không khả dụng",
};

export const responseJson = <T>(
  code: keyof typeof HttpStatus = 200,
  status: boolean = true,
  data: T,
  message: string = HttpStatus[code]
) => {
  return {
    code,
    status,
    data,
    message: message || HttpStatus[code],
  };
};

export interface IResponseJson<T> {
  code: keyof typeof HttpStatus;
  status: boolean;
  data: T;
  message: string;
}
