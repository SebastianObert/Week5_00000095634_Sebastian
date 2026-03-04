import { router, Stack } from "expo-router";
import { ScrollView, View } from "react-native";
import { Avatar, Button, Card } from "react-native-paper";
import styles from "./AppStyles";
import userData from "./data.json";

export default function UserList() {
  return (
    <>
      <Stack.Screen options={{ title: "User List" }} />
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.scrollContent}
      >
        {userData.map((users, index) => (
          <View style={styles.container} key={index}>
            <Card style={styles.card} mode="elevated">
              <Card.Title
                title={users.name}
                titleStyle={styles.cardTitle}
                subtitle={users.email}
                subtitleStyle={styles.cardSubtitle}
                left={(props) => (
                  <Avatar.Image
                    {...props}
                    source={{ uri: users.photo_url }}
                    style={styles.avatar}
                  />
                )}
              />
              <Card.Actions>
                <Button
                  mode="contained-tonal"
                  compact
                  onPress={() =>
                    router.push({
                      pathname: "/profile",
                      params: {
                        name: users.name,
                        email: users.email,
                        photo_url: users.photo_url,
                      },
                    })
                  }
                >
                  View Profile
                </Button>
              </Card.Actions>
            </Card>
          </View>
        ))}
      </ScrollView>
    </>
  );
}
