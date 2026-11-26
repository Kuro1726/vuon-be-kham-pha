const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const context=vm.runInNewContext(read('lesson.js')+'\n'+read('phonics-spelling.js')+';({lessons,chooseRound,spellingPlans,learningSpeech})');
assert.equal(context.lessons.length,30);
assert.equal(context.lessons.map(l=>l.rhyme).join(','),'an,am,en,at,on,im,it,ut,uc,oc,ai,ao,oi,ua,em,au,âu,ôi,ây,ay,ia,eo,inh,ong,oa,anh,ên,ơm,un,ưa');
assert.equal(Object.keys(context.spellingPlans).length,89);
assert.equal(context.lessons[10].words.map(w=>w.text).join(','),'tai,chai');
assert.equal(context.spellingPlans.tai.join(' '),'a i ai tờ ai tai');
assert.equal(context.spellingPlans.chai.join(' '),'a i ai chờ ai chai');
assert.equal(context.spellingPlans.am.join(' '),'a mờ am');
assert.equal(context.spellingPlans['đèn'].join(' '),'e nờ en đờ en đen huyền đèn');
const art=read('assets/garden-art.svg'),stripTone=t=>t.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g,'').normalize('NFC');
for(const lesson of context.lessons){for(const word of lesson.words){assert(stripTone(word.text).endsWith(lesson.rhyme),word.text+' wrong rhyme');assert(art.includes('id="'+word.picture+'"'),word.picture);assert(context.spellingPlans[word.text],word.text);}assert.equal(lesson.questionPool.length,12);for(let i=0;i<1000;i++){const deck=context.chooseRound(lesson);assert.equal(deck[0].type,'match');assert.equal(deck[1].type,'word-picture');assert.equal(deck[6].type,'read-word');assert(['sort','water'].includes(deck[2].type));assert(['missing','build'].includes(deck[3].type));assert(['memory','pair'].includes(deck[4].type));assert.equal(deck[5].type,'word-picture');assert.notEqual(deck[5].answer,deck[1].answer);assert.equal(deck.length,7);assert.equal(new Set(deck.map(q=>q.id)).size,7);assert.equal(new Set(deck.map(q=>q.type)).size,6);assert(!deck.some(q=>q.retired||q.type==='listen'));assert(deck.filter(q=>['memory','pair'].includes(q.type)).length<=1);}}
const stable=vm.runInNewContext(read('lesson.js')+';({lessons,chooseRound})',{Math:Object.assign(Object.create(Math),{random:()=>0})});
for(const lesson of stable.lessons){const previous=stable.chooseRound(lesson).map(q=>q.id);const next=stable.chooseRound(lesson,previous);assert.equal(new Set(next.map(q=>q.type)).size,6);assert.notEqual(next.map(q=>q.id).join(','),previous.join(','));}
for(const region of ['bac','nam']){const manifest=JSON.parse(read('audio/'+region+'/voice-manifest.json'));for(const lesson of context.lessons)for(const text of [lesson.rhyme,...lesson.words.map(w=>w.text)]){const clip=manifest.clips.find(c=>c.text===text);assert(clip,region+': '+text);const raw=fs.readFileSync(path.join(root,'audio',region,clip.file));assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),clip.sha256);if(region==='bac'&&['im','it','ut','uc','oc'].includes(text)){assert(clip.phonemes&&!/aɪ|ʌ|ɑː/.test(clip.phonemes),text+' English phonemes');}}}
for(const region of ['bac','nam'])for(const folder of ['spelling','learning']){
 const manifest=JSON.parse(read('audio/'+folder+'/'+region+'/voice-manifest.json'));
 const targets=folder==='spelling'?Object.keys(context.spellingPlans).map(w=>'spell:'+w):[...context.learningSpeech];assert.equal(manifest.clips.length,targets.length);
 for(const text of targets){const clip=manifest.clips.find(c=>c.text===text);assert(clip,text);const raw=fs.readFileSync(path.join(root,'audio',folder,region,clip.file));assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),clip.sha256);assert(clip.seconds>.1&&clip.seconds<35,text);if(folder==='spelling')assert.equal(clip.tokens.join(' '),context.spellingPlans[clip.word].join(' '));}
}
for(const clip of JSON.parse(read('audio/feedback-manifest.json'))){const raw=fs.readFileSync(path.join(root,'audio',clip.file));assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),clip.sha256);}
console.log('PASS 30000 one-tap decks, 89 spelling plans in both voices, learning prompts and feedback hashes');
