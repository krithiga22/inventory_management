import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { getProducts, deleteProduct } from "../../api/productApi";
import { SearchIcon } from "../../assets/icons/SearchIcon";

export default function ProductsListScreen({ navigation }: any) {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.log("Error fetching:", error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", fetchData);
    return unsubscribe;
  }, [navigation]);

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: number) => {
    await deleteProduct(id);
    fetchData();
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.details}>SKU {item.sku} • Stock {item.stock}</Text>
        <Text style={styles.price}>₹{item.price}</Text>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => navigation.navigate("EditProduct", { product: item })}
          >
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => handleDelete(item.id)}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>{item.category}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventory Products</Text>

      {/* SEARCH BAR WITH SEARCHICON */}
      <View style={styles.searchContainer}>
        <SearchIcon width={20} height={20} fill="#757575" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products"
          placeholderTextColor="#757575"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={(item: any) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#E8F4FF"},

  title: { fontSize: 22, fontWeight: "700", marginTop: 35, marginBottom: 16, color: "#10375C" },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor:"#fff",
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#dce8f5",
  },

  searchInput: {
    flex: 1,
    height: 40,
    color: "#333",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    position: "relative",
  },

  image: { width: 70, height: 70, borderRadius: 10, marginRight: 12 },

  name: { fontSize: 16, fontWeight: "600" },

  details: { color: "#757575", marginTop: 2 },

  price: { marginTop: 4, fontWeight: "700" },

  row: { flexDirection: "row", marginTop: 8, gap: 10 },

  editBtn: {
    backgroundColor: "#4C8BF5",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  editText: { color: "#fff", fontWeight: "600" },

  deleteBtn: {
    backgroundColor: "#FF4E4E",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  deleteText: { color: "#fff", fontWeight: "600" },

  categoryBadge: {
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    height: 26,
    alignSelf: "flex-start",
  },
  categoryText: { color: "#1976D2", fontSize: 12, fontWeight: "600" },
});
