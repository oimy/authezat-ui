import DropdownAfterSvg from "@assets/icon/dropdown-after.svg?react";
import clsx from "clsx";
import { useState } from "react";
import styles from "./index.module.scss";
import sizeStyles from "./size.module.scss";

export interface SelectOption<T> {
    value: T;
    label: string;
}

export default function Dropdown<K extends string | number>({
    options,
    size,
    placeholder = "-",
    onSelect,
    className,
}: {
    options: SelectOption<K>[];
    size: "exlarge" | "large";
    placeholder?: string;
    onSelect: (value: K) => void;
    className?: string;
}) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [selectedOption, setSelectedOption] = useState<SelectOption<K>>();

    return (
        <div className={clsx("inline-grid relative", className)}>
            <div className={"hidden h-0 pointer-events-none overflow-hidden"} aria-hidden={"true"}>
                {options.map((option, index) => (
                    <div key={index} className={clsx("flex flex-row px-15", sizeStyles[size + "-label"], styles.label)}>
                        <span>{option.label}</span>
                    </div>
                ))}
            </div>
            <div
                className={clsx(
                    "flex flex-row items-center justify-between cursor-pointer rounded-xl py-4 px-7",
                    styles.selectContainer,
                )}
                onClick={() => setIsOpen(!isOpen)}>
                <span className={clsx("me-5", sizeStyles[size + "-label"])}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <DropdownAfterSvg className={clsx(isOpen ? styles.rotate : styles.stay, sizeStyles[size + "-icon"])} />
            </div>
            <div className={clsx("w-full absolute top-18 left-0 bg-white", isOpen ? styles.appear : styles.disappear)}>
                <ul className={"option w-full rounded-xl"}>
                    {options.map((option) => (
                        <li
                            className={clsx(
                                "w-full my-2 py-3 ps-7 rounded-xl",
                                sizeStyles[size + "-option"],
                                styles.option,
                            )}
                            key={String(option.value)}
                            onClick={() => {
                                setSelectedOption(option);
                                onSelect(option.value);
                                setIsOpen(false);
                            }}>
                            {option.label}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
