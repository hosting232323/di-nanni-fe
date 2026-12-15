import 'vuetify/styles';
import '@/styles/legacy.css';

import { createVuetify } from 'vuetify';
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg';

// Le icone sono SVG da @mdi/js: il font mdi pesava 400 KB per una cinquantina di icone.
export default createVuetify({
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi }
  },
  theme: { themes: { light: {} } }
});
