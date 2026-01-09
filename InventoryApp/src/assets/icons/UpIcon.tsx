import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface UpIconProps {
  size?: number | string;
  fill?: string;
  style?: object;
}

export const UpIcon: React.FC<UpIconProps> = ({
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
      <Path d="M480-528L296-344l-56-56 240-240 240 240-56 56-184-184z" />
    </Svg>
  );
};
