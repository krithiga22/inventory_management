import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface EmailiconProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const Emailicon: React.FC<EmailiconProps> = ({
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
      <Path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160zm320-280L160-640v400h640v-400L480-440zm0-80l320-200H160l320 200zM160-640v-80 480-400z" />
    </Svg>
  );
};
