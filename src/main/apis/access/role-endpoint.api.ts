import { AuthezatApiRequestBuilder } from '@apis/base/api-request.instance';
import { type RoleEndpointSave } from './role-endpoint.models';

export const postRoleEndpoint = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath(() => `/access/role-endpoints`)
    .setBody<RoleEndpointSave>()
    .setAudit('create')
    .build();
