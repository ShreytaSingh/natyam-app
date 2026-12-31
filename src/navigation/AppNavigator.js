import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import AdavuDetailScreen from '../screens/AdavuDetailScreen';
import AdavuLibraryScreen from '../screens/AdavuLibraryScreen';
import CoursesScreen from '../screens/CoursesScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import PracticeModeScreen from '../screens/PracticeModeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import SongDetailScreen from '../screens/SongDetailScreen';
import SongLibraryScreen from '../screens/SongLibraryScreen';
import SplashScreen from '../screens/SplashScreen';
import StudentDetailsScreen from '../screens/StudentDetailsScreen';
import StudentRegistrationScreen from '../screens/StudentRegistrationScreen';
import { COLORS } from '../theme/theme';

const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const LibraryStack = createNativeStackNavigator();
const SongsStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen name="Courses" component={CoursesScreen} />
      <HomeStack.Screen name="StudentDetails" component={StudentDetailsScreen} />
    </HomeStack.Navigator>
  );
}

function LibraryStackNavigator() {
  return (
    <LibraryStack.Navigator screenOptions={{ headerShown: false }}>
      <LibraryStack.Screen name="AdavuLibrary" component={AdavuLibraryScreen} />
      <LibraryStack.Screen name="AdavuDetail" component={AdavuDetailScreen} />
      <LibraryStack.Screen name="Courses" component={CoursesScreen} />
    </LibraryStack.Navigator>
  );
}

function SongsStackNavigator() {
  return (
    <SongsStack.Navigator screenOptions={{ headerShown: false }}>
      <SongsStack.Screen name="SongLibrary" component={SongLibraryScreen} />
      <SongsStack.Screen name="SongDetail" component={SongDetailScreen} />
    </SongsStack.Navigator>
  );
}

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStack.Screen name="Profile" component={ProfileScreen} />
      <ProfileStack.Screen name="StudentDetails" component={StudentDetailsScreen} />
      <ProfileStack.Screen name="Courses" component={CoursesScreen} />
      <ProfileStack.Screen name="Settings" component={SettingsScreen} />
    </ProfileStack.Navigator>
  );
}

const TAB_ICONS = {
  HomeTab: { active: 'home', inactive: 'home-outline', label: 'Home' },
  LibraryTab: { active: 'book', inactive: 'book-outline', label: 'Library' },
  PracticeTab: { active: 'timer', inactive: 'timer-outline', label: 'Practice' },
  SongsTab: { active: 'musical-notes', inactive: 'musical-notes-outline', label: 'Songs' },
  ProfileTab: { active: 'person', inactive: 'person-outline', label: 'Profile' },
};

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          backgroundColor: COLORS.surfaceLight,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarLabel: TAB_ICONS[route.name]?.label || route.name,
        tabBarIcon: ({ focused, color, size }) => {
          const iconMeta = TAB_ICONS[route.name];
          const iconName = focused ? iconMeta.active : iconMeta.inactive;
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStackNavigator} />
      <Tab.Screen name="LibraryTab" component={LibraryStackNavigator} />
      <Tab.Screen name="PracticeTab" component={PracticeModeScreen} />
      <Tab.Screen name="SongsTab" component={SongsStackNavigator} />
      <Tab.Screen name="ProfileTab" component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <RootStack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="Splash" component={SplashScreen} />
      <RootStack.Screen name="Login" component={LoginScreen} />
      <RootStack.Screen name="StudentRegistration" component={StudentRegistrationScreen} />
      <RootStack.Screen name="MainTabs" component={MainTabNavigator} />
    </RootStack.Navigator>
  );
}
