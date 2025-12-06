import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { 
  Text, 
  List, 
  Button, 
  useTheme, 
  Divider,
  Dialog,
  Portal,
  TextInput,
  RadioButton,
  Snackbar,
  ActivityIndicator,
  IconButton
} from 'react-native-paper';
import { useAuth } from '../contexts/AuthContext';
import { ApiKey, ProviderType } from '../types';
import { getApiKeys, saveApiKey, deleteApiKey } from '../services/apiKeyService';
import { AppHeader } from '../components/AppHeader';

export const SettingsScreen: React.FC = () => {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [provider, setProvider] = useState<ProviderType>('hostinger');
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { signOut, user } = useAuth();
  const theme = useTheme();

  useEffect(() => {
    loadApiKeys();
  }, []);

  const loadApiKeys = async () => {
    try {
      const keys = await getApiKeys();
      setApiKeys(keys);
    } catch (err: any) {
      setError('Failed to load API keys');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveApiKey = async () => {
    if (!apiKeyInput.trim()) {
      setError('Please enter an API key');
      return;
    }

    setSaving(true);
    setError('');

    try {
      console.log('Saving API key for provider:', provider);
      await saveApiKey(provider, apiKeyInput);
      setSuccess('API key saved successfully');
      setDialogVisible(false);
      setApiKeyInput('');
      await loadApiKeys();
    } catch (err: any) {
      console.error('Save API key error:', err);
      setError(err.message || 'Failed to save API key. Please check console for details.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteApiKey = async (keyId: string) => {
    try {
      await deleteApiKey(keyId);
      setSuccess('API key deleted');
      await loadApiKeys();
    } catch (err: any) {
      setError('Failed to delete API key');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (err: any) {
      setError('Failed to sign out');
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <AppHeader title="Settings" />
      <ScrollView style={styles.container}>
        <List.Section>
        <List.Subheader>Account</List.Subheader>
        <List.Item
          title={user?.email || 'Not signed in'}
          description="Email address"
          left={(props) => <List.Icon {...props} icon="account" />}
        />
        <Divider />
      </List.Section>

      <List.Section>
        <List.Subheader>API Keys</List.Subheader>
        {apiKeys.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text variant="bodyMedium" style={styles.emptyText}>
              No API keys configured
            </Text>
          </View>
        ) : (
          apiKeys.map((key) => (
            <List.Item
              key={key.id}
              title={key.provider.toUpperCase()}
              description={`Added ${new Date(key.created_at).toLocaleDateString()}`}
              left={(props) => <List.Icon {...props} icon="key" />}
              right={(props) => (
                <IconButton
                  icon="delete"
                  onPress={() => handleDeleteApiKey(key.id)}
                />
              )}
            />
          ))
        )}
        <Button
          mode="contained"
          onPress={() => setDialogVisible(true)}
          style={styles.button}
          icon="plus"
        >
          Add API Key
        </Button>
        <Divider />
      </List.Section>

      <List.Section>
        <List.Subheader>Actions</List.Subheader>
        <List.Item
          title="Sign Out"
          left={(props) => <List.Icon {...props} icon="logout" />}
          onPress={handleSignOut}
        />
      </List.Section>

      <Portal>
        <Dialog visible={dialogVisible} onDismiss={() => setDialogVisible(false)}>
          <Dialog.Title>Add API Key</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium" style={styles.dialogText}>
              Select your provider and enter the API key
            </Text>

            <RadioButton.Group onValueChange={(value) => setProvider(value as ProviderType)} value={provider}>
              <View style={styles.radioOption}>
                <RadioButton value="hostinger" />
                <Text>Hostinger</Text>
              </View>
              <View style={styles.radioOption}>
                <RadioButton value="namecheap" />
                <Text>Namecheap</Text>
              </View>
            </RadioButton.Group>

            <TextInput
              label="API Key"
              value={apiKeyInput}
              onChangeText={setApiKeyInput}
              mode="outlined"
              secureTextEntry={true}
              style={styles.input}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleSaveApiKey} loading={saving} disabled={saving}>
              Save
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <Snackbar
        visible={!!error}
        onDismiss={() => setError('')}
        duration={4000}
      >
        {error}
      </Snackbar>

      <Snackbar
        visible={!!success}
        onDismiss={() => setSuccess('')}
        duration={3000}
      >
        {success}
      </Snackbar>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    padding: 16,
    alignItems: 'center',
  },
  emptyText: {
    opacity: 0.7,
  },
  button: {
    margin: 16,
  },
  dialogText: {
    marginBottom: 16,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  input: {
    marginTop: 16,
  },
});
