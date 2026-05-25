import { AuthezatApiRequestBuilder } from "../base/api-request.instance.ts";
import type { Role, RoleSave } from "./models.ts";

export const getRolesByEndpointSrl = AuthezatApiRequestBuilder()
    .setPath<{ endpointSrl: number }>(({ endpointSrl }) => `/server/endpoints/${endpointSrl}/roles`)
    .setResponse<Role[]>()
    .build();

export const getAllRoles = AuthezatApiRequestBuilder()
    .setPath(() => `/access/roles`)
    .setResponse<Role[]>()
    .build();

export const getSelfRoles = AuthezatApiRequestBuilder()
    .setPath(() => `/access/roles/self`)
    .setResponse<Role[]>()
    .setAudit("access")
    .build();

export const postRole = AuthezatApiRequestBuilder()
    .setMethod("POST")
    .setPath(() => `/access/roles`)
    .setBody<RoleSave>()
    .setAudit("create")
    .build();
