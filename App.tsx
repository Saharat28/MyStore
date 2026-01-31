import "./global.css";
import { View, Text, ScrollView } from "react-native";
import ProductCard from "./components/ProductCard";
import products from "./data";

export default function App() {
  return (
    <View className="flex-1 bg-gray-100 pt-12">
      <Text className="text-3xl font-bold text-blue-600 text-center mb-4">
        Keyboard Store
      </Text>

      <ScrollView className="px-4">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            name={p.name}
            detail={p.detail}
            price={p.price}
            image={p.image}
          />
        ))}
      </ScrollView>
    </View>
  );
}
