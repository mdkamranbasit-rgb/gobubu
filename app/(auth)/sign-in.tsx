import { useSignIn } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import React, { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
export default function SignIn() {
  const {signIn , errors , fetchStatus} = useSignIn();
  //const {isSignedIn} = useAuth();
  const router = useRouter();


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code , setCode] = useState("");

  const isLoading = fetchStatus === "fetching";


  const onSignInPress = async () => {
    const {error} = await signIn.password({
      emailAddress: email,
      password,
    }); 

    if(error){
      alert(error.message);
      return;
    }
    if(signIn.status === "complete"){
      await signIn.finalize({
          navigate: ({ session , decorateUrl}) => {
            if(session ?.currentTask){
              console.log(session?.currentTask);
              return;
            }
            const url = decorateUrl("/");
            return url as any;
            
          },
        });
    }else if(signIn.status === "needs_second_factor"){
      await signIn.mfa.sendPhoneCode();
    }else if(signIn.status === "needs_client_trust"){
      const emailCodeFactor = signIn.supportedSecondFactors.find(
        (factor) => factor.strategy === "email_code"
      );
      if(emailCodeFactor){
        await signIn.mfa.sendEmailCode();
      }
    }
    else{
      console.error("Sign-in attempt not complete:", signIn);
    }
    //if(!error) await signIn.verifications.sendEmailCode();
  };

    const onVerifyPress = async () => {
      await signIn.mfa.verifyEmailCode({code});
      
      if(signIn.status === "complete" ){
        await signIn.finalize({
          navigate: ({ session , decorateUrl}) => {
            if(session ?.currentTask){
              console.log(session?.currentTask);
              return;
            }
            const url = decorateUrl("/");
            router.replace(url as any);
          },
        });
        // await signIn.finalize({
        //   navigate: () => {}
      //});
      }
      // }
    };

    if(signIn.status === "needs_client_trust") {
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
            {errors?.fields?.code && (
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
          onPress={() => signIn.mfa.sendEmailCode()}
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
          <Text className="text-2xl font-bold mb-4">Welcome to your Account</Text>
          <Text className="text-gray-600 text-center mb-8">Sign in to your account to get started with our app.</Text>
          {/* Add your sign-in form components here */}
          <TextInput
            className="w-full border border-gray-300 rounded-xl py-3 px-4 mb-4"
            placeholder="Email address"
            placeholderTextColor="#e9780fe3"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          {errors.fields?.identifier && (
          <Text className="text-red-500 mb-2">
            {errors.fields.identifier.message}
            </Text>
          )}
          <TextInput
            className="w-full border border-gray-300 rounded-xl py-3 px-4  mb-4"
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
            onPress={onSignInPress}
            disabled={isLoading}
            className="bg-blue-500 rounded-md py-3 px-4 w-full items-center justify-center"
          >
            {isLoading ? (
              <ActivityIndicator color="#f3eded" />
            ) : (
              <Text className="text-white text-center">Sign In</Text>
            )}
          </TouchableOpacity>
          <View className="flex-row justify-center mt-4">
            <Text className="text-gray-600">Don't have an account? </Text>
            <Link href="/sign-up" className="text-blue-500">
            <Text className="text-blue-500">Sign Up</Text>
            </Link>
          </View>
          <View nativeID="clerk-captcha"/>

        </View>

    </ScrollView>
  );
}
