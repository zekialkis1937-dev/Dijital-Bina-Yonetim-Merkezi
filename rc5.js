const RC5={
 durum(d,t){if(!d)return'';const g=(Date.parse(d)-Date.parse(t))/864e5;return g<0?'Gecikmiş':g<=30?'Yaklaşan':''},
 toplam(rs){const m=new Map();for(const r of rs){if(!r.unit)continue;const a=m.get(r.unit)||{debt:0,paid:0};if(r.status==='debt'||r.status==='paid')a[r.status]+=Math.round(Number(r.amount)*100)||0;m.set(r.unit,a)}return m},
 csv(rows){return'\ufeff'+rows.map(r=>r.map(v=>{let s=String(v??'');if(typeof v==='string'&&/^[=+\-@\t\r]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'}).join(';')).join('\r\n')},
 sayfa(a,n,b=50){const s=Math.max(1,Math.ceil(a.length/b)),p=Math.min(Math.max(n,0),s-1);return{p,s,rows:a.slice(p*b,p*b+b)}}
};
// RC6: calendar date arithmetic independent of local timezone.
RC5.nextDate=function(date,months){const [y,m,d]=date.split('-').map(Number);const a=new Date(Date.UTC(y,m-1+Number(months),1));const last=new Date(Date.UTC(a.getUTCFullYear(),a.getUTCMonth()+1,0)).getUTCDate();a.setUTCDate(Math.min(d,last));return a.toISOString().slice(0,10)};
RC5.validIban=function(value){const s=String(value).replace(/\s/g,'').toUpperCase();const lengths={TR:26,DE:22,FR:27,GB:22,CH:21,AT:20,BE:16,NL:18,ES:24,IT:27,PT:25,PL:28,SA:24,AE:23,IQ:23,JO:30,GR:27,IE:22,DK:18,NO:15,SE:24,FI:18,LU:20,RO:24,CZ:24,HU:28,SK:24,HR:21,BG:22,LT:20,LV:21,EE:20,IS:26,MT:31,CY:28,QA:29,KW:30,BH:22,PK:24};if(!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)||lengths[s.slice(0,2)]!==s.length||(/^TR/.test(s)&&!/^TR\d{24}$/.test(s)))return false;let r=0;for(const c of s.slice(4)+s.slice(0,4)){for(const d of /[A-Z]/.test(c)?String(c.charCodeAt(0)-55):c)r=(r*10+Number(d))%97}return r===1};
