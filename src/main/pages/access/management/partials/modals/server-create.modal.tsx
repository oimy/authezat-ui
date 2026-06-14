import { postServer } from '@apis/server/server.api';
import useRequest from '@hooks/use-request';
import { SubmitEvent, useState } from 'react';

export default function ServerCreateModal({ onCreate, onCancel }: { onCreate: () => void; onCancel: () => void }) {
    const [name, setName] = useState<string>('');
    const [version, setVersion] = useState<number>(1);
    const [url, setUrl] = useState<string>('');

    const { fetch: fetchPostServer } = useRequest(postServer);
    const handleCreate = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        fetchPostServer({ body: { name, version, url } }).then(onCreate).catch(onCancel);
    };
    const validateName = (): boolean => {
        if (!name) {
            return false;
        }
        return /^[a-z_]+$/.test(name);
    };

    return (
        <div className="w-full flex flex-col">
            <p className="text-center font-medium mb-3">역할 생성</p>
            <ul className="font-light text-sm text-gray-700">
                <li>이름은 소문자 원칙이며, 이름 + 버전은 고유해야 합니다.</li>
                <li>서버를 생성하면, 이름(대문자) + '_SERVER' 역할이 자동으로 생성됩니다.</li>
                <li>생성된 서버 역할은 본인에게 자동으로 할당됩니다.</li>
                <li>서버 정보는 자동으로 라우팅 서버에 등록되어 사용됩니다.</li>
                <li>서버 정보는 수정하기 어려우니 신중하게 작성해주시길 바랍니다.</li>
            </ul>
            <form className="flex flex-col gap-7" onSubmit={handleCreate}>
                <table className="w-full">
                    <thead>
                        <tr>
                            <th className="w-20">&nbsp;</th>
                            <th>&nbsp;</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>이름</td>
                            <td>
                                <input
                                    className="w-full small"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value.toLowerCase().replace(' ', '_'))}
                                    required
                                />
                            </td>
                        </tr>
                        <tr>
                            <td>버전</td>
                            <td>
                                <input
                                    className="w-full small"
                                    type="number"
                                    min={1}
                                    value={version}
                                    onChange={(e) => setVersion(parseInt(e.target.value))}
                                    required
                                />
                            </td>
                        </tr>
                        <tr>
                            <td>기본 주소</td>
                            <td>
                                <input
                                    className="w-full small"
                                    type="url"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    required
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div className="w-full grid grid-cols-2 gap-3">
                    <button className="small is-green" type="submit" disabled={!validateName()}>
                        생성하기
                    </button>
                    <button
                        className="small is-red"
                        onClick={(e) => {
                            e.preventDefault();
                            onCancel();
                        }}
                    >
                        취소하기
                    </button>
                </div>
            </form>
        </div>
    );
}
