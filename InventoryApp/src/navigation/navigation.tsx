import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Dashboard from "../screens/home/home";
import ProductsListScreen from "../screens/product/product";
import AddProductScreen from "../screens/addinventory/addinventory";
import EditProductScreen from "../screens/editProduct/editProductScreen";

export type RootStackParamList = {
  Dashboard: undefined;
  ProductList: undefined;
  Product: { product: any };
  AddProduct: undefined;
  EditProduct: { product: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function Navigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="ProductList" component={ProductsListScreen} />
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
      <Stack.Screen name="EditProduct" component={EditProductScreen} />
    </Stack.Navigator>
  );
}
