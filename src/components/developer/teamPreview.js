export const sample=[{id:'demo',name:'Demo Admin',email:'admin@example.com',seat:'Core',access:'Super Admin',team:'--',status:'Active',last:'Today',created:'--'}];
export function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
