import { router } from "expo-router";

import {
  TouchableOpacity,
  SafeAreaView,
  Text,
  View,
  Image,
  FlatList,
} from "react-native";

const matches = [
  {
    id: "1",
    name: "Priya",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },

  {
    id: "2",
    name: "Anjali",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
  },
];

export default function MatchesScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Your Matches ❤️
      </Text>

      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push("/chat")}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{
                width: 70,
                height: 70,
                borderRadius: 35,
                marginRight: 15,
              }}
            />

            <Text
              style={{
                fontSize: 20,
                fontWeight: "600",
              }}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}