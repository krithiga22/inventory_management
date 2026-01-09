import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface SendIconProps {
  size?: number | string;
  fill?: string;
  style?: object;
}

export const SendIcon: React.FC<SendIconProps> = ({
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
      <Path d="M120-160v-640l760 320-760 320zm80-120l474-200-474-200v140l240 60-240 60v140zm0 0v-400 400z" />
    </Svg>
  );
};
