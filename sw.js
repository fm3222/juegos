// Este es un Service Worker básico para que PWABuilder esté feliz
self.addEventListener('install', (event) => {
  console.log('Service Worker instalado');
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activado');
});

self.addEventListener('fetch', (event) => {
  // Aquí iría la lógica de caché, pero esto es suficiente para PWABuilder
});