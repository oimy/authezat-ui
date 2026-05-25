import type { ReactNode } from "react";
import EndpointPage from "./main/pages/server/endpoint";
import EarthAsiaSvg from "@assets/icon/earth-asia.svg?react";
import AstronautSvg from "@assets/icon/astronaut.svg?react";
import RolePage from "@pages/server/role";

export interface RouteMilestone {
    title: string;
    path: string;
    page: () => ReactNode;
    icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
}

export const ROUTE_MILESTONES: RouteMilestone[] = [
    {
        title: "엔드포인트 관리",
        path: "/server/endpoint",
        page: EndpointPage,
        icon: EarthAsiaSvg,
    },
    {
        title: "역할 관리",
        path: "/server/role",
        page: RolePage,
        icon: AstronautSvg,
    },
];
