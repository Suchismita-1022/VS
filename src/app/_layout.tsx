// import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
// import React from 'react';
// import { useColorScheme } from 'react-native';

// import { AnimatedSplashOverlay } from '@/components/animated-icon';
// import AppTabs from '@/components/app-tabs';

// import { useEffect, useState } from "react";
// import { Slot, router } from "expo-router";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// export default function TabLayout() {
//   const colorScheme = useColorScheme();
//   // const [isReady, setIsReady] = useState(false);

//   // useEffect(() => {
//   //   checkAppState();
//   // }, []);

//   // async function checkAppState() {
//   //   const hasSeenOnboarding = await AsyncStorage.getItem("hasSeenOnboarding");
//   //   const isLoggedIn = await AsyncStorage.getItem("isLoggedIn");

//   //   if (!hasSeenOnboarding) {
//   //     router.replace("/onBoarding/getStarted");
//   //   } else if (!isLoggedIn) {
//   //     router.replace("/auth/login");
//   //   } else {
//   //     router.replace("/");
//   //   }

//   //   setIsReady(true);
//   // }

//   // if (!isReady) return null; // or a splash screen

//   return (

    
//     <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
//       <AnimatedSplashOverlay />
//       <AppTabs />
//     </ThemeProvider>
//   );
// }


import { Stack } from "expo-router";
import { NativeTabs } from "expo-router/build/native-tabs/NativeTabs";
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="onBoarding/getStarted" />
      <Stack.Screen name="auth/login" />
      <Stack.Screen name="auth/signup" />
      <Stack.Screen name="(tabs)/index" />
    </Stack>
  );
}