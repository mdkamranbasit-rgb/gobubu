import { useAuth } from '@clerk/expo';
import { useRouter } from "expo-router";
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function profile() {
  const router = useRouter();
  const {signOut} = useAuth();
  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/sign-in");
    }
    catch (error) {
      console.error('Error signing out:', error);
    }
  };
  return (
    <SafeAreaView className="flex-1 items-center justify-center">
      <Text className="text-2xl font-bold mb-4">Profile</Text>
      <Text className="text-lg mb-8">Welcome to your profile page!</Text>
      <TouchableOpacity onPress={handleSignOut}>
        <Text className="text-lg color-red-500">Sign Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}