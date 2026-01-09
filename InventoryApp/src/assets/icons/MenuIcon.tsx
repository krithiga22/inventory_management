import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface MenuIconProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const MenuIcon: React.FC<MenuIconProps> = ({
  width = 24,
  height = 24,
  fill = "#e3e3e3",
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
      <Path d="M120-240v-80h720v80H120zm0-200v-80h720v80H120zm0-200v-80h720v80H120z" />
    </Svg>
  );
};
