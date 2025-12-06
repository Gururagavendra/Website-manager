import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, useTheme } from 'react-native-paper';

export const TeamScreen: React.FC = () => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Text variant="titleLarge" style={styles.title}>
            Team Management
          </Text>
          <Text variant="bodyMedium" style={styles.subtitle}>
            Coming soon! This feature will allow you to:
          </Text>
          <View style={styles.featureList}>
            <Text variant="bodyMedium" style={styles.featureItem}>
              • Invite team members to collaborate
            </Text>
            <Text variant="bodyMedium" style={styles.featureItem}>
              • Assign roles and permissions
            </Text>
            <Text variant="bodyMedium" style={styles.featureItem}>
              • Share domain management responsibilities
            </Text>
            <Text variant="bodyMedium" style={styles.featureItem}>
              • Track team activity and changes
            </Text>
          </View>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  card: {
    padding: 16,
  },
  title: {
    marginBottom: 16,
    fontWeight: 'bold',
  },
  subtitle: {
    marginBottom: 16,
    opacity: 0.7,
  },
  featureList: {
    marginTop: 8,
  },
  featureItem: {
    marginVertical: 4,
    opacity: 0.8,
  },
});
