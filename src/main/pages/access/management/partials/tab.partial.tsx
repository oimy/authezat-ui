import PlusSvg from '@assets/icon/plus.svg?react';
import Modal from '@components/modal';
import clsx from 'clsx';
import { useState } from 'react';
import RoleCreateModal from './modals/role-create.modal';
import ServerCreateModal from './modals/server-create.modal';
import styles from './tab.module.scss';

export default function TabPartial({
    mode,
    onChange,
    onCreate,
}: {
    mode: 'role' | 'server';
    onChange: (mode: 'role' | 'server') => void;
    onCreate: () => void;
}) {
    const [modal, setModal] = useState<'role' | 'server' | ''>('');

    return (
        <div className="w-full grid grid-cols-2 mb-8">
            <div
                className={clsx('h-17 flex flex-center', mode === 'role' ? styles.active : styles.inactive)}
                onClick={() => onChange('role')}
            >
                <div className="w-full flex items-center px-12.5">
                    <p className="w-full text-center">역할 관리</p>
                    <button
                        className={clsx('small', mode === 'role' ? 'visible' : 'invisible')}
                        onClick={() => setModal('role')}
                        disabled={mode !== 'role'}
                    >
                        <PlusSvg className="mr-1" width={12} height={12} />
                        새로운 역할
                    </button>
                </div>
            </div>
            <div
                className={clsx('h-17 flex flex-center', mode === 'server' ? styles.active : styles.inactive)}
                onClick={() => onChange('server')}
            >
                <div className="w-full flex items-center px-12.5">
                    <p className="w-full text-center">서버 관리</p>
                    <button
                        className={clsx('small', mode === 'server' ? 'visible' : 'invisible')}
                        onClick={() => setModal('server')}
                    >
                        <PlusSvg className="mr-1" width={12} height={12} />
                        새로운 서버
                    </button>
                </div>
            </div>
            <Modal isOpen={modal === 'role'} onClose={() => setModal('')}>
                <RoleCreateModal
                    onCreate={() => {
                        onCreate();
                        setModal('');
                    }}
                    onCancel={() => setModal('')}
                />
            </Modal>
            <Modal isOpen={modal === 'server'} onClose={() => setModal('')}>
                <ServerCreateModal
                    onCreate={() => {
                        onCreate();
                        setModal('');
                    }}
                    onCancel={() => setModal('')}
                />
            </Modal>
        </div>
    );
}
