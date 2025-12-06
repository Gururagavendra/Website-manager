import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Appbar, Menu, Searchbar, useTheme, Badge, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface AppHeaderProps {
  title: string;
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  notificationCount?: number;
  onNotificationPress?: () => void;
  showRefresh?: boolean;
  onRefresh?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ 
  title, 
  showSearch = false, 
  onSearch,
  notificationCount = 0,
  onNotificationPress,
  showRefresh = false,
  onRefresh
}) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const theme = useTheme();

  const openMenu = () => setMenuVisible(true);
  const closeMenu = () => setMenuVisible(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch?.(query);
  };

  return (
    <View>
      <Appbar.Header style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        {/* Logo with Icon */}
        <View style={styles.logoContainer}>
          <MaterialCommunityIcons name="domain" size={32} color="#FFFFFF" />
        </View>
        
        <Appbar.Content 
          title="Gururagavendra" 
          titleStyle={styles.title}
        />
        
        {/* Search Icon */}
        {showSearch && (
          <Appbar.Action 
            icon="magnify" 
            color="#FFFFFF"
            onPress={() => setSearchVisible(!searchVisible)} 
          />
        )}
        
        {/* Refresh Button */}
        {showRefresh && (
          <Appbar.Action 
            icon="refresh" 
            color="#FFFFFF"
            onPress={onRefresh}
          />
        )}
        
        {/* Notification Bell with Badge */}
        <View style={styles.notificationContainer}>
          <Appbar.Action 
            icon="bell-outline" 
            color="#FFFFFF"
            onPress={onNotificationPress || (() => Alert.alert('Notifications', 'No new notifications'))}
          />
          {notificationCount > 0 && (
            <Badge style={styles.badge} size={20}>
              {notificationCount > 9 ? '9+' : notificationCount}
            </Badge>
          )}
        </View>
        
        {/* Hamburger Menu */}
        <Menu
          visible={menuVisible}
          onDismiss={closeMenu}
          anchor={
            <Appbar.Action 
              icon="menu" 
              color="#FFFFFF"
              onPress={openMenu} 
            />
          }
        >
          <Menu.Item 
            leadingIcon="help-circle-outline"
            onPress={() => {
              closeMenu();
              // Handle help
            }} 
            title="Help" 
          />
          <Menu.Item 
            leadingIcon="information-outline"
            onPress={() => {
              closeMenu();
              // Handle about
            }} 
            title="About" 
          />
          <Menu.Item 
            leadingIcon="shield-check-outline"
            onPress={() => {
              closeMenu();
              // Handle privacy
            }} 
            title="Privacy Policy" 
          />
          <Menu.Item 
            leadingIcon="file-document-outline"
            onPress={() => {
              closeMenu();
              // Handle terms
            }} 
            title="Terms of Service" 
          />
          <Menu.Item 
            leadingIcon="information"
            onPress={() => {
              closeMenu();
              Alert.alert('Domain Renewal Manager', 'Version 1.0.0\n\n© 2025 All rights reserved');
            }} 
            title="App Version: 1.0.0" 
          />
        </Menu>
      </Appbar.Header>

      {searchVisible && showSearch && (
        <Searchbar
          placeholder="Search domains..."
          onChangeText={handleSearch}
          value={searchQuery}
          style={styles.searchbar}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    elevation: 4,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  title: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  notificationContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#FF3B30',
  },
  searchbar: {
    margin: 8,
    elevation: 2,
  },
});
