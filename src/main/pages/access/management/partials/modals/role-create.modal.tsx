import { postRole } from '@apis/access/role.api';
import useRequest from '@hooks/use-request';
import { SubmitEvent, useState } from 'react';

export default function RoleCreateModal({ onCreate, onCancel }: { onCreate: () => void; onCancel: () => void }) {
    const [name, setName] = useState<string>('');

    const { fetch: fetchPostRole } = useRequest(postRole);
    const handleCreate = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        fetchPostRole({ body: { name } }).then(onCreate).catch(onCancel);
    };
    const validateName = (): boolean => {
        if (!name) {
            return false;
        }
        return /^[A-Z_]+$/.test(name);
    };

    return (
        <div className="w-full flex flex-col">
            <p className="text-center font-medium mb-3">역할 생성</p>
            <ul className="font-light text-sm text-gray-700">
                <li>본인은 자동으로 생성된 역할에 배정됩니다.</li>
                <li>역할 이름은 영어 대문자 원칙이며 띄어쓰기 대신 '_'를 사용합e니다.</li>
                <li>'_SERVER'로 끝나는 이름은 사용할 수 없습니다.</li>
                <li>이름은 수정하기 어려우니 신중하게 작성해주시길 바랍니다.</li>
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
                                    onChange={(e) => setName(e.target.value.toUpperCase().replace(' ', '_'))}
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
