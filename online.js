window.roomRequest=async (game,data)=>{
 const response=await fetch('/duel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({game,...data}),signal:AbortSignal.timeout(5000)})
 if(!response.ok)throw Error('Sunucuya ulaşılamadı.')
 const result=await response.json()
 if(result.error)throw Error(result.error)
 return result
}
