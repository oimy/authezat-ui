import { RequestStatus } from '@apis/access/role-request.model';
import type { Role } from '@apis/access/role.model';
import SearchSvg from '@assets/icon/search.svg?react';
import { useMemo, useState } from 'react';
import type { BoundRole } from '../role-management.partial';
import { styles } from '../../tailwind';

const getStatusLabel = (status: RequestStatus) => {
    switch (status) {
        case 'PENDING':
            return '승인 대기';
        case 'APPROVE':
            return '승인됨';
        case 'REJECT':
            return '거절됨';
    }
};

const getStatusClass = (status: RequestStatus) => {
    switch (status) {
        case 'PENDING':
            return styles.statusPending;
        case 'APPROVE':
            return styles.statusApproved;
        case 'REJECT':
            return styles.statusRejected;
    }
};

export default function MyRoleTablePartial({
    roles,
    outboundRoles,
}: {
    roles: Role[];
    outboundRoles: BoundRole[];
}) {
    const [query, setQuery] = useState('');
    const [expandedRequest, setExpandedRequest] = useState<number>();
    const normalizedQuery = query.trim().toLowerCase();
    const visibleRoles = useMemo(
        () => roles.filter((role) => role.name.toLowerCase().includes(normalizedQuery)),
        [normalizedQuery, roles],
    );
    const visibleRequests = useMemo(
        () =>
            outboundRoles.filter((role) => role.name?.toLowerCase().includes(normalizedQuery)),
        [normalizedQuery, outboundRoles],
    );

    return (
        <section className={styles.panel}>
            <header className={styles.panelHeader}>
                <div>
                    <h2>내 접근</h2>
                    <p>보유한 역할과 보낸 요청의 상태입니다.</p>
                </div>
                <span className={styles.count}>{roles.length}</span>
            </header>
            <label className={styles.search}>
                <SearchSvg aria-hidden="true" />
                <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="역할 이름 검색"
                    aria-label="역할 이름 검색"
                />
            </label>

            <div className="flex flex-col gap-3">
                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-500">보유 역할</span>
                        <span className={styles.itemCaption}>{visibleRoles.length}</span>
                    </div>
                    <ul className={styles.list}>
                        {visibleRoles.map((role) => (
                            <li key={role.srl} className={styles.item}>
                                <span className={styles.itemName}>{role.name}</span>
                                <span className={styles.status}>보유 중</span>
                            </li>
                        ))}
                        {visibleRoles.length === 0 && (
                            <li className={styles.empty}>
                                {query ? '검색 결과가 없습니다.' : '보유한 역할이 없습니다.'}
                            </li>
                        )}
                    </ul>
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-500">보낸 요청</span>
                        <span className={styles.itemCaption}>{visibleRequests.length}</span>
                    </div>
                    <ul className={styles.list}>
                        {visibleRequests.map((role) => (
                            <li key={role.srl}>
                                <button
                                    type="button"
                                    className={`${styles.item} ${styles.itemButton} ${
                                        expandedRequest === role.srl ? styles.itemSelected : ''
                                    }`}
                                    aria-expanded={expandedRequest === role.srl}
                                    onClick={() =>
                                        setExpandedRequest((current) => (current === role.srl ? undefined : role.srl))
                                    }
                                >
                                    <span className={styles.itemMain}>
                                        <span className={styles.itemName}>{role.name}</span>
                                        <span className={styles.itemCaption}>요청 내역 보기</span>
                                    </span>
                                    <span className={`${styles.status} ${getStatusClass(role.status)}`}>
                                        {getStatusLabel(role.status)}
                                    </span>
                                </button>
                                {expandedRequest === role.srl && (
                                    <div className={styles.detail}>
                                        <p>{role.content}</p>
                                        {role.reason && <p>처리 사유: {role.reason}</p>}
                                    </div>
                                )}
                            </li>
                        ))}
                        {visibleRequests.length === 0 && (
                            <li className={styles.empty}>보낸 요청이 없습니다.</li>
                        )}
                    </ul>
                </div>
            </div>
        </section>
    );
}
