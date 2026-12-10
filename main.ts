q=require('fs'),[n]=q.readdirSync('/input'),q.writeFileSync(`/output/${n.slice(0,-2)}out`,(''+q.readFileSync('/input/'+n)).replace(/\d+\n|(.)\1*/g,(s,c)=>c?s.length+c:''))
