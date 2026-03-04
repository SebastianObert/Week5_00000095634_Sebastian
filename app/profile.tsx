import { router, Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Avatar, Button, Text } from "react-native-paper";
import styles from "./AppStyles";

export default function Profile() {
  const params = useLocalSearchParams();

  return (
    <>
      <Stack.Screen options={{ title: "Profile" }} />
      <View style={[styles.screen, { alignItems: "center", marginTop: 40 }]}>
        <Avatar.Image
          size={120}
          source={{ uri: params.photo_url as string }}
          style={{ marginBottom: 20 }}
        />

        <Text
          variant="headlineSmall"
          style={{ marginBottom: 10, color: "#000", fontWeight: "bold" }}
        >
          {params.name}
        </Text>

        <Text variant="bodyLarge" style={{ color: "#333" }}>
          {params.email}
        </Text>

        <Button mode="contained" onPress={() => router.push("/")}>
          Go to Home Screen
        </Button>
      </View>
    </>
  );
}
