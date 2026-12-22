import test from 'node:test';
import assert from 'node:assert/strict';
import { mp4 } from '../src/mp4.js';

const frame=(n,shown,key=false)=>({data:new Uint8Array(n).fill(n),key,shown});
async function read(frames){
  const file=new Uint8Array(await new Blob(mp4({frames,width:1920,height:1080,fps:30,config:new Uint8Array([1,100,0,42])})).arrayBuffer());
  const data=new DataView(file.buffer),boxes={};
  const walk=(from,to)=>{
    for(let at=from;at<to;){
      const size=data.getUint32(at),type=String.fromCharCode(...file.slice(at+4,at+8));
      assert.ok(size>=8&&at+size<=to,type+' fits in its parent');
      boxes[type]={at:at+8,end:at+size};
      if(['moov','trak','mdia','minf','stbl'].includes(type))walk(at+8,at+size);
      at+=size;
    }
  };
  walk(0,file.length);
  return {file,data,boxes};
}

test('the index points at the first picture and lists every size',async()=>{
  const {file,data,boxes}=await read([frame(9,0,true),frame(5,1),frame(7,2)]);
  const start=data.getUint32(boxes.stco.at+8);
  assert.equal(start,boxes.mdat.at);
  assert.deepEqual([...file.slice(start,start+9)],Array(9).fill(9));
  assert.deepEqual([0,1,2].map(i=>data.getUint32(boxes.stsz.at+12+i*4)),[9,5,7]);
  assert.equal(boxes.mdat.end-boxes.mdat.at,21);
  assert.ok(boxes.moov.at<boxes.mdat.at,'playable while downloading');
  assert.equal(data.getUint32(boxes.mdhd.at+16)/data.getUint32(boxes.mdhd.at+12),3/30);
  assert.equal(boxes.ctts,undefined);
});

test('pictures stored out of order get their own time back',async()=>{
  const {data,boxes}=await read([frame(4,0,true),frame(4,2),frame(4,1)]);
  const at=boxes.ctts.at+8;
  assert.deepEqual([0,1,2].map(i=>data.getInt32(at+i*8+4)/3000),[0,1,-1]);
});
