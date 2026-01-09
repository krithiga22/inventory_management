import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface HistoryiconProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const Historyicon: React.FC<HistoryiconProps> = ({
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
      viewBox="0 0 17 17"
      fill="none"
      {...props}
    >
      <Path
        d="M16.667 8.333A8.333 8.333 0 110 8.333a8.333 8.333 0 0116.667 0zM8.333 3.646a.52.52 0 10-1.041 0v5.729a.52.52 0 00.262.452L11.2 11.91a.52.52 0 00.517-.904L8.333 9.073V3.646z"
        fill={fill}
      />
    </Svg>
  );
};
