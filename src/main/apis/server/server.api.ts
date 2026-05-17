import { AuthezatApiRequestBuilder } from "../base/api-request.instance.ts";
import type { Server } from "./models.ts";

export const getServer = AuthezatApiRequestBuilder()
    .setPath<{ serverSrl: number }>(({ serverSrl }) => `/server/servers/${serverSrl}`)
    .setResponse<Server>()
    .build();
