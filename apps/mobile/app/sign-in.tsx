import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useSignIn } from "@clerk/clerk-expo";
import { Link, useRouter } from "expo-router";
import React from "react";

export default function SignInScreen() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");

  const onSignInPress = React.useCallback(async () => {
    if (!isLoaded) {
      return;
    }

    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace("/");
      } else {
        console.error(JSON.stringify(signInAttempt, null, 2));
      }
    } catch (err: any) {
      Alert.alert("Error", err.errors[0]?.message || "An error occurred");
    }
  }, [isLoaded, emailAddress, password]);

  return (
    <View className="flex-1 justify-center p-6 bg-gray-50">
      <View className="bg-white p-6 rounded-lg shadow-lg">
        <Text className="text-2xl font-bold text-center mb-6">Sign In</Text>
        
        <TextInput
          autoCapitalize="none"
          value={emailAddress}
          placeholder="Email..."
          onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
          className="border border-gray-300 rounded-lg p-3 mb-4"
        />
        
        <TextInput
          value={password}
          placeholder="Password..."
          secureTextEntry={true}
          onChangeText={(password) => setPassword(password)}
          className="border border-gray-300 rounded-lg p-3 mb-6"
        />
        
        <TouchableOpacity
          onPress={onSignInPress}
          className="bg-blue-500 p-3 rounded-lg mb-4"
        >
          <Text className="text-white text-center font-semibold">Sign In</Text>
        </TouchableOpacity>
        
        <View className="flex-row justify-center">
          <Text>Don't have an account? </Text>
          <Link href="/sign-up">
            <Text className="text-blue-500">Sign up</Text>
          </Link>
        </View>
      </View>
    </View>
  );
}