export interface User {
    srl: number;
    name: string;
    email: string;
}

export interface UserSave {
    username: string;
    password: string;
    name: string;
    email: string;
}

export interface UserModify {
    name: string;
    email: string;
}
