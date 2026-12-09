import PlusSvg from '@assets/icon/plus.svg?react';
import Modal from '@components/modal';
import { useState } from 'react';
import RoleCreateModal from './modals/role-create.modal';
import ServerCreateModal from './modals/server-create.modal';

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
        <>
            <div className="flex items-center gap-2.5 max-[520px]:w-full max-[520px]:justify-between">
                <nav
                    className="flex gap-0.75 rounded-[10px] border border-[#e8edf3] bg-[#f7f9fc] p-1"
                    aria-label="접근 관리 종류"
                >
                    <button
                        type="button"
                        aria-pressed={mode === 'role'}
                        className={`min-h-8 rounded-[7px] border-0 bg-transparent px-3.25 text-[11px] font-semibold text-[#78869a] shadow-none ${
                            mode === 'role' ? 'bg-white! text-[#2f67c4]! shadow-[0_1px_3px_rgb(22_46_78/10%)]' : ''
                        }`}
                        onClick={() => onChange('role')}
                    >
                        역할
                    </button>
                    <button
                        type="button"
                        aria-pressed={mode === 'server'}
                        className={`min-h-8 rounded-[7px] border-0 bg-transparent px-3.25 text-[11px] font-semibold text-[#78869a] shadow-none ${
                            mode === 'server' ? 'bg-white! text-[#2f67c4]! shadow-[0_1px_3px_rgb(22_46_78/10%)]' : ''
                        }`}
                        onClick={() => onChange('server')}
                    >
                        서버
                    </button>
                </nav>
                <button
                    type="button"
                    className="inline-flex min-h-10 items-center gap-1.75 rounded-[9px] border-0 bg-[#326fd2] px-3.25 text-[11px] font-[650] text-white shadow-none"
                    onClick={() => setModal(mode)}
                >
                    <PlusSvg width={13} height={13} />
                    {mode === 'role' ? '새 역할' : '새 서버'}
                </button>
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
        </>
    );
}
