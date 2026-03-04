import { Stack, router } from "expo-router";
import { View } from "react-native";
import { Button, Card, Text } from "react-native-paper";
import styles from "../AppStyles";

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: "Home" }} />
      <View
        style={[
          styles.screen,
          {
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          },
        ]}
      >
        <Card style={{ width: "100%", padding: 20 }}>
          <Card.Content style={{ alignItems: "center" }}>
            <Text variant="headlineMedium" style={{ marginBottom: 10 }}>
              Welcome 👋
            </Text>

            <Text
              variant="bodyLarge"
              style={{ textAlign: "center", marginBottom: 30 }}
            >
              Tugas Week 5
            </Text>

            <Button mode="contained" onPress={() => router.push("/userList")}>
              Go to User List Page
            </Button>
          </Card.Content>
        </Card>
      </View>
    </>
  );
}
