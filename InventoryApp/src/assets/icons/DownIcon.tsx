import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface DownIconProps {
  size?: number | string;
  fill?: string;
  style?: object;
}

export const DownIcon: React.FC<DownIconProps> = ({
  size = 24,
  fill = "#e3e3e3",
  style,
  ...props
}) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill={fill}
      style={style}
      {...props}
    >
      <Path d="M480-344L240-584l56-56 184 184 184-184 56 56-240 240z" />
    </Svg>
  );
};
