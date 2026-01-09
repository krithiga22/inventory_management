import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface LeaderboardProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({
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
      <Path d="M80-120v-480h220v480H80zm290 0v-720h220v720H370zm290 0v-400h220v400H660z" />
    </Svg>
  );
};
