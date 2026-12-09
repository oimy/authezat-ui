import type { Endpoint } from '@apis/server/endpoint.model';
import { styles } from '../tailwind';

const methodStyles: Record<Endpoint['method'], string> = {
    GET: styles.methodGet,
    POST: styles.methodPost,
    PUT: styles.methodPut,
    PATCH: styles.methodPatch,
    DELETE: styles.methodDelete,
};

export default function EndpointTablePartial({
    endpoints,
    selectedEndpoint,
    isLoading,
    onSelectEndpoint,
}: {
    endpoints: Endpoint[];
    selectedEndpoint?: Endpoint;
    isLoading: boolean;
    onSelectEndpoint: (endpoint: Endpoint) => void;
}) {
    return (
        <div className="min-h-0 flex-1 overflow-y-auto">
            {isLoading ? (
                <div className="py-12 text-center text-sm text-slate-400">엔드포인트를 불러오는 중…</div>
            ) : endpoints.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-400">조건에 맞는 엔드포인트가 없습니다.</div>
            ) : (
                <ul className="flex flex-col gap-1">
                    {endpoints.map((endpoint) => (
                        <li key={endpoint.srl} className="flex min-w-0 items-center gap-2">
                            <button
                                type="button"
                                className={`group flex min-w-0 flex-1 items-center gap-3 rounded-lg border px-3 py-3 text-left transition-colors ${
                                    selectedEndpoint?.srl === endpoint.srl
                                        ? 'border-blue-200 bg-blue-50'
                                        : 'border-transparent hover:border-slate-100 hover:bg-slate-50'
                                }`}
                                onClick={() => onSelectEndpoint(endpoint)}
                            >
                                <span className={`${styles.methodBadge} ${methodStyles[endpoint.method]}`}>
                                    {endpoint.method}
                                </span>
                                <span className="min-w-0 flex-1 truncate font-mono text-xs text-slate-700">
                                    {endpoint.path}
                                </span>
                                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-500">
                                    {endpoint.roles.length} 역할
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
