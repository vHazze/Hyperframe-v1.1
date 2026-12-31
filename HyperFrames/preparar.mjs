import {install, Browser} from '@puppeteer/browsers';
import {existsSync, cpSync} from 'node:fs';
import path from 'node:path';
const dest='bin/chrome-headless-shell-win64';
if(!existsSync(dest+'/chrome-headless-shell.exe')){
  const chrome=await install({browser:Browser.CHROMEHEADLESSSHELL,buildId:'158.0.8127.107',cacheDir:path.resolve('.browser')});
  cpSync(path.dirname(chrome.executablePath),dest,{recursive:true});
}
