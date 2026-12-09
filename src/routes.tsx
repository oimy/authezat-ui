import AstronautSvg from '@assets/icon/astronaut.svg?react';
import ClipboardUserSvg from '@assets/icon/clipboard-user.svg?react';
import DoorOpenSvg from '@assets/icon/door-open.svg?react';
import EarthAsiaSvg from '@assets/icon/earth-asia.svg?react';
import HandcuffsSvg from '@assets/icon/handcuffs.svg?react';
import QrcodeSvg from '@assets/icon/qrcode.svg?react';
import AccessManagementPage from '@pages/access/management';
import AccountManagementPage from '@pages/account';
import HomePage from '@pages/home';
import type { ReactNode } from 'react';
import EndpointPage from './main/pages/server/endpoint';
import VaultApplicationPage from './main/pages/vault/application';
import VaultAppRolePage from './main/pages/vault/approle';

export interface RouteMilestone {
    title: string;
    path: string;
    page: ReactNode;
    icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    hasSeparator?: boolean;
    width: number;
    height: number;
    disabled?: boolean;
}

export const ROUTE_MILESTONES: RouteMilestone[] = [
    {
        title: '경로',
        path: '/endpoint',
        page: <EndpointPage />,
        icon: EarthAsiaSvg,
        width: 25,
        height: 25,
    },
    {
        title: '역할',
        path: '/role',
        page: <AccessManagementPage />,
        icon: AstronautSvg,
        hasSeparator: true,
        width: 25,
        height: 25,
    },
    {
        title: '접근',
        path: '/access',
        page: <AccessManagementPage />,
        icon: DoorOpenSvg,
        width: 22,
        height: 25,
        disabled: true,
    },
    {
        title: '세션',
        path: '/access',
        page: <AccessManagementPage />,
        icon: QrcodeSvg,
        hasSeparator: true,
        width: 25,
        height: 25,
        disabled: true,
    },
    {
        title: '방어',
        path: '/access',
        page: <AccessManagementPage />,
        icon: HandcuffsSvg,
        width: 22,
        height: 25,
        disabled: true,
    },
    {
        title: '계정',
        path: '/account',
        page: <AccountManagementPage />,
        icon: ClipboardUserSvg,
        width: 25,
        height: 25,
    },
    {
        title: 'Vault App',
        path: '/vault/application',
        page: <VaultApplicationPage />,
        icon: ClipboardUserSvg,
        hasSeparator: true,
        width: 25,
        height: 25,
    },
    {
        title: 'AppRole',
        path: '/vault/approle',
        page: <VaultAppRolePage />,
        icon: QrcodeSvg,
        width: 25,
        height: 25,
    },
    {
        title: '홈',
        path: '/',
        page: <HomePage />,
        icon: ClipboardUserSvg,
        width: 25,
        height: 25,
    },
];
