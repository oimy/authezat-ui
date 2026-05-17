import AnglesRightSvg from "@assets/icon/angles-right.svg?react";
import clsx from "clsx";
import { type ReactNode } from "react";
import styles from "./index.module.scss";

export default function Sidebar({
    title,
    open,
    onClose,
    children,
}: {
    title: string;
    open: boolean;
    onClose: () => void;
    children: ReactNode;
}) {
    return (
        <aside className={clsx("h-full flex flex-col", styles.sidebar, open ? styles.open : styles.close)}>
            <div className="w-full h-16 flex flex-row justify-start items-center p-5 gap-3">
                <button className="small h-fit" style={{ boxShadow: "none" }} onClick={onClose}>
                    <AnglesRightSvg />
                </button>
                <div className="h-full" style={{ borderRight: "0.5px solid #ccc" }}></div>
                <span className="text-lightgray">{title}</span>
            </div>
            <div className="w-full">{children}</div>
        </aside>
    );
}
