import clsx from "clsx";
import { useState } from "react";
import styles from "./index.module.scss";
import sizeStyles from "./size.module.scss";
import DropdownAfterSvg from "@assets/icon/dropdown-after.svg?react";

export interface SelectOption<K> {
    value: K;
    label: string;
}

export default function Dropdown<K extends string | number>({
    options,
    value,
    onSelect,
    size,
    placeholder = "-",

    className,
}: {
    options: SelectOption<K>[];
    value?: K;
    onSelect: (key?: K) => void;
    size: "exlarge" | "large" | "medium";
    placeholder?: string;
    className?: string;
}) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const currentOption = options.find((option) => option.value === value);

    return (
        <div className={clsx("inline-grid relative h-fit", className)}>
            <div className={"invisible h-0 pointer-events-none"} aria-hidden={"true"}>
                {options.map((option, index) => (
                    <div key={index} className={clsx("flex flex-row", sizeStyles[size + "-expansion"])}>
                        <span>{option.label}</span>
                    </div>
                ))}
            </div>
            <div
                className={clsx(
                    "flex flex-row items-center justify-between cursor-pointer rounded-xl hover:bg-gray-100",
                )}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={clsx("", sizeStyles[size + "-option"])}>
                    {currentOption ? currentOption.label : placeholder}
                </span>
                <DropdownAfterSvg className={clsx(isOpen ? styles.rotate : styles.stay, sizeStyles[size + "-icon"])} />
            </div>
            <div
                className={clsx(
                    "w-full absolute bg-white z-10 rounded-xl",
                    sizeStyles[size + "-options"],
                    isOpen ? styles.appear : styles.disappear,
                )}
            >
                <ul className={"option w-full rounded-xl"}>
                    <li
                        className={clsx(
                            "w-full rounded-xl hover:bg-gray-100 cursor-pointer",
                            sizeStyles[size + "-option"],
                        )}
                        key={""}
                        onClick={() => {
                            onSelect(undefined);
                            setIsOpen(false);
                        }}
                    >
                        -
                    </li>
                    {options.map((option) => (
                        <li
                            className={clsx(
                                "w-full rounded-xl hover:bg-gray-100 cursor-pointer",
                                sizeStyles[size + "-option"],
                            )}
                            key={String(option.value)}
                            onClick={() => {
                                onSelect(option.value);
                                setIsOpen(false);
                            }}
                        >
                            {option.label}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
