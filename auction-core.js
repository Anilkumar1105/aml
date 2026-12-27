import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { collection, doc, getDoc, getDocs, onSnapshot, query, where, orderBy, limit, runTransaction, writeBatch, setDoc, updateDoc, deleteDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
export {auth,db,onAuthStateChanged,signInWithEmailAndPassword,signOut,collection,doc,getDoc,getDocs,onSnapshot,query,where,orderBy,limit,runTransaction,writeBatch,setDoc,updateDoc,deleteDoc,serverTimestamp};
export const $=s=>document.querySelector(s);
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const money=n=>Number(n||0).toLocaleString('en-IN');
export const toast=(title,text,icon='info')=>window.Swal?Swal.fire({title,text,icon,confirmButtonColor:'#087447'}):alert(`${title}\n${text}`);
export async function assertAdmin(user){if(!user)throw new Error('Sign in as an administrator.');const a=await getDoc(doc(db,'admins',user.uid));if(!a.exists()||a.data().role!=='admin'||a.data().isActive!==true)throw new Error('This account is not an active administrator.');return a.data();}
export async function approvedPlayers(){const s=await getDocs(query(collection(db,'publicPlayers'),orderBy('createdAt','desc'),limit(500)));return s.docs.map(d=>({id:d.id,...d.data()}));}
export async function ensureConfig(){const r=doc(db,'auctionConfig','main'),s=await getDoc(r);if(s.exists())return s.data();const initial={franchiseCount:4,initialPurse:100000,basePrice:1000,minSquad:12,maxSquad:15,status:'setup',paused:false,currentPlayerId:'',currentBid:1000,currentTeamId:'',currentResult:'',currentSetId:'',currentSetOrder:1,currentSetName:'',runPhase:'sets',lastTransactionId:'',published:false,updatedAt:serverTimestamp()};await setDoc(r,initial);return {...initial,updatedAt:new Date()};}
export function subscribeAuction(callback,onError=()=>{}){return onSnapshot(doc(db,'auctionConfig','main'),s=>callback(s.exists()?s.data():null),e=>{console.error('Auction config listener',e);onError(e)});}
export function subscribeTeams(callback,onError=()=>{}){return onSnapshot(collection(db,'franchises'),s=>callback(s.docs.map(d=>({id:d.id,...d.data()}))),e=>{console.error('Franchise listener',e);onError(e)});}
export function subscribeSets(callback,onError=()=>{}){return onSnapshot(collection(db,'auctionSets'),s=>callback(s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(a.order||0)-(b.order||0))),e=>{console.error('Set listener',e);onError(e)});}
export async function getPlayerImage(player){if(player.photoDataUrl)return player.photoDataUrl;if(player.photoImageId){const s=await getDoc(doc(db,'playerImages',player.photoImageId));if(s.exists())return s.data().dataUrl||'';}return '';}
