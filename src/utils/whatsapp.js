export function destination(config,action,message){
 if(config.demoMode)return null
 return action==='call'?'tel:'+config.phone:'https://wa.me/'+config.whatsapp+'?text='+encodeURIComponent(message)
}
export function enquiry(data){
 return ['🍽️ VANDANA CATERING','New Catering Enquiry','',...Object.entries(data).map(([k,v])=>k+': '+(v.trim()||'To be discussed')),'','Please share your availability, menu options and quotation.','Thank you!'].join('\n')
}
