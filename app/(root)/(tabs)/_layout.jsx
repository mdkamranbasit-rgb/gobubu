
// export default function TabLayout() {
//   return (
//     <Tabs screenOptions={{ headerShown: false }}>
//       <Tabs.Screen name="index" />
//       <Tabs.Screen name="search" />
//       <Tabs.Screen name="saved" />
//       <Tabs.Screen name="profile" />
//     </Tabs>
//   );
// }
// import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';

// export default function TabLayout() {
//   return (
//     <NativeTabs>
//       <NativeTabs.Trigger name="index">
//         <Label>Home</Label>
//         <Icon sf="house.fill" />
//       </NativeTabs.Trigger>
//       <NativeTabs.Trigger name="search">
//         <Icon sf="magnifyingglass" />
//         <Label>Search</Label>
//       </NativeTabs.Trigger>

//       {/* Create property */}
//         <NativeTabs.Trigger name="saved">
//           <Icon sf="heart.fill" />
//           <Label>saved</Label>
//         </NativeTabs.Trigger>
//         <NativeTabs.Trigger name="profile">
//           <Icon sf="person.fill" />
//           <Label>Profile</Label>
//         </NativeTabs.Trigger>
//     </NativeTabs>
//   );
// }
// import { useUserStore } from "@/store/userStore";
// import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";

// export default function TabsLayout() {
//   const isAdmin = useUserStore((state) => state.isAdmin);

//   return (
//     <NativeTabs>
//       <NativeTabs.Trigger name="index">
//         <Icon sf="house.fill" />
//         <Label>Home</Label>
//       </NativeTabs.Trigger>

//       <NativeTabs.Trigger name="search">
//         <Icon sf="magnifyingglass" />
//         <Label>Search</Label>
//       </NativeTabs.Trigger>

//       {isAdmin && (
//         <NativeTabs.Trigger name="create">
//           <Icon sf="plus.circle.fill" />
//           <Label>Add Property</Label>
//         </NativeTabs.Trigger>
//       )}

//       <NativeTabs.Trigger name="saved">
//         <Icon sf="heart.fill" />
//         <Label>Saved</Label>
//       </NativeTabs.Trigger>

//       <NativeTabs.Trigger name="profile">
//         <Icon sf="person.fill" />
//         <Label>Profile</Label>
//       </NativeTabs.Trigger>
//     </NativeTabs>
//   );
// }
import { useUserStore } from "@/store/userStore";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
function AndroidTabs(){
 
  const isAdmin = useUserStore((state) => state.isAdmin);
  
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
       name="index" 
       options={{
        title: "Home",
        tabBarIcon: ({ color, size }) => ( 
           <Ionicons name="home" color={color} size={size} />
        ),
      }} 
      />

      <Tabs.Screen
       name="search" 
       options={{
        title: "Search",
        tabBarIcon: ({ color, size }) => ( 
           <Ionicons name="search" color={color} size={size} />
        ),
      }} 
      />

      <Tabs.Screen
       name="create" 
       options={{
        title: "Create",
        tabBarIcon: ({ color, size }) => ( 
           <Ionicons name="add-circle" color={color} size={size} />
        ),
      }} 
      />

      <Tabs.Screen
       name="saved" 
       options={{
        title: "Saved",
        tabBarIcon: ({ color, size }) => ( 
           <Ionicons name="heart" color={color} size={size} />
        ),
      }} 
      />
      <Tabs.Screen
       name="profile" 
       options={{
        title: "Profile",
        tabBarIcon: ({ color, size }) => ( 
           <Ionicons name="person" color={color} size={size} />
        ),
      }} 
      />
      
    </Tabs>
  );
}

export default function TabsLayout() {
  return <AndroidTabs />;
}
