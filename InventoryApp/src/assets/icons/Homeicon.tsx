import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface HomeiconProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const Homeicon: React.FC<HomeiconProps> = ({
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
      <Path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160zm320-350z" />
    </Svg>
  );
};
