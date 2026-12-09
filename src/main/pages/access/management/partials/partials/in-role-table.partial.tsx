import { patchApproveRequest, patchRejectRequest } from '@apis/access/role-request.api';
import SearchSvg from '@assets/icon/search.svg?react';
import useRequest from '@hooks/use-request';
import { useMemo, useState } from 'react';
import type { BoundRole } from '../role-management.partial';
import { styles } from '../../tailwind';

export default function InRoleTablePartial({
    inboundRoles,
    onAction,
}: {
    inboundRoles: BoundRole[];
    onAction: () => void;
}) {
    const [query, setQuery] = useState('');
    const [expandedRequest, setExpandedRequest] = useState<number>();
    const [error, setError] = useState('');
    const { fetch: fetchPatchApproveRequest, loading: isApproving } = useRequest(patchApproveRequest);
    const { fetch: fetchPatchRejectRequest, loading: isRejecting } = useRequest(patchRejectRequest);
    const visibleRequests = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();
        return inboundRoles.filter(
            (request) =>
                request.name.toLowerCase().includes(normalizedQuery) ||
                request.userName?.toLowerCase().includes(normalizedQuery),
        );
    }, [inboundRoles, query]);

    const handleAction = async (request: BoundRole, action: 'approve' | 'reject') => {
        try {
            if (action === 'approve') {
                await fetchPatchApproveRequest({ path: { requestSrl: request.srl } });
            } else {
                await fetchPatchRejectRequest({ path: { requestSrl: request.srl } });
            }
            setExpandedRequest(undefined);
            setError('');
            onAction();
        } catch {
            setError('요청을 처리하지 못했습니다. 다시 시도해 주세요.');
        }
    };

    return (
        <section className={styles.panel}>
            <header className={styles.panelHeader}>
                <div>
                    <h2>받은 요청</h2>
                    <p>접근 요청을 검토하고 승인하거나 거절합니다.</p>
                </div>
                <span className={styles.count}>{visibleRequests.length}</span>
            </header>
            <label className={styles.search}>
                <SearchSvg aria-hidden="true" />
                <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="역할 또는 사용자 검색"
                    aria-label="역할 또는 사용자 검색"
                />
            </label>
            {error && <p className={styles.error} role="alert">{error}</p>}
            <ul className={styles.list}>
                {visibleRequests.map((request) => (
                    <li key={request.srl}>
                        <button
                            type="button"
                            className={`${styles.item} ${styles.itemButton} ${
                                expandedRequest === request.srl ? styles.itemSelected : ''
                            }`}
                            aria-expanded={expandedRequest === request.srl}
                            onClick={() =>
                                setExpandedRequest((current) => (current === request.srl ? undefined : request.srl))
                            }
                        >
                            <span className={styles.itemMain}>
                                <span className={styles.itemName}>{request.name}</span>
                                <span className={styles.itemCaption}>{request.userName || '알 수 없는 사용자'}</span>
                            </span>
                            <span className={`${styles.status} ${styles.statusPending}`}>승인 대기</span>
                        </button>
                        {expandedRequest === request.srl && (
                            <div className={styles.detail}>
                                <p>{request.content}</p>
                                {request.reason && <p>요청 사유: {request.reason}</p>}
                                <div className={styles.actionGroup}>
                                    <button
                                        type="button"
                                        className={`${styles.actionButton} ${styles.actionPrimary}`}
                                        disabled={isApproving || isRejecting}
                                        onClick={() => handleAction(request, 'approve')}
                                    >
                                        승인
                                    </button>
                                    <button
                                        type="button"
                                        className={`${styles.actionButton} ${styles.actionDanger}`}
                                        disabled={isApproving || isRejecting}
                                        onClick={() => handleAction(request, 'reject')}
                                    >
                                        거절
                                    </button>
                                </div>
                            </div>
                        )}
                    </li>
                ))}
                {visibleRequests.length === 0 && (
                    <li className={styles.empty}>
                        {query ? '검색 결과가 없습니다.' : '대기 중인 요청이 없습니다.'}
                    </li>
                )}
            </ul>
        </section>
    );
}
