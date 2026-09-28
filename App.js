import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";

import HomeScreen from "./src/screens/Home";
import TabelaScreen from "./src/screens/Tabela";
import TimeScreen from "./src/screens/Time";

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <StatusBar style="light" />
                <Stack.Navigator
                    initialRouteName="Home"
                    screenOptions={{
                        headerStyle: { backgroundColor: "#18211B" },
                        headerTintColor: "#FFFFFF",
                        headerTitleStyle: { fontWeight: "700" },
                    }}
                >
                    <Stack.Screen
                        name="Home"
                        component={HomeScreen}
                        options={{ headerShown: false }}
                    />
                    <Stack.Screen
                        name="Tabela"
                        component={TabelaScreen}
                        options={{ title: "Tabela do Brasileirão" }}
                    />
                    <Stack.Screen
                        name="Time"
                        component={TimeScreen}
                        getId={({ params }) => String(params?.timeId)}
                        options={({ route }) => ({
                            title: route.params?.nome ?? "Time",
                        })}
                    />
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}
