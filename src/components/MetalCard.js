import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';

export default function MetalCard({ data, loading, error, onPress }) {
  if (loading) return <ActivityIndicator size="large" />;

  if (error) return <Text>Something went wrong</Text>;

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ padding: 15, margin: 10, borderWidth: 1 }}>
        <Text>{data.name}</Text>
        <Text>₹{data.price}</Text>
        <Text>{data.time}</Text>
      </View>
    </TouchableOpacity>
  );
}