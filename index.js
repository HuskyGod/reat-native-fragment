/**
 * @format
 * 多入口注册: 每个 BottomNavigationView Tab 对应一个独立的 RN 组件
 */

import {AppRegistry} from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// 注册 3 个独立组件，对应 3 个 Bottom Nav Tab
AppRegistry.registerComponent('HomeTab', () => HomeScreen);
AppRegistry.registerComponent('ProfileTab', () => ProfileScreen);
AppRegistry.registerComponent('SettingsTab', () => SettingsScreen);
