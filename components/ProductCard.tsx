import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";

type Props = {
  name: string;
  detail: string;
  price: number;
  image: string;
};

export default function ProductCard({ name, detail, price, image }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      className="bg-white rounded-2xl mb-5 shadow-lg overflow-hidden"
    >
      {/* Image */}
      <View className="relative">
        <Image
          source={{ uri: image }}
          className="w-full h-44"
          resizeMode="contain"
        />


        {/* Price badge */}
        <View className="absolute top-3 right-3 bg-blue-500 px-3 py-1 rounded-full">
          <Text className="text-white font-bold">฿{price}</Text>
        </View>
      </View>

      {/* Content */}
      <View className="p-4">
        <Text className="text-lg font-bold text-gray-900" numberOfLines={1}>
          {name}
        </Text>

        <Text className="text-gray-500 text-sm mt-1" numberOfLines={2}>
          {detail}
        </Text>

        {/* Button */}
        <View className="mt-3 flex-row justify-end">
          <View className="bg-blue-500 px-4 py-2 rounded-lg">
            <Text className="text-white font-semibold">
              ดูรายละเอียด →
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
