export type RequestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

export interface ApiSchema {
    name: string;
    type: string;
    propertyMap: Record<string, unknown>;
}

export interface ApiRequestBody {
    contentType: string;
    schema?: ApiSchema;
}

export interface ApiResponseBody {
    status: number;
    description: string;
    contentType: string;
    type?: string;
    schema?: ApiSchema;
}

export interface ApiParameter {
    name: string;
    type: string;
    required: boolean;
    description?: string;
}

export interface ApiVariable {
    name: string;
    type: string;
    required: boolean;
    description?: string;
}

export interface Api {
    method: RequestMethod;
    path: string;
    tags: string[];
    operationId: string;
    summary?: string;
    description?: string;
    parameters: ApiParameter[];
    variables: ApiVariable[];
    requestBodies: ApiRequestBody[];
    responseBodies: ApiResponseBody[];
}
