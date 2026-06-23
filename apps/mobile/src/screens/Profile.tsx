import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme';
import { User, Settings, LogOut, Bell } from 'lucide-react-native';

export function Profile() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: theme.colors.primary }]}>
          <User color="#fff" size={40} />
        </View>
        <Text style={[styles.name, { color: theme.colors.text }]}>Pedro Aluno</Text>
        <Text style={[styles.email, { color: theme.colors.textMuted }]}>pedro@centerfitness.com</Text>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity style={[styles.menuItem, { borderBottomColor: theme.colors.border }]}>
          <View style={styles.menuIcon}>
            <User color={theme.colors.text} size={20} />
          </View>
          <Text style={[styles.menuText, { color: theme.colors.text }]}>Meus Dados</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { borderBottomColor: theme.colors.border }]}>
          <View style={styles.menuIcon}>
            <Bell color={theme.colors.text} size={20} />
          </View>
          <Text style={[styles.menuText, { color: theme.colors.text }]}>Notificações</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { borderBottomColor: theme.colors.border }]}>
          <View style={styles.menuIcon}>
            <Settings color={theme.colors.text} size={20} />
          </View>
          <Text style={[styles.menuText, { color: theme.colors.text }]}>Configurações</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, { borderBottomColor: theme.colors.border, marginTop: 24 }]}>
          <View style={styles.menuIcon}>
            <LogOut color={theme.colors.error} size={20} />
          </View>
          <Text style={[styles.menuText, { color: theme.colors.error }]}>Sair</Text>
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
    alignItems: 'center',
    padding: 32,
    paddingTop: 48,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
  },
  menu: {
    padding: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  menuIcon: {
    marginRight: 16,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '500',
  }
});
