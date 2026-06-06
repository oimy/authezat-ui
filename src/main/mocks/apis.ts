import { setupWorker } from 'msw/browser';
import accessRoleEndpointMocks from './access/role-endpoint.mocks';
import accessRoleRequestMocks from './access/role-request.mocks';
import accessRoleMocks from './access/role.mocks';
import authSigninMocks from './auth/signin.mocks';
import serverEndpointMocks from './server/endpoint.mocks';
import serverServerMocks from './server/server.mocks';

const authMocks = [...authSigninMocks];

const serverMocks = [...serverServerMocks, ...serverEndpointMocks];

const accessMocks = [...accessRoleMocks, ...accessRoleEndpointMocks, ...accessRoleRequestMocks];

const mocks = [...authMocks, ...serverMocks, ...accessMocks];

export const worker = setupWorker(...mocks);
