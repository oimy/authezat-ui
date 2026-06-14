import type { Role } from '../access/role.model.ts';

export type EndpointMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface Endpoint {
    srl: number;
    serverSrl: number;
    method: EndpointMethod;
    path: string;
    roles: Role[];
}

export interface EndpointVariable {
    name: string;
    type: string;
    required: boolean;
    description?: string;
}

export interface EndpointParameter {
    name: string;
    type: string;
    required: boolean;
    description?: string;
}

export interface EndpointSchema {
    name: string;
    type: string;
    propertyMap: Record<string, unknown>;
}

export interface EndpointRequestBody {
    contentType: string;
    schema?: EndpointSchema;
}

export interface EndpointResponseBody {
    status: number;
    description: string;
    contentType: string;
    type?: string;
    schema?: EndpointSchema;
}

export interface EndpointDetail {
    endpointSrl: number;
    tags: string[];
    operationId: string;
    summary?: string;
    description?: string;
    variables: EndpointVariable[];
    parameters: EndpointParameter[];
    requestBodies: EndpointRequestBody[];
    responseBodies: EndpointResponseBody[];
}

export interface EndpointDetailSave {
    tags: string[];
    operationId: string;
    summary?: string;
    description?: string;
    variables: EndpointVariable[];
    parameters: EndpointParameter[];
    requestBodies: EndpointRequestBody[];
    responseBodies: EndpointResponseBody[];
}

export interface EndpointSave {
    method: EndpointMethod;
    path: string;
    detail: EndpointDetailSave;
}
