r=require('fs'),[n]=r.readdirSync('/input'),r.writeFileSync(`/output/${n.slice(0,-2)}out`,(''+r.readFileSync('/input/'+n)).replace(/\d+\n|(.)\1*/g,(s,c)=>c?s.length+c:''))
