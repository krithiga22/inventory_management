import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface ForwardIconProps {
  size?: number | string;
  fill?: string;
  style?: object;
}

export const ForwardIcon: React.FC<ForwardIconProps> = ({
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
      <Path d="M640-280l-57-56 184-184-184-184 57-56 240 240-240 240zM80-200v-160q0-83 58.5-141.5T280-560h247L383-704l57-56 240 240-240 240-57-56 144-144H280q-50 0-85 35t-35 85v160H80z" />
    </Svg>
  );
};
