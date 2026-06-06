import { useState } from "react";
import TabPartial from "./partials/tab.partial";
import RoleManagementPartial from "./partials/role-management.partial";

export default function RolePage() {
    const [mode, setMode] = useState<"role" | "server">("role");
    const [version, setVersion] = useState<number>(0);

    return (
        <section className="flex flex-col">
            <TabPartial mode={mode} onChange={setMode} onCreate={() => setVersion((prev) => prev + 1)} />
            {mode === "role" ? (
                <RoleManagementPartial version={version} />
            ) : (
                <RoleManagementPartial version={version} />
            )}
        </section>
    );
}
