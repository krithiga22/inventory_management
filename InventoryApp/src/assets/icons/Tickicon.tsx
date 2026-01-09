import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface TickIconProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const TickIcon: React.FC<TickIconProps> = ({
  width = 24,
  height = 24,
  fill = "#8565b0ff",
  style,
  ...props
}) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 -960 960 960"
      fill={fill}
      style={style}
      {...props}
    >
      <Path d="M382-240L154-468l57-57 171 171 367-367 57 57-424 424z" />
    </Svg>
  );
};
