import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface AddIconProps {
  size?: number | string;
  fill?: string;
  style?: object;
}

export const AddIcon: React.FC<AddIconProps> = ({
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
      <Path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240z" />
    </Svg>
  );
};
