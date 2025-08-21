import { View, Text, Button, ScrollView } from 'react-native';
import { useStore } from '@/state/store';
import { autoReschedule } from '@/features/schedule/logic';

export default function Plan() {
  const { plan, setPlan } = useStore();

  const onMissDay = (date: string) => {
    setPlan(autoReschedule(plan, date));
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>📅 Plan</Text>
      {plan.days.map((d) => (
        <View key={d.date} style={{ padding: 12, borderWidth: 1, borderRadius: 8 }}>
          <Text style={{ fontWeight: '600' }}>{d.date} — {d.title}</Text>
          <Text>{d.description}</Text>
          <Button title="I missed this day" onPress={() => onMissDay(d.date)} />
        </View>
      ))}
    </ScrollView>
  );
}
