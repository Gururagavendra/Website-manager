import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, Card, Chip, FAB, useTheme, ActivityIndicator, Snackbar, Banner, Dialog, Portal, TextInput, Button, RadioButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Domain, HostingService, ProviderType } from '../types';
import { fetchDomains, fetchHostingServices, syncDomainsFromProviders } from '../services/domainService';
import { getUrgencyLevel, getUrgencyColor, formatDate, calculateDaysUntilExpiry } from '../utils/helpers';
import { useNavigation } from '@react-navigation/native';
import { MOCK_DOMAINS, MOCK_HOSTING, USE_MOCK_DATA } from '../utils/mockData';
import { SUPABASE_CONFIGURED, supabase } from '../config/supabase';
import { AppHeader } from '../components/AppHeader';

export const DashboardScreen: React.FC = () => {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [hosting, setHosting] = useState<HostingService[]>([]);
  const [filteredDomains, setFilteredDomains] = useState<Domain[]>([]);
  const [filteredHosting, setFilteredHosting] = useState<HostingService[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [domainsExpanded, setDomainsExpanded] = useState(true);
  const [hostingExpanded, setHostingExpanded] = useState(true);
  const [addDialogVisible, setAddDialogVisible] = useState(false);
  const [addType, setAddType] = useState<'domain' | 'hosting'>('domain');
  const [formData, setFormData] = useState({
    name: '',
    provider: 'hostinger' as ProviderType,
    expiryDate: new Date(),
    autoRenew: false,
  });
  const theme = useTheme();
  const navigation = useNavigation();

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredDomains(domains);
      setFilteredHosting(hosting);
      return;
    }

    const lowerQuery = query.toLowerCase();
    setFilteredDomains(
      domains.filter(d => d.domain_name.toLowerCase().includes(lowerQuery))
    );
    setFilteredHosting(
      hosting.filter(h => h.service_name.toLowerCase().includes(lowerQuery))
    );
  };

  const getNotificationCount = () => {
    const urgentDomains = domains.filter(d => calculateDaysUntilExpiry(d.expiry_date) <= 7).length;
    const urgentHosting = hosting.filter(h => calculateDaysUntilExpiry(h.expiry_date) <= 7).length;
    return urgentDomains + urgentHosting;
  };

  const handleNotificationPress = () => {
    const urgentDomains = domains.filter(d => calculateDaysUntilExpiry(d.expiry_date) <= 7);
    const urgentHosting = hosting.filter(h => calculateDaysUntilExpiry(h.expiry_date) <= 7);
    const total = urgentDomains.length + urgentHosting.length;
    
    if (total === 0) {
      setError('No urgent renewals at this time');
    } else {
      setError(`${total} renewal${total > 1 ? 's' : ''} expiring within 7 days!`);
    }
  };

  const loadData = async () => {
    try {
      setError('');
      
      // Use mock data if Supabase is not configured
      if (USE_MOCK_DATA) {
        setDomains(MOCK_DOMAINS);
        setHosting(MOCK_HOSTING);
        setFilteredDomains(MOCK_DOMAINS);
        setFilteredHosting(MOCK_HOSTING);
        setLoading(false);
        setRefreshing(false);
        return;
      }
      
      const [domainsData, hostingData] = await Promise.all([
        fetchDomains(),
        fetchHostingServices(),
      ]);
      setDomains(domainsData);
      setHosting(hostingData);
      setFilteredDomains(domainsData);
      setFilteredHosting(hostingData);
    } catch (err: any) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setError('');
    try {
      // Try to sync from provider APIs
      await syncDomainsFromProviders();
      // Then reload from database
      await loadData();
      setError('');
    } catch (err: any) {
      console.error('Refresh error:', err);
      setError(err.message || 'Failed to sync. Check console for details.');
      // Still try to load from database even if sync fails
      await loadData();
    } finally {
      setRefreshing(false);
    }
  }, []);

  const renderDomainCard = (domain: Domain) => {
    const urgency = getUrgencyLevel(domain.days_until_expiry);
    const color = getUrgencyColor(urgency);

    return (
      <Card key={domain.id} style={styles.card} mode="elevated">
        <Card.Content>
          <View style={styles.cardHeader}>
            <Text variant="titleMedium" style={styles.domainName}>
              {domain.domain_name}
            </Text>
            <Chip 
              style={[styles.chip, { backgroundColor: color }]} 
              textStyle={{ color: '#fff' }}
              compact
            >
              {domain.days_until_expiry}d
            </Chip>
          </View>

          <View style={styles.cardDetails}>
            <Text variant="bodySmall" style={styles.provider}>
              {domain.provider.toUpperCase()}
            </Text>
            <Text variant="bodySmall" style={styles.expiry}>
              Expires: {formatDate(domain.expires_at)}
            </Text>
          </View>

          <View style={styles.cardActions}>
            <Chip 
              icon={domain.auto_renew ? 'check-circle' : 'alert-circle'}
              compact
            >
              {domain.auto_renew ? 'Auto-renew ON' : 'Auto-renew OFF'}
            </Chip>
          </View>
        </Card.Content>
      </Card>
    );
  };

  const renderHostingCard = (service: HostingService) => {
    const urgency = getUrgencyLevel(service.days_until_expiry);
    const color = getUrgencyColor(urgency);

    return (
      <Card key={service.id} style={styles.card} mode="elevated">
        <Card.Content>
          <View style={styles.cardHeader}>
            <Text variant="titleMedium" style={styles.domainName}>
              {service.service_name}
            </Text>
            <Chip 
              style={[styles.chip, { backgroundColor: color }]} 
              textStyle={{ color: '#fff' }}
              compact
            >
              {service.days_until_expiry}d
            </Chip>
          </View>

          <View style={styles.cardDetails}>
            <Text variant="bodySmall" style={styles.provider}>
              {service.provider.toUpperCase()} • {service.plan_type}
            </Text>
            <Text variant="bodySmall" style={styles.expiry}>
              Expires: {formatDate(service.expires_at)}
            </Text>
          </View>

          <View style={styles.cardActions}>
            <Chip 
              icon={service.auto_renew ? 'check-circle' : 'alert-circle'}
              compact
            >
              {service.auto_renew ? 'Auto-renew ON' : 'Auto-renew OFF'}
            </Chip>
          </View>
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader 
        title="Domain Renewals" 
        showSearch 
        onSearch={handleSearch}
        notificationCount={getNotificationCount()}
        onNotificationPress={handleNotificationPress}
        showRefresh
        onRefresh={onRefresh}
      />
      {!SUPABASE_CONFIGURED && (
        <Banner
          visible={true}
          icon="information"
          style={styles.banner}
        >
          Demo Mode: Using sample data. Set up Supabase to connect real providers.
        </Banner>
      )}
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Quick Glance Stats */}
        <View style={styles.quickGlanceContainer}>
          <Card style={styles.quickGlanceCard}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.quickGlanceTitle}>Quick Overview</Text>
              
              {/* Domains Row */}
              <View style={styles.quickGlanceRow}>
                <Text variant="bodyMedium" style={styles.quickGlanceLabel}>Domains</Text>
                <Text variant="headlineSmall" style={styles.quickGlanceValue}>{domains.length}</Text>
                <Text variant="titleMedium" style={styles.quickGlanceUrgent}>
                  {domains.filter(d => calculateDaysUntilExpiry(d.expiry_date) <= 30).length}
                </Text>
              </View>
              
              <View style={styles.quickGlanceDivider} />
              
              {/* Hosting Row */}
              <View style={styles.quickGlanceRow}>
                <Text variant="bodyMedium" style={styles.quickGlanceLabel}>Hosting</Text>
                <Text variant="headlineSmall" style={styles.quickGlanceValue}>{hosting.length}</Text>
                <Text variant="titleMedium" style={styles.quickGlanceUrgent}>
                  {hosting.filter(h => calculateDaysUntilExpiry(h.expiry_date) <= 30).length}
                </Text>
              </View>
            </Card.Content>
          </Card>
        </View>

        {filteredDomains.length === 0 && filteredHosting.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text variant="titleMedium" style={styles.emptyText}>
              No domains or hosting services found
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              Add your API keys in Settings to start tracking renewals
            </Text>
          </View>
        ) : (
          <>
            {filteredDomains.length > 0 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text variant="titleLarge" style={styles.sectionTitle}>
                    Domains ({filteredDomains.length})
                  </Text>
                  <MaterialCommunityIcons 
                    name={domainsExpanded ? 'chevron-up' : 'chevron-down'} 
                    size={28} 
                    color="#64748B"
                    onPress={() => setDomainsExpanded(!domainsExpanded)}
                  />
                </View>
                {domainsExpanded && filteredDomains.map(renderDomainCard)}
              </View>
            )}

            {filteredHosting.length > 0 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text variant="titleLarge" style={styles.sectionTitle}>
                    Hosting Services ({filteredHosting.length})
                  </Text>
                  <MaterialCommunityIcons 
                    name={hostingExpanded ? 'chevron-up' : 'chevron-down'} 
                    size={28} 
                    color="#64748B"
                    onPress={() => setHostingExpanded(!hostingExpanded)}
                  />
                </View>
                {hostingExpanded && filteredHosting.map(renderHostingCard)}
              </View>
            )}
          </>
        )}
      </ScrollView>

      <FAB
        icon="sync"
        style={styles.fab}
        onPress={onRefresh}
        label="Sync Domains"
      />

      <Snackbar
        visible={!!error}
        onDismiss={() => setError('')}
        duration={4000}
      >
        {error}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  banner: {
    backgroundColor: '#FFF3CD',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  quickGlanceContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  quickGlanceCard: {
    elevation: 2,
  },
  quickGlanceTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  quickGlanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  quickGlanceLabel: {
    flex: 2,
    opacity: 0.7,
  },
  quickGlanceValue: {
    flex: 1,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  quickGlanceUrgent: {
    flex: 1,
    textAlign: 'center',
    color: '#DC2626',
    fontWeight: 'bold',
  },
  quickGlanceDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 4,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
  },
  card: {
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  domainName: {
    flex: 1,
    fontWeight: 'bold',
  },
  chip: {
    marginLeft: 8,
  },
  cardDetails: {
    marginBottom: 12,
  },
  provider: {
    opacity: 0.7,
    marginBottom: 4,
  },
  expiry: {
    opacity: 0.7,
  },
  cardActions: {
    flexDirection: 'row',
    marginTop: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    marginTop: 100,
  },
  emptyText: {
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    opacity: 0.7,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});
