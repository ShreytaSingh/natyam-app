import { Alert, Platform } from 'react-native';

export function showNotice(title, message, onOk) {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && typeof window.alert === 'function') {
      window.alert(`${title}\n\n${message}`);
    }
    if (onOk) onOk();
    return;
  }

  Alert.alert(title, message, [
    {
      text: 'OK',
      onPress: onOk,
    },
  ]);
}

export function showConfirm(title, message, confirmLabel, onConfirm) {
  if (Platform.OS === 'web') {
    const confirmed =
      typeof window !== 'undefined' && typeof window.confirm === 'function'
        ? window.confirm(`${title}\n\n${message}`)
        : true;
    if (confirmed && onConfirm) {
      onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: confirmLabel, style: 'destructive', onPress: onConfirm },
  ]);
}
