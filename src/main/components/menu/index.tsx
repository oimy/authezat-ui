import OiaSvg from '@assets/media/oia.svg?react';
import clsx from 'clsx';
import type { RouteMilestone } from '../../../routes';
import styles from './index.module.scss';

export default function Menu({ routes }: { routes: RouteMilestone[] }) {
    return (
        <aside className="w-15 fixed top-0 left-0 flex flex-col gap-3 p-2.5 text-sm">
            <a className="pb-10" href="/server/endpoint">
                <OiaSvg width={40} height={40} />
            </a>
            {routes.map((route) => (
                <a
                    className={clsx(
                        'h-10 flex items-center rounded-full pl-1',
                        styles.menuItem,
                        document.location.pathname == route.path && styles.active,
                    )}
                    key={route.path}
                    href={route.path}
                >
                    <route.icon className={clsx('w-8 h-8')} />
                    <span className={clsx('w-0 whitespace-nowrap invisible', styles.menuTitle)}>{route.title}</span>
                </a>
            ))}
        </aside>
    );
}
