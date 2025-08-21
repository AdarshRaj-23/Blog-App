import React from "react";

export default function Button({
    children,
    type = "button",
    className = "",
    ...props
}) {
    return (
        <button className={className} type={type} {...props}>
            {children}
        </button>
    );
}