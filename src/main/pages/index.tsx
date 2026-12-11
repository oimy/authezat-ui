import Header from '@components/header/index.tsx';
import Menu from '@components/menu/index.tsx';
import type { ReactNode } from 'react';
import { ROUTE_MILESTONES } from '../../routes.tsx';
import useMount from '../hooks/use-mount.ts';

export default function Page({ title, children }: { title: string; children: ReactNode }) {
    useMount(() => {
        document.title = title;
    });

    return (
        <main className="w-full h-full overflow-hidden bg-mist">
            <Menu routes={ROUTE_MILESTONES} />
            <Header title={title}></Header>
            <div
                className="fixed left-15 top-12 bg-white rounded-3xl shadow-[0_0_10px_rgba(0,0,0,0.07)]"
                style={{ width: 'calc(100% - 72px)', height: 'calc(100% - 60px)' }}
            >
                {children}
            </div>
        </main>
    );
}
