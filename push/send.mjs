// Envoie une notification au téléphone de Mohamed (dimanche : bilan, mercredi : rappel).
import webpush from 'web-push';
import { readFileSync, existsSync } from 'node:fs';
const PUBLIC='BIFC5SKuHZDNI_18wUrpeE991i3P6yU2NnoAqrxR2EDSZFfnRADIRbsE9P7jmQUkYw-F03jBf_l9-jmvCC6kfds';
const priv=process.env.VAPID_PRIVATE_KEY;
if(!priv){console.log('Pas de clé VAPID_PRIVATE_KEY : rien à faire.');process.exit(0)}
if(!existsSync('push/abonnement.json')){console.log('Pas encore d\'abonnement : rien à faire.');process.exit(0)}
webpush.setVapidDetails('https://contactmodo75-rgb.github.io/projet-australie/',PUBLIC,priv);
const sub=JSON.parse(readFileSync('push/abonnement.json','utf8'));
const type=process.env.TYPE||(new Date().getUTCDay()===0?'dimanche':'mercredi');
try{const r=await webpush.sendNotification(sub,JSON.stringify({type}),{TTL:86400});console.log('Envoyé',type,r.statusCode)}
catch(e){console.log('Échec',e.statusCode,e.body);process.exit(e.statusCode===410||e.statusCode===404?0:1)}
