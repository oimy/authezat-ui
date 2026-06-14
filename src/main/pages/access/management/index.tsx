import { useState } from 'react';
import RoleManagementPartial from './partials/role-management.partial';
import ServerManagementPartial from './partials/server-management.partial';
import TabPartial from './partials/tab.partial';

export default function AccessManagementPage() {
    const [mode, setMode] = useState<'role' | 'server'>('role');
    const [version, setVersion] = useState<number>(0);

    return (
        <section className="flex flex-col">
            <TabPartial mode={mode} onChange={setMode} onCreate={() => setVersion((prev) => prev + 1)} />
            {mode === 'role' ? (
                <RoleManagementPartial version={version} />
            ) : (
                <ServerManagementPartial version={version} />
            )}
        </section>
    );
}
