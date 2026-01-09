import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface HearticonProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const Hearticon: React.FC<HearticonProps> = ({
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
      <Path d="M480-120l-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52z" />
    </Svg>
  );
};
