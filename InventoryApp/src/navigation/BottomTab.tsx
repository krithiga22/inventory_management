import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// import AddItem from "../screens/inventory/AddItem";
// import StockHistory from "../screens/inventory/StockHistory";
import home from "../screens/home/home";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={home} />
      {/* <Tab.Screen name="AddItem" component={AddItem} />
      <Tab.Screen name="StockHistory" component={StockHistory} /> */}
    </Tab.Navigator>
  );
}
