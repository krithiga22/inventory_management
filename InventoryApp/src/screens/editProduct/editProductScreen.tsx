import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from "react-native";

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/navigation";

import { ArrowBack } from "../../assets/icons/Arrowback";
import { TickIcon } from "../../assets/icons/Tickicon";

import { updateProduct, deleteProduct } from "../../api/productApi";

type Props = NativeStackScreenProps<RootStackParamList, "EditProduct">;

export default function EditProductScreen({ route, navigation }: Props) {
  const product = route.params.product;

  const [name, setName] = useState(product.name);
  const [sku, setSku] = useState(product.sku);
  const [category, setCategory] = useState(product.category);
  const [price, setPrice] = useState(product.price.toString());
  const [stock, setStock] = useState(product.stock.toString());
  const [supplier, setSupplier] = useState(product.supplier);
  const [description, setDescription] = useState(product.description);
  const [imageUrl, setImageUrl] = useState(product.image);

  // ------------------ UPDATE PRODUCT ------------------
  const handleSave = async () => {
    try {
      await updateProduct(product.id, {
        name,
        sku,
        category,
        stock: Number(stock),
        price: Number(price),
        supplier,
        description,
        image: imageUrl,
      });
      alert("Product updated!");
      navigation.goBack();
    } catch (error) {
      console.log(error);
      alert("Error updating product");
    }
  };

  // ------------------ DELETE PRODUCT ------------------
  const handleDelete = async () => {
    try {
      await deleteProduct(product.id);
      alert("Product deleted!");
      navigation.goBack();
    } catch (error) {
      console.log(error);
      alert("Error deleting product");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#E8F4FF" }}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowBack width={24} height={24} fill="#333" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Edit Product</Text>

        <TouchableOpacity onPress={handleSave}>
          <TickIcon width={28} height={28} fill="#1E88E5" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Product Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>SKU</Text>
            <TextInput style={styles.input} value={sku} onChangeText={setSku} />
          </View>

          <View style={{ width: 15 }} />

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Category</Text>
            <TextInput style={styles.input} value={category} onChangeText={setCategory} />
          </View>
        </View>

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Price</Text>
            <TextInput
              style={styles.input}
              value={price}
              keyboardType="numeric"
              onChangeText={setPrice}
            />
          </View>

          <View style={{ width: 15 }} />

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Stock</Text>
            <TextInput
              style={styles.input}
              value={stock}
              keyboardType="numeric"
              onChangeText={setStock}
            />
          </View>
        </View>

        <Text style={styles.label}>Supplier</Text>
        <TextInput style={styles.input} value={supplier} onChangeText={setSupplier} />

        <Text style={styles.label}>Image</Text>
        {imageUrl ? <Image source={{ uri: imageUrl }} style={{ width: "100%", height: 130, borderRadius: 10 }} /> : null}

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, { height: 100 }]}
          multiline
          value={description}
          onChangeText={setDescription}
        />

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={{ color: "white", fontWeight: "600" }}>Delete Product</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={{ color: "white", fontWeight: "600" }}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: "#E8F4FF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#dce8f5",
  },
  headerTitle: { fontSize: 18, fontWeight: "600" },
  container: { padding: 20 },
  label: { marginTop: 10, marginBottom: 6, color: "#555", fontSize: 14 },
  input: { backgroundColor: "#fff", borderRadius: 8, padding: 12, borderWidth: 1, borderColor: "#dce8f5" },
  row: { flexDirection: "row", marginTop: 10 },
  deleteButton: { marginTop: 25, backgroundColor: "#D32F2F", paddingVertical: 14, borderRadius: 10, alignItems: "center" },
  saveButton: { marginTop: 12, backgroundColor: "#1E88E5", paddingVertical: 14, borderRadius: 10, alignItems: "center", marginBottom: 30 },
});




