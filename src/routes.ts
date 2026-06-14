import AstronautSvg from '@assets/icon/astronaut.svg?react';
import EarthAsiaSvg from '@assets/icon/earth-asia.svg?react';
import AccessManagementPage from '@pages/access/management';
import type { ReactNode } from 'react';
import EndpointPage from './main/pages/server/endpoint';

export interface RouteMilestone {
    title: string;
    path: string;
    page: () => ReactNode;
    icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
}

export const ROUTE_MILESTONES: RouteMilestone[] = [
    {
        title: '엔드포인트 관리',
        path: '/server/endpoint',
        page: EndpointPage,
        icon: EarthAsiaSvg,
    },
    {
        title: '접근 관리',
        path: '/access/management',
        page: AccessManagementPage,
        icon: AstronautSvg,
    },
];
