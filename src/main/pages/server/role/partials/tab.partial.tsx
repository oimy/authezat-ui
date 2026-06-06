import clsx from "clsx";
import styles from "./tab.module.scss";
import PlusSvg from "@assets/icon/plus.svg?react";
import Modal from "@components/modal";
import RoleCreateModal from "./modals/role-create.modal";
import { useState } from "react";

export default function TabPartial({
    mode,
    onChange,
    onCreate,
}: {
    mode: "role" | "server";
    onChange: (mode: "role" | "server") => void;
    onCreate: () => void;
}) {
    const [modal, setModal] = useState<"role" | "">("");

    return (
        <div className="w-full grid grid-cols-2 mb-8">
            <div
                className={clsx("h-17 flex flex-center", mode === "role" ? styles.active : styles.inactive)}
                onClick={() => onChange("role")}
            >
                <div className="w-full flex items-center px-12.5">
                    <p className="w-full text-center">역할 관리</p>
                    <button className="small" onClick={() => setModal("role")}>
                        <PlusSvg className="mr-1" width={12} height={12} />
                        새로 만들기
                    </button>
                </div>
            </div>
            <div
                className={clsx("h-17 flex flex-center", mode === "server" ? styles.active : styles.inactive)}
                onClick={() => onChange("server")}
            >
                서버 관리
            </div>
            <Modal isOpen={modal === "role"} onClose={() => setModal("")}>
                <RoleCreateModal
                    onCreate={() => {
                        onCreate();
                        setModal("");
                    }}
                    onCancel={() => setModal("")}
                />
            </Modal>
        </div>
    );
}
