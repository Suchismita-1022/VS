import { Tabs } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';


export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, 
          tabBarStyle: { backgroundColor: 'black',
            borderTopColor: 'transparent'
           },
    }}>
      <Tabs.Screen name="index" options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons 
              name={focused ? 'home' : 'home-outline'} 
              size={size} 
              color={color} 
            />
          ),
          title: "Home"
        }} />
      <Tabs.Screen name="profile" options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons 
              name={focused ? 'person' : 'person-outline'} 
              size={size} 
              color={color} 
            />
          ),
          title: "Profile"
        }} />
    </Tabs>
  );
}