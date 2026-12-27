import {db,$,esc,money,onSnapshot,collection,doc} from './auction-core.js';
let teams=[],playersById={},lastConfig=null,maxSquad=15,playerUnsub=null,teamUnsub=null,drawerUnsubs=[],subscribedPlayerId='',subscribedTeamId='';
const teamDrawer=$('#displayTeamDrawer'),backdrop=$('#displayBackdrop');
function showDrawer(){
 teamDrawer.classList.add('open');backdrop.classList.add('show');
 if(drawerUnsubs.length)return;
 drawerUnsubs=[
  onSnapshot(collection(db,'franchises'),s=>{teams=s.docs.map(d=>({id:d.id,...d.data()}));renderDisplay(lastConfig||{});renderTeams()},displayListenerError),
  onSnapshot(collection(db,'auctionEntries'),s=>renderTeams(s.docs.map(d=>({id:d.id,...d.data()}))),displayListenerError)
 ];
}
function hideDrawer(){teamDrawer.classList.remove('open');backdrop.classList.remove('show');drawerUnsubs.forEach(fn=>fn());drawerUnsubs=[]}

$('#openPurseDrawer').onclick=showDrawer;$('#closeDisplayDrawer').onclick=hideDrawer;backdrop.onclick=hideDrawer;
$('#displayFullscreen').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch(e){console.warn(e)}};
function renderDisplay(c){lastConfig=c;maxSquad=Number(c.maxSquad||15);const p=playersById[c.currentPlayerId];$('#auctionStatus').textContent=(c.status||'setup').toUpperCase()+(c.paused?' • PAUSED':'');$('#setLabel').textContent=c.currentSetId==='__unsold__'?'FINAL UNSOLD SET':c.currentSetId==='__complete__'?'ALL SETS COMPLETE':`RUNNING ${c.currentSetName||`SET ${String(c.currentSetOrder||1).padStart(2,'0')}`}`;$('#currentBid').innerHTML=`${money(c.currentBid||c.basePrice||1000)} <small>PTS</small>`;$('#currentTeamName').textContent=teams.find(t=>t.id===c.currentTeamId)?.name||'Awaiting first bid';const t=teams.find(t=>t.id===c.currentTeamId);$('#currentTeamLogo').innerHTML=t?.logoDataUrl?`<img src="${t.logoDataUrl}" alt="">`:'🏏';$('#latestSoldMini').textContent=`Latest sold: ${c.latestSold?.playerName||'—'}`;$('#topBidMini').textContent=`Top bid: ${c.topBid||'—'}`;if(p){$('#currentName').textContent=p.playerName;$('#currentType').textContent=`${p.playerType||'Player'} • Jersey #${p.jerseyNumber||'—'}`;$('#jerseyChip').textContent=`#${p.jerseyNumber||'--'}`;if($('#currentPhoto').dataset.playerId!==p.id){$('#currentPhoto').src=p.photoDataUrl||'';$('#currentPhoto').dataset.playerId=p.id}$('#resultStamp').textContent=(c.currentResult||'').toUpperCase();$('#resultStamp').className='result-stamp '+(c.currentResult==='sold'?'sold':c.currentResult==='unsold'?'unsold':'');$('#resultStamp').classList.toggle('hidden',!c.currentResult)}else{$('#currentName').textContent='Waiting for auction';$('#currentType').textContent='Live player information';$('#currentPhoto').removeAttribute('src');$('#currentPhoto').dataset.playerId='';$('#jerseyChip').textContent='#--';$('#resultStamp').classList.add('hidden')}}
function displayListenerError(err){console.error('Auction display listener failed',err);const el=$('#auctionStatus');if(el)el.textContent=err?.code==='resource-exhausted'?'QUOTA LIMIT — WAIT / RELOAD':'CONNECTION ISSUE';}
function watchCurrentTeam(teamId){
 if(teamId===subscribedTeamId)return;
 if(teamUnsub){teamUnsub();teamUnsub=null}
 subscribedTeamId=teamId||'';
 if(!teamId){teams=[];if(lastConfig)renderDisplay(lastConfig);return}
 teamUnsub=onSnapshot(doc(db,'franchises',teamId),snap=>{
  teams=teams.filter(t=>t.id!==teamId);
  if(snap.exists())teams.push({id:teamId,...snap.data()});
  if(lastConfig)renderDisplay(lastConfig);
 },displayListenerError);
}

function watchCurrentPlayer(playerId){
 if(playerId===subscribedPlayerId)return;
 if(playerUnsub){playerUnsub();playerUnsub=null}
 subscribedPlayerId=playerId||'';playersById={};
 if(!playerId){if(lastConfig)renderDisplay(lastConfig);return}
 playerUnsub=onSnapshot(doc(db,'publicPlayers',playerId),snap=>{
  playersById=snap.exists()?{[playerId]:{id:playerId,...snap.data()}}:{};
  if(lastConfig)renderDisplay(lastConfig);
 },displayListenerError);
}
onSnapshot(doc(db,'auctionConfig','main'),s=>{if(s.exists()){lastConfig=s.data();watchCurrentPlayer(lastConfig.currentPlayerId||'');watchCurrentTeam(lastConfig.currentTeamId||'');renderDisplay(lastConfig)}},displayListenerError);
let currentEntries=[];function renderTeams(entries=currentEntries){currentEntries=entries;$('#displayTeamList').innerHTML=teams.map(t=>{const squad=currentEntries.filter(p=>p.status==='sold'&&p.teamId===t.id);return `<article class="drawer-team-card"><div class="d-flex gap-2 align-items-center"><span class="franchise-mark">${t.logoDataUrl?`<img src="${t.logoDataUrl}" alt="">`:'🏏'}</span><strong>${esc(t.name)}</strong></div><div class="team-summary-numbers"><span>Remaining<strong>${money(t.remainingPurse)}</strong></span><span>Spent<strong>${money(t.totalSpent)}</strong></span><span>Slots<strong>${Math.max(0,maxSquad-squad.length)}</strong></span></div><div class="drawer-squad">${squad.map(p=>`<div><span>${esc(p.playerName)} <small>#${esc(p.jerseyNumber)}</small></span><b>${money(p.price)}</b></div>`).join('')||'<small class="muted">No players purchased</small>'}</div></article>`}).join('')||'<p class="muted">Franchises have not been configured yet.</p>'}
