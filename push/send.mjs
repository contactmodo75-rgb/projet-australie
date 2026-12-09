// Envoie une notification au téléphone (dimanche : bilan, mercredi : rappel).
// La clé publique est dans push/abonnement.json, la clé secrète dans le secret GitHub VAPID_PRIVATE_KEY.
const m=await import('web-push');const webpush=m.default??m;
import { readFileSync, existsSync } from 'node:fs';
const priv=(process.env.VAPID_PRIVATE_KEY||'').trim();
if(!priv){console.log('Pas de clé VAPID_PRIVATE_KEY : rien à faire.');process.exit(0)}
if(!existsSync('push/abonnement.json')){console.log("Pas encore d'abonnement : rien à faire.");process.exit(0)}
const {publicKey,...sub}=JSON.parse(readFileSync('push/abonnement.json','utf8'));
webpush.setVapidDetails('https://contactmodo75-rgb.github.io/projet-australie/',publicKey,priv);
const type=process.env.TYPE||(new Date().getUTCDay()===0?'dimanche':'mercredi');
try{const r=await webpush.sendNotification(sub,JSON.stringify({type}),{TTL:86400});console.log('Envoyé',type,r.statusCode)}
catch(e){console.log('Échec',e.statusCode,e.body);process.exit(1)}
