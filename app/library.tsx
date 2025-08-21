import { useMemo, useState } from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import exercises from '@/data/exercises.json';

export default function Library() {
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const key = q.trim().toLowerCase();
    if (!key) return exercises;
    return exercises.filter((e) => e.name.toLowerCase().includes(key) || e.muscle.toLowerCase().includes(key));
  }, [q]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>🏋️ Exercise Library</Text>
      <TextInput value={q} onChangeText={setQ} placeholder="Search (e.g. squat)" style={{ borderWidth: 1, padding: 8, borderRadius: 8 }} />
      {list.map((e) => (
        <View key={e.id} style={{ padding: 12, borderWidth: 1, borderRadius: 8 }}>
          <Text style={{ fontWeight: '600' }}>{e.name}</Text>
          <Text>{e.muscle} · {e.type}</Text>
          <Text>{e.tips}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
