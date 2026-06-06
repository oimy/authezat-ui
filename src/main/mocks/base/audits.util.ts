import { ApiAudit } from '@apis/base/api-request.models';

export const checkAuditHeaders = (audit: ApiAudit, headers: Headers) => {
    if (audit === 'create' && !headers.has('x-created-by')) {
        return false;
    }
    if (audit === 'modify' && !headers.has('x-modified-by')) {
        return false;
    }
    if (audit === 'access' && !headers.has('x-accessed-by')) {
        return false;
    }
    if (audit === 'delete' && !headers.has('x-deleted-by')) {
        return false;
    }
    return true;
};

export const checkAuditRequest = (request: Request): boolean => {
    let audit: ApiAudit | undefined = undefined;
    if (request.method === 'POST') {
        audit = 'create';
    } else if (request.method === 'PUT' || request.method === 'PATCH') {
        audit = 'modify';
    } else if (request.method === 'GET') {
        audit = 'access';
    } else if (request.method === 'DELETE') {
        audit = 'delete';
    } else {
        return false;
    }
    if (!audit) {
        return false;
    }
    return checkAuditHeaders(audit, request.headers);
};
