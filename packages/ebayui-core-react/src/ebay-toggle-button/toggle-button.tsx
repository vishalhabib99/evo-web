import React, { FC, MouseEvent } from "react";
import cx from "classnames";
import { EbayIcon } from "../ebay-icon";
import { ToggleButtonProps } from "./types";

const EbayToggleButton: FC<ToggleButtonProps> = ({
    pressed = false,
    children,
    className,
    title,
    subtitle,
    layoutType = "minimal",
    icon,
    img,
    onToggle,
    ...rest
}) => {
    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
        if (onToggle) {
            onToggle(event, { pressed: !pressed });
        }
    };

    const getButtonContent = () => {
        if (children) {
            return children;
        }
        return (
            <>
                <span className="toggle-button__title">{title}</span>
                {subtitle && <span className="toggle-button__subtitle">{subtitle}</span>}
            </>
        );
    };

    const getMediaContent = () => {
        if (icon) {
            return (
                <span className="toggle-button__icon">
                    {typeof icon === "string" ? <EbayIcon name={icon} /> : icon}
                </span>
            );
        } else if (img) {
            const { src, alt, fillPlacement, ...imgRest } = img;

            return (
                <span className="toggle-button__image-container">
                    {fillPlacement ? (
                        <span
                            role="img"
                            aria-label={alt}
                            className="toggle-button__image"
                            style={{
                                backgroundImage: `url(${src})`,
                                backgroundPosition: fillPlacement || "center",
                                backgroundSize: "cover",
                                backgroundRepeat: "no-repeat",
                            }}
                        />
                    ) : (
                        <span className="toggle-button__image">
                            <img {...imgRest} src={src} alt={alt} />
                        </span>
                    )}
                </span>
            );
        }
        return;
    };

    return (
        <button
            onClick={handleClick}
            className={cx("toggle-button", className, {
                "toggle-button--minimal-layout": layoutType === "minimal",
                "toggle-button--list-layout": layoutType === "list",
                "toggle-button--gallery-layout": layoutType === "gallery",
            })}
            aria-pressed={pressed}
            {...rest}
        >
            {getMediaContent()}
            <span className="toggle-button__content">{getButtonContent()}</span>
        </button>
    );
};

export default EbayToggleButton;
