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
    const note=new Uint8Array(await (await fetch("note.bin")).arrayBuffer());
    const names=await crypto.subtle.decrypt({name:"AES-GCM",iv:note.slice(0,12)},key,note.slice(12));
    const [to,from]=new TextDecoder().decode(names).split("|");
    document.querySelector("strong").textContent=to;
    document.querySelector("small").textContent="love, "+from;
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
const sky=document.querySelector('.sky');
for(let i=0;i<160;i++){
  const x=Math.random()*100,y=Math.random()*100;
  if(x>18&&x<82&&y>11&&y<89) continue;
  const star=document.createElement('i');
  const size=(1+Math.random()*2)+'px';
  Object.assign(star.style,{left:x+'%',top:y+'%',width:size,height:size,animationDelay:-Math.random()*6+'s'});
  sky.append(star);
}
