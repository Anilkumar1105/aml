import {db,onSnapshot,doc} from './auction-core.js';
const badge=document.querySelector('#homeAuctionLiveBadge');
if(badge)onSnapshot(doc(db,'auctionConfig','main'),snap=>{
  if(!snap.exists()){badge.textContent='SOON';badge.className='badge text-bg-secondary ms-1';return;}
  const c=snap.data();
  if(c.status==='live'&&!c.paused&&c.runPhase!=='complete'&&c.currentSetId!=='__complete__'){
    badge.textContent='LIVE';badge.className='badge text-bg-success ms-1';
  }else if(c.paused){badge.textContent='PAUSED';badge.className='badge text-bg-warning ms-1';}
  else if(c.runPhase==='complete'||c.currentSetId==='__complete__'||c.status==='ended'){
    badge.textContent='DONE';badge.className='badge text-bg-secondary ms-1';
  }else{badge.textContent='SOON';badge.className='badge text-bg-secondary ms-1';}
},error=>{badge.textContent='VIEW';badge.className='badge text-bg-secondary ms-1';console.error('Home auction status listener failed',error);});
