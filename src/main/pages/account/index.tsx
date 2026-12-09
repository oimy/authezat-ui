import { getUsers, patchUser, postUser } from '@apis/account/user.api';
import type { User, UserModify, UserSave } from '@apis/account/user.model';
import Modal from '@components/modal';
import useRequest from '@hooks/use-request';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { toast } from '../../components/toast';

const primaryButtonClass =
    'inline-flex min-h-[38px] items-center justify-center gap-[7px] whitespace-nowrap rounded-lg border border-[#326fd2] bg-[#326fd2] px-[14px] text-[11px] font-[650] text-white shadow-none hover:border-[#245db7] hover:bg-[#245db7] disabled:cursor-not-allowed disabled:opacity-60';
const secondaryButtonClass =
    'inline-flex min-h-[32px] items-center justify-center whitespace-nowrap rounded-lg border border-[#e1e7ef] bg-white px-[11px] text-[11px] font-[650] text-[#63748b] shadow-none hover:border-[#cbdcf5] hover:bg-[#f6f9ff] hover:text-[#326fd2]';
const fieldClass = 'flex flex-col gap-[6px] text-[11px] font-semibold text-[#5d6c80]';
const inputClass =
    'w-full rounded-lg border border-[#e2e8ef] bg-[#fbfcfe] px-[11px] py-[10px] text-xs text-[#29374a] shadow-none outline-none focus:border-[#9dbcf0] focus:ring-[3px] focus:ring-[#447ede]/10';

type AccountModalState = { mode: 'create' } | { mode: 'edit'; user: User } | null;

export default function AccountManagementPage() {
    const { fetch: fetchUsers } = useRequest(getUsers);
    const [users, setUsers] = useState<User[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const [refreshVersion, setRefreshVersion] = useState(0);
    const [modal, setModal] = useState<AccountModalState>(null);

    useEffect(() => {
        let isCurrent = true;

        fetchUsers({})
            .then((result) => {
                if (isCurrent) setUsers(result);
            })
            .catch(() => {
                if (!isCurrent) return;
                const message = '계정 목록을 불러오지 못했습니다. 다시 시도해 주세요.';
                setLoadError(message);
                toast.error(message);
            })
            .finally(() => {
                if (isCurrent) setLoading(false);
            });

        return () => {
            isCurrent = false;
        };
    }, [fetchUsers, refreshVersion]);

    const filteredUsers = useMemo(() => {
        const keyword = search.trim().toLocaleLowerCase();
        if (!keyword) return users;
        return users.filter((user) =>
            [user.name, user.email, String(user.srl)].some((value) => value.toLocaleLowerCase().includes(keyword)),
        );
    }, [search, users]);

    const handleSaved = () => {
        setModal(null);
        setLoadError('');
        setLoading(true);
        setRefreshVersion((version) => version + 1);
    };

    return (
        <section className="flex h-full w-full flex-col gap-6 overflow-auto p-[30px_34px] text-[#202b3c] max-[760px]:gap-[18px] max-[760px]:p-[20px_14px]">
            <header className="flex flex-wrap items-end justify-between gap-[18px]">
                <div>
                    <p className="mb-[5px] text-[11px] font-bold tracking-[1.5px] text-[#7a8aa0]">ACCOUNT ADMINISTRATION</p>
                    <h1 className="m-0 text-[25px] font-bold tracking-[-0.8px] text-[#182538]">계정 관리</h1>
                    <p className="mt-[6px] text-[13px] text-[#7a8798]">계정을 등록하고 계정 정보를 확인하거나 수정합니다.</p>
                </div>
                <button className={primaryButtonClass} type="button" onClick={() => setModal({ mode: 'create' })}>
                    <span aria-hidden="true">＋</span>
                    계정 추가
                </button>
            </header>

            <section
                className="flex min-h-0 flex-1 flex-col gap-[18px] rounded-[15px] border border-[#e8edf3] bg-white p-5 shadow-[0_4px_16px_rgb(22_46_78_/_3%)] max-[760px]:p-[15px]"
                aria-labelledby="account-list-title"
            >
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h2 id="account-list-title" className="m-0 text-[15px] font-bold text-[#26364d]">계정 목록</h2>
                        <p className="mt-[5px] text-[11px] text-[#8a96a5]">등록된 계정의 이름과 이메일을 관리할 수 있습니다.</p>
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-[#f0f4fa] px-[9px] py-[5px] text-[10px] font-bold text-[#63748b]">
                        {users.length}개
                    </span>
                </div>

                <label className="flex h-[38px] w-full max-w-[420px] items-center gap-[9px] rounded-lg border border-[#e6ebf1] bg-[#fbfcfe] px-[11px] text-[#8190a3]">
                    <span className="text-[21px] leading-none" aria-hidden="true">⌕</span>
                    <input
                        className="h-full w-full border-0 bg-transparent p-0 text-[11px] text-[#29374a] shadow-none outline-none"
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="이름, 이메일 또는 계정 번호 검색"
                        aria-label="계정 목록 검색"
                    />
                </label>

                {loading ? (
                    <p className="m-0 px-3 py-[34px] text-center text-xs text-[#939eac]" role="status">
                        계정 목록을 불러오는 중입니다.
                    </p>
                ) : loadError ? (
                    <div className="flex items-center justify-center gap-3 px-3 py-7 text-xs text-[#b94d48]">
                        <p role="alert">{loadError}</p>
                        <button
                            className="rounded-md border border-[#f0d7d4] bg-white px-[10px] py-[6px] text-[11px] text-[#b94d48]"
                            type="button"
                            onClick={() => {
                                setLoadError('');
                                setLoading(true);
                                setRefreshVersion((version) => version + 1);
                            }}
                        >
                            다시 시도
                        </button>
                    </div>
                ) : filteredUsers.length === 0 ? (
                    <p className="m-0 px-3 py-[34px] text-center text-xs text-[#939eac]">
                        {users.length === 0 ? '등록된 계정이 없습니다.' : '검색 결과가 없습니다.'}
                    </p>
                ) : (
                    <ul className="m-0 flex list-none flex-col gap-[9px] p-0">
                        {filteredUsers.map((user) => (
                            <li
                                className="flex min-w-0 items-center gap-[13px] rounded-[10px] border border-[#edf0f4] bg-white px-[14px] py-3 max-[760px]:gap-[9px] max-[760px]:p-[10px]"
                                key={user.srl}
                            >
                                <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-[#edf4ff] text-sm font-bold text-[#326fd2]" aria-hidden="true">
                                    {user.name.trim().charAt(0) || '?'}
                                </span>
                                <div className="flex min-w-0 flex-1 flex-col gap-1">
                                    <strong className="overflow-hidden text-ellipsis whitespace-nowrap text-xs font-[650] text-[#34445a]">
                                        {user.name}
                                    </strong>
                                    <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[11px] text-[#8995a4]">
                                        {user.email}
                                    </span>
                                </div>
                                <span className="whitespace-nowrap text-[10px] text-[#9aa5b3] max-[760px]:hidden">
                                    ID {user.srl}
                                </span>
                                <button
                                    className={secondaryButtonClass}
                                    type="button"
                                    onClick={() => setModal({ mode: 'edit', user })}
                                    aria-label={`${user.name} 계정 수정`}
                                >
                                    수정
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {modal && (
                <AccountFormModal
                    key={modal.mode === 'edit' ? `edit-${modal.user.srl}` : 'create'}
                    user={modal.mode === 'edit' ? modal.user : undefined}
                    onCancel={() => setModal(null)}
                    onSaved={handleSaved}
                />
            )}
        </section>
    );
}

function AccountFormModal({
    user,
    onCancel,
    onSaved,
}: {
    user?: User;
    onCancel: () => void;
    onSaved: () => void;
}) {
    const { fetch: createUser, loading: creating } = useRequest(postUser);
    const { fetch: updateUser, loading: updating } = useRequest(patchUser);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState(user?.name ?? '');
    const [email, setEmail] = useState(user?.email ?? '');
    const [error, setError] = useState('');
    const isEditing = user !== undefined;
    const isSubmitting = creating || updating;

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');

        if (!name.trim() || !email.trim() || (!user && (!username.trim() || password.length < 8 || password.length > 64))) {
            setError('필수 정보를 올바르게 입력해 주세요.');
            return;
        }

        try {
            if (user) {
                const payload: UserModify = { name: name.trim(), email: email.trim() };
                await updateUser({ path: { srl: user.srl }, body: payload });
                toast.success('계정 정보를 수정했습니다.');
            } else {
                const payload: UserSave = {
                    username: username.trim(),
                    password,
                    name: name.trim(),
                    email: email.trim(),
                };
                await createUser({ body: payload });
                toast.success('계정을 추가했습니다.');
            }
            onSaved();
        } catch {
            const message = isEditing
                ? '계정 정보를 수정하지 못했습니다. 다시 시도해 주세요.'
                : '계정을 추가하지 못했습니다. 다시 시도해 주세요.';
            setError(message);
            toast.error(message);
        }
    };

    return (
        <Modal isOpen onClose={onCancel}>
            <div className="w-[min(460px,82vw)] text-[#26364d]">
                <div className="mb-5">
                    <span className="mb-[5px] text-[11px] font-bold tracking-[1.5px] text-[#7a8aa0]">
                        {isEditing ? 'EDIT ACCOUNT' : 'NEW ACCOUNT'}
                    </span>
                    <h2 className="m-0 text-xl font-bold text-[#182538]">
                        {isEditing ? '계정 정보 수정' : '계정 추가'}
                    </h2>
                    <p className="mt-[6px] text-[11px] leading-[1.6] text-[#78869a]">
                        {isEditing ? '이름과 이메일 정보를 변경합니다.' : '새 계정의 로그인 정보와 프로필을 입력하세요.'}
                    </p>
                </div>
                <form className="flex flex-col gap-[14px]" onSubmit={handleSubmit}>
                    {!isEditing && (
                        <>
                            <label className={fieldClass}>
                                사용자 이름
                                <input
                                    className={inputClass}
                                    type="text"
                                    autoComplete="username"
                                    value={username}
                                    onChange={(event) => setUsername(event.target.value)}
                                    minLength={1}
                                    required
                                />
                            </label>
                            <label className={fieldClass}>
                                비밀번호
                                <input
                                    className={inputClass}
                                    type="password"
                                    autoComplete="new-password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    minLength={8}
                                    maxLength={64}
                                    required
                                />
                                <span className="text-[10px] font-normal text-[#8995a4]">
                                    8자 이상 64자 이하로 입력하세요.
                                </span>
                            </label>
                        </>
                    )}
                    <label className={fieldClass}>
                        이름
                        <input
                            className={inputClass}
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            minLength={1}
                            required
                        />
                    </label>
                    <label className={fieldClass}>
                        이메일
                        <input
                            className={inputClass}
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </label>
                    {error && <p className="m-0 text-[11px] text-[#b94d48]" role="alert">{error}</p>}
                    <div className="mt-[5px] flex justify-end gap-2">
                        <button type="button" className={secondaryButtonClass} onClick={onCancel}>
                            취소
                        </button>
                        <button type="submit" className={primaryButtonClass} disabled={isSubmitting}>
                            {isSubmitting ? '저장 중…' : isEditing ? '변경 사항 저장' : '계정 등록'}
                        </button>
                    </div>
                </form>
            </div>
        </Modal>
    );
}
