import { useAuth, useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import React, { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
export default function SignUp() {
  const {signUp , errors , fetchStatus} = useSignUp();
  const {isSignedIn} = useAuth();
  const router = useRouter();


  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code , setCode] = useState("");

  const isLoading = fetchStatus === "fetching";
  if(signUp.status === "complete" || isSignedIn){
    return null;
  }

  const onSignUpPress = async () => {
    const {error} = await signUp.password({
      emailAddress: email,
      password,
      firstName,
      lastName,
    }); 

    if(error){
      alert(error.message);
      return;
    }
    if(!error) await signUp.verifications.sendEmailCode();
  };

    const onVerifyPress = async () => {
      await signUp.verifications.verifyEmailCode({
        code,
      });
      if(signUp.status === "complete" ){
        await signUp.finalize({
          navigate: ({ decorateUrl}) => {
            const url = decorateUrl("/");
            router.replace(url as any);
          },
        });
      } else {
      console.error("Sign-up attempt not complete:", signUp);
    }
    };

    if(
      signUp.status === "missing_requirements" &&
      signUp.unverifiedFields.includes("email_address") &&
      signUp.missingFields.length === 0
    ) {
        return(
    
       <View className="flex-1 items-center justify-center px-6 py-12">
          <Image source={require('../../assets/images/bubu.jpg')}
          className="w-40 h-40 mb-8 rounded-full"
          resizeMode="contain"
          />
          <Text className="text-2xl font-bold mb-4">Welcome to Sign Up</Text>
          <Text className="text-gray-600 text-center mb-8">Verify your account</Text>
          <Text className="text-gray-600 text-center mb-8">Enter the code sent to your email</Text>
          {/* Add your sign-up form components here */}
          
            <TextInput
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="enter the verification code"
              placeholderTextColor="#e9780fe3"
              autoCapitalize="words"
              value={code}
              onChangeText={setCode}
              keyboardType="number-pad"
            />
            {errors.fields.code && (
              <Text className="text-red-500 mb-2">
                {errors.fields.code.message}
              </Text>
            )}
            <TouchableOpacity
            onPress={onVerifyPress}
            disabled={isLoading}
            className="bg-blue-500 rounded-md py-3 px-4 w-full items-center justify-center"
          >
            {isLoading ? (
              <ActivityIndicator color="#f3eded" />
            ) : (
              <Text className="text-white text-center">Verify</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
          onPress={() => signUp.verifications.sendEmailCode()}
          className = "py-2"
          >
            <Text className="text-blue-500 text-center">Resend Code</Text>

          </TouchableOpacity>
            
          
      </View>
    );
  }

  return (
    <ScrollView 
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}
        className="bg-white"
        keyboardShouldPersistTaps="handled"
        >
        
        <View className="flex-1 items-center justify-center px-6 py-12">
          <Image source={require('../../assets/images/bubu.jpg')}
          className="w-40 h-40 mb-8 rounded-full"
          resizeMode="contain"
          />
          <Text className="text-2xl font-bold mb-4">Welcome to Sign Up</Text>
          <Text className="text-gray-600 text-center mb-8">Create an account to get started with our app.</Text>
          {/* Add your sign-up form components here */}
          <View className = "flex-row gap-3 mb-4">
            <TextInput
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="First Name"
              placeholderTextColor="#e9780fe3"
              autoCapitalize="words"
              value={firstName}
              onChangeText={setFirstName}
            />
            <TextInput
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Last Name"
              placeholderTextColor="#e9780fe3"
              autoCapitalize="words"
              value={lastName}
              onChangeText={setLastName}
            />
          </View>
          <TextInput
            className="border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 w-full"
            placeholder="Email address"
            placeholderTextColor="#e9780fe3"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          {errors.fields?.emailAddress && (
          <Text className="text-red-500 mb-2">
            {errors.fields.emailAddress.message}
            </Text>
          )}
          <TextInput
            className="border border-gray-300 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 w-full"
            placeholder="Password"
            placeholderTextColor="#e9780fe3"
            autoCapitalize="none"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {errors.fields?.password && (
          <Text className="text-red-500 mb-2">
            {errors.fields.password.message}
            </Text>
          )}
          <TouchableOpacity
            onPress={onSignUpPress}
            disabled={isLoading}
            className="bg-blue-500 rounded-md py-3 px-4 w-full items-center justify-center"
          >
            {isLoading ? (
              <ActivityIndicator color="#f3eded" />
            ) : (
              <Text className="text-white text-center">Sign Up</Text>
            )}
          </TouchableOpacity>
          <View className="flex-row justify-center mt-4">
            <Text className="text-gray-600">Already have an account? </Text>
            <Link href="/sign-in" className="text-blue-500">
            <Text className="text-blue-500">Sign In</Text>
            </Link>
          </View>
          <View nativeID="clerk-captcha"/>

        </View>

    </ScrollView>
  );
}
