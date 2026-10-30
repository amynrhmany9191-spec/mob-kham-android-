// Capacitor bridge for native Android "Save as" and backup utilities.
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { App } from '@capacitor/app';
import { registerPlugin } from '@capacitor/core';

const SaveBackup = registerPlugin('SaveBackup');

window.mobKhamNativeBackupReady = Promise.resolve({
  Filesystem,
  Directory,
  Encoding,
  Share,
  SaveBackup,
  App
});
