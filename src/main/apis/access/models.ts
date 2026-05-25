export interface Role {
    srl: number;
    name: string;
}

export interface RoleSave {
    name: string;
}

export type AccessType = "ROLE" | "SERVER";
export type RequestStatus = "PENDING" | "APPROVE" | "REJECT";

export interface RoleRequest {
    srl: number;
    roleSrl: number;
    userName?: string;
    accessType: AccessType;
    content: string;
    status: RequestStatus;
    reason?: string;
}

export interface RoleRequestSave {
    accessType: AccessType;
    content: string;
}

export interface RoleEndpointSave {
    roleSrl: number;
    endpointSrl: number;
}
