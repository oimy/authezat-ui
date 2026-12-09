import { getRolesByEndpointSrl, getSelfRoles } from '@apis/access/role.api';
import type { Role } from '@apis/access/role.model';
import { deleteEndpointRole, getEndpointDetail, postEndpointRole } from '@apis/server/endpoint.api';
import type { Endpoint, EndpointDetail, EndpointMethod } from '@apis/server/endpoint.model';
import useMount from '@hooks/use-mount';
import useRequest from '@hooks/use-request';
import { useEffect, useState, type ReactNode } from 'react';
import { styles } from '../tailwind';

const methodStyles: Record<EndpointMethod, string> = {
    GET: styles.methodGet,
    POST: styles.methodPost,
    PUT: styles.methodPut,
    PATCH: styles.methodPatch,
    DELETE: styles.methodDelete,
};

function DetailSection({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className={styles.detailSection}>
            <h3>{title}</h3>
            {children}
        </section>
    );
}

function FieldTable({ fields }: { fields: { name: string; type: string; required: boolean; description?: string }[] }) {
    if (fields.length === 0) return <p className={styles.emptyState}>정의된 항목이 없습니다.</p>;
    return (
        <div className={styles.tableWrap}>
            <table className={styles.fieldTable}>
                <thead>
                    <tr>
                        <th>이름</th>
                        <th>형식</th>
                        <th>설명</th>
                    </tr>
                </thead>
                <tbody>
                    {fields.map((field) => (
                        <tr key={field.name}>
                            <td>
                                {field.name}
                                {field.required && <span className={styles.required}>필수</span>}
                            </td>
                            <td>
                                <code>{field.type || '–'}</code>
                            </td>
                            <td>{field.description || '–'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function EndpointSidebarPartial({
    endpoint,
    onChange,
    onClose,
}: {
    endpoint?: Endpoint;
    onChange: () => void;
    onClose: () => void;
}) {
    const [loadedDetail, setLoadedDetail] = useState<{
        endpointSrl: number;
        roles: Role[];
        detail?: EndpointDetail | null;
        error?: string;
    }>();
    const [myRoles, setMyRoles] = useState<Role[]>([]);
    const [selectedRole, setSelectedRole] = useState<{ endpointSrl: number; roleSrl: string }>();
    const [roleError, setRoleError] = useState<{ endpointSrl?: number; message: string }>();
    const { fetch: fetchGetRolesByEndpointSrl } = useRequest(getRolesByEndpointSrl);
    const { fetch: fetchGetSelfRoles } = useRequest(getSelfRoles);
    const { fetch: fetchGetEndpointDetail } = useRequest(getEndpointDetail);
    const { fetch: fetchPostEndpointRole } = useRequest(postEndpointRole);
    const { fetch: fetchDeleteEndpointRole } = useRequest(deleteEndpointRole);

    useMount(() => {
        fetchGetSelfRoles({})
            .then(setMyRoles)
            .catch(() => setRoleError({ message: '역할 목록을 불러오지 못했습니다.' }));
    });

    const endpointSrl = endpoint?.srl;
    useEffect(() => {
        if (endpointSrl === undefined) return;
        let isCurrent = true;

        Promise.all([
            fetchGetRolesByEndpointSrl({ path: { endpointSrl } }),
            fetchGetEndpointDetail({ path: { endpointSrl } }),
        ])
            .then(([roles, detail]) => {
                if (!isCurrent) return;
                setLoadedDetail({ endpointSrl, roles, detail });
            })
            .catch(() => {
                if (isCurrent) {
                    setLoadedDetail({
                        endpointSrl,
                        roles: [],
                        error: '엔드포인트 상세 정보를 불러오지 못했습니다.',
                    });
                }
            });

        return () => {
            isCurrent = false;
        };
    }, [endpointSrl, fetchGetEndpointDetail, fetchGetRolesByEndpointSrl]);

    const endpointLoad =
        endpointSrl !== undefined && loadedDetail?.endpointSrl === endpointSrl ? loadedDetail : undefined;
    const endpointRoles = endpointLoad?.roles ?? [];
    const endpointDetail = endpointLoad?.detail;
    const error = endpointLoad?.error;
    const isLoading = endpointSrl !== undefined && endpointLoad === undefined;
    const selectedRoleSrl =
        endpointSrl !== undefined && selectedRole?.endpointSrl === endpointSrl ? selectedRole.roleSrl : '';
    const visibleRoleError =
        roleError && (roleError.endpointSrl === undefined || roleError.endpointSrl === endpointSrl)
            ? roleError.message
            : '';
    const availableRoles = myRoles.filter((role) => !endpointRoles.some((assigned) => assigned.srl === role.srl));

    const handleAddRole = async () => {
        const role = myRoles.find((item) => item.srl === Number(selectedRoleSrl));
        if (!endpoint || !role) return;
        try {
            await fetchPostEndpointRole({ path: { endpointSrl: endpoint.srl, roleSrl: role.srl } });
            setLoadedDetail((current) =>
                current?.endpointSrl === endpoint.srl ? { ...current, roles: [...current.roles, role] } : current,
            );
            setSelectedRole({ endpointSrl: endpoint.srl, roleSrl: '' });
            setRoleError(undefined);
            onChange();
        } catch {
            setRoleError({ endpointSrl: endpoint.srl, message: '역할을 추가하지 못했습니다. 다시 시도해 주세요.' });
        }
    };

    const handleRemoveRole = async (role: Role) => {
        if (!endpoint || role.name.endsWith('_SERVER')) return;
        if (!window.confirm(`${role.name} 역할을 이 엔드포인트에서 삭제할까요?`)) return;
        try {
            await fetchDeleteEndpointRole({ path: { endpointSrl: endpoint.srl, roleSrl: role.srl } });
            setLoadedDetail((current) =>
                current?.endpointSrl === endpoint.srl
                    ? { ...current, roles: current.roles.filter((item) => item.srl !== role.srl) }
                    : current,
            );
            setRoleError(undefined);
            onChange();
        } catch {
            setRoleError({ endpointSrl: endpoint.srl, message: `${role.name} 역할을 삭제하지 못했습니다.` });
        }
    };

    if (!endpoint) return null;

    return (
        <div className={styles.backdrop} onMouseDown={onClose}>
            <aside
                className={styles.sidebarPanel}
                role="dialog"
                aria-modal="true"
                aria-label={`${endpoint.method} ${endpoint.path} 상세`}
                onMouseDown={(event) => event.stopPropagation()}
            >
                <header className={styles.sidebarHeader}>
                    <div className={styles.sidebarEndpointHeading}>
                        <span className={`${styles.sidebarMethodBadge} ${methodStyles[endpoint.method]}`}>
                            {endpoint.method}
                        </span>
                        <code>{endpoint.path}</code>
                    </div>
                    <button
                        type="button"
                        className={styles.sidebarCloseButton}
                        onClick={onClose}
                        aria-label="상세 닫기"
                    >
                        ×
                    </button>
                </header>

                <div className={styles.sidebarContent}>
                    {isLoading ? (
                        <p className={styles.emptyState}>상세 정보를 불러오는 중…</p>
                    ) : error ? (
                        <p className={styles.error} role="alert">
                            {error}
                        </p>
                    ) : !endpointDetail ? null : (
                        <>
                            <div className={styles.intro}>
                                <div className={styles.tags}>
                                    {endpointDetail?.operationId && <span>{endpointDetail.operationId}</span>}
                                    {endpointDetail?.tags.map((tag) => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>
                                <h2>{endpointDetail?.summary || '설명 없음'}</h2>
                                <p>
                                    {endpointDetail?.description ||
                                        'Swagger 문서에 상세 설명이 등록되어 있지 않습니다.'}
                                </p>
                            </div>

                            <DetailSection title="경로 변수">
                                <FieldTable fields={endpointDetail?.variables ?? []} />
                            </DetailSection>
                            <DetailSection title="요청 파라미터">
                                <FieldTable fields={endpointDetail?.parameters ?? []} />
                            </DetailSection>
                            <DetailSection title="요청 본문">
                                {endpointDetail?.requestBodies.length ? (
                                    endpointDetail.requestBodies.map((body, index) => (
                                        <div className={styles.schemaBlock} key={`${body.contentType}-${index}`}>
                                            <span>{body.contentType}</span>
                                            {body.schema ? (
                                                <pre>{JSON.stringify(body.schema, null, 2)}</pre>
                                            ) : (
                                                <p className={styles.emptyState}>스키마가 정의되어 있지 않습니다.</p>
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    <p className={styles.emptyState}>요청 본문이 없습니다.</p>
                                )}
                            </DetailSection>
                            <DetailSection title="응답">
                                {endpointDetail?.responseBodies.length ? (
                                    endpointDetail.responseBodies.map((body, index) => (
                                        <div className={styles.responseBlock} key={`${body.status}-${index}`}>
                                            <div>
                                                <strong>{body.status}</strong>
                                                <span>{body.description || '응답'}</span>
                                                <span>{body.contentType}</span>
                                            </div>
                                            {body.schema && <pre>{JSON.stringify(body.schema, null, 2)}</pre>}
                                        </div>
                                    ))
                                ) : (
                                    <p className={styles.emptyState}>정의된 응답이 없습니다.</p>
                                )}
                            </DetailSection>
                            <DetailSection title="접근 역할">
                                <p className={styles.roleHint}>이 엔드포인트에 접근할 수 있는 역할입니다.</p>
                                <ul className={styles.roleList}>
                                    {endpointRoles.map((role) => (
                                        <li key={role.srl}>
                                            <span>{role.name}</span>
                                            {role.name.endsWith('_SERVER') ? (
                                                <span className={styles.systemRole}>시스템</span>
                                            ) : (
                                                <button type="button" onClick={() => handleRemoveRole(role)}>
                                                    삭제
                                                </button>
                                            )}
                                        </li>
                                    ))}
                                    {endpointRoles.length === 0 && (
                                        <li className={styles.emptyState}>부여된 역할이 없습니다.</li>
                                    )}
                                </ul>
                                <div className={styles.addRole}>
                                    <select
                                        value={selectedRoleSrl}
                                        onChange={(event) =>
                                            setSelectedRole({ endpointSrl: endpoint.srl, roleSrl: event.target.value })
                                        }
                                        aria-label="추가할 역할 선택"
                                    >
                                        <option value="">추가할 역할 선택</option>
                                        {availableRoles.map((role) => (
                                            <option key={role.srl} value={role.srl}>
                                                {role.name}
                                            </option>
                                        ))}
                                    </select>
                                    <button type="button" disabled={!selectedRoleSrl} onClick={handleAddRole}>
                                        역할 추가
                                    </button>
                                </div>
                                {visibleRoleError && (
                                    <p className={styles.error} role="alert">
                                        {visibleRoleError}
                                    </p>
                                )}
                            </DetailSection>
                        </>
                    )}
                </div>
            </aside>
        </div>
    );
}
