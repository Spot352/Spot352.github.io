const canvas=document.getElementById('land'),c=canvas.getContext('2d');
canvas.width=1080;canvas.height=540;c.scale(2,2);
let seed=53;
function random(n){seed=seed*16807%2147483647;return Math.floor(seed*n/2147483647)}
const sky=c.createLinearGradient(0,0,0,270);
sky.addColorStop(0,'#3f9bef');sky.addColorStop(.7,'#a3eaff');sky.addColorStop(1,'#e1fffb');c.fillStyle=sky;c.fillRect(0,0,540,270);
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
for(let [x,y] of [[-15,39],[202,27],[417,62],[102,79],[325,15]]){
 rect(x,y,89,13,'#ceeaff');rect(x,y-5,89,12,'#fff');rect(x+23,y-14,38,10,'#fff');rect(x+61,y-9,14,9,'#fff')
}
for(let k=0;k<3;k++)for(let x=0;x<550;x+=12){
 let y=8*Math.floor((105+k*29+Math.sin(x/46+3*k)*19+Math.cos(x/16)*8+random(9))/8);
 rect(x,y,12,270,['#81c7e6','#65b2cf','#47a3ac'][k]);
}
const blocks=[];
function cube(i,j,h,type){blocks.push({i,j,h,type})}
for(let i=-13;i<=13;i++)for(let j=-13;j<=13;j++){
 let d=i+j,x=i-j;
 if(d < -10 || d>21 || Math.abs(x)>19)continue;
 let h=Math.max(0,Math.round(2.2+1.4*Math.sin(i*.46)+Math.cos(j*.53)-d*.07));
 if(x< -2 && d<5)h+=2;
 if(x>6 && d<6)h+=2;
 let river=Math.abs(x-2-Math.round(Math.sin(d*.42)*2))<=2;
 if(river)h=d<1?3:0;
 for(let z=-1;z<=h;z++)cube(i,j,z,z<h?'earth':river?'water':'grass');
 if(river&&d===1)for(let z=1;z<=3;z++)cube(i,j,z,'water');
 if(!river&&[[-4,2],[4,-6],[7,-2],[-1,8],[6,9]].some(([a,b])=>a===i&&b===j)){
 for(let z=1;z<=4;z++)cube(i,j,h+z,'wood');
 for(let z=4;z<=6;z++)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(z<6||!a||!b)cube(i+a,j+b,h+z,'leaf');
 }
}
const palettes={grass:['#98de43','#72ba32','#478b2b'],earth:['#bd8550','#a26a3f','#794432'],water:['#47d9ff','#28b1ef','#1874d9'],wood:['#b68040','#87502a','#623722'],leaf:['#73cf32','#43a32a','#247638']};
function face(x,y,a,b,d,e,col,type,side){
 c.save();c.transform(a,b,d,e,x,y);
 rect(0,0,1.012,1.012,col);
 if(type==='grass'&&side)rect(0,.28,1.01,.73,palettes.earth[side]);
 for(let t=0;t<15;t++){
 let u=random(8)/8,v=random(8)/8;
 rect(u,v,.125,.125,random(2)?'#ffffff20':'#102b421c');
 }
 if(type==='water'&&side)rect(.22,0,.13,1,'#ffffff55');
 c.restore()
}
blocks.sort((a,b)=>a.i+a.j+a.h-b.i-b.j-b.h);
for(let {i,j,h,type} of blocks){
 let x=270+(i-j)*16,y=162+(i+j)*7-h*16;
 if(x< -17||x>557||y>270||y< -33)continue;
 let p=palettes[type];
 face(x-16,y+7,16,7,0,16,p[1],type,1);
 face(x,y+14,16,-7,0,16,p[2],type,2);
 face(x,y,16,7,-16,7,p[0],type,0)
}
