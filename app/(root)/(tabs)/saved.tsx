import React from 'react'
import { Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function saved() {
  return (
    <SafeAreaView className="bg-blue-500 p-4 rounded-lg">
      <View>
        <Text>saved</Text>
      </View>
    </SafeAreaView>
  )
}