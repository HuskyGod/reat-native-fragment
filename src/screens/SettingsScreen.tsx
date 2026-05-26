import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Switch,
  ScrollView,
} from 'react-native';

function SettingsScreen(): React.JSX.Element {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>⚙️</Text>
        <Text style={styles.headerTitle}>Settings 页</Text>
        <Text style={styles.headerSubtitle}>React Native Fragment - Settings Tab</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentInner}>
        <Text style={styles.sectionTitle}>通知</Text>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>推送通知</Text>
            <Text style={styles.settingDesc}>接收应用推送通知</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{false: '#E0E0E0', true: '#90CAF9'}}
            thumbColor={notifications ? '#2196F3' : '#BDBDBD'}
          />
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>显示</Text>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>深色模式</Text>
            <Text style={styles.settingDesc}>切换深色/浅色主题</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{false: '#E0E0E0', true: '#CE93D8'}}
            thumbColor={darkMode ? '#9C27B0' : '#BDBDBD'}
          />
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>播放</Text>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>自动播放</Text>
            <Text style={styles.settingDesc}>进入页面时自动播放内容</Text>
          </View>
          <Switch
            value={autoPlay}
            onValueChange={setAutoPlay}
            trackColor={{false: '#E0E0E0', true: '#A5D6A7'}}
            thumbColor={autoPlay ? '#4CAF50' : '#BDBDBD'}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>关于</Text>
          <Text style={styles.aboutText}>React Native 0.82</Text>
          <Text style={styles.aboutText}>Fragment 嵌入模式 + BottomNavigationView</Text>
          <Text style={styles.aboutText}>每个 Tab 对应一个独立的 ReactFragment</Text>
          <Text style={styles.aboutVersion}>v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#FF9800',
    paddingVertical: 20,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 36,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  contentInner: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9E9E9E',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginTop: 4,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 4,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 2,
  },
  settingDesc: {
    fontSize: 13,
    color: '#9E9E9E',
  },
  divider: {
    height: 12,
  },
  aboutCard: {
    marginTop: 32,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#757575',
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 13,
    color: '#9E9E9E',
    marginBottom: 4,
  },
  aboutVersion: {
    fontSize: 12,
    color: '#BDBDBD',
    marginTop: 8,
  },
});

export default SettingsScreen;
