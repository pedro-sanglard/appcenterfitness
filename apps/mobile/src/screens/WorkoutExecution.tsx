import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, SafeAreaView } from 'react-native';
import { useTheme } from '../theme';
import { RestTimer } from '../components/RestTimer';
import { PlayCircle, CheckCircle2, Circle } from 'lucide-react-native';

// Type representing a flattened workout exercise with exercise details
interface WorkoutExerciseItem {
  id: string;
  name: string;
  sets: number;
  reps: string;
  restTime: number;
  videoUrl?: string;
}

export function WorkoutExecution() {
  const theme = useTheme();
  
  // Mock data for the UI MVP
  const [exercises] = useState<WorkoutExerciseItem[]>([
    { id: '1', name: 'Supino Reto', sets: 3, reps: '10-12', restTime: 60, videoUrl: 'https://youtube.com/watch?v=supino' },
    { id: '2', name: 'Desenvolvimento Máquina', sets: 3, reps: '10', restTime: 45 },
    { id: '3', name: 'Tríceps Polia Alta', sets: 4, reps: '12-15', restTime: 45 },
  ]);

  const [completedSets, setCompletedSets] = useState<Record<string, number[]>>({});

  const toggleSet = (exerciseId: string, setIndex: number) => {
    setCompletedSets(prev => {
      const exSets = prev[exerciseId] || [];
      if (exSets.includes(setIndex)) {
        return { ...prev, [exerciseId]: exSets.filter(s => s !== setIndex) };
      }
      return { ...prev, [exerciseId]: [...exSets, setIndex] };
    });
  };

  const openVideo = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text }]}>Ficha A - Hipertrofia</Text>
          <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>3 exercícios pendentes</Text>
        </View>

        {exercises.map((exercise) => (
          <View key={exercise.id} style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <View style={styles.exerciseHeader}>
              <Text style={[styles.exerciseName, { color: theme.colors.text }]}>{exercise.name}</Text>
              {exercise.videoUrl && (
                <TouchableOpacity onPress={() => openVideo(exercise.videoUrl!)}>
                  <PlayCircle color={theme.colors.primary} size={24} />
                </TouchableOpacity>
              )}
            </View>
            
            <View style={styles.setsContainer}>
              {Array.from({ length: exercise.sets }).map((_, i) => {
                const isCompleted = (completedSets[exercise.id] || []).includes(i);
                return (
                  <TouchableOpacity 
                    key={i} 
                    style={[styles.setRow, { borderBottomColor: theme.colors.border }]}
                    onPress={() => toggleSet(exercise.id, i)}
                  >
                    <View style={styles.setInfo}>
                      <Text style={[styles.setLabel, { color: theme.colors.textMuted }]}>Série {i + 1}</Text>
                      <Text style={[styles.setReps, { color: theme.colors.text }]}>{exercise.reps} reps</Text>
                    </View>
                    {isCompleted ? (
                      <CheckCircle2 color={theme.colors.success} size={28} />
                    ) : (
                      <Circle color={theme.colors.border} size={28} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            <RestTimer initialSeconds={exercise.restTime} />
          </View>
        ))}

        <TouchableOpacity style={[styles.finishButton, { backgroundColor: theme.colors.primary }]}>
          <Text style={styles.finishButtonText}>Finalizar Treino</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
  },
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: '700',
  },
  setsContainer: {
    marginBottom: 12,
  },
  setRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  setInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  setLabel: {
    fontSize: 14,
    fontWeight: '600',
    width: 60,
  },
  setReps: {
    fontSize: 16,
    fontWeight: '500',
  },
  finishButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  finishButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  }
});
