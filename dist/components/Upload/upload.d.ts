import React from 'react';
export type UploadFileStatus = "ready" | "uploading" | "success" | "error";
export interface UploadFile {
    /** 文件唯一标识 */
    uid: string;
    /** 文件大小（字节） */
    size: number;
    /** 文件名 */
    name: string;
    /** 上传状态 */
    status?: UploadFileStatus;
    /** 上传进度（0–100） */
    percent?: number;
    /** 原始 File 对象 */
    raw?: File;
    /** 服务端返回数据 */
    response?: any;
    /** 错误信息 */
    error?: any;
}
export interface UploadProps {
    /** 上传接口地址（必填） */
    action: string;
    /** 默认已展示的文件列表 */
    defaultFileList?: UploadFile[];
    /** 上传前钩子；返回 false 或 rejected Promise 可阻止上传 */
    beforeUpload?: (file: File) => boolean | Promise<File>;
    /** 上传进度回调 */
    onProgress?: (percentage: number, file: UploadFile) => void;
    /** 上传成功回调 */
    onSuccess?: (data: any, file: UploadFile) => void;
    /** 上传失败回调 */
    onError?: (error: any, file: UploadFile) => void;
    /** 文件状态变化时回调 */
    onChange?: (file: UploadFile) => void;
    /** 移除文件回调 */
    onRemove?: (file: UploadFile) => void;
    /** 自定义请求头 */
    headers?: {
        [key: string]: any;
    };
    /** 上传字段名，默认 file */
    name?: string;
    /** 额外表单字段 */
    data?: {
        [key: string]: any;
    };
    /** 跨域是否携带凭证（如 cookie） */
    withCredentials?: boolean;
    /** 接受的文件类型（同 input accept） */
    accept?: string;
    /** 是否可多选 */
    multiple?: boolean;
    /** 上传触发区子内容 */
    children?: React.ReactNode;
    /** 是否启用拖拽上传 */
    drag?: boolean;
}
export declare const Upload: React.FC<UploadProps>;
export default Upload;
//# sourceMappingURL=upload.d.ts.map