import type { ComponentProps, ReactElement } from "react";
import { EbayMouseEventHandler } from "../common/event-utils/types";
import { Icon } from "../ebay-icon/types";

type PressedEventData = {
    pressed: boolean;
};

export type ToggleButtonEvent = EbayMouseEventHandler<HTMLButtonElement, PressedEventData>;

export type ToggleButtonImge = Omit<ComponentProps<"img">, "src" | "alt" | "children"> & {
    src: string;
    alt: string;
    /** Shows the image as a background. The other `img` attributes are not used then. */
    fillPlacement?: string;
};

export type ToggleButtonProps = Omit<ComponentProps<"button">, "onClick"> & {
    pressed?: boolean;
    title?: string;
    subtitle?: string | string[];
    layoutType?: "minimal" | "list" | "gallery";
    icon?: Icon | ReactElement;
    img?: ToggleButtonImge;
    onToggle?: ToggleButtonEvent;
};
