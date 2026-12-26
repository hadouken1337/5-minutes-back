// Card ids 0..51. Scores compare lexicographically in base 15.
const rank=c=>c%13+2,suit=c=>Math.floor(c/13),symbol=c=>'23456789TJQKA'[c%13].replace('T','10')+'♣♦♥♠'[suit(c)]
function score(cs){
 let best=0
 function five(hand){
 let r=hand.map(rank).sort((a,b)=>b-a),g=[...new Set(r)].map(n=>[r.filter(v=>v===n).length,n]).sort((a,b)=>b[0]-a[0]||b[1]-a[1])
 const flush=hand.every(c=>suit(c)===suit(hand[0])),str=g.length===5&&(r[0]-r[4]===4?r[0]:r.join()==='14,5,4,3,2'?5:0)
 const a=g[0][0],b=g[1][0],cat=str&&flush?8:a===4?7:a===3&&b===2?6:flush?5:str?4:a===3?3:a===2&&b===2?2:a===2?1:0
 let s=cat
 for(let i=0;i<5;i++)s=s*15+(str?(i===0?str:0):(g[i]?.[1]||0))
 best=Math.max(s,best)
 }
 function pick(h,i){if(h.length===5)return five(h);for(;i<=cs.length-5+h.length;i++)pick([...h,cs[i]],i+1)}
 pick([],0);return best
}
class Holdem{
 constructor(){this.stacks=Array(7).fill(1000);this.hand=0}
 start(players=[0,1,2,3,4,5,6]){
 this.players=players.slice().sort((a,b)=>a-b)
 const next=i=>this.players.find(j=>j>i)??this.players[0]
 this.hand++;this.dealer=next(this.dealer??-1);this.bb=10*2**Math.min(6,Math.floor((this.hand-1)/7))
 this.loan=this.stacks[0]===0;this.stacks=this.stacks.map(x=>x||1000)
 this.deck=Array.from({length:52},(_,i)=>i)
 for(let i=51;i;i--){let j=Math.floor(Math.random()*(i+1));[this.deck[i],this.deck[j]]=[this.deck[j],this.deck[i]]}
 this.board=[];this.seats=this.stacks.map((_,i)=>({hole:players.includes(i)?this.deck.splice(0,2):[],bet:0,total:0,out:!players.includes(i),acted:-1}))
 this.done=false;this.pot=0;this.high=this.raise=this.bb
 this.small=next(this.dealer);this.big=next(this.small);this.pay(this.small,this.bb/2);this.turn=this.big;this.pay(this.turn,this.bb);this.advance()
 }
 pay(i,n){const p=this.seats[i],v=Math.min(n,this.stacks[i]);this.stacks[i]-=v;p.bet+=v;p.total+=v;this.pot+=v}
 active(){return this.seats.map((p,i)=>!p.out?i:-1).filter(i=>i>=0)}
 options(){
 const i=this.turn,p=this.seats[i],max=p.bet+this.stacks[i],min=this.high+this.raise
 return {max,min,call:this.high-p.bet,raise:max>this.high&&(p.acted<0||this.high-p.acted>=this.raise)&&this.active().some(j=>j!==i&&this.stacks[j]>0)}
 }
 act(kind,n){
 if(this.done)return
 let i=this.turn,p=this.seats[i],o=this.options()
 if(kind==='fold')p.out=true
 else{
 let target=kind==='raise'&&o.raise?Math.min(o.max,Math.max(o.min,Math.round(n)||o.min)):this.high
 this.pay(i,target-p.bet)
 if(p.bet>this.high){this.raise=Math.max(this.raise,p.bet-this.high);this.high=p.bet}
 p.acted=this.high
 }
 this.advance()
 }
 advance(){
 while(true){
 const active=this.active(),rich=active.filter(i=>this.stacks[i])
 if(active.length===1)return this.end()
 for(let n=1;n<=7;n++){
 let i=(this.turn+n)%7,p=this.seats[i]
 if(!p.out&&this.stacks[i]&&(p.bet<this.high||p.acted<0&&rich.length>1)){this.turn=i;return}
 }
 if(this.board.length===5)return this.end()
 this.deck.pop();this.board.push(...this.deck.splice(0,this.board.length?1:3))
 this.seats.forEach(p=>{p.acted=-1;p.bet=0});this.turn=this.dealer;this.high=0;this.raise=this.bb
 }}
 end(){
 this.done=true;this.wins=Array(7).fill(0)
 const active=this.active(),r=this.seats.map(p=>score([...p.hole,...this.board]))
 let prev=0
 for(const cap of [...new Set(this.seats.map(p=>p.total))].sort((a,b)=>a-b)){
 const paid=this.seats.map((p,i)=>p.total>=cap?i:-1).filter(i=>i>=0)
 let pool=(cap-prev)*paid.length;prev=cap
 let live=active.filter(i=>paid.includes(i))
 if(!live.length)live=paid
 const max=Math.max(...live.map(i=>r[i])),w=live.filter(i=>r[i]===max).sort((a,b)=>(a+6-this.dealer)%7-(b+6-this.dealer)%7)
 w.forEach((i,j)=>{let v=Math.floor(pool/w.length)+(j<pool%w.length?1:0);this.stacks[i]+=v;this.wins[i]+=v})
 }
 }
 ai(){
 const i=this.turn,p=this.seats[i],o=this.options(),[a,b]=p.hole.map(rank)
 const strength=this.board.length?Math.floor(score([...p.hole,...this.board])/759375)*.19+Math.max(a,b)/48:(a+b)/43+(a===b?.34:0)
 const bold=[0,.18,.23,.06,.24,.1,.09][i],rnd=Math.random()
 if(o.raise&&rnd<bold*(.28+strength)&&this.high<6*this.bb)return ['raise',i===4&&rnd<.025?o.max:o.min]
 if(o.call&&Math.random()>strength+.41+bold-Math.min(.45,o.call/(this.pot+1)))return ['fold']
 return ['call']
 }
}
if(typeof module!=='undefined')module.exports={Holdem,score}
