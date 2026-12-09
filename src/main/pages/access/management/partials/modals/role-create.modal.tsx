import { postRole } from '@apis/access/role.api';
import useRequest from '@hooks/use-request';
import { useState, type FormEvent } from 'react';
import { styles } from '../../tailwind';

export default function RoleCreateModal({ onCreate, onCancel }: { onCreate: () => void; onCancel: () => void }) {
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const { fetch: fetchPostRole, loading } = useRequest(postRole);
    const isValidName = /^[A-Z][A-Z0-9_]*$/.test(name) && !name.endsWith('_SERVER');

    const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!isValidName) return;
        try {
            await fetchPostRole({ body: { name } });
            onCreate();
        } catch {
            setError('역할을 생성하지 못했습니다. 다시 시도해 주세요.');
        }
    };

    return (
        <div className={styles.modalContent}>
            <h2 className={styles.modalHeader}>역할 생성</h2>
            <ul className={styles.modalIntro}>
                <li>생성자는 새 역할에 자동으로 배정됩니다.</li>
                <li>대문자와 숫자를 사용하고, 띄어쓰기는 밑줄로 입력하세요.</li>
                <li>서버 전용 역할 이름인 _SERVER는 사용할 수 없습니다.</li>
            </ul>
            <form className={styles.modalForm} onSubmit={handleCreate}>
                <label className={styles.field}>
                    역할 이름
                    <input
                        type="text"
                        value={name}
                        onChange={(event) =>
                            setName(event.target.value.toUpperCase().replace(/\s+/g, '_'))
                        }
                        placeholder="예: CONTENT_EDITOR"
                        required
                    />
                </label>
                {error && <p className={styles.error} role="alert">{error}</p>}
                <div className={styles.modalActions}>
                    <button type="button" className={styles.actionButton} onClick={onCancel}>취소</button>
                    <button
                        type="submit"
                        className={`${styles.actionButton} ${styles.actionPrimary}`}
                        disabled={!isValidName || loading}
                    >
                        {loading ? '생성 중…' : '역할 생성'}
                    </button>
                </div>
            </form>
        </div>
    );
}
