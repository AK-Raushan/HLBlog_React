import React from "react";
import clsx from "clsx";
import { icons, type IconElement, type IconName } from "../../utils/icons";

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

const renderElement = (
  el: IconElement,
  key: number
): React.ReactNode => {
  const Tag = el.tag as any;

  return (
    <Tag key={key} {...el.props}>
      {el.children?.map((child: IconElement, i: number) =>
        renderElement(child, i)
      )}
    </Tag>
  );
};

const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  className,
}) => {
  const icon = icons[name];

  if (!icon) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox={icon.viewBox}
      className={clsx("inline-block", className)}
      fill={icon.type === "fill" ? "currentColor" : "none"}
      stroke={icon.type === "stroke" ? "currentColor" : "none"}
    >
      {icon.elements.map((el: IconElement, i: number) =>
        renderElement(el, i)
      )}
    </svg>
  );
};

export default React.memo(Icon);