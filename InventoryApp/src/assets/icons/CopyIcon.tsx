import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

interface CopyIconProps {
  size?: number | string;
  fill?: string;
  style?: object;
}

export const CopyIcon: React.FC<CopyIconProps> = ({
  size = 24,
  fill = '#e3e3e3',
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
      <Path d="M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360zm0-80h360v-480H360v480zM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200zm160-240v-480 480z" />
    </Svg>
  );
};
