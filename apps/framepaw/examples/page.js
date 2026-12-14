document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const card=button.closest('.card'), action=button.dataset.action, playing=button.getAttribute('aria-pressed')==='true';
  if(action==='orig'){
    const fig=card.querySelector('[data-original]'), still=fig.querySelector('img');
    if(playing){
      fig.querySelector('video')?.remove();
      still.hidden=false; button.textContent='播放原视频';
    }else{
      const video=document.createElement('video');
      video.src=fig.dataset.original; video.controls=true;video.muted=true;video.playsInline=true;video.loop=true;
      video.setAttribute('aria-label','原视频片段');
      still.hidden=true; still.after(video);
      video.play().catch(()=>{}); button.textContent='返回原图';
      video.addEventListener('error',()=>{still.hidden=false;video.remove();button.textContent='播放失败，重试';button.setAttribute('aria-pressed','false');},{once:true});
    }
  }else{
    const outputs=[...card.querySelectorAll('img[data-motion]')];
    outputs.forEach(img=>{img.src=playing?img.dataset.poster:img.dataset.motion});
    button.textContent=playing?'播放成品':'暂停并返回静帧';
  }
  button.setAttribute('aria-pressed',String(!playing));
});
