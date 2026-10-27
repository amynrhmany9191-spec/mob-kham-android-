// Native Capacitor bridge for creating and sharing a real JSON backup file.
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.mobKhamNativeBackupReady = Promise.resolve({
  Filesystem,
  Directory,
  Encoding,
  Share
});
