import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Alert,
} from "react-native";

import { launchImageLibrary } from "react-native-image-picker";

import { ArrowBack } from "../../assets/icons/Arrowback";
import { TickIcon } from "../../assets/icons/Tickicon";

import { addProduct } from "../../api/productApi";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/navigation";

type Props = NativeStackScreenProps<RootStackParamList, "AddProduct">;

export default function AddProductScreen({ navigation }: Props) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [supplier, setSupplier] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<any>(null);

  // Pick Image
  const pickImage = () => {
    launchImageLibrary({ mediaType: "photo" }, (res: any) => {
      if (!res.didCancel && res.assets?.length) {
        setImage(res.assets[0]);
      }
    });
  };

  // Save Product
  const saveProduct = async () => {
    if (!name || !price || !stock) {
      Alert.alert("Missing Fields", "Name, Price & Stock are required");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("sku", sku);
      formData.append("category", category);
      formData.append("price", price);
      formData.append("stock", stock);
      formData.append("supplier", supplier);
      formData.append("description", description);

      if (image) {
        formData.append("image", {
          uri: image.uri,
          name: image.fileName || `image_${Date.now()}.jpg`,
          type: image.type || "image/jpeg",
        } as any);
      }

      await addProduct(formData);

      Alert.alert("Success", "Product Added Successfully!");
      navigation.goBack();
    } catch (err) {
      console.log("Save Error:", err);
      Alert.alert("Error", "Failed to save product");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#E8F4FF" }}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowBack width={24} height={24} fill="#333" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add Product</Text>

        <TouchableOpacity onPress={saveProduct}>
          <TickIcon width={28} height={28} fill="#1E88E5" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* NAME */}
        <Text style={styles.label}>Product Name</Text>
        <TextInput
          placeholder="Enter name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        {/* IMAGE */}
        <Text style={styles.label}>Upload Image</Text>

        <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
          {image ? (
           <Image source={ image ? { uri: image.uri } : require("../../assets/images/icon.jpg") } style={{ width: 100, height: 100, borderRadius: 10 }} />
          ) : (
            <Text style={{ color: "#555" }}>Choose Image</Text>
          )}
        </TouchableOpacity>

        {/* ROW 1 */}
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>SKU</Text>
            <TextInput
              placeholder="Auto or manual"
              style={styles.input}
              value={sku}
              onChangeText={setSku}
            />
          </View>

          <View style={{ width: 15 }} />

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Category</Text>
            <TextInput
              placeholder="Category"
              style={styles.input}
              value={category}
              onChangeText={setCategory}
            />
          </View>
        </View>

        {/* ROW 2 */}
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Price</Text>
            <TextInput
              placeholder="0"
              keyboardType="numeric"
              style={styles.input}
              value={price}
              onChangeText={setPrice}
            />
          </View>

          <View style={{ width: 15 }} />

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Stock</Text>
            <TextInput
              placeholder="0"
              keyboardType="numeric"
              style={styles.input}
              value={stock}
              onChangeText={setStock}
            />
          </View>
        </View>

        {/* SUPPLIER */}
        <Text style={styles.label}>Supplier</Text>
        <TextInput
          placeholder="Supplier name"
          style={styles.input}
          value={supplier}
          onChangeText={setSupplier}
        />

        {/* DESCRIPTION */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          placeholder="Optional details"
          style={[styles.input, { height: 100 }]}
          multiline
          value={description}
          onChangeText={setDescription}
        />

        {/* BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#fff", borderWidth: 1 }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={{ color: "#333" }}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#1E88E5" }]}
            onPress={saveProduct}
          >
            <Text style={{ color: "#fff" }}>Save Product</Text>
          </TouchableOpacity>
        </View>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  container: {
    padding: 20,
  },
  label: {
    marginTop: 10,
    marginBottom: 6,
    color: "#555",
    fontSize: 14,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#dce8f5",
  },
  uploadBox: {
    height: 120,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#dce8f5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    marginTop: 10,
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 20,
    marginBottom: 30,
    justifyContent: "space-between",
  },
  button: {
    width: "48%",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
});
