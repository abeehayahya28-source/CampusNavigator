const base=process.env.API_URL||'http://localhost:5000';const r=await fetch(`${base}/api/seed`,{method:'POST'});console.log(await r.json());
