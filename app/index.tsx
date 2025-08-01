import "./global.css"
import { Text, View } from "react-native";
 
export default function index() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-primary font font-quicksand-bold">
        Welcome to Nativewind!
      </Text>
    </View>
  );
}