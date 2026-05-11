import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tuapp.miniinstagram',
  appName: 'Mini Instagram',
  webDir: 'www',
  server: {
    // Usamos tu IP de Neiva que detectamos con ipconfig
    url: 'http://192.168.1.18:8000', 
    cleartext: true, // OBLIGATORIO para conectar con Laravel sin HTTPS
    androidScheme: 'http' 
  },
  plugins: {
    Camera: {
      presentationStyle: 'fullscreen',
    },
  },
};

export default config;