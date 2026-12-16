'use strict';
const video=document.querySelector('video'), cover=document.querySelector('section'), button=document.querySelector('button');
async function load(){
  const fragment=location.hash.slice(1);
  if(!/^[a-f0-9]{64}$/.test(fragment)){
    button.textContent='Open the full link';
    return;
  }
  try{
    const bytes=Uint8Array.from(fragment.match(/../g),pair=>parseInt(pair,16));
    const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
    const response=await fetch('gift.bin');
    if(!response.ok) throw Error();
    const data=new Uint8Array(await response.arrayBuffer());
    const movie=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.subarray(12));
    video.src=URL.createObjectURL(new Blob([movie],{type:'video/mp4'}));
    button.textContent='open your surprise';
    button.disabled=false;
    button.onclick=async()=>{
      video.controls=true;
      cover.hidden=true;
      try{await video.play()}catch{cover.hidden=false;button.textContent='try again'}
    };
  }catch{
    button.disabled=false;
    button.textContent='retry';
    button.onclick=()=>location.reload();
  }
}
video.onended=()=>{video.controls=false;cover.hidden=false;button.textContent='play again'};
load();
