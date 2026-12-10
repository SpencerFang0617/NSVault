import {cpSync} from 'node:fs';
import {resolve} from 'node:path';
import {defineConfig} from 'vite';

const coverFolders = /\/library\/(?:thumbs\/)?(?:art|fan-art)(?:\/|$)/;

export default defineConfig({
  base:'./',
  build:{target:'es2022',copyPublicDir:false},
  plugins:[{
    name:'offline-library',
    apply:'build',
    writeBundle(options) {
      // Keep cartridge templates, metadata and 3D models in the MSI; full cover artwork downloads on demand.
      for (const folder of ['library','models']) {
        cpSync(resolve('public',folder),resolve(options.dir,folder),{
          recursive:true,
          filter:src=>!coverFolders.test(src.replaceAll('\\','/'))
        });
      }
    }
  }]
});
