f=require('fs'),[n]=f.readdirSync(p='/input'),f.writeFileSync('/output/'+n.slice(0,-2)+'out',(''+f.readFileSync(p+'/'+n)).split('\n')[1].replace(/(.)\1*/g,(m,c)=>m.length+c))
