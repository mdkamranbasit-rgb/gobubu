import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="search" />
      <Tabs.Screen name="saved" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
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