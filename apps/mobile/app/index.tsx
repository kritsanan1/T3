import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useUser, useAuth } from "@clerk/clerk-expo";
import { Link } from "expo-router";
import { api } from "../src/utils/api";

export default function HomePage() {
  const { user, isSignedIn } = useUser();
  const { signOut } = useAuth();
  const { data: posts, isLoading } = api.post.getAll.useQuery();

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-3xl font-bold mb-4 text-center">T3 Mobile</Text>
        
        {isSignedIn ? (
          <View className="items-center mb-6">
            <Text className="text-lg text-gray-600 mb-4">
              Welcome {user.firstName || user.emailAddresses[0]?.emailAddress}!
            </Text>
            <TouchableOpacity
              onPress={() => signOut()}
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              <Text className="text-white font-semibold">Sign Out</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="items-center mb-6">
            <Text className="text-lg text-gray-600 mb-4">
              Welcome to the mobile app!
            </Text>
            <Link href="/sign-in" asChild>
              <TouchableOpacity className="bg-blue-500 px-4 py-2 rounded-lg">
                <Text className="text-white font-semibold">Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>
        )}
        
        {posts && (
          <View className="w-full">
            <Text className="text-xl font-bold mb-4">Posts</Text>
            {isLoading ? (
              <Text>Loading posts...</Text>
            ) : posts.length === 0 ? (
              <Text className="text-gray-600">No posts yet.</Text>
            ) : (
              posts.map((post) => (
                <View key={post.id} className="p-4 mb-4 bg-white rounded-lg shadow-sm">
                  <Text className="font-semibold text-lg">{post.title}</Text>
                  <Text className="text-gray-600 mt-2">{post.content}</Text>
                  <Text className="text-sm text-gray-400 mt-2">
                    By: {post.author?.name || post.author?.email || "Unknown"}
                  </Text>
                  <Text className="text-sm text-gray-400">
                    Created: {new Date(post.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              ))
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
}