export type AccessType = 'ROLE' | 'SERVER';
export type RequestStatus = 'PENDING' | 'APPROVE' | 'REJECT';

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
