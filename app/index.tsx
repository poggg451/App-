import { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';
import { useStore } from '@/state/store';
import { generateWeeklyPlan } from '@/features/coach/logic';

export default function Coach() {
  const { profile, setProfile, plan, setPlan } = useStore();
  const [goal, setGoal] = useState(profile.goal || 'fat_loss');
  const [experience, setExperience] = useState(profile.experience || 'beginner');
  const [equipment, setEquipment] = useState(profile.equipment || 'bodyweight');

  useEffect(() => {
    if (!plan.days.length) {
      const p = generateWeeklyPlan({ goal, experience, equipment });
      setPlan(p);
    }
  }, []);

  const onSave = () => {
    setProfile({ goal, experience, equipment });
    const p = generateWeeklyPlan({ goal, experience, equipment });
    setPlan(p);
  };

  return (
    <ScrollView contentContainerStyle={{ gap: 12, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>👋 Your AI Coach</Text>
      <Text>Tell me your goal and I’ll build your week.</Text>

      <Text style={{ marginTop: 8 }}>Goal (fat_loss | muscle_gain | endurance)</Text>
      <TextInput value={goal} onChangeText={setGoal} style={{ borderWidth: 1, padding: 8, borderRadius: 8 }} />

      <Text>Experience (beginner | intermediate | advanced)</Text>
      <TextInput value={experience} onChangeText={setExperience} style={{ borderWidth: 1, padding: 8, borderRadius: 8 }} />

      <Text>Equipment (bodyweight | dumbbells | gym)</Text>
      <TextInput value={equipment} onChangeText={setEquipment} style={{ borderWidth: 1, padding: 8, borderRadius: 8 }} />

      <Button title="Generate My Week" onPress={onSave} />

      <View style={{ marginTop: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: '600' }}>This Week</Text>
        {plan.days.map((d) => (
          <Text key={d.date}>{d.date} — {d.title} ({d.type})</Text>
        ))}
      </View>
    </ScrollView>
  );
}
