import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface ArrowBackProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const ArrowBack: React.FC<ArrowBackProps> = ({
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
      <Path d="M313-440l224 224-57 56-320-320 320-320 57 56-224 224h487v80H313z" />
    </Svg>
  );
};
