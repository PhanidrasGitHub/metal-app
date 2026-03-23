import { View } from 'react-native';
import { useEffect, useState } from 'react';

import MetalCard from '../components/MetalCard';
import {
  fetchGold,
  fetchSilver,
  fetchPlatinum,
  fetchPalladium,
} from '../services/api';

export default function HomeScreen({ navigation }) {
  const [gold, setGold] = useState({ data: null, loading: true, error: null });
  const [silver, setSilver] = useState({ data: null, loading: true, error: null });
  const [platinum, setPlatinum] = useState({ data: null, loading: true, error: null });
  const [palladium, setPalladium] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    fetchGold()
      .then((data) => setGold({ data, loading: false, error: null }))
      .catch(() => setGold({ data: null, loading: false, error: "Error" }));

    fetchSilver()
      .then((data) => setSilver({ data, loading: false, error: null }))
      .catch(() => setSilver({ data: null, loading: false, error: "Error" }));

    fetchPlatinum()
      .then((data) => setPlatinum({ data, loading: false, error: null }))
      .catch(() => setPlatinum({ data: null, loading: false, error: "Error" }));

    fetchPalladium()
      .then((data) => setPalladium({ data, loading: false, error: null }))
      .catch(() => setPalladium({ data: null, loading: false, error: "Error" }));
  }, []);

  return (
    <View>
      <MetalCard
        data={gold.data}
        loading={gold.loading}
        error={gold.error}
        onPress={() => navigation.navigate("Details", { metal: gold.data })}
      />

      <MetalCard
        data={silver.data}
        loading={silver.loading}
        error={silver.error}
        onPress={() => navigation.navigate("Details", { metal: silver.data })}
      />

      <MetalCard
        data={platinum.data}
        loading={platinum.loading}
        error={platinum.error}
        onPress={() => navigation.navigate("Details", { metal: platinum.data })}
      />

      <MetalCard
        data={palladium.data}
        loading={palladium.loading}
        error={palladium.error}
        onPress={() => navigation.navigate("Details", { metal: palladium.data })}
      />
    </View>
  );
}