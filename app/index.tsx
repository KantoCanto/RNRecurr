import { Text, View } from "react-native";
import {Link} from "expo-router";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to NativeWind v5!
      </Text>
        <Link href="/onboarding" className="mt-4 bg-primary text-white p-4">Go to Onboarding</Link>
        <Link href="/(auth)/sign-in" className="mt-4 bg-primary text-white p-4">Go to Sign In</Link>
        <Link href="/(auth)/sign-up" className="mt-4 bg-primary text-white p-4">Go to Sign Up</Link>
    </View>
  );
}
