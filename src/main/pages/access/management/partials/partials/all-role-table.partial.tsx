import { postRoleRequest } from '@apis/access/role-request.api';
import type { Role } from '@apis/access/role.model';
import SearchSvg from '@assets/icon/search.svg?react';
import useRequest from '@hooks/use-request';
import { useMemo, useState } from 'react';
import { styles } from '../../tailwind';

export default function AllRoleTablePartial({
    roles,
    onRequest,
}: {
    roles: Role[];
    onRequest: (role: Role) => void;
}) {
    const [query, setQuery] = useState('');
    const [requestContent, setRequestContent] = useState('');
    const [selectedRole, setSelectedRole] = useState<Role>();
    const [error, setError] = useState('');
    const { fetch: fetchPostRoleRequest, loading } = useRequest(postRoleRequest);
    const visibleRoles = useMemo(
        () => roles.filter((role) => role.name.toLowerCase().includes(query.trim().toLowerCase())),
        [query, roles],
    );

    const handleRequest = async (role: Role) => {
        try {
            const accessType = role.name.endsWith('_SERVER') ? 'SERVER' : 'ROLE';
            await fetchPostRoleRequest({
                path: { roleSrl: role.srl },
                body: { accessType, content: requestContent.trim() },
            });
            onRequest(role);
            setSelectedRole(undefined);
            setRequestContent('');
            setError('');
        } catch {
            setError('요청을 보내지 못했습니다. 다시 시도해 주세요.');
        }
    };

    return (
        <section className={styles.panel}>
            <header className={styles.panelHeader}>
                <div>
                    <h2>요청 가능한 항목</h2>
                    <p>필요한 역할을 선택해 접근을 요청하세요.</p>
                </div>
                <span className={styles.count}>{visibleRoles.length}</span>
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
            <ul className={styles.list}>
                {visibleRoles.map((role) => (
                    <li key={role.srl}>
                        <button
                            type="button"
                            className={`${styles.item} ${styles.itemButton} ${
                                selectedRole?.srl === role.srl ? styles.itemSelected : ''
                            }`}
                            aria-expanded={selectedRole?.srl === role.srl}
                            onClick={() => {
                                setSelectedRole((current) => (current?.srl === role.srl ? undefined : role));
                                setRequestContent('');
                                setError('');
                            }}
                        >
                            <span className={styles.itemMain}>
                                <span className={styles.itemName}>{role.name}</span>
                                <span className={styles.itemCaption}>접근 요청</span>
                            </span>
                            <span className={styles.status}>요청</span>
                        </button>
                        {selectedRole?.srl === role.srl && (
                            <div className={styles.detail}>
                                <label className={styles.field}>
                                    요청 사유
                                    <textarea
                                        rows={3}
                                        value={requestContent}
                                        onChange={(event) => setRequestContent(event.target.value)}
                                        placeholder="요청이 필요한 이유를 입력하세요."
                                    />
                                </label>
                                {error && <p className={styles.error} role="alert">{error}</p>}
                                <div className={styles.actionGroup}>
                                    <button
                                        type="button"
                                        className={`${styles.actionButton} ${styles.actionPrimary}`}
                                        disabled={loading || !requestContent.trim()}
                                        onClick={() => handleRequest(role)}
                                    >
                                        {loading ? '전송 중…' : '요청 보내기'}
                                    </button>
                                    <button
                                        type="button"
                                        className={styles.actionButton}
                                        onClick={() => {
                                            setSelectedRole(undefined);
                                            setRequestContent('');
                                            setError('');
                                        }}
                                    >
                                        취소
                                    </button>
                                </div>
                            </div>
                        )}
                    </li>
                ))}
                {visibleRoles.length === 0 && (
                    <li className={styles.empty}>
                        {query ? '검색 결과가 없습니다.' : '요청할 수 있는 항목이 없습니다.'}
                    </li>
                )}
            </ul>
        </section>
    );
}
