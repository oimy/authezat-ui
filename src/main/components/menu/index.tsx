import OiaSvg from '@assets/media/oia.svg?react';
import clsx from 'clsx';
import { Fragment } from 'react';
import type { RouteMilestone } from '../../../routes';

export default function Menu({ routes }: { routes: RouteMilestone[] }) {
    const currentPath = document.location.pathname;

    return (
        <aside className="w-fit h-full fixed top-4 left-0 flex flex-col gap-3 text-sm">
            <a className="w-15 h-15 flex flex-col items-center" href="/">
                <OiaSvg width={40} height={40} />
            </a>
            <div className="w-15 h-5 flex items-center justify-center">
                <hr className="w-5 text-gray-ccc" />
            </div>
            {routes
                .filter((route) => route.path !== '/')
                .map((route) => {
                    const isActive = currentPath === route.path;
                    const isDisabled = Boolean(route.disabled);

                    return (
                        <Fragment key={route.path}>
                            {isDisabled ? (
                                <div
                                    aria-disabled="true"
                                    className="w-15 h-15 flex flex-col gap-2.5 items-center justify-center opacity-40 cursor-not-allowed select-none"
                                >
                                    <route.icon style={{ width: route.width + 'px', height: route.height + 'px' }} />
                                    {!isActive && <p className="text-xs">{route.title}</p>}
                                </div>
                            ) : (
                                <a
                                    className={clsx(
                                        'w-15 h-15 flex flex-col gap-2.5 items-center justify-center',
                                        isActive && 'fill-black [&_svg]:animate-menu-pop',
                                    )}
                                    href={route.path}
                                >
                                    <route.icon style={{ width: route.width + 'px', height: route.height + 'px' }} />
                                    {!isActive && <p className="text-xs">{route.title}</p>}
                                </a>
                            )}
                            {route.hasSeparator && (
                                <div className="w-15 h-5 flex items-center justify-center">
                                    <hr className="w-5 text-gray-ccc" />
                                </div>
                            )}
                        </Fragment>
                    );
                })}
        </aside>
    );
}
