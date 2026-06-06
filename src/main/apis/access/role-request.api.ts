import { AuthezatApiRequestBuilder } from '../base/api-request.instance.ts';
import type { RequestStatus, RoleRequest, RoleRequestSave } from './role-request.models.ts';

export const postRoleRequest = AuthezatApiRequestBuilder()
    .setPath<{ roleSrl: number }>(({ roleSrl }) => `/access/roles/${roleSrl}/requests`)
    .setMethod('POST')
    .setBody<RoleRequestSave>()
    .setAudit('create')
    .build();

export const getOutboundRequests = AuthezatApiRequestBuilder()
    .setPath(() => `/access/roles/requests/outbound`)
    .setQuery<{ statuses: RequestStatus[] }>()
    .setAudit('access')
    .setResponse<RoleRequest[]>()
    .build();

export const getInboundRequests = AuthezatApiRequestBuilder()
    .setPath(() => `/access/roles/requests/inbound`)
    .setQuery<{ status: RequestStatus }>()
    .setAudit('access')
    .setResponse<RoleRequest[]>()
    .build();

export const patchApproveRequest = AuthezatApiRequestBuilder()
    .setMethod('PATCH')
    .setPath<{ requestSrl: number }>(({ requestSrl }) => `/access/roles/requests/${requestSrl}/approve`)
    .setAudit('modify')
    .build();

export const patchRejectRequest = AuthezatApiRequestBuilder()
    .setMethod('PATCH')
    .setPath<{ requestSrl: number }>(({ requestSrl }) => `/access/roles/requests/${requestSrl}/reject`)
    .setAudit('modify')
    .build();

export const deleteRequest = AuthezatApiRequestBuilder()
    .setMethod('DELETE')
    .setPath<{ requestSrl: number }>(({ requestSrl }) => `/access/roles/requests/${requestSrl}`)
    .setAudit('delete')
    .build();
