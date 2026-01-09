import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface MessageiconProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const Messageicon: React.FC<MessageiconProps> = ({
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
      viewBox="0 0 21 20"
      fill={fill}
      {...props}
    >
      <Path
        d="M16.667 0a4.167 4.167 0 014.166 4.167V12.5a4.167 4.167 0 01-4.166 4.167h-2.694l-2.82 2.82a1.042 1.042 0 01-1.375.086l-.098-.087-2.82-2.82H4.166a4.167 4.167 0 01-4.162-3.958L0 12.5V4.167A4.167 4.167 0 014.167 0h12.5zM12.5 9.375H6.25a1.042 1.042 0 000 2.083h6.25a1.042 1.042 0 100-2.083zm2.083-4.167H6.25a1.042 1.042 0 000 2.084h8.333a1.042 1.042 0 100-2.084z"
        fill="#7A7878"
      />
    </Svg>
  );
};
