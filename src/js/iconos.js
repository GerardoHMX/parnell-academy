const svg = (d, s = 24) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" class="flex-none">${d}</svg>`;
const linea = (d) => svg(`<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);

export const facebook = svg('<path d="M13.5 21v-8h2.700l.4-3.200h-3.100V7.800c0-.95.3-1.550 1.600-1.550h1.650V3.400c-.3 0-1.300-.1-2.400-.1-2.400 0-4 1.450-4 4.100v2.400H7.600V13h2.750v8z" fill="currentColor"/>');
export const instagram = svg('<g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.4" fill="currentColor"/>');
export const correo = linea('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>');
export const compartir = linea('<circle cx="18" cy="5" r="2.8"/><circle cx="6" cy="12" r="2.8"/><circle cx="18" cy="19" r="2.8"/><path d="M8.500 13.400l7 4.200M15.500 6.400l-7 4.200"/>');
export const lugar = svg('<path d="M12 21.500S5 14.800 5 9.800a7 7 0 0 1 14 0c0 5-7 11.700-7 11.700Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="9.8" r="2.4" fill="currentColor"/>');
export const telefono = linea('<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>');
export const menu = linea('<path d="M4 7h16M4 12h16M4 17h16"/>');
export const whatsapp = (color = '#25d366', s = 24) => svg(`<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="${color}"/>`, s);
export const camara = linea('<path d="M4 7.500h3.500L9 5h6l1.500 2.500H20a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.500a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>');

// Iconos del menú de pantallas pequeñas
export const cerrar = linea('<path d="M6 6l12 12M18 6L6 18"/>');
export const visto = linea('<path d="M5 12.500l4.500 4.500L19 7.500"/>');
export const flecha = linea('<path d="M9 5l7 7-7 7"/>');
export const libro = linea('<path d="M12 6.500C10 5 7 4.500 3 4.500v14c4 0 7 .5 9 2 2-1.500 5-2 9-2v-14c-4 0-7 .5-9 2ZM12 6.500v14"/>');
export const lapiz = linea('<path d="M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19 4 20ZM14 6.500l3.500 3.500"/>');
export const reloj = linea('<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.500 2"/>');
export const etiqueta = linea('<path d="M3.500 4.500v7L12.500 20.500l8-8L11.500 3.500h-7a1 1 0 0 0-1 1Z"/><path d="M8 8h.01"/>');
export const calendario = linea('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.500 10h17M8 3v4M16 3v4"/>');
export const personas = linea('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500"/>');
