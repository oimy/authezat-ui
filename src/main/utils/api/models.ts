export type RequestMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "HEAD" | "OPTIONS";

export interface ApiRequestBody {
    type: string;
    ref: string;
}

export interface ApiResponseContent {
    type: string;
    ref: string;
}

export interface ApiResponse {
    status: number;
    description: string;
    type?: string;
    ref?: string;
}

export interface ApiParameter {
    name: string;
    required: boolean;
    type: string;
}

export interface ApiVariable {
    name: string;
    required: boolean;
    type: string;
}

export interface Api {
    method: RequestMethod;
    path: string;
    tags: string[];
    operationId: string;
    parameters: ApiParameter[];
    variables: ApiVariable[];
    responses: ApiResponse[];
}
