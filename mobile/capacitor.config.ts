import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.saitejanalluri.sumaandteja',
  appName: 'Suma & Teja',
  webDir: 'www',
  bundledWebRuntime: false,
  ios: {
    contentInset: 'automatic'
  },
  android: {
    backgroundColor: '#fbf7f0'
  }
};

export default config;
