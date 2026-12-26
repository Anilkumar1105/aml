import {db,onSnapshot,doc} from './auction-core.js';
const badge=document.querySelector('#publicLiveBadge');
const notice=document.querySelector('#publicLiveNotice');
onSnapshot(doc(db,'auctionConfig','main'),snap=>{
  if(!snap.exists()){
    badge.textContent='NOT STARTED'; badge.className='badge text-bg-secondary';
    notice.textContent='The auction has not been configured yet.'; return;
  }
  const c=snap.data();
  const complete=c.runPhase==='complete'||c.currentSetId==='__complete__'||c.status==='ended';
  if(complete){badge.textContent='COMPLETED';badge.className='badge text-bg-secondary';notice.textContent='The live auction is completed. You can still view the final auction screen and squads.';}
  else if(c.paused){badge.textContent='PAUSED';badge.className='badge text-bg-warning';notice.textContent='The auction is temporarily paused. This screen will update automatically when it resumes.';}
  else if(c.status==='live'){badge.textContent='● LIVE NOW';badge.className='badge text-bg-success';notice.textContent='You are watching the AML auction live. Player, bid and result updates appear automatically.';}
  else{badge.textContent='NOT LIVE';badge.className='badge text-bg-secondary';notice.textContent='The auction is not live yet. Keep this page open; it will update automatically when the auction starts.';}
},error=>{
  badge.textContent='OFFLINE';badge.className='badge text-bg-danger';
  notice.textContent='Unable to connect to the live auction. Please check your internet connection and refresh.';
  console.error('Public live status listener failed',error);
});
