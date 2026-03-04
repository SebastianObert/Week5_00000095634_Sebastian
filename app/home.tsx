import { Stack, router } from "expo-router";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";
import styles from "./AppStyles";

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: "Home" }} />
      <View style={styles.screen}>
        <Text variant="headlineMedium" style={{ marginBottom: 20 }}>
          Welcome to User App
        </Text>

        <Button mode="contained" onPress={() => router.push("/userList")}>
          Go to User List Page
        </Button>
      </View>
    </>
  );
}
