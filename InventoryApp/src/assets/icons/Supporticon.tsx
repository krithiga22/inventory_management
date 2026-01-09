import * as React from "react";
import Svg, { Defs, G, Path } from "react-native-svg";

interface SupportIconProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const SupportIcon: React.FC<SupportIconProps> = ({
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
      viewBox="0 0 20 19"
      fill="none"
      {...props}
    >
      <G filter="url(#filter0_d_1079_1722)">
        <Path
          d="M10 0C5.405 0 1.667 3.738 1.667 8.333c0 4.595 3.738 8.334 8.333 8.334 4.595 0 8.333-3.739 8.333-8.334S14.595 0 10 0zm.833 13.333H9.167v-1.666h1.666v1.666zm.814-4.07c-.164.131-.321.257-.446.382-.34.34-.367.648-.368.66v.112H9.167v-.14c0-.098.024-.98.855-1.811.162-.163.364-.328.576-.5.611-.495 1.013-.857 1.013-1.355a1.612 1.612 0 00-3.223 0H6.722A3.282 3.282 0 0110 3.334a3.282 3.282 0 013.278 3.279c0 1.33-.982 2.125-1.631 2.65z"
          fill={fill}
        />
      </G>
      <Defs></Defs>
    </Svg>
  );
};
