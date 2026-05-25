import { AuthezatApiRequestBuilder } from "../base/api-request.instance.ts";
import type { Endpoint, EndpointSave, Server } from "./models.ts";

export const getServers = AuthezatApiRequestBuilder()
    .setPath(() => `/server/servers`)
    .setResponse<Server[]>()
    .setAudit("access")
    .build();

export const getEndpointsByServerSrl = AuthezatApiRequestBuilder()
    .setPath<{ serverSrl: number }>(({ serverSrl }) => `/server/servers/${serverSrl}/endpoints`)
    .setResponse<Endpoint[]>()
    .setAudit("access")
    .build();

export const postEndpointByServerSrl = AuthezatApiRequestBuilder()
    .setPath<{ serverSrl: number }>(({ serverSrl }) => `/server/servers/${serverSrl}/endpoints`)
    .setMethod("POST")
    .setBody<EndpointSave>()
    .setAudit("create")
    .build();

export const postEndpointRole = AuthezatApiRequestBuilder()
    .setPath<{ endpointSrl: number; roleSrl: number }>(
        ({ endpointSrl, roleSrl }) => `/server/endpoints/${endpointSrl}/roles/${roleSrl}`,
    )
    .setMethod("POST")
    .setAudit("create")
    .build();

export const deleteEndpointRole = AuthezatApiRequestBuilder()
    .setPath<{ endpointSrl: number; roleSrl: number }>(
        ({ endpointSrl, roleSrl }) => `/server/endpoints/${endpointSrl}/roles/${roleSrl}`,
    )
    .setMethod("DELETE")
    .setAudit("delete")
    .build();
