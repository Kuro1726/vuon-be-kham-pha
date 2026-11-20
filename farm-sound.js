'use strict';
// Separate from the teaching voice: short local foley, one sound at a time.
class FarmSounds {
    constructor() {
        this.clips=new Map();this.cursor=new Map();this.current=null;this.lastStarted=-Infinity;
        this.types={chick:['chick-1','chick-2'],pond:['water-1','water-2'],tree:['leaves'],barn:['wood'],rabbit:['rabbit'],butterfly:['flutter']};
        for(const name of Object.values(this.types).flat()) {
            const clip=new Audio(`audio/farm/${name}.wav?v=farm-play-1`);clip.preload='auto';this.clips.set(name,clip);
        }
        document.addEventListener('visibilitychange',()=>{if(document.hidden)this.stop();});
    }
    play(type) {
        if(!soundOn||document.hidden||!this.types[type]||performance.now()-this.lastStarted<110)return null;
        const variants=this.types[type],index=this.cursor.get(type)||0,name=variants[index%variants.length];this.cursor.set(type,index+1);
        this.stop();const clip=this.clips.get(name);this.current=clip;this.lastStarted=performance.now();
        clip.currentTime=0;clip.volume=speaker.paused ? 0.64 : 0.18;
        clip.onended=()=>{if(this.current===clip)this.current=null;};
        clip.play().catch(()=>{if(this.current===clip)this.current=null;});return name;
    }
    stop() {
        if(this.current){this.current.pause();this.current.currentTime=0;this.current=null;}
    }
}
const farmSounds=new FarmSounds();
