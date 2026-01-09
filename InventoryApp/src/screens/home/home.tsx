// src/screens/Dashboard.tsx
import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { getProducts } from "../../api/productApi";

type Product = {
  createdAt: string | number | Date;
  id: number;
  name: string;
  sku: string;
  stock: number;
  category: string;
  price: number;
  image?: string | null;
};

export default function Dashboard({ navigation }: any) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      const sorted = data.sort(
        (a: Product, b: Product) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setProducts(sorted);
    } catch (error) {
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProducts();
  }, []);

  // Compute stats
  const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);
  const inventoryValue = products.reduce(
    (sum, p) => sum + (p.price * p.stock || 0),
    0
  );

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#EAF6FB" />

      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.appTitle}>Inventory Manager</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Products</Text>
          <Text style={styles.statValue}>{products.length}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Stock</Text>
          <Text style={styles.statValue}>{totalStock}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Inventory Value</Text>
          <Text style={styles.statValue}>${inventoryValue}</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionsGrid}>
        <ActionButton label="Product List" onPress={() => navigation.navigate("ProductList")} />
        <ActionButton label="Add Product" onPress={() => navigation.navigate("AddProduct")} />
      </View>

      {/* Recent Items */}
      <Text style={styles.sectionTitle}>Recent Items</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#0F4C81" style={{ marginTop: 20 }} />
      ) : products.length === 0 ? (
        <Text style={{ textAlign: "center", color: "#666", marginTop: 20 }}>
          No products found.
        </Text>
      ) : (
        <View style={styles.recentList}>
          {products.slice(0, 4).map((item) => (
            <View key={item.id} style={styles.recentCard}>
              <Image
                source={{
                  uri: item.image
                    ? item.image // full URL from backend
                    : "https://via.placeholder.com/60", // fallback
                }}
                style={styles.thumb}
              />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemMeta}>SKU {item.sku} • Stock {item.stock}</Text>
              </View>
              <View style={styles.categoryPill}>
                <Text style={styles.categoryText}>{item.category}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

// Action Button Component
interface ActionButtonProps {
  label: string;
  onPress?: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({ label, onPress }) => (
  <TouchableOpacity style={styles.actionBtn} onPress={onPress}>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

// Styles
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#EAF6FB" },
  container: { padding: 16 },

  headerRow: { marginBottom: 10 },
  appTitle: { fontSize: 25, fontWeight: "800", color: "#10375C",marginTop: StatusBar.currentHeight ? StatusBar.currentHeight + 10 : 30, },

  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: "center",
    elevation: 2,
  },
  statLabel: { fontSize: 12, color: "#577A95" },
  statValue: { fontSize: 18, marginTop: 5, fontWeight: "800", color: "#0F3B66" },

  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#123F5B", marginVertical: 10 },

  actionsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  actionBtn: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
  },
  actionLabel: { fontSize: 15, fontWeight: "600", color: "#0F4C81" },

  recentList: { marginTop: 6, paddingBottom: 10 },
  recentCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  thumb: { width: 60, height: 60, borderRadius: 10, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: "700", color: "#0B2B3E" },
  itemMeta: { fontSize: 13, color: "#557A95", marginTop: 3 },
  categoryPill: { backgroundColor: "#E6F1FF", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 18 },
  categoryText: { fontSize: 12, fontWeight: "700", color: "#0F4C81" },
});
