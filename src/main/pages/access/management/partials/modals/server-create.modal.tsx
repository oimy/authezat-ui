import { postServer } from '@apis/server/server.api';
import useRequest from '@hooks/use-request';
import { useState, type FormEvent } from 'react';
import { styles } from '../../tailwind';

export default function ServerCreateModal({ onCreate, onCancel }: { onCreate: () => void; onCancel: () => void }) {
    const [name, setName] = useState('');
    const [version, setVersion] = useState(1);
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');
    const { fetch: fetchPostServer, loading } = useRequest(postServer);
    const isValidName = /^[a-z][a-z0-9_]*$/.test(name);

    const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!isValidName || version < 1 || !url.trim()) return;
        try {
            await fetchPostServer({ body: { name, version, url: url.trim() } });
            onCreate();
        } catch {
            setError('서버를 생성하지 못했습니다. 다시 시도해 주세요.');
        }
    };

    return (
        <div className={styles.modalContent}>
            <h2 className={styles.modalHeader}>서버 등록</h2>
            <ul className={styles.modalIntro}>
                <li>서버 이름은 소문자로 입력하고, 이름과 버전은 고유해야 합니다.</li>
                <li>서버 전용 역할은 생성 후 자동으로 만들어집니다.</li>
                <li>기본 주소는 HTTP 또는 HTTPS URL을 입력하세요.</li>
            </ul>
            <form className={styles.modalForm} onSubmit={handleCreate}>
                <label className={styles.field}>
                    서버 이름
                    <input
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value.toLowerCase().replace(/\s+/g, '_'))}
                        placeholder="예: content_api"
                        required
                    />
                </label>
                <label className={styles.field}>
                    버전
                    <input
                        type="number"
                        min={1}
                        step={1}
                        value={version}
                        onChange={(event) => setVersion(Number(event.target.value))}
                        required
                    />
                </label>
                <label className={styles.field}>
                    기본 주소
                    <input
                        type="url"
                        value={url}
                        onChange={(event) => setUrl(event.target.value)}
                        placeholder="https://api.example.com"
                        required
                    />
                </label>
                {error && <p className={styles.error} role="alert">{error}</p>}
                <div className={styles.modalActions}>
                    <button type="button" className={styles.actionButton} onClick={onCancel}>취소</button>
                    <button
                        type="submit"
                        className={`${styles.actionButton} ${styles.actionPrimary}`}
                        disabled={!isValidName || version < 1 || !url.trim() || loading}
                    >
                        {loading ? '등록 중…' : '서버 등록'}
                    </button>
                </div>
            </form>
        </div>
    );
}
