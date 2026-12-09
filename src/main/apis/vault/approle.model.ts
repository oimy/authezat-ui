export interface AppRoleResponse<Key extends 'roleId' | 'secretId'> {
    data: Record<Key, string>;
}
