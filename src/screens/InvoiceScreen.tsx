import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { 
  Text, 
  TextInput, 
  Button, 
  Card,
  useTheme,
  Snackbar
} from 'react-native-paper';
import { createInvoice, sendInvoice } from '../services/invoiceService';
import { AppHeader } from '../components/AppHeader';

export const InvoiceScreen: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const theme = useTheme();

  const handleCreateAndSend = async () => {
    if (!amount || !clientName || !clientEmail) {
      setError('Please fill in all required fields');
      return;
    }

    if (!clientEmail.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const invoice = await createInvoice(
        parseFloat(amount),
        clientEmail,
        clientName
      );

      await sendInvoice(invoice.id);
      setSuccess('Invoice created and sent successfully!');
      
      // Clear form
      setAmount('');
      setClientName('');
      setClientEmail('');
      setEmailBody('');
    } catch (err: any) {
      setError(err.message || 'Failed to create invoice');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <AppHeader title="Create Invoice" />
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card} mode="elevated">
          <Card.Content>
            <Text variant="titleLarge" style={styles.title}>
              Create & Send Invoice
            </Text>

            <TextInput
              label="Client Name *"
              value={clientName}
              onChangeText={setClientName}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Client Email *"
              value={clientEmail}
              onChangeText={setClientEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Amount (USD) *"
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              mode="outlined"
              style={styles.input}
              left={<TextInput.Icon icon="currency-usd" />}
            />

            <TextInput
              label="Email Body (Optional)"
              value={emailBody}
              onChangeText={setEmailBody}
              mode="outlined"
              multiline={true}
              numberOfLines={6}
              style={styles.input}
              placeholder="Enter a custom message for the invoice email..."
            />

            <Button
              mode="contained"
              onPress={handleCreateAndSend}
              loading={loading}
              disabled={loading}
              style={styles.button}
              icon="send"
            >
              Send Invoice
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>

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
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  card: {
    margin: 16,
  },
  title: {
    marginBottom: 24,
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 16,
  },
});
