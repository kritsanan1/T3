import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useSignUp } from "@clerk/clerk-expo";
import { Link, useRouter } from "expo-router";
import React from "react";

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [pendingVerification, setPendingVerification] = React.useState(false);
  const [code, setCode] = React.useState("");

  const onSignUpPress = async () => {
    if (!isLoaded) {
      return;
    }

    try {
      await signUp.create({
        emailAddress,
        password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      setPendingVerification(true);
    } catch (err: any) {
      Alert.alert("Error", err.errors[0]?.message || "An error occurred");
    }
  };

  const onPressVerify = async () => {
    if (!isLoaded) {
      return;
    }

    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (completeSignUp.status === "complete") {
        await setActive({ session: completeSignUp.createdSessionId });
        router.replace("/");
      } else {
        console.error(JSON.stringify(completeSignUp, null, 2));
      }
    } catch (err: any) {
      Alert.alert("Error", err.errors[0]?.message || "An error occurred");
    }
  };

  return (
    <View className="flex-1 justify-center p-6 bg-gray-50">
      <View className="bg-white p-6 rounded-lg shadow-lg">
        {!pendingVerification && (
          <>
            <Text className="text-2xl font-bold text-center mb-6">Sign Up</Text>
            
            <TextInput
              autoCapitalize="none"
              value={emailAddress}
              placeholder="Email..."
              onChangeText={(email) => setEmailAddress(email)}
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
              onPress={onSignUpPress}
              className="bg-blue-500 p-3 rounded-lg mb-4"
            >
              <Text className="text-white text-center font-semibold">Sign Up</Text>
            </TouchableOpacity>
            
            <View className="flex-row justify-center">
              <Text>Have an account? </Text>
              <Link href="/sign-in">
                <Text className="text-blue-500">Sign in</Text>
              </Link>
            </View>
          </>
        )}
        
        {pendingVerification && (
          <>
            <Text className="text-2xl font-bold text-center mb-6">Verify Email</Text>
            
            <TextInput
              value={code}
              placeholder="Code..."
              onChangeText={(code) => setCode(code)}
              className="border border-gray-300 rounded-lg p-3 mb-6"
            />
            
            <TouchableOpacity
              onPress={onPressVerify}
              className="bg-blue-500 p-3 rounded-lg"
            >
              <Text className="text-white text-center font-semibold">Verify Email</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}