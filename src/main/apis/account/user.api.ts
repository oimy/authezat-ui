import { AuthezatApiRequestBuilder } from '@apis/base/api-request.instance';
import { User, UserModify, UserSave } from './user.model';

export const postUser = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath(() => `/account/users`)
    .setBody<UserSave>()
    .setAudit()
    .build();

export const getUsers = AuthezatApiRequestBuilder()
    .setMethod('GET')
    .setPath(() => `/account/users`)
    .setResponse<User[]>()
    .build();

export const patchUser = AuthezatApiRequestBuilder()
    .setMethod('PATCH')
    .setPath<{ srl: number }>(({ srl }) => `/account/users/${srl}`)
    .setBody<UserModify>()
    .setAudit()
    .build();
