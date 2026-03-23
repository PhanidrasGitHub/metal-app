import { View, Text } from 'react-native';

export default function DetailsScreen({ route }) {
  const { metal } = route.params || {};

  if (!metal) return <Text>No Data</Text>;

  return (
    <View style={{ padding: 20 }}>
      <Text>{metal.name} Details</Text>
      <Text>Price: ₹{metal.price}</Text>
      <Text>Open: ₹{metal.open}</Text>
      <Text>Close: ₹{metal.close}</Text>
      <Text>Time: {metal.time}</Text>
    </View>
  );
}