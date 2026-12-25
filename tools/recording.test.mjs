import test from 'node:test';
import assert from 'node:assert/strict';
import { frameSize } from '../src/recording.js';
import { createRecorder } from '../src/recorder.js';

test('activity recording keeps the selected aspect and even dimensions',()=>{
  assert.deepEqual(frameSize(16/9,'1080'),[1920,1080]);
  assert.deepEqual(frameSize(9/16,'720'),[720,1280]);
  assert.deepEqual(frameSize(4/3,'1080'),[1440,1080]);
  assert.deepEqual(frameSize(2,'720'),[1280,640]);
  assert.deepEqual(frameSize(.5,'1080'),[960,1920]);
});

test('recording the tab keeps its edges, honors manual pause and releases tracks',async t=>{
  const events=new EventTarget(),drawn=[],tracks=[{stop(){this.stopped=true;}}];
  const stream={getTracks:()=>tracks,addTrack:track=>tracks.push(track)};
  const canvas={getContext:()=>({fillRect(){},drawImage:(...args)=>drawn.push(args)}),captureStream:()=>stream};
  globalThis.document=Object.assign(events,{hidden:false,createElement:()=>canvas});
  let media;
  globalThis.MediaRecorder=class {
    static isTypeSupported(){return true;}
    constructor(){media=this;this.state='inactive';}
    start(){this.state='recording';}
    pause(){this.state='paused';}
    resume(){this.state='recording';}
    stop(){this.ondataavailable({data:new Blob(['test'])});this.onstop();}
  };
  t.after(()=>{delete globalThis.document;delete globalThis.MediaRecorder;});
  const sound={track:{stop(){this.stopped=true;}},stop(){this.closed=true;}};
  const tab={videoWidth:800,videoHeight:600};
  const r=createRecorder(tab,16/9,sound,{size:[1280,720]});
  r.frame();
  assert.deepEqual(drawn[0],[tab,160,0,960,720]);
  r.pause(true);
  for(const hidden of [true,false]){
    events.hidden=hidden;events.dispatchEvent(new Event('visibilitychange'));
    r.frame();
    assert.equal(media.state,'paused');
  }
  assert.equal(drawn.length,1);
  r.pause(false);assert.equal(media.state,'recording');
  assert.equal((await r.stop()).size,4);
  assert.ok(sound.closed&&tracks.every(track=>track.stopped));
});
