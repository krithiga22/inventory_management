import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface ChatboticonProps {
  width?: number | string;
  height?: number | string;
  fill?: string;
  style?: object;
}

export const Chatboticon: React.FC<ChatboticonProps> = ({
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
      <Path d="M160-120v-200q0-33 23.5-56.5T240-400h480q33 0 56.5 23.5T800-320v200H160zm200-320q-83 0-141.5-58.5T160-640q0-83 58.5-141.5T360-840h240q83 0 141.5 58.5T800-640q0 83-58.5 141.5T600-440H360zM240-200h480v-120H240v120zm120-320h240q50 0 85-35t35-85q0-50-35-85t-85-35H360q-50 0-85 35t-35 85q0 50 35 85t85 35zm0-80q17 0 28.5-11.5T400-640q0-17-11.5-28.5T360-680q-17 0-28.5 11.5T320-640q0 17 11.5 28.5T360-600zm240 0q17 0 28.5-11.5T640-640q0-17-11.5-28.5T600-680q-17 0-28.5 11.5T560-640q0 17 11.5 28.5T600-600zM480-200zm0-440z" />
    </Svg>
  );
};
