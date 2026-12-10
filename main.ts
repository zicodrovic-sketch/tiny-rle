g=require('fs'),[m]=g.readdirSync('/input')
g.writeFileSync(`/output/${m.slice(0,-2)}out`,`${g.readFileSync('/input/'+m)}`.split('\n')[1].replace(/(.)\1*/g,(a,b)=>a.length+b))
