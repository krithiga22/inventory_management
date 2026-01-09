import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface IosbackiconProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const Iosbackicon: React.FC<IosbackiconProps> = ({
  width = 24,
  height = 24,
  fill = "#e3e3e3",
  style,
  ...props
}) => {
  return (
<Svg
      height={height}
      viewBox="0 -960 960 960"
      width={width}
      fill={fill}
      {...props}
    >
      <Path d="M400-80L0-480l400-400 71 71-329 329 329 329-71 71z" />
    </Svg>
  );
};
