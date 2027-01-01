const RC5={
 durum(d,t){if(!d)return'';const g=(Date.parse(d)-Date.parse(t))/864e5;return g<0?'Gecikmiş':g<=30?'Yaklaşan':''},
 toplam(rs){const m=new Map();for(const r of rs){if(!r.unit)continue;const a=m.get(r.unit)||{debt:0,paid:0};if(r.status==='debt'||r.status==='paid')a[r.status]+=Math.round(Number(r.amount)*100)||0;m.set(r.unit,a)}return m},
 csv(rows){return'\ufeff'+rows.map(r=>r.map(v=>{let s=String(v??'');if(typeof v==='string'&&/^[=+\-@\t\r]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'}).join(';')).join('\r\n')},
 sayfa(a,n,b=50){const s=Math.max(1,Math.ceil(a.length/b)),p=Math.min(Math.max(n,0),s-1);return{p,s,rows:a.slice(p*b,p*b+b)}}
};
