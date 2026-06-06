import type { Role } from "../access/role.models.ts";

export type EndpointMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface Endpoint {
    srl: number;
    serverSrl: number;
    method: EndpointMethod;
    path: string;
    roles: Role[];
}

export interface EndpointSave {
    method: EndpointMethod | "";
    path: string;
}
