// Custom structures used by the web adaptation of the original DSA project.
export class MinHeap {
  constructor(compare=(a,b)=>a.key-b.key){this.items=[];this.compare=compare;}
  get size(){return this.items.length;} peek(){return this.items[0]??null;}
  push(value){this.items.push(value);let i=this.items.length-1;while(i>0){const p=Math.floor((i-1)/2);if(this.compare(this.items[p],value)<=0)break;this.items[i]=this.items[p];i=p;}this.items[i]=value;}
  pop(){if(!this.items.length)return null;const root=this.items[0],last=this.items.pop();if(this.items.length){let i=0;while(true){let l=i*2+1,r=l+1,s=i;if(l<this.items.length&&this.compare(this.items[l],this.items[s])<0)s=l;if(r<this.items.length&&this.compare(this.items[r],this.items[s])<0)s=r;if(s===i)break;this.items[i]=this.items[s];i=s;}this.items[i]=last;}return root;}
}
export class HashTable {
  constructor(size=127){this.buckets=Array.from({length:size},()=>[]);}
  hash(key){let h=5381;for(const c of String(key).toLowerCase())h=((h<<5)+h)^c.charCodeAt(0);return (h>>>0)%this.buckets.length;}
  set(key,value){const b=this.buckets[this.hash(key)],k=String(key).toLowerCase(),i=b.findIndex(x=>x.key===k);if(i<0)b.push({key:k,value});else b[i].value=value;}
  get(key){const k=String(key).toLowerCase();return this.buckets[this.hash(k)].find(x=>x.key===k)?.value??null;}
}
export class Stack {constructor(){this.items=[];}push(v){this.items.push(v);}pop(){return this.items.pop()??null;}peek(){return this.items.at(-1)??null;}toArray(){return [...this.items].reverse();}}
