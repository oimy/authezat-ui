import { useState } from 'react';
import RoleManagementPartial from './partials/role-management.partial';
import ServerManagementPartial from './partials/server-management.partial';
import TabPartial from './partials/tab.partial';

export default function AccessManagementPage() {
    const [mode, setMode] = useState<'role' | 'server'>('role');
    const [version, setVersion] = useState<number>(0);

    return (
        <section className="flex h-full w-full flex-col gap-6 overflow-auto p-[30px_34px] text-[#202b3c] max-[760px]:gap-4.5 max-[760px]:p-[20px_14px]">
            <header className="flex flex-wrap items-end justify-between gap-5">
                <div>
                    <p className="mb-1.25 text-[11px] font-bold tracking-[1.5px] text-[#7a8aa0]">ACCESS CONTROL</p>
                    <h1 className="m-0 text-[25px] font-bold tracking-[-0.8px] text-[#182538]">
                        {mode === 'role' ? '역할 관리' : '서버 관리'}
                    </h1>
                    <p className="mt-1.5 text-[13px] text-[#7a8798]">
                        {mode === 'role'
                            ? '역할을 살펴보고 접근 권한 요청을 관리합니다.'
                            : '서버 역할과 서버 접근 요청을 관리합니다.'}
                    </p>
                </div>
                <TabPartial mode={mode} onChange={setMode} onCreate={() => setVersion((prev) => prev + 1)} />
            </header>
            {mode === 'role' ? (
                <RoleManagementPartial version={version} />
            ) : (
                <ServerManagementPartial version={version} />
            )}
        </section>
    );
}
