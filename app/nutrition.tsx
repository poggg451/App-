import { ScrollView, Text, View } from 'react-native';
import menus from '@/data/menus.json';

export default function Nutrition() {
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>🥗 Nutrition</Text>
      {menus.plans.map((p) => (
        <View key={p.id} style={{ padding: 12, borderWidth: 1, borderRadius: 8 }}>
          <Text style={{ fontWeight: '700' }}>{p.title}</Text>
          <Text>Calories: {p.calories} · Protein: {p.protein}g</Text>
          <Text style={{ marginTop: 6, fontWeight: '600' }}>Meals</Text>
          {p.meals.map((m, i) => (
            <Text key={i}>• {m}</Text>
          ))}
          <Text style={{ marginTop: 6, fontWeight: '600' }}>Grocery</Text>
          {p.grocery.map((g, i) => (
            <Text key={i}>• {g}</Text>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}
