import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme';
import { TrendingUp, Flame, Calendar, Trophy } from 'lucide-react-native';

export function Progress() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Sua Evolução</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.grid}>
          <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <Flame color={theme.colors.primary} size={24} />
            <Text style={[styles.cardValue, { color: theme.colors.text }]}>12</Text>
            <Text style={[styles.cardLabel, { color: theme.colors.textMuted }]}>Dias Seguidos</Text>
          </View>
          
          <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <Trophy color="#FFD700" size={24} />
            <Text style={[styles.cardValue, { color: theme.colors.text }]}>2,4k</Text>
            <Text style={[styles.cardLabel, { color: theme.colors.textMuted }]}>Volume (kg)</Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Histórico Recente</Text>
        
        {[1, 2, 3].map((_, i) => (
          <View key={i} style={[styles.historyCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <View style={styles.historyIcon}>
              <Calendar color={theme.colors.primary} size={20} />
            </View>
            <View style={styles.historyInfo}>
              <Text style={[styles.historyTitle, { color: theme.colors.text }]}>Ficha A - Hipertrofia</Text>
              <Text style={[styles.historyDate, { color: theme.colors.textMuted }]}>Há {i + 1} dias • 45 min</Text>
            </View>
            <TrendingUp color={theme.colors.success} size={20} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
  },
  content: {
    padding: 24,
    paddingTop: 0,
  },
  grid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  card: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    gap: 8,
  },
  cardValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  cardLabel: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  historyIcon: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginRight: 16,
  },
  historyInfo: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 14,
  }
});
