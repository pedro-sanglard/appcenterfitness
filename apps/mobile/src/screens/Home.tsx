import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme';
import { Dumbbell, Activity } from 'lucide-react-native';

export function Home({ navigation }: any) {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: theme.colors.textMuted }]}>Olá, Pedro</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>Pronto para treinar?</Text>
      </View>

      <View style={styles.content}>
        <View style={[styles.statsCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <View style={styles.stat}>
            <Activity color={theme.colors.primary} size={24} />
            <View>
              <Text style={[styles.statValue, { color: theme.colors.text }]}>3</Text>
              <Text style={[styles.statLabel, { color: theme.colors.textMuted }]}>Treinos na semana</Text>
            </View>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Treino de Hoje</Text>

        <TouchableOpacity 
          style={[styles.workoutCard, { backgroundColor: theme.colors.primary }]}
          onPress={() => navigation.navigate('WorkoutExecution')}
        >
          <View style={styles.workoutCardHeader}>
            <Dumbbell color="#ffffff" size={28} />
            <Text style={styles.workoutDuration}>~45 min</Text>
          </View>
          <Text style={styles.workoutTitle}>Ficha A - Hipertrofia</Text>
          <Text style={styles.workoutSubtitle}>Peito, Ombro e Tríceps • 6 exercícios</Text>
          
          <View style={styles.workoutButton}>
            <Text style={[styles.workoutButtonText, { color: theme.colors.primary }]}>Começar Treino</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 40,
  },
  greeting: {
    fontSize: 16,
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
  },
  content: {
    padding: 24,
  },
  statsCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 32,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  workoutCard: {
    padding: 24,
    borderRadius: 20,
  },
  workoutCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  workoutDuration: {
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
  },
  workoutTitle: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  workoutSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginBottom: 24,
  },
  workoutButton: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  workoutButtonText: {
    fontWeight: 'bold',
    fontSize: 16,
  }
});
