import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import SplashScreen from "../screens/Splash/SplashScreen";
import WelcomeScreen from "../screens/Welcome/WelcomeScreen";
import LoginScreen from "../screens/Login/LoginScreen";
import SignupScreen from "../screens/Signup/SignupScreen";
import ProfileIntroScreen from "../screens/ProfileIntro/ProfileIntroScreen";
import ProfileSetupScreen from "../screens/ProfileSetup/ProfileSetupScreen";
import DashboardScreen from "../screens/Dashboard/DashboardScreen";
import WardrobeScreen from "../screens/Wardrobe/WardrobeScreen";
import AddClothingScreen from "../screens/AddClothing/AddClothingScreen";
import GenerateOutfitScreen from "../screens/GenerateOutfit/GenerateOutfitScreen";
import OutfitPreviewScreen from "../screens/OutfitPreview/OutfitPreviewScreen";
import OutfitHistoryScreen from "../screens/OutfitHistory/OutfitHistoryScreen";
import WeeklyPlannerScreen from "../screens/WeeklyPlanner/WeeklyPlannerScreen";
import ProfileScreen from "../screens/Profile/ProfileScreen";
import SettingsScreen from "../screens/Settings/SettingsScreen";
import ClothingDetailsScreen from "../screens/ClothingDetails/ClothingDetailsScreen";
import AIReviewScreen from "../screens/AIReview/AIReviewScreen";
import AILoadingScreen from "../screens/AILoading/AILoadingScreen";
import BottomNavigation from "../components/BottomNavigation";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <BottomNavigation {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="DashboardTab" component={DashboardScreen} />
      <Tab.Screen name="WardrobeTab" component={WardrobeScreen} />
      <Tab.Screen name="GenerateTab" component={GenerateOutfitScreen} />
      <Tab.Screen name="PlannerTab" component={WeeklyPlannerScreen} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Splash"
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="ProfileIntro" component={ProfileIntroScreen} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        
        {/* Nested Screens */}
        <Stack.Screen name="AddClothing" component={AddClothingScreen} />
        <Stack.Screen name="ClothingDetails" component={ClothingDetailsScreen} />
        <Stack.Screen name="AIReview" component={AIReviewScreen} />
        <Stack.Screen name="AILoading" component={AILoadingScreen} />
        <Stack.Screen name="OutfitPreview" component={OutfitPreviewScreen} />
        <Stack.Screen name="OutfitHistory" component={OutfitHistoryScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}