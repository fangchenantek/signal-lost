const version='IBM Personal Computer DOS Version 2.00'
const startup=['IBM Personal Computer DOS','Version 2.00','(C) Copyright IBM Corp 1981, 1982, 1983','','C>PATH C:\\DOS','C>PROMPT $P$G','C:\\>ECHO Type DIR or HELP for information.','Type DIR or HELP for information.','']

export function bootLines(ms,disk=-1){
 if(ms<350)return []
 const count=Math.min(640,Math.floor((ms-350)/125)*16)
 const lines=[`${String(count).padStart(3,'0')} KB OK`]
 if(ms>=5600)lines.push('','Fixed disk 0: 10 MB')
 if(ms>=6150)lines.push(disk<0?'Drive A: empty':'Drive A: Non-System disk','Booting from drive C:')
 if(ms>=6800)lines.push('Loading IBMBIO.COM')
 if(ms>=7200)lines.push('Loading IBMDOS.COM')
 if(ms>=7600)lines.push('Processing CONFIG.SYS')
 if(ms>=8000)lines.push('Loading COMMAND.COM')
 return ms<8400?lines:startup.slice(0,1+Math.floor((ms-8400)/200))
}

