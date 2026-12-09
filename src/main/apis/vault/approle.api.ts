import { AuthezatApiRequestBuilder } from '@apis/base/api-request.instance';
import type { AppRoleResponse } from './approle.model';

export const postAppRoleId = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath<{ approleName: string }>(
        ({ approleName }) => `/vault/auth/approle/${encodeURIComponent(approleName)}/role-id`,
    )
    .setResponse<AppRoleResponse<'roleId'>>()
    .build();

export const postAppSecretId = AuthezatApiRequestBuilder()
    .setMethod('POST')
    .setPath<{ approleName: string }>(
        ({ approleName }) => `/vault/auth/approle/${encodeURIComponent(approleName)}/secret-id`,
    )
    .setResponse<AppRoleResponse<'secretId'>>()
    .build();
