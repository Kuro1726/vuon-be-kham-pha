const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const html=read('index.html'),manifest=JSON.parse(read('manifest.webmanifest')),headers=read('_headers');
assert.equal(manifest.name,'Vườn Bé Khám Phá');assert.equal(manifest.display,'fullscreen');assert.equal(manifest.start_url,'/');assert.equal(manifest.scope,'/');assert.equal(manifest.id,'/');
assert(html.includes('viewport-fit=cover'));assert(html.includes('name="apple-mobile-web-app-capable" content="yes"'));assert(html.includes('name="apple-mobile-web-app-status-bar-style" content="black-translucent"'));assert(headers.includes("manifest-src 'self'"));
for(const size of [180,192,512]){const raw=fs.readFileSync(path.join(root,'assets/icons/app-'+size+'.png'));assert.equal(raw.toString('hex',0,8),'89504e470d0a1a0a');assert.equal(raw.readUInt32BE(16),size);assert.equal(raw.readUInt32BE(20),size);}
assert(headers.includes('microphone=(self)'));assert(headers.includes("media-src 'self' blob:"));assert(headers.includes("connect-src 'none'"));
assert(!html.includes('src="reading-practice.js'),'Post-result recording module must not load');
assert(!html.includes('id="reading-practice"'),'Post-result recording UI must not render');
console.log('PASS app manifest, iOS full-screen tags, three app icons and no post-result recording UI');

assert(html.includes('reading-question.js'));assert(read('reading-question.js').includes("recognizer.lang='vi-VN'"));assert(!/fetch\(|new MediaRecorder|new WebSocket|localStorage|recordObservation/.test(read('reading-question.js')),'Browser recognition must not upload/store raw audio or transcripts itself');
