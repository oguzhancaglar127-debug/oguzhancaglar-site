/* three.js (MIT, three.js authors) · matter-js (MIT, Liam Brummitt) */
(()=>{var qp=Object.create;var Yh=Object.defineProperty;var Xp=Object.getOwnPropertyDescriptor;var Kp=Object.getOwnPropertyNames;var jp=Object.getPrototypeOf,Yp=Object.prototype.hasOwnProperty;var Jp=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Zp=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Kp(e))!Yp.call(s,i)&&i!==t&&Yh(s,i,{get:()=>e[i],enumerable:!(n=Xp(e,i))||n.enumerable});return s};var $p=(s,e,t)=>(t=s!=null?qp(jp(s)):{},Zp(e||!s||!s.__esModule?Yh(t,"default",{value:s,enumerable:!0}):t,s));var Tp=Jp(($a,Oh)=>{(function(e,t){typeof $a=="object"&&typeof Oh=="object"?Oh.exports=t():typeof define=="function"&&define.amd?define("Matter",[],t):typeof $a=="object"?$a.Matter=t():e.Matter=t()})($a,function(){return(function(s){var e={};function t(n){if(e[n])return e[n].exports;var i=e[n]={i:n,l:!1,exports:{}};return s[n].call(i.exports,i,i.exports,t),i.l=!0,i.exports}return t.m=s,t.c=e,t.d=function(n,i,r){t.o(n,i)||Object.defineProperty(n,i,{enumerable:!0,get:r})},t.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},t.t=function(n,i){if(i&1&&(n=t(n)),i&8||i&4&&typeof n=="object"&&n&&n.__esModule)return n;var r=Object.create(null);if(t.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:n}),i&2&&typeof n!="string")for(var a in n)t.d(r,a,function(c){return n[c]}.bind(null,a));return r},t.n=function(n){var i=n&&n.__esModule?function(){return n.default}:function(){return n};return t.d(i,"a",i),i},t.o=function(n,i){return Object.prototype.hasOwnProperty.call(n,i)},t.p="",t(t.s=20)})([(function(s,e){var t={};s.exports=t,(function(){t._baseDelta=1e3/60,t._nextId=0,t._seed=0,t._nowStartTime=+new Date,t._warnedOnce={},t._decomp=null,t.extend=function(i,r){var a,c,o;typeof r=="boolean"?(a=2,o=r):(a=1,o=!0);for(var u=a;u<arguments.length;u++){var h=arguments[u];if(h)for(var l in h)o&&h[l]&&h[l].constructor===Object&&(!i[l]||i[l].constructor===Object)?(i[l]=i[l]||{},t.extend(i[l],o,h[l])):i[l]=h[l]}return i},t.clone=function(i,r){return t.extend({},r,i)},t.keys=function(i){if(Object.keys)return Object.keys(i);var r=[];for(var a in i)r.push(a);return r},t.values=function(i){var r=[];if(Object.keys){for(var a=Object.keys(i),c=0;c<a.length;c++)r.push(i[a[c]]);return r}for(var o in i)r.push(i[o]);return r},t.get=function(i,r,a,c){r=r.split(".").slice(a,c);for(var o=0;o<r.length;o+=1)i=i[r[o]];return i},t.set=function(i,r,a,c,o){var u=r.split(".").slice(c,o);return t.get(i,r,0,-1)[u[u.length-1]]=a,a},t.shuffle=function(i){for(var r=i.length-1;r>0;r--){var a=Math.floor(t.random()*(r+1)),c=i[r];i[r]=i[a],i[a]=c}return i},t.choose=function(i){return i[Math.floor(t.random()*i.length)]},t.isElement=function(i){return typeof HTMLElement<"u"?i instanceof HTMLElement:!!(i&&i.nodeType&&i.nodeName)},t.isArray=function(i){return Object.prototype.toString.call(i)==="[object Array]"},t.isFunction=function(i){return typeof i=="function"},t.isPlainObject=function(i){return typeof i=="object"&&i.constructor===Object},t.isString=function(i){return toString.call(i)==="[object String]"},t.clamp=function(i,r,a){return i<r?r:i>a?a:i},t.sign=function(i){return i<0?-1:1},t.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-t._nowStartTime},t.random=function(i,r){return i=typeof i<"u"?i:0,r=typeof r<"u"?r:1,i+n()*(r-i)};var n=function(){return t._seed=(t._seed*9301+49297)%233280,t._seed/233280};t.colorToNumber=function(i){return i=i.replace("#",""),i.length==3&&(i=i.charAt(0)+i.charAt(0)+i.charAt(1)+i.charAt(1)+i.charAt(2)+i.charAt(2)),parseInt(i,16)},t.logLevel=1,t.log=function(){console&&t.logLevel>0&&t.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},t.info=function(){console&&t.logLevel>0&&t.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},t.warn=function(){console&&t.logLevel>0&&t.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},t.warnOnce=function(){var i=Array.prototype.slice.call(arguments).join(" ");t._warnedOnce[i]||(t.warn(i),t._warnedOnce[i]=!0)},t.deprecated=function(i,r,a){i[r]=t.chain(function(){t.warnOnce("\u{1F505} deprecated \u{1F505}",a)},i[r])},t.nextId=function(){return t._nextId++},t.indexOf=function(i,r){if(i.indexOf)return i.indexOf(r);for(var a=0;a<i.length;a++)if(i[a]===r)return a;return-1},t.map=function(i,r){if(i.map)return i.map(r);for(var a=[],c=0;c<i.length;c+=1)a.push(r(i[c]));return a},t.topologicalSort=function(i){var r=[],a=[],c=[];for(var o in i)!a[o]&&!c[o]&&t._topologicalSort(o,a,c,i,r);return r},t._topologicalSort=function(i,r,a,c,o){var u=c[i]||[];a[i]=!0;for(var h=0;h<u.length;h+=1){var l=u[h];a[l]||r[l]||t._topologicalSort(l,r,a,c,o)}a[i]=!1,r[i]=!0,o.push(i)},t.chain=function(){for(var i=[],r=0;r<arguments.length;r+=1){var a=arguments[r];a._chained?i.push.apply(i,a._chained):i.push(a)}var c=function(){for(var o,u=new Array(arguments.length),h=0,l=arguments.length;h<l;h++)u[h]=arguments[h];for(h=0;h<i.length;h+=1){var f=i[h].apply(o,u);typeof f<"u"&&(o=f)}return o};return c._chained=i,c},t.chainPathBefore=function(i,r,a){return t.set(i,r,t.chain(a,t.get(i,r)))},t.chainPathAfter=function(i,r,a){return t.set(i,r,t.chain(t.get(i,r),a))},t.setDecomp=function(i){t._decomp=i},t.getDecomp=function(){var i=t._decomp;try{!i&&typeof window<"u"&&(i=window.decomp),!i&&typeof global<"u"&&(i=global.decomp)}catch{i=null}return i}})()}),(function(s,e){var t={};s.exports=t,(function(){t.create=function(n){var i={min:{x:0,y:0},max:{x:0,y:0}};return n&&t.update(i,n),i},t.update=function(n,i,r){n.min.x=1/0,n.max.x=-1/0,n.min.y=1/0,n.max.y=-1/0;for(var a=0;a<i.length;a++){var c=i[a];c.x>n.max.x&&(n.max.x=c.x),c.x<n.min.x&&(n.min.x=c.x),c.y>n.max.y&&(n.max.y=c.y),c.y<n.min.y&&(n.min.y=c.y)}r&&(r.x>0?n.max.x+=r.x:n.min.x+=r.x,r.y>0?n.max.y+=r.y:n.min.y+=r.y)},t.contains=function(n,i){return i.x>=n.min.x&&i.x<=n.max.x&&i.y>=n.min.y&&i.y<=n.max.y},t.overlaps=function(n,i){return n.min.x<=i.max.x&&n.max.x>=i.min.x&&n.max.y>=i.min.y&&n.min.y<=i.max.y},t.translate=function(n,i){n.min.x+=i.x,n.max.x+=i.x,n.min.y+=i.y,n.max.y+=i.y},t.shift=function(n,i){var r=n.max.x-n.min.x,a=n.max.y-n.min.y;n.min.x=i.x,n.max.x=i.x+r,n.min.y=i.y,n.max.y=i.y+a}})()}),(function(s,e){var t={};s.exports=t,(function(){t.create=function(n,i){return{x:n||0,y:i||0}},t.clone=function(n){return{x:n.x,y:n.y}},t.magnitude=function(n){return Math.sqrt(n.x*n.x+n.y*n.y)},t.magnitudeSquared=function(n){return n.x*n.x+n.y*n.y},t.rotate=function(n,i,r){var a=Math.cos(i),c=Math.sin(i);r||(r={});var o=n.x*a-n.y*c;return r.y=n.x*c+n.y*a,r.x=o,r},t.rotateAbout=function(n,i,r,a){var c=Math.cos(i),o=Math.sin(i);a||(a={});var u=r.x+((n.x-r.x)*c-(n.y-r.y)*o);return a.y=r.y+((n.x-r.x)*o+(n.y-r.y)*c),a.x=u,a},t.normalise=function(n){var i=t.magnitude(n);return i===0?{x:0,y:0}:{x:n.x/i,y:n.y/i}},t.dot=function(n,i){return n.x*i.x+n.y*i.y},t.cross=function(n,i){return n.x*i.y-n.y*i.x},t.cross3=function(n,i,r){return(i.x-n.x)*(r.y-n.y)-(i.y-n.y)*(r.x-n.x)},t.add=function(n,i,r){return r||(r={}),r.x=n.x+i.x,r.y=n.y+i.y,r},t.sub=function(n,i,r){return r||(r={}),r.x=n.x-i.x,r.y=n.y-i.y,r},t.mult=function(n,i){return{x:n.x*i,y:n.y*i}},t.div=function(n,i){return{x:n.x/i,y:n.y/i}},t.perp=function(n,i){return i=i===!0?-1:1,{x:i*-n.y,y:i*n.x}},t.neg=function(n){return{x:-n.x,y:-n.y}},t.angle=function(n,i){return Math.atan2(i.y-n.y,i.x-n.x)},t._temp=[t.create(),t.create(),t.create(),t.create(),t.create(),t.create()]})()}),(function(s,e,t){var n={};s.exports=n;var i=t(2),r=t(0);(function(){n.create=function(a,c){for(var o=[],u=0;u<a.length;u++){var h=a[u],l={x:h.x,y:h.y,index:u,body:c,isInternal:!1};o.push(l)}return o},n.fromPath=function(a,c){var o=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,u=[];return a.replace(o,function(h,l,f){u.push({x:parseFloat(l),y:parseFloat(f)})}),n.create(u,c)},n.centre=function(a){for(var c=n.area(a,!0),o={x:0,y:0},u,h,l,f=0;f<a.length;f++)l=(f+1)%a.length,u=i.cross(a[f],a[l]),h=i.mult(i.add(a[f],a[l]),u),o=i.add(o,h);return i.div(o,6*c)},n.mean=function(a){for(var c={x:0,y:0},o=0;o<a.length;o++)c.x+=a[o].x,c.y+=a[o].y;return i.div(c,a.length)},n.area=function(a,c){for(var o=0,u=a.length-1,h=0;h<a.length;h++)o+=(a[u].x-a[h].x)*(a[u].y+a[h].y),u=h;return c?o/2:Math.abs(o)/2},n.inertia=function(a,c){for(var o=0,u=0,h=a,l,f,d=0;d<h.length;d++)f=(d+1)%h.length,l=Math.abs(i.cross(h[f],h[d])),o+=l*(i.dot(h[f],h[f])+i.dot(h[f],h[d])+i.dot(h[d],h[d])),u+=l;return c/6*(o/u)},n.translate=function(a,c,o){o=typeof o<"u"?o:1;var u=a.length,h=c.x*o,l=c.y*o,f;for(f=0;f<u;f++)a[f].x+=h,a[f].y+=l;return a},n.rotate=function(a,c,o){if(c!==0){var u=Math.cos(c),h=Math.sin(c),l=o.x,f=o.y,d=a.length,p,v,g,m;for(m=0;m<d;m++)p=a[m],v=p.x-l,g=p.y-f,p.x=l+(v*u-g*h),p.y=f+(v*h+g*u);return a}},n.contains=function(a,c){for(var o=c.x,u=c.y,h=a.length,l=a[h-1],f,d=0;d<h;d++){if(f=a[d],(o-l.x)*(f.y-l.y)+(u-l.y)*(l.x-f.x)>0)return!1;l=f}return!0},n.scale=function(a,c,o,u){if(c===1&&o===1)return a;u=u||n.centre(a);for(var h,l,f=0;f<a.length;f++)h=a[f],l=i.sub(h,u),a[f].x=u.x+l.x*c,a[f].y=u.y+l.y*o;return a},n.chamfer=function(a,c,o,u,h){typeof c=="number"?c=[c]:c=c||[8],o=typeof o<"u"?o:-1,u=u||2,h=h||14;for(var l=[],f=0;f<a.length;f++){var d=a[f-1>=0?f-1:a.length-1],p=a[f],v=a[(f+1)%a.length],g=c[f<c.length?f:c.length-1];if(g===0){l.push(p);continue}var m=i.normalise({x:p.y-d.y,y:d.x-p.x}),_=i.normalise({x:v.y-p.y,y:p.x-v.x}),x=Math.sqrt(2*Math.pow(g,2)),y=i.mult(r.clone(m),g),S=i.normalise(i.mult(i.add(m,_),.5)),M=i.sub(p,i.mult(S,x)),b=o;o===-1&&(b=Math.pow(g,.32)*1.75),b=r.clamp(b,u,h),b%2===1&&(b+=1);for(var w=Math.acos(i.dot(m,_)),E=w/b,T=0;T<b;T++)l.push(i.add(i.rotate(y,E*T),M))}return l},n.clockwiseSort=function(a){var c=n.mean(a);return a.sort(function(o,u){return i.angle(c,o)-i.angle(c,u)}),a},n.isConvex=function(a){var c=0,o=a.length,u,h,l,f;if(o<3)return null;for(u=0;u<o;u++)if(h=(u+1)%o,l=(u+2)%o,f=(a[h].x-a[u].x)*(a[l].y-a[h].y),f-=(a[h].y-a[u].y)*(a[l].x-a[h].x),f<0?c|=1:f>0&&(c|=2),c===3)return!1;return c!==0?!0:null},n.hull=function(a){var c=[],o=[],u,h;for(a=a.slice(0),a.sort(function(l,f){var d=l.x-f.x;return d!==0?d:l.y-f.y}),h=0;h<a.length;h+=1){for(u=a[h];o.length>=2&&i.cross3(o[o.length-2],o[o.length-1],u)<=0;)o.pop();o.push(u)}for(h=a.length-1;h>=0;h-=1){for(u=a[h];c.length>=2&&i.cross3(c[c.length-2],c[c.length-1],u)<=0;)c.pop();c.push(u)}return c.pop(),o.pop(),c.concat(o)}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(3),r=t(2),a=t(7),c=t(0),o=t(1),u=t(11);(function(){n._timeCorrection=!0,n._inertiaScale=4,n._nextCollidingGroupId=1,n._nextNonCollidingGroupId=-1,n._nextCategory=1,n._baseDelta=1e3/60,n.create=function(l){var f={id:c.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:i.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},d=c.extend(f,l);return h(d,l),d},n.nextGroup=function(l){return l?n._nextNonCollidingGroupId--:n._nextCollidingGroupId++},n.nextCategory=function(){return n._nextCategory=n._nextCategory<<1,n._nextCategory};var h=function(l,f){f=f||{},n.set(l,{bounds:l.bounds||o.create(l.vertices),positionPrev:l.positionPrev||r.clone(l.position),anglePrev:l.anglePrev||l.angle,vertices:l.vertices,parts:l.parts||[l],isStatic:l.isStatic,isSleeping:l.isSleeping,parent:l.parent||l}),i.rotate(l.vertices,l.angle,l.position),u.rotate(l.axes,l.angle),o.update(l.bounds,l.vertices,l.velocity),n.set(l,{axes:f.axes||l.axes,area:f.area||l.area,mass:f.mass||l.mass,inertia:f.inertia||l.inertia});var d=l.isStatic?"#14151f":c.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=l.isStatic?"#555":"#ccc",v=l.isStatic&&l.render.fillStyle===null?1:0;l.render.fillStyle=l.render.fillStyle||d,l.render.strokeStyle=l.render.strokeStyle||p,l.render.lineWidth=l.render.lineWidth||v,l.render.sprite.xOffset+=-(l.bounds.min.x-l.position.x)/(l.bounds.max.x-l.bounds.min.x),l.render.sprite.yOffset+=-(l.bounds.min.y-l.position.y)/(l.bounds.max.y-l.bounds.min.y)};n.set=function(l,f,d){var p;typeof f=="string"&&(p=f,f={},f[p]=d);for(p in f)if(Object.prototype.hasOwnProperty.call(f,p))switch(d=f[p],p){case"isStatic":n.setStatic(l,d);break;case"isSleeping":a.set(l,d);break;case"mass":n.setMass(l,d);break;case"density":n.setDensity(l,d);break;case"inertia":n.setInertia(l,d);break;case"vertices":n.setVertices(l,d);break;case"position":n.setPosition(l,d);break;case"angle":n.setAngle(l,d);break;case"velocity":n.setVelocity(l,d);break;case"angularVelocity":n.setAngularVelocity(l,d);break;case"speed":n.setSpeed(l,d);break;case"angularSpeed":n.setAngularSpeed(l,d);break;case"parts":n.setParts(l,d);break;case"centre":n.setCentre(l,d);break;default:l[p]=d}},n.setStatic=function(l,f){for(var d=0;d<l.parts.length;d++){var p=l.parts[d];f?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=f}},n.setMass=function(l,f){var d=l.inertia/(l.mass/6);l.inertia=d*(f/6),l.inverseInertia=1/l.inertia,l.mass=f,l.inverseMass=1/l.mass,l.density=l.mass/l.area},n.setDensity=function(l,f){n.setMass(l,f*l.area),l.density=f},n.setInertia=function(l,f){l.inertia=f,l.inverseInertia=1/l.inertia},n.setVertices=function(l,f){f[0].body===l?l.vertices=f:l.vertices=i.create(f,l),l.axes=u.fromVertices(l.vertices),l.area=i.area(l.vertices),n.setMass(l,l.density*l.area);var d=i.centre(l.vertices);i.translate(l.vertices,d,-1),n.setInertia(l,n._inertiaScale*i.inertia(l.vertices,l.mass)),i.translate(l.vertices,l.position),o.update(l.bounds,l.vertices,l.velocity)},n.setParts=function(l,f,d){var p;for(f=f.slice(0),l.parts.length=0,l.parts.push(l),l.parent=l,p=0;p<f.length;p++){var v=f[p];v!==l&&(v.parent=l,l.parts.push(v))}if(l.parts.length!==1){if(d=typeof d<"u"?d:!0,d){var g=[];for(p=0;p<f.length;p++)g=g.concat(f[p].vertices);i.clockwiseSort(g);var m=i.hull(g),_=i.centre(m);n.setVertices(l,m),i.translate(l.vertices,_)}var x=n._totalProperties(l);l.area=x.area,l.parent=l,l.position.x=x.centre.x,l.position.y=x.centre.y,l.positionPrev.x=x.centre.x,l.positionPrev.y=x.centre.y,n.setMass(l,x.mass),n.setInertia(l,x.inertia),n.setPosition(l,x.centre)}},n.setCentre=function(l,f,d){d?(l.positionPrev.x+=f.x,l.positionPrev.y+=f.y,l.position.x+=f.x,l.position.y+=f.y):(l.positionPrev.x=f.x-(l.position.x-l.positionPrev.x),l.positionPrev.y=f.y-(l.position.y-l.positionPrev.y),l.position.x=f.x,l.position.y=f.y)},n.setPosition=function(l,f,d){var p=r.sub(f,l.position);d?(l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.velocity.x=p.x,l.velocity.y=p.y,l.speed=r.magnitude(p)):(l.positionPrev.x+=p.x,l.positionPrev.y+=p.y);for(var v=0;v<l.parts.length;v++){var g=l.parts[v];g.position.x+=p.x,g.position.y+=p.y,i.translate(g.vertices,p),o.update(g.bounds,g.vertices,l.velocity)}},n.setAngle=function(l,f,d){var p=f-l.angle;d?(l.anglePrev=l.angle,l.angularVelocity=p,l.angularSpeed=Math.abs(p)):l.anglePrev+=p;for(var v=0;v<l.parts.length;v++){var g=l.parts[v];g.angle+=p,i.rotate(g.vertices,p,l.position),u.rotate(g.axes,p),o.update(g.bounds,g.vertices,l.velocity),v>0&&r.rotateAbout(g.position,p,l.position,g.position)}},n.setVelocity=function(l,f){var d=l.deltaTime/n._baseDelta;l.positionPrev.x=l.position.x-f.x*d,l.positionPrev.y=l.position.y-f.y*d,l.velocity.x=(l.position.x-l.positionPrev.x)/d,l.velocity.y=(l.position.y-l.positionPrev.y)/d,l.speed=r.magnitude(l.velocity)},n.getVelocity=function(l){var f=n._baseDelta/l.deltaTime;return{x:(l.position.x-l.positionPrev.x)*f,y:(l.position.y-l.positionPrev.y)*f}},n.getSpeed=function(l){return r.magnitude(n.getVelocity(l))},n.setSpeed=function(l,f){n.setVelocity(l,r.mult(r.normalise(n.getVelocity(l)),f))},n.setAngularVelocity=function(l,f){var d=l.deltaTime/n._baseDelta;l.anglePrev=l.angle-f*d,l.angularVelocity=(l.angle-l.anglePrev)/d,l.angularSpeed=Math.abs(l.angularVelocity)},n.getAngularVelocity=function(l){return(l.angle-l.anglePrev)*n._baseDelta/l.deltaTime},n.getAngularSpeed=function(l){return Math.abs(n.getAngularVelocity(l))},n.setAngularSpeed=function(l,f){n.setAngularVelocity(l,c.sign(n.getAngularVelocity(l))*f)},n.translate=function(l,f,d){n.setPosition(l,r.add(l.position,f),d)},n.rotate=function(l,f,d,p){if(!d)n.setAngle(l,l.angle+f,p);else{var v=Math.cos(f),g=Math.sin(f),m=l.position.x-d.x,_=l.position.y-d.y;n.setPosition(l,{x:d.x+(m*v-_*g),y:d.y+(m*g+_*v)},p),n.setAngle(l,l.angle+f,p)}},n.scale=function(l,f,d,p){var v=0,g=0;p=p||l.position;for(var m=0;m<l.parts.length;m++){var _=l.parts[m];i.scale(_.vertices,f,d,p),_.axes=u.fromVertices(_.vertices),_.area=i.area(_.vertices),n.setMass(_,l.density*_.area),i.translate(_.vertices,{x:-_.position.x,y:-_.position.y}),n.setInertia(_,n._inertiaScale*i.inertia(_.vertices,_.mass)),i.translate(_.vertices,{x:_.position.x,y:_.position.y}),m>0&&(v+=_.area,g+=_.inertia),_.position.x=p.x+(_.position.x-p.x)*f,_.position.y=p.y+(_.position.y-p.y)*d,o.update(_.bounds,_.vertices,l.velocity)}l.parts.length>1&&(l.area=v,l.isStatic||(n.setMass(l,l.density*v),n.setInertia(l,g))),l.circleRadius&&(f===d?l.circleRadius*=f:l.circleRadius=null)},n.update=function(l,f){f=(typeof f<"u"?f:1e3/60)*l.timeScale;var d=f*f,p=n._timeCorrection?f/(l.deltaTime||f):1,v=1-l.frictionAir*(f/c._baseDelta),g=(l.position.x-l.positionPrev.x)*p,m=(l.position.y-l.positionPrev.y)*p;l.velocity.x=g*v+l.force.x/l.mass*d,l.velocity.y=m*v+l.force.y/l.mass*d,l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.position.x+=l.velocity.x,l.position.y+=l.velocity.y,l.deltaTime=f,l.angularVelocity=(l.angle-l.anglePrev)*v*p+l.torque/l.inertia*d,l.anglePrev=l.angle,l.angle+=l.angularVelocity;for(var _=0;_<l.parts.length;_++){var x=l.parts[_];i.translate(x.vertices,l.velocity),_>0&&(x.position.x+=l.velocity.x,x.position.y+=l.velocity.y),l.angularVelocity!==0&&(i.rotate(x.vertices,l.angularVelocity,l.position),u.rotate(x.axes,l.angularVelocity),_>0&&r.rotateAbout(x.position,l.angularVelocity,l.position,x.position)),o.update(x.bounds,x.vertices,l.velocity)}},n.updateVelocities=function(l){var f=n._baseDelta/l.deltaTime,d=l.velocity;d.x=(l.position.x-l.positionPrev.x)*f,d.y=(l.position.y-l.positionPrev.y)*f,l.speed=Math.sqrt(d.x*d.x+d.y*d.y),l.angularVelocity=(l.angle-l.anglePrev)*f,l.angularSpeed=Math.abs(l.angularVelocity)},n.applyForce=function(l,f,d){var p={x:f.x-l.position.x,y:f.y-l.position.y};l.force.x+=d.x,l.force.y+=d.y,l.torque+=p.x*d.y-p.y*d.x},n._totalProperties=function(l){for(var f={mass:0,area:0,inertia:0,centre:{x:0,y:0}},d=l.parts.length===1?0:1;d<l.parts.length;d++){var p=l.parts[d],v=p.mass!==1/0?p.mass:1;f.mass+=v,f.area+=p.area,f.inertia+=p.inertia,f.centre=r.add(f.centre,r.mult(p.position,v))}return f.centre=r.div(f.centre,f.mass),f}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(0);(function(){n.on=function(r,a,c){for(var o=a.split(" "),u,h=0;h<o.length;h++)u=o[h],r.events=r.events||{},r.events[u]=r.events[u]||[],r.events[u].push(c);return c},n.off=function(r,a,c){if(!a){r.events={};return}typeof a=="function"&&(c=a,a=i.keys(r.events).join(" "));for(var o=a.split(" "),u=0;u<o.length;u++){var h=r.events[o[u]],l=[];if(c&&h)for(var f=0;f<h.length;f++)h[f]!==c&&l.push(h[f]);r.events[o[u]]=l}},n.trigger=function(r,a,c){var o,u,h,l,f=r.events;if(f&&i.keys(f).length>0){c||(c={}),o=a.split(" ");for(var d=0;d<o.length;d++)if(u=o[d],h=f[u],h){l=i.clone(c,!1),l.name=u,l.source=r;for(var p=0;p<h.length;p++)h[p].apply(r,[l])}}}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(5),r=t(0),a=t(1),c=t(4);(function(){n.create=function(o){return r.extend({id:r.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},o)},n.setModified=function(o,u,h,l){if(o.isModified=u,u&&o.cache&&(o.cache.allBodies=null,o.cache.allConstraints=null,o.cache.allComposites=null),h&&o.parent&&n.setModified(o.parent,u,h,l),l)for(var f=0;f<o.composites.length;f++){var d=o.composites[f];n.setModified(d,u,h,l)}},n.add=function(o,u){var h=[].concat(u);i.trigger(o,"beforeAdd",{object:u});for(var l=0;l<h.length;l++){var f=h[l];switch(f.type){case"body":if(f.parent!==f){r.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}n.addBody(o,f);break;case"constraint":n.addConstraint(o,f);break;case"composite":n.addComposite(o,f);break;case"mouseConstraint":n.addConstraint(o,f.constraint);break}}return i.trigger(o,"afterAdd",{object:u}),o},n.remove=function(o,u,h){var l=[].concat(u);i.trigger(o,"beforeRemove",{object:u});for(var f=0;f<l.length;f++){var d=l[f];switch(d.type){case"body":n.removeBody(o,d,h);break;case"constraint":n.removeConstraint(o,d,h);break;case"composite":n.removeComposite(o,d,h);break;case"mouseConstraint":n.removeConstraint(o,d.constraint);break}}return i.trigger(o,"afterRemove",{object:u}),o},n.addComposite=function(o,u){return o.composites.push(u),u.parent=o,n.setModified(o,!0,!0,!1),o},n.removeComposite=function(o,u,h){var l=r.indexOf(o.composites,u);if(l!==-1){var f=n.allBodies(u);n.removeCompositeAt(o,l);for(var d=0;d<f.length;d++)f[d].sleepCounter=0}if(h)for(var d=0;d<o.composites.length;d++)n.removeComposite(o.composites[d],u,!0);return o},n.removeCompositeAt=function(o,u){return o.composites.splice(u,1),n.setModified(o,!0,!0,!1),o},n.addBody=function(o,u){return o.bodies.push(u),n.setModified(o,!0,!0,!1),o},n.removeBody=function(o,u,h){var l=r.indexOf(o.bodies,u);if(l!==-1&&(n.removeBodyAt(o,l),u.sleepCounter=0),h)for(var f=0;f<o.composites.length;f++)n.removeBody(o.composites[f],u,!0);return o},n.removeBodyAt=function(o,u){return o.bodies.splice(u,1),n.setModified(o,!0,!0,!1),o},n.addConstraint=function(o,u){return o.constraints.push(u),n.setModified(o,!0,!0,!1),o},n.removeConstraint=function(o,u,h){var l=r.indexOf(o.constraints,u);if(l!==-1&&n.removeConstraintAt(o,l),h)for(var f=0;f<o.composites.length;f++)n.removeConstraint(o.composites[f],u,!0);return o},n.removeConstraintAt=function(o,u){return o.constraints.splice(u,1),n.setModified(o,!0,!0,!1),o},n.clear=function(o,u,h){if(h)for(var l=0;l<o.composites.length;l++)n.clear(o.composites[l],u,!0);return u?o.bodies=o.bodies.filter(function(f){return f.isStatic}):o.bodies.length=0,o.constraints.length=0,o.composites.length=0,n.setModified(o,!0,!0,!1),o},n.allBodies=function(o){if(o.cache&&o.cache.allBodies)return o.cache.allBodies;for(var u=[].concat(o.bodies),h=0;h<o.composites.length;h++)u=u.concat(n.allBodies(o.composites[h]));return o.cache&&(o.cache.allBodies=u),u},n.allConstraints=function(o){if(o.cache&&o.cache.allConstraints)return o.cache.allConstraints;for(var u=[].concat(o.constraints),h=0;h<o.composites.length;h++)u=u.concat(n.allConstraints(o.composites[h]));return o.cache&&(o.cache.allConstraints=u),u},n.allComposites=function(o){if(o.cache&&o.cache.allComposites)return o.cache.allComposites;for(var u=[].concat(o.composites),h=0;h<o.composites.length;h++)u=u.concat(n.allComposites(o.composites[h]));return o.cache&&(o.cache.allComposites=u),u},n.get=function(o,u,h){var l,f;switch(h){case"body":l=n.allBodies(o);break;case"constraint":l=n.allConstraints(o);break;case"composite":l=n.allComposites(o).concat(o);break}return l?(f=l.filter(function(d){return d.id.toString()===u.toString()}),f.length===0?null:f[0]):null},n.move=function(o,u,h){return n.remove(o,u),n.add(h,u),o},n.rebase=function(o){for(var u=n.allBodies(o).concat(n.allConstraints(o)).concat(n.allComposites(o)),h=0;h<u.length;h++)u[h].id=r.nextId();return o},n.translate=function(o,u,h){for(var l=h?n.allBodies(o):o.bodies,f=0;f<l.length;f++)c.translate(l[f],u);return o},n.rotate=function(o,u,h,l){for(var f=Math.cos(u),d=Math.sin(u),p=l?n.allBodies(o):o.bodies,v=0;v<p.length;v++){var g=p[v],m=g.position.x-h.x,_=g.position.y-h.y;c.setPosition(g,{x:h.x+(m*f-_*d),y:h.y+(m*d+_*f)}),c.rotate(g,u)}return o},n.scale=function(o,u,h,l,f){for(var d=f?n.allBodies(o):o.bodies,p=0;p<d.length;p++){var v=d[p],g=v.position.x-l.x,m=v.position.y-l.y;c.setPosition(v,{x:l.x+g*u,y:l.y+m*h}),c.scale(v,u,h)}return o},n.bounds=function(o){for(var u=n.allBodies(o),h=[],l=0;l<u.length;l+=1){var f=u[l];h.push(f.bounds.min,f.bounds.max)}return a.create(h)}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(4),r=t(5),a=t(0);(function(){n._motionWakeThreshold=.18,n._motionSleepThreshold=.08,n._minBias=.9,n.update=function(c,o){for(var u=o/a._baseDelta,h=n._motionSleepThreshold,l=0;l<c.length;l++){var f=c[l],d=i.getSpeed(f),p=i.getAngularSpeed(f),v=d*d+p*p;if(f.force.x!==0||f.force.y!==0){n.set(f,!1);continue}var g=Math.min(f.motion,v),m=Math.max(f.motion,v);f.motion=n._minBias*g+(1-n._minBias)*m,f.sleepThreshold>0&&f.motion<h?(f.sleepCounter+=1,f.sleepCounter>=f.sleepThreshold/u&&n.set(f,!0)):f.sleepCounter>0&&(f.sleepCounter-=1)}},n.afterCollisions=function(c){for(var o=n._motionSleepThreshold,u=0;u<c.length;u++){var h=c[u];if(h.isActive){var l=h.collision,f=l.bodyA.parent,d=l.bodyB.parent;if(!(f.isSleeping&&d.isSleeping||f.isStatic||d.isStatic)&&(f.isSleeping||d.isSleeping)){var p=f.isSleeping&&!f.isStatic?f:d,v=p===f?d:f;!p.isStatic&&v.motion>o&&n.set(p,!1)}}}},n.set=function(c,o){var u=c.isSleeping;o?(c.isSleeping=!0,c.sleepCounter=c.sleepThreshold,c.positionImpulse.x=0,c.positionImpulse.y=0,c.positionPrev.x=c.position.x,c.positionPrev.y=c.position.y,c.anglePrev=c.angle,c.speed=0,c.angularSpeed=0,c.motion=0,u||r.trigger(c,"sleepStart")):(c.isSleeping=!1,c.sleepCounter=0,u&&r.trigger(c,"sleepEnd"))}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(3),r=t(9);(function(){var a=[],c={overlap:0,axis:null},o={overlap:0,axis:null};n.create=function(u,h){return{pair:null,collided:!1,bodyA:u,bodyB:h,parentA:u.parent,parentB:h.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},n.collides=function(u,h,l){if(n._overlapAxes(c,u.vertices,h.vertices,u.axes),c.overlap<=0||(n._overlapAxes(o,h.vertices,u.vertices,h.axes),o.overlap<=0))return null;var f=l&&l.table[r.id(u,h)],d;f?d=f.collision:(d=n.create(u,h),d.collided=!0,d.bodyA=u.id<h.id?u:h,d.bodyB=u.id<h.id?h:u,d.parentA=d.bodyA.parent,d.parentB=d.bodyB.parent),u=d.bodyA,h=d.bodyB;var p;c.overlap<o.overlap?p=c:p=o;var v=d.normal,g=d.tangent,m=d.penetration,_=d.supports,x=p.overlap,y=p.axis,S=y.x,M=y.y,b=h.position.x-u.position.x,w=h.position.y-u.position.y;S*b+M*w>=0&&(S=-S,M=-M),v.x=S,v.y=M,g.x=-M,g.y=S,m.x=S*x,m.y=M*x,d.depth=x;var E=n._findSupports(u,h,v,1),T=0;if(i.contains(u.vertices,E[0])&&(_[T++]=E[0]),i.contains(u.vertices,E[1])&&(_[T++]=E[1]),T<2){var A=n._findSupports(h,u,v,-1);i.contains(h.vertices,A[0])&&(_[T++]=A[0]),T<2&&i.contains(h.vertices,A[1])&&(_[T++]=A[1])}return T===0&&(_[T++]=E[0]),d.supportCount=T,d},n._overlapAxes=function(u,h,l,f){var d=h.length,p=l.length,v=h[0].x,g=h[0].y,m=l[0].x,_=l[0].y,x=f.length,y=Number.MAX_VALUE,S=0,M,b,w,E,T,A;for(T=0;T<x;T++){var L=f[T],D=L.x,O=L.y,k=v*D+g*O,U=m*D+_*O,G=k,W=U;for(A=1;A<d;A+=1)E=h[A].x*D+h[A].y*O,E>G?G=E:E<k&&(k=E);for(A=1;A<p;A+=1)E=l[A].x*D+l[A].y*O,E>W?W=E:E<U&&(U=E);if(b=G-U,w=W-k,M=b<w?b:w,M<y&&(y=M,S=T,M<=0))break}u.axis=f[S],u.overlap=y},n._findSupports=function(u,h,l,f){var d=h.vertices,p=d.length,v=u.position.x,g=u.position.y,m=l.x*f,_=l.y*f,x=d[0],y=x,S=m*(v-y.x)+_*(g-y.y),M,b,w;for(w=1;w<p;w+=1)y=d[w],b=m*(v-y.x)+_*(g-y.y),b<S&&(S=b,x=y);return M=d[(p+x.index-1)%p],S=m*(v-M.x)+_*(g-M.y),y=d[(x.index+1)%p],m*(v-y.x)+_*(g-y.y)<S?(a[0]=x,a[1]=y,a):(a[0]=x,a[1]=M,a)}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(16);(function(){n.create=function(r,a){var c=r.bodyA,o=r.bodyB,u={id:n.id(c,o),bodyA:c,bodyB:o,collision:r,contacts:[i.create(),i.create()],contactCount:0,separation:0,isActive:!0,isSensor:c.isSensor||o.isSensor,timeCreated:a,timeUpdated:a,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return n.update(u,r,a),u},n.update=function(r,a,c){var o=a.supports,u=a.supportCount,h=r.contacts,l=a.parentA,f=a.parentB;r.isActive=!0,r.timeUpdated=c,r.collision=a,r.separation=a.depth,r.inverseMass=l.inverseMass+f.inverseMass,r.friction=l.friction<f.friction?l.friction:f.friction,r.frictionStatic=l.frictionStatic>f.frictionStatic?l.frictionStatic:f.frictionStatic,r.restitution=l.restitution>f.restitution?l.restitution:f.restitution,r.slop=l.slop>f.slop?l.slop:f.slop,r.contactCount=u,a.pair=r;var d=o[0],p=h[0],v=o[1],g=h[1];(g.vertex===d||p.vertex===v)&&(h[1]=p,h[0]=p=g,g=h[1]),p.vertex=d,g.vertex=v},n.setActive=function(r,a,c){a?(r.isActive=!0,r.timeUpdated=c):(r.isActive=!1,r.contactCount=0)},n.id=function(r,a){return r.id<a.id?r.id.toString(36)+":"+a.id.toString(36):a.id.toString(36)+":"+r.id.toString(36)}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(3),r=t(2),a=t(7),c=t(1),o=t(11),u=t(0);(function(){n._warming=.4,n._torqueDampen=1,n._minLength=1e-6,n.create=function(h){var l=h;l.bodyA&&!l.pointA&&(l.pointA={x:0,y:0}),l.bodyB&&!l.pointB&&(l.pointB={x:0,y:0});var f=l.bodyA?r.add(l.bodyA.position,l.pointA):l.pointA,d=l.bodyB?r.add(l.bodyB.position,l.pointB):l.pointB,p=r.magnitude(r.sub(f,d));l.length=typeof l.length<"u"?l.length:p,l.id=l.id||u.nextId(),l.label=l.label||"Constraint",l.type="constraint",l.stiffness=l.stiffness||(l.length>0?1:.7),l.damping=l.damping||0,l.angularStiffness=l.angularStiffness||0,l.angleA=l.bodyA?l.bodyA.angle:l.angleA,l.angleB=l.bodyB?l.bodyB.angle:l.angleB,l.plugin={};var v={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return l.length===0&&l.stiffness>.1?(v.type="pin",v.anchors=!1):l.stiffness<.9&&(v.type="spring"),l.render=u.extend(v,l.render),l},n.preSolveAll=function(h){for(var l=0;l<h.length;l+=1){var f=h[l],d=f.constraintImpulse;f.isStatic||d.x===0&&d.y===0&&d.angle===0||(f.position.x+=d.x,f.position.y+=d.y,f.angle+=d.angle)}},n.solveAll=function(h,l){for(var f=u.clamp(l/u._baseDelta,0,1),d=0;d<h.length;d+=1){var p=h[d],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,g=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(v||g)&&n.solve(h[d],f)}for(d=0;d<h.length;d+=1)p=h[d],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,g=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!v&&!g&&n.solve(h[d],f)},n.solve=function(h,l){var f=h.bodyA,d=h.bodyB,p=h.pointA,v=h.pointB;if(!(!f&&!d)){f&&!f.isStatic&&(r.rotate(p,f.angle-h.angleA,p),h.angleA=f.angle),d&&!d.isStatic&&(r.rotate(v,d.angle-h.angleB,v),h.angleB=d.angle);var g=p,m=v;if(f&&(g=r.add(f.position,p)),d&&(m=r.add(d.position,v)),!(!g||!m)){var _=r.sub(g,m),x=r.magnitude(_);x<n._minLength&&(x=n._minLength);var y=(x-h.length)/x,S=h.stiffness>=1||h.length===0,M=S?h.stiffness*l:h.stiffness*l*l,b=h.damping*l,w=r.mult(_,y*M),E=(f?f.inverseMass:0)+(d?d.inverseMass:0),T=(f?f.inverseInertia:0)+(d?d.inverseInertia:0),A=E+T,L,D,O,k,U;if(b>0){var G=r.create();O=r.div(_,x),U=r.sub(d&&r.sub(d.position,d.positionPrev)||G,f&&r.sub(f.position,f.positionPrev)||G),k=r.dot(O,U)}f&&!f.isStatic&&(D=f.inverseMass/E,f.constraintImpulse.x-=w.x*D,f.constraintImpulse.y-=w.y*D,f.position.x-=w.x*D,f.position.y-=w.y*D,b>0&&(f.positionPrev.x-=b*O.x*k*D,f.positionPrev.y-=b*O.y*k*D),L=r.cross(p,w)/A*n._torqueDampen*f.inverseInertia*(1-h.angularStiffness),f.constraintImpulse.angle-=L,f.angle-=L),d&&!d.isStatic&&(D=d.inverseMass/E,d.constraintImpulse.x+=w.x*D,d.constraintImpulse.y+=w.y*D,d.position.x+=w.x*D,d.position.y+=w.y*D,b>0&&(d.positionPrev.x+=b*O.x*k*D,d.positionPrev.y+=b*O.y*k*D),L=r.cross(v,w)/A*n._torqueDampen*d.inverseInertia*(1-h.angularStiffness),d.constraintImpulse.angle+=L,d.angle+=L)}}},n.postSolveAll=function(h){for(var l=0;l<h.length;l++){var f=h[l],d=f.constraintImpulse;if(!(f.isStatic||d.x===0&&d.y===0&&d.angle===0)){a.set(f,!1);for(var p=0;p<f.parts.length;p++){var v=f.parts[p];i.translate(v.vertices,d),p>0&&(v.position.x+=d.x,v.position.y+=d.y),d.angle!==0&&(i.rotate(v.vertices,d.angle,f.position),o.rotate(v.axes,d.angle),p>0&&r.rotateAbout(v.position,d.angle,f.position,v.position)),c.update(v.bounds,v.vertices,f.velocity)}d.angle*=n._warming,d.x*=n._warming,d.y*=n._warming}}},n.pointAWorld=function(h){return{x:(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),y:(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0)}},n.pointBWorld=function(h){return{x:(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),y:(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0)}},n.currentLength=function(h){var l=(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),f=(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0),d=(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),p=(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0),v=l-d,g=f-p;return Math.sqrt(v*v+g*g)}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(2),r=t(0);(function(){n.fromVertices=function(a){for(var c={},o=0;o<a.length;o++){var u=(o+1)%a.length,h=i.normalise({x:a[u].y-a[o].y,y:a[o].x-a[u].x}),l=h.y===0?1/0:h.x/h.y;l=l.toFixed(3).toString(),c[l]=h}return r.values(c)},n.rotate=function(a,c){if(c!==0)for(var o=Math.cos(c),u=Math.sin(c),h=0;h<a.length;h++){var l=a[h],f;f=l.x*o-l.y*u,l.y=l.x*u+l.y*o,l.x=f}}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(3),r=t(0),a=t(4),c=t(1),o=t(2);(function(){n.rectangle=function(u,h,l,f,d){d=d||{};var p={label:"Rectangle Body",position:{x:u,y:h},vertices:i.fromPath("L 0 0 L "+l+" 0 L "+l+" "+f+" L 0 "+f)};if(d.chamfer){var v=d.chamfer;p.vertices=i.chamfer(p.vertices,v.radius,v.quality,v.qualityMin,v.qualityMax),delete d.chamfer}return a.create(r.extend({},p,d))},n.trapezoid=function(u,h,l,f,d,p){p=p||{},d>=1&&r.warn("Bodies.trapezoid: slope parameter must be < 1."),d*=.5;var v=(1-d*2)*l,g=l*d,m=g+v,_=m+g,x;d<.5?x="L 0 0 L "+g+" "+-f+" L "+m+" "+-f+" L "+_+" 0":x="L 0 0 L "+m+" "+-f+" L "+_+" 0";var y={label:"Trapezoid Body",position:{x:u,y:h},vertices:i.fromPath(x)};if(p.chamfer){var S=p.chamfer;y.vertices=i.chamfer(y.vertices,S.radius,S.quality,S.qualityMin,S.qualityMax),delete p.chamfer}return a.create(r.extend({},y,p))},n.circle=function(u,h,l,f,d){f=f||{};var p={label:"Circle Body",circleRadius:l};d=d||25;var v=Math.ceil(Math.max(10,Math.min(d,l)));return v%2===1&&(v+=1),n.polygon(u,h,v,l,r.extend({},p,f))},n.polygon=function(u,h,l,f,d){if(d=d||{},l<3)return n.circle(u,h,f,d);for(var p=2*Math.PI/l,v="",g=p*.5,m=0;m<l;m+=1){var _=g+m*p,x=Math.cos(_)*f,y=Math.sin(_)*f;v+="L "+x.toFixed(3)+" "+y.toFixed(3)+" "}var S={label:"Polygon Body",position:{x:u,y:h},vertices:i.fromPath(v)};if(d.chamfer){var M=d.chamfer;S.vertices=i.chamfer(S.vertices,M.radius,M.quality,M.qualityMin,M.qualityMax),delete d.chamfer}return a.create(r.extend({},S,d))},n.fromVertices=function(u,h,l,f,d,p,v,g){var m=r.getDecomp(),_,x,y,S,M,b,w,E,T,A,L;for(_=!!(m&&m.quickDecomp),f=f||{},y=[],d=typeof d<"u"?d:!1,p=typeof p<"u"?p:.01,v=typeof v<"u"?v:10,g=typeof g<"u"?g:.01,r.isArray(l[0])||(l=[l]),A=0;A<l.length;A+=1)if(b=l[A],S=i.isConvex(b),M=!S,M&&!_&&r.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),S||!_)S?b=i.clockwiseSort(b):b=i.hull(b),y.push({position:{x:u,y:h},vertices:b});else{var D=b.map(function(X){return[X.x,X.y]});m.makeCCW(D),p!==!1&&m.removeCollinearPoints(D,p),g!==!1&&m.removeDuplicatePoints&&m.removeDuplicatePoints(D,g);var O=m.quickDecomp(D);for(w=0;w<O.length;w++){var k=O[w],U=k.map(function(X){return{x:X[0],y:X[1]}});v>0&&i.area(U)<v||y.push({position:i.centre(U),vertices:U})}}for(w=0;w<y.length;w++)y[w]=a.create(r.extend(y[w],f));if(d){var G=5;for(w=0;w<y.length;w++){var W=y[w];for(E=w+1;E<y.length;E++){var q=y[E];if(c.overlaps(W.bounds,q.bounds)){var J=W.vertices,K=q.vertices;for(T=0;T<W.vertices.length;T++)for(L=0;L<q.vertices.length;L++){var ae=o.magnitudeSquared(o.sub(J[(T+1)%J.length],K[L])),Ne=o.magnitudeSquared(o.sub(J[T],K[(L+1)%K.length]));ae<G&&Ne<G&&(J[T].isInternal=!0,K[L].isInternal=!0)}}}}}return y.length>1?(x=a.create(r.extend({parts:y.slice(0)},f)),a.setPosition(x,{x:u,y:h}),x):y[0]}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(0),r=t(8);(function(){n.create=function(a){var c={bodies:[],collisions:[],pairs:null};return i.extend(c,a)},n.setBodies=function(a,c){a.bodies=c.slice(0)},n.clear=function(a){a.bodies=[],a.collisions=[]},n.collisions=function(a){var c=a.pairs,o=a.bodies,u=o.length,h=n.canCollide,l=r.collides,f=a.collisions,d=0,p,v;for(o.sort(n._compareBoundsX),p=0;p<u;p++){var g=o[p],m=g.bounds,_=g.bounds.max.x,x=g.bounds.max.y,y=g.bounds.min.y,S=g.isStatic||g.isSleeping,M=g.parts.length,b=M===1;for(v=p+1;v<u;v++){var w=o[v],E=w.bounds;if(E.min.x>_)break;if(!(x<E.min.y||y>E.max.y)&&!(S&&(w.isStatic||w.isSleeping))&&h(g.collisionFilter,w.collisionFilter)){var T=w.parts.length;if(b&&T===1){var A=l(g,w,c);A&&(f[d++]=A)}else for(var L=M>1?1:0,D=T>1?1:0,O=L;O<M;O++)for(var k=g.parts[O],m=k.bounds,U=D;U<T;U++){var G=w.parts[U],E=G.bounds;if(!(m.min.x>E.max.x||m.max.x<E.min.x||m.max.y<E.min.y||m.min.y>E.max.y)){var A=l(k,G,c);A&&(f[d++]=A)}}}}}return f.length!==d&&(f.length=d),f},n.canCollide=function(a,c){return a.group===c.group&&a.group!==0?a.group>0:(a.mask&c.category)!==0&&(c.mask&a.category)!==0},n._compareBoundsX=function(a,c){return a.bounds.min.x-c.bounds.min.x}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(0);(function(){n.create=function(r){var a={};return r||i.log("Mouse.create: element was undefined, defaulting to document.body","warn"),a.element=r||document.body,a.absolute={x:0,y:0},a.position={x:0,y:0},a.mousedownPosition={x:0,y:0},a.mouseupPosition={x:0,y:0},a.offset={x:0,y:0},a.scale={x:1,y:1},a.wheelDelta=0,a.button=-1,a.pixelRatio=parseInt(a.element.getAttribute("data-pixel-ratio"),10)||1,a.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},a.mousemove=function(c){var o=n._getRelativeMousePosition(c,a.element,a.pixelRatio),u=c.changedTouches;u&&(a.button=0,c.preventDefault()),a.absolute.x=o.x,a.absolute.y=o.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y,a.sourceEvents.mousemove=c},a.mousedown=function(c){var o=n._getRelativeMousePosition(c,a.element,a.pixelRatio),u=c.changedTouches;u?(a.button=0,c.preventDefault()):a.button=c.button,a.absolute.x=o.x,a.absolute.y=o.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y,a.mousedownPosition.x=a.position.x,a.mousedownPosition.y=a.position.y,a.sourceEvents.mousedown=c},a.mouseup=function(c){var o=n._getRelativeMousePosition(c,a.element,a.pixelRatio),u=c.changedTouches;u&&c.preventDefault(),a.button=-1,a.absolute.x=o.x,a.absolute.y=o.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y,a.mouseupPosition.x=a.position.x,a.mouseupPosition.y=a.position.y,a.sourceEvents.mouseup=c},a.mousewheel=function(c){a.wheelDelta=Math.max(-1,Math.min(1,c.wheelDelta||-c.detail)),c.preventDefault(),a.sourceEvents.mousewheel=c},n.setElement(a,a.element),a},n.setElement=function(r,a){r.element=a,a.addEventListener("mousemove",r.mousemove,{passive:!0}),a.addEventListener("mousedown",r.mousedown,{passive:!0}),a.addEventListener("mouseup",r.mouseup,{passive:!0}),a.addEventListener("wheel",r.mousewheel,{passive:!1}),a.addEventListener("touchmove",r.mousemove,{passive:!1}),a.addEventListener("touchstart",r.mousedown,{passive:!1}),a.addEventListener("touchend",r.mouseup,{passive:!1})},n.clearSourceEvents=function(r){r.sourceEvents.mousemove=null,r.sourceEvents.mousedown=null,r.sourceEvents.mouseup=null,r.sourceEvents.mousewheel=null,r.wheelDelta=0},n.setOffset=function(r,a){r.offset.x=a.x,r.offset.y=a.y,r.position.x=r.absolute.x*r.scale.x+r.offset.x,r.position.y=r.absolute.y*r.scale.y+r.offset.y},n.setScale=function(r,a){r.scale.x=a.x,r.scale.y=a.y,r.position.x=r.absolute.x*r.scale.x+r.offset.x,r.position.y=r.absolute.y*r.scale.y+r.offset.y},n._getRelativeMousePosition=function(r,a,c){var o=a.getBoundingClientRect(),u=document.documentElement||document.body.parentNode||document.body,h=window.pageXOffset!==void 0?window.pageXOffset:u.scrollLeft,l=window.pageYOffset!==void 0?window.pageYOffset:u.scrollTop,f=r.changedTouches,d,p;return f?(d=f[0].pageX-o.left-h,p=f[0].pageY-o.top-l):(d=r.pageX-o.left-h,p=r.pageY-o.top-l),{x:d/(a.clientWidth/(a.width||a.clientWidth)*c),y:p/(a.clientHeight/(a.height||a.clientHeight)*c)}}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(0);(function(){n._registry={},n.register=function(r){if(n.isPlugin(r)||i.warn("Plugin.register:",n.toString(r),"does not implement all required fields."),r.name in n._registry){var a=n._registry[r.name],c=n.versionParse(r.version).number,o=n.versionParse(a.version).number;c>o?(i.warn("Plugin.register:",n.toString(a),"was upgraded to",n.toString(r)),n._registry[r.name]=r):c<o?i.warn("Plugin.register:",n.toString(a),"can not be downgraded to",n.toString(r)):r!==a&&i.warn("Plugin.register:",n.toString(r),"is already registered to different plugin object")}else n._registry[r.name]=r;return r},n.resolve=function(r){return n._registry[n.dependencyParse(r).name]},n.toString=function(r){return typeof r=="string"?r:(r.name||"anonymous")+"@"+(r.version||r.range||"0.0.0")},n.isPlugin=function(r){return r&&r.name&&r.version&&r.install},n.isUsed=function(r,a){return r.used.indexOf(a)>-1},n.isFor=function(r,a){var c=r.for&&n.dependencyParse(r.for);return!r.for||a.name===c.name&&n.versionSatisfies(a.version,c.range)},n.use=function(r,a){if(r.uses=(r.uses||[]).concat(a||[]),r.uses.length===0){i.warn("Plugin.use:",n.toString(r),"does not specify any dependencies to install.");return}for(var c=n.dependencies(r),o=i.topologicalSort(c),u=[],h=0;h<o.length;h+=1)if(o[h]!==r.name){var l=n.resolve(o[h]);if(!l){u.push("\u274C "+o[h]);continue}n.isUsed(r,l.name)||(n.isFor(l,r)||(i.warn("Plugin.use:",n.toString(l),"is for",l.for,"but installed on",n.toString(r)+"."),l._warned=!0),l.install?l.install(r):(i.warn("Plugin.use:",n.toString(l),"does not specify an install function."),l._warned=!0),l._warned?(u.push("\u{1F536} "+n.toString(l)),delete l._warned):u.push("\u2705 "+n.toString(l)),r.used.push(l.name))}u.length>0&&i.info(u.join("  "))},n.dependencies=function(r,a){var c=n.dependencyParse(r),o=c.name;if(a=a||{},!(o in a)){r=n.resolve(r)||r,a[o]=i.map(r.uses||[],function(h){n.isPlugin(h)&&n.register(h);var l=n.dependencyParse(h),f=n.resolve(h);return f&&!n.versionSatisfies(f.version,l.range)?(i.warn("Plugin.dependencies:",n.toString(f),"does not satisfy",n.toString(l),"used by",n.toString(c)+"."),f._warned=!0,r._warned=!0):f||(i.warn("Plugin.dependencies:",n.toString(h),"used by",n.toString(c),"could not be resolved."),r._warned=!0),l.name});for(var u=0;u<a[o].length;u+=1)n.dependencies(a[o][u],a);return a}},n.dependencyParse=function(r){if(i.isString(r)){var a=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return a.test(r)||i.warn("Plugin.dependencyParse:",r,"is not a valid dependency string."),{name:r.split("@")[0],range:r.split("@")[1]||"*"}}return{name:r.name,range:r.range||r.version}},n.versionParse=function(r){var a=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;a.test(r)||i.warn("Plugin.versionParse:",r,"is not a valid version or range.");var c=a.exec(r),o=Number(c[4]),u=Number(c[5]),h=Number(c[6]);return{isRange:!!(c[1]||c[2]),version:c[3],range:r,operator:c[1]||c[2]||"",major:o,minor:u,patch:h,parts:[o,u,h],prerelease:c[7],number:o*1e8+u*1e4+h}},n.versionSatisfies=function(r,a){a=a||"*";var c=n.versionParse(a),o=n.versionParse(r);if(c.isRange){if(c.operator==="*"||r==="*")return!0;if(c.operator===">")return o.number>c.number;if(c.operator===">=")return o.number>=c.number;if(c.operator==="~")return o.major===c.major&&o.minor===c.minor&&o.patch>=c.patch;if(c.operator==="^")return c.major>0?o.major===c.major&&o.number>=c.number:c.minor>0?o.minor===c.minor&&o.patch>=c.patch:o.patch===c.patch}return r===a||r==="*"}})()}),(function(s,e){var t={};s.exports=t,(function(){t.create=function(n){return{vertex:n,normalImpulse:0,tangentImpulse:0}}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(7),r=t(18),a=t(13),c=t(19),o=t(5),u=t(6),h=t(10),l=t(0),f=t(4);(function(){n._deltaMax=1e3/60,n.create=function(d){d=d||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},v=l.extend(p,d);return v.world=d.world||u.create({label:"World"}),v.pairs=d.pairs||c.create(),v.detector=d.detector||a.create(),v.detector.pairs=v.pairs,v.grid={buckets:[]},v.world.gravity=v.gravity,v.broadphase=v.grid,v.metrics={},v},n.update=function(d,p){var v=l.now(),g=d.world,m=d.detector,_=d.pairs,x=d.timing,y=x.timestamp,S;p>n._deltaMax&&l.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",n._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:l._baseDelta,p*=x.timeScale,x.timestamp+=p,x.lastDelta=p;var M={timestamp:x.timestamp,delta:p};o.trigger(d,"beforeUpdate",M);var b=u.allBodies(g),w=u.allConstraints(g);for(g.isModified&&(a.setBodies(m,b),u.setModified(g,!1,!1,!0)),d.enableSleeping&&i.update(b,p),n._bodiesApplyGravity(b,d.gravity),p>0&&n._bodiesUpdate(b,p),o.trigger(d,"beforeSolve",M),h.preSolveAll(b),S=0;S<d.constraintIterations;S++)h.solveAll(w,p);h.postSolveAll(b);var E=a.collisions(m);c.update(_,E,y),d.enableSleeping&&i.afterCollisions(_.list),_.collisionStart.length>0&&o.trigger(d,"collisionStart",{pairs:_.collisionStart,timestamp:x.timestamp,delta:p});var T=l.clamp(20/d.positionIterations,0,1);for(r.preSolvePosition(_.list),S=0;S<d.positionIterations;S++)r.solvePosition(_.list,p,T);for(r.postSolvePosition(b),h.preSolveAll(b),S=0;S<d.constraintIterations;S++)h.solveAll(w,p);for(h.postSolveAll(b),r.preSolveVelocity(_.list),S=0;S<d.velocityIterations;S++)r.solveVelocity(_.list,p);return n._bodiesUpdateVelocities(b),_.collisionActive.length>0&&o.trigger(d,"collisionActive",{pairs:_.collisionActive,timestamp:x.timestamp,delta:p}),_.collisionEnd.length>0&&o.trigger(d,"collisionEnd",{pairs:_.collisionEnd,timestamp:x.timestamp,delta:p}),n._bodiesClearForces(b),o.trigger(d,"afterUpdate",M),d.timing.lastElapsed=l.now()-v,d},n.merge=function(d,p){if(l.extend(d,p),p.world){d.world=p.world,n.clear(d);for(var v=u.allBodies(d.world),g=0;g<v.length;g++){var m=v[g];i.set(m,!1),m.id=l.nextId()}}},n.clear=function(d){c.clear(d.pairs),a.clear(d.detector)},n._bodiesClearForces=function(d){for(var p=d.length,v=0;v<p;v++){var g=d[v];g.force.x=0,g.force.y=0,g.torque=0}},n._bodiesApplyGravity=function(d,p){var v=typeof p.scale<"u"?p.scale:.001,g=d.length;if(!(p.x===0&&p.y===0||v===0))for(var m=0;m<g;m++){var _=d[m];_.isStatic||_.isSleeping||(_.force.y+=_.mass*p.y*v,_.force.x+=_.mass*p.x*v)}},n._bodiesUpdate=function(d,p){for(var v=d.length,g=0;g<v;g++){var m=d[g];m.isStatic||m.isSleeping||f.update(m,p)}},n._bodiesUpdateVelocities=function(d){for(var p=d.length,v=0;v<p;v++)f.updateVelocities(d[v])}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(3),r=t(0),a=t(1);(function(){n._restingThresh=2,n._restingThreshTangent=Math.sqrt(6),n._positionDampen=.9,n._positionWarming=.8,n._frictionNormalMultiplier=5,n._frictionMaxStatic=Number.MAX_VALUE,n.preSolvePosition=function(c){var o,u,h,l=c.length;for(o=0;o<l;o++)u=c[o],u.isActive&&(h=u.contactCount,u.collision.parentA.totalContacts+=h,u.collision.parentB.totalContacts+=h)},n.solvePosition=function(c,o,u){var h,l,f,d,p,v,g,m,_=n._positionDampen*(u||1),x=r.clamp(o/r._baseDelta,0,1),y=c.length;for(h=0;h<y;h++)l=c[h],!(!l.isActive||l.isSensor)&&(f=l.collision,d=f.parentA,p=f.parentB,v=f.normal,l.separation=f.depth+v.x*(p.positionImpulse.x-d.positionImpulse.x)+v.y*(p.positionImpulse.y-d.positionImpulse.y));for(h=0;h<y;h++)l=c[h],!(!l.isActive||l.isSensor)&&(f=l.collision,d=f.parentA,p=f.parentB,v=f.normal,m=l.separation-l.slop*x,(d.isStatic||p.isStatic)&&(m*=2),d.isStatic||d.isSleeping||(g=_/d.totalContacts,d.positionImpulse.x+=v.x*m*g,d.positionImpulse.y+=v.y*m*g),p.isStatic||p.isSleeping||(g=_/p.totalContacts,p.positionImpulse.x-=v.x*m*g,p.positionImpulse.y-=v.y*m*g))},n.postSolvePosition=function(c){for(var o=n._positionWarming,u=c.length,h=i.translate,l=a.update,f=0;f<u;f++){var d=c[f],p=d.positionImpulse,v=p.x,g=p.y,m=d.velocity;if(d.totalContacts=0,v!==0||g!==0){for(var _=0;_<d.parts.length;_++){var x=d.parts[_];h(x.vertices,p),l(x.bounds,x.vertices,m),x.position.x+=v,x.position.y+=g}d.positionPrev.x+=v,d.positionPrev.y+=g,v*m.x+g*m.y<0?(p.x=0,p.y=0):(p.x*=o,p.y*=o)}}},n.preSolveVelocity=function(c){var o=c.length,u,h;for(u=0;u<o;u++){var l=c[u];if(!(!l.isActive||l.isSensor)){var f=l.contacts,d=l.contactCount,p=l.collision,v=p.parentA,g=p.parentB,m=p.normal,_=p.tangent;for(h=0;h<d;h++){var x=f[h],y=x.vertex,S=x.normalImpulse,M=x.tangentImpulse;if(S!==0||M!==0){var b=m.x*S+_.x*M,w=m.y*S+_.y*M;v.isStatic||v.isSleeping||(v.positionPrev.x+=b*v.inverseMass,v.positionPrev.y+=w*v.inverseMass,v.anglePrev+=v.inverseInertia*((y.x-v.position.x)*w-(y.y-v.position.y)*b)),g.isStatic||g.isSleeping||(g.positionPrev.x-=b*g.inverseMass,g.positionPrev.y-=w*g.inverseMass,g.anglePrev-=g.inverseInertia*((y.x-g.position.x)*w-(y.y-g.position.y)*b))}}}}},n.solveVelocity=function(c,o){var u=o/r._baseDelta,h=u*u,l=h*u,f=-n._restingThresh*u,d=n._restingThreshTangent,p=n._frictionNormalMultiplier*u,v=n._frictionMaxStatic,g=c.length,m,_,x,y;for(x=0;x<g;x++){var S=c[x];if(!(!S.isActive||S.isSensor)){var M=S.collision,b=M.parentA,w=M.parentB,E=M.normal.x,T=M.normal.y,A=M.tangent.x,L=M.tangent.y,D=S.inverseMass,O=S.friction*S.frictionStatic*p,k=S.contacts,U=S.contactCount,G=1/U,W=b.position.x-b.positionPrev.x,q=b.position.y-b.positionPrev.y,J=b.angle-b.anglePrev,K=w.position.x-w.positionPrev.x,ae=w.position.y-w.positionPrev.y,Ne=w.angle-w.anglePrev;for(y=0;y<U;y++){var X=k[y],fe=X.vertex,ge=fe.x-b.position.x,Re=fe.y-b.position.y,ce=fe.x-w.position.x,Fe=fe.y-w.position.y,et=W-Re*J,Be=q+ge*J,Qe=K-Fe*Ne,ot=ae+ce*Ne,se=et-Qe,ve=Be-ot,de=E*se+T*ve,we=A*se+L*ve,ye=S.separation+de,Ie=Math.min(ye,1);Ie=ye<0?0:Ie;var Le=Ie*O;we<-Le||we>Le?(_=we>0?we:-we,m=S.friction*(we>0?1:-1)*l,m<-_?m=-_:m>_&&(m=_)):(m=we,_=v);var qe=ge*T-Re*E,tt=ce*T-Fe*E,lt=G/(D+b.inverseInertia*qe*qe+w.inverseInertia*tt*tt),H=(1+S.restitution)*de*lt;if(m*=lt,de<f)X.normalImpulse=0;else{var Et=X.normalImpulse;X.normalImpulse+=H,X.normalImpulse>0&&(X.normalImpulse=0),H=X.normalImpulse-Et}if(we<-d||we>d)X.tangentImpulse=0;else{var Ze=X.tangentImpulse;X.tangentImpulse+=m,X.tangentImpulse<-_&&(X.tangentImpulse=-_),X.tangentImpulse>_&&(X.tangentImpulse=_),m=X.tangentImpulse-Ze}var ct=E*H+A*m,me=T*H+L*m;b.isStatic||b.isSleeping||(b.positionPrev.x+=ct*b.inverseMass,b.positionPrev.y+=me*b.inverseMass,b.anglePrev+=(ge*me-Re*ct)*b.inverseInertia),w.isStatic||w.isSleeping||(w.positionPrev.x-=ct*w.inverseMass,w.positionPrev.y-=me*w.inverseMass,w.anglePrev-=(ce*me-Fe*ct)*w.inverseInertia)}}}}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(9),r=t(0);(function(){n.create=function(a){return r.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},a)},n.update=function(a,c,o){var u=i.update,h=i.create,l=i.setActive,f=a.table,d=a.list,p=d.length,v=p,g=a.collisionStart,m=a.collisionEnd,_=a.collisionActive,x=c.length,y=0,S=0,M=0,b,w,E;for(E=0;E<x;E++)b=c[E],w=b.pair,w?(w.isActive&&(_[M++]=w),u(w,b,o)):(w=h(b,o),f[w.id]=w,g[y++]=w,d[v++]=w);for(v=0,p=d.length,E=0;E<p;E++)w=d[E],w.timeUpdated>=o?d[v++]=w:(l(w,!1,o),w.collision.bodyA.sleepCounter>0&&w.collision.bodyB.sleepCounter>0?d[v++]=w:(m[S++]=w,delete f[w.id]));d.length!==v&&(d.length=v),g.length!==y&&(g.length=y),m.length!==S&&(m.length=S),_.length!==M&&(_.length=M)},n.clear=function(a){return a.table={},a.list.length=0,a.collisionStart.length=0,a.collisionActive.length=0,a.collisionEnd.length=0,a}})()}),(function(s,e,t){var n=s.exports=t(21);n.Axes=t(11),n.Bodies=t(12),n.Body=t(4),n.Bounds=t(1),n.Collision=t(8),n.Common=t(0),n.Composite=t(6),n.Composites=t(22),n.Constraint=t(10),n.Contact=t(16),n.Detector=t(13),n.Engine=t(17),n.Events=t(5),n.Grid=t(23),n.Mouse=t(14),n.MouseConstraint=t(24),n.Pair=t(9),n.Pairs=t(19),n.Plugin=t(15),n.Query=t(25),n.Render=t(26),n.Resolver=t(18),n.Runner=t(27),n.SAT=t(28),n.Sleeping=t(7),n.Svg=t(29),n.Vector=t(2),n.Vertices=t(3),n.World=t(30),n.Engine.run=n.Runner.run,n.Common.deprecated(n.Engine,"run","Engine.run \u27A4 use Matter.Runner.run(engine) instead")}),(function(s,e,t){var n={};s.exports=n;var i=t(15),r=t(0);(function(){n.name="matter-js",n.version="0.20.0",n.uses=[],n.used=[],n.use=function(){i.use(n,Array.prototype.slice.call(arguments))},n.before=function(a,c){return a=a.replace(/^Matter./,""),r.chainPathBefore(n,a,c)},n.after=function(a,c){return a=a.replace(/^Matter./,""),r.chainPathAfter(n,a,c)}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(6),r=t(10),a=t(0),c=t(4),o=t(12),u=a.deprecated;(function(){n.stack=function(h,l,f,d,p,v,g){for(var m=i.create({label:"Stack"}),_=h,x=l,y,S=0,M=0;M<d;M++){for(var b=0,w=0;w<f;w++){var E=g(_,x,w,M,y,S);if(E){var T=E.bounds.max.y-E.bounds.min.y,A=E.bounds.max.x-E.bounds.min.x;T>b&&(b=T),c.translate(E,{x:A*.5,y:T*.5}),_=E.bounds.max.x+p,i.addBody(m,E),y=E,S+=1}else _+=p}x+=b+v,_=h}return m},n.chain=function(h,l,f,d,p,v){for(var g=h.bodies,m=1;m<g.length;m++){var _=g[m-1],x=g[m],y=_.bounds.max.y-_.bounds.min.y,S=_.bounds.max.x-_.bounds.min.x,M=x.bounds.max.y-x.bounds.min.y,b=x.bounds.max.x-x.bounds.min.x,w={bodyA:_,pointA:{x:S*l,y:y*f},bodyB:x,pointB:{x:b*d,y:M*p}},E=a.extend(w,v);i.addConstraint(h,r.create(E))}return h.label+=" Chain",h},n.mesh=function(h,l,f,d,p){var v=h.bodies,g,m,_,x,y;for(g=0;g<f;g++){for(m=1;m<l;m++)_=v[m-1+g*l],x=v[m+g*l],i.addConstraint(h,r.create(a.extend({bodyA:_,bodyB:x},p)));if(g>0)for(m=0;m<l;m++)_=v[m+(g-1)*l],x=v[m+g*l],i.addConstraint(h,r.create(a.extend({bodyA:_,bodyB:x},p))),d&&m>0&&(y=v[m-1+(g-1)*l],i.addConstraint(h,r.create(a.extend({bodyA:y,bodyB:x},p)))),d&&m<l-1&&(y=v[m+1+(g-1)*l],i.addConstraint(h,r.create(a.extend({bodyA:y,bodyB:x},p))))}return h.label+=" Mesh",h},n.pyramid=function(h,l,f,d,p,v,g){return n.stack(h,l,f,d,p,v,function(m,_,x,y,S,M){var b=Math.min(d,Math.ceil(f/2)),w=S?S.bounds.max.x-S.bounds.min.x:0;if(!(y>b)){y=b-y;var E=y,T=f-1-y;if(!(x<E||x>T)){M===1&&c.translate(S,{x:(x+(f%2===1?1:-1))*w,y:0});var A=S?x*w:0;return g(h+A+x*p,_,x,y,S,M)}}})},n.newtonsCradle=function(h,l,f,d,p){for(var v=i.create({label:"Newtons Cradle"}),g=0;g<f;g++){var m=1.9,_=o.circle(h+g*(d*m),l+p,d,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),x=r.create({pointA:{x:h+g*(d*m),y:l},bodyB:_});i.addBody(v,_),i.addConstraint(v,x)}return v},u(n,"newtonsCradle","Composites.newtonsCradle \u27A4 moved to newtonsCradle example"),n.car=function(h,l,f,d,p){var v=c.nextGroup(!0),g=20,m=-f*.5+g,_=f*.5-g,x=0,y=i.create({label:"Car"}),S=o.rectangle(h,l,f,d,{collisionFilter:{group:v},chamfer:{radius:d*.5},density:2e-4}),M=o.circle(h+m,l+x,p,{collisionFilter:{group:v},friction:.8}),b=o.circle(h+_,l+x,p,{collisionFilter:{group:v},friction:.8}),w=r.create({bodyB:S,pointB:{x:m,y:x},bodyA:M,stiffness:1,length:0}),E=r.create({bodyB:S,pointB:{x:_,y:x},bodyA:b,stiffness:1,length:0});return i.addBody(y,S),i.addBody(y,M),i.addBody(y,b),i.addConstraint(y,w),i.addConstraint(y,E),y},u(n,"car","Composites.car \u27A4 moved to car example"),n.softBody=function(h,l,f,d,p,v,g,m,_,x){_=a.extend({inertia:1/0},_),x=a.extend({stiffness:.2,render:{type:"line",anchors:!1}},x);var y=n.stack(h,l,f,d,p,v,function(S,M){return o.circle(S,M,m,_)});return n.mesh(y,f,d,g,x),y.label="Soft Body",y},u(n,"softBody","Composites.softBody \u27A4 moved to softBody and cloth examples")})()}),(function(s,e,t){var n={};s.exports=n;var i=t(9),r=t(0),a=r.deprecated;(function(){n.create=function(c){var o={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return r.extend(o,c)},n.update=function(c,o,u,h){var l,f,d,p=u.world,v=c.buckets,g,m,_=!1;for(l=0;l<o.length;l++){var x=o[l];if(!(x.isSleeping&&!h)&&!(p.bounds&&(x.bounds.max.x<p.bounds.min.x||x.bounds.min.x>p.bounds.max.x||x.bounds.max.y<p.bounds.min.y||x.bounds.min.y>p.bounds.max.y))){var y=n._getRegion(c,x);if(!x.region||y.id!==x.region.id||h){(!x.region||h)&&(x.region=y);var S=n._regionUnion(y,x.region);for(f=S.startCol;f<=S.endCol;f++)for(d=S.startRow;d<=S.endRow;d++){m=n._getBucketId(f,d),g=v[m];var M=f>=y.startCol&&f<=y.endCol&&d>=y.startRow&&d<=y.endRow,b=f>=x.region.startCol&&f<=x.region.endCol&&d>=x.region.startRow&&d<=x.region.endRow;!M&&b&&b&&g&&n._bucketRemoveBody(c,g,x),(x.region===y||M&&!b||h)&&(g||(g=n._createBucket(v,m)),n._bucketAddBody(c,g,x))}x.region=y,_=!0}}}_&&(c.pairsList=n._createActivePairsList(c))},a(n,"update","Grid.update \u27A4 replaced by Matter.Detector"),n.clear=function(c){c.buckets={},c.pairs={},c.pairsList=[]},a(n,"clear","Grid.clear \u27A4 replaced by Matter.Detector"),n._regionUnion=function(c,o){var u=Math.min(c.startCol,o.startCol),h=Math.max(c.endCol,o.endCol),l=Math.min(c.startRow,o.startRow),f=Math.max(c.endRow,o.endRow);return n._createRegion(u,h,l,f)},n._getRegion=function(c,o){var u=o.bounds,h=Math.floor(u.min.x/c.bucketWidth),l=Math.floor(u.max.x/c.bucketWidth),f=Math.floor(u.min.y/c.bucketHeight),d=Math.floor(u.max.y/c.bucketHeight);return n._createRegion(h,l,f,d)},n._createRegion=function(c,o,u,h){return{id:c+","+o+","+u+","+h,startCol:c,endCol:o,startRow:u,endRow:h}},n._getBucketId=function(c,o){return"C"+c+"R"+o},n._createBucket=function(c,o){var u=c[o]=[];return u},n._bucketAddBody=function(c,o,u){var h=c.pairs,l=i.id,f=o.length,d;for(d=0;d<f;d++){var p=o[d];if(!(u.id===p.id||u.isStatic&&p.isStatic)){var v=l(u,p),g=h[v];g?g[2]+=1:h[v]=[u,p,1]}}o.push(u)},n._bucketRemoveBody=function(c,o,u){var h=c.pairs,l=i.id,f;o.splice(r.indexOf(o,u),1);var d=o.length;for(f=0;f<d;f++){var p=h[l(u,o[f])];p&&(p[2]-=1)}},n._createActivePairsList=function(c){var o,u=c.pairs,h=r.keys(u),l=h.length,f=[],d;for(d=0;d<l;d++)o=u[h[d]],o[2]>0?f.push(o):delete u[h[d]];return f}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(3),r=t(7),a=t(14),c=t(5),o=t(13),u=t(10),h=t(6),l=t(0),f=t(1);(function(){n.create=function(d,p){var v=(d?d.mouse:null)||(p?p.mouse:null);v||(d&&d.render&&d.render.canvas?v=a.create(d.render.canvas):p&&p.element?v=a.create(p.element):(v=a.create(),l.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var g=u.create({label:"Mouse Constraint",pointA:v.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),m={type:"mouseConstraint",mouse:v,element:null,body:null,constraint:g,collisionFilter:{category:1,mask:4294967295,group:0}},_=l.extend(m,p);return c.on(d,"beforeUpdate",function(){var x=h.allBodies(d.world);n.update(_,x),n._triggerEvents(_)}),_},n.update=function(d,p){var v=d.mouse,g=d.constraint,m=d.body;if(v.button===0){if(g.bodyB)r.set(g.bodyB,!1),g.pointA=v.position;else for(var _=0;_<p.length;_++)if(m=p[_],f.contains(m.bounds,v.position)&&o.canCollide(m.collisionFilter,d.collisionFilter))for(var x=m.parts.length>1?1:0;x<m.parts.length;x++){var y=m.parts[x];if(i.contains(y.vertices,v.position)){g.pointA=v.position,g.bodyB=d.body=m,g.pointB={x:v.position.x-m.position.x,y:v.position.y-m.position.y},g.angleB=m.angle,r.set(m,!1),c.trigger(d,"startdrag",{mouse:v,body:m});break}}}else g.bodyB=d.body=null,g.pointB=null,m&&c.trigger(d,"enddrag",{mouse:v,body:m})},n._triggerEvents=function(d){var p=d.mouse,v=p.sourceEvents;v.mousemove&&c.trigger(d,"mousemove",{mouse:p}),v.mousedown&&c.trigger(d,"mousedown",{mouse:p}),v.mouseup&&c.trigger(d,"mouseup",{mouse:p}),a.clearSourceEvents(p)}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(2),r=t(8),a=t(1),c=t(12),o=t(3);(function(){n.collides=function(u,h){for(var l=[],f=h.length,d=u.bounds,p=r.collides,v=a.overlaps,g=0;g<f;g++){var m=h[g],_=m.parts.length,x=_===1?0:1;if(v(m.bounds,d))for(var y=x;y<_;y++){var S=m.parts[y];if(v(S.bounds,d)){var M=p(S,u);if(M){l.push(M);break}}}}return l},n.ray=function(u,h,l,f){f=f||1e-100;for(var d=i.angle(h,l),p=i.magnitude(i.sub(h,l)),v=(l.x+h.x)*.5,g=(l.y+h.y)*.5,m=c.rectangle(v,g,p,f,{angle:d}),_=n.collides(m,u),x=0;x<_.length;x+=1){var y=_[x];y.body=y.bodyB=y.bodyA}return _},n.region=function(u,h,l){for(var f=[],d=0;d<u.length;d++){var p=u[d],v=a.overlaps(p.bounds,h);(v&&!l||!v&&l)&&f.push(p)}return f},n.point=function(u,h){for(var l=[],f=0;f<u.length;f++){var d=u[f];if(a.contains(d.bounds,h))for(var p=d.parts.length===1?0:1;p<d.parts.length;p++){var v=d.parts[p];if(a.contains(v.bounds,h)&&o.contains(v.vertices,h)){l.push(d);break}}}return l}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(4),r=t(0),a=t(6),c=t(1),o=t(5),u=t(2),h=t(14);(function(){var l,f;typeof window<"u"&&(l=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(x){window.setTimeout(function(){x(r.now())},1e3/60)},f=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),n._goodFps=30,n._goodDelta=1e3/60,n.create=function(x){var y={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!x.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},S=r.extend(y,x);return S.canvas&&(S.canvas.width=S.options.width||S.canvas.width,S.canvas.height=S.options.height||S.canvas.height),S.mouse=x.mouse,S.engine=x.engine,S.canvas=S.canvas||v(S.options.width,S.options.height),S.context=S.canvas.getContext("2d"),S.textures={},S.bounds=S.bounds||{min:{x:0,y:0},max:{x:S.canvas.width,y:S.canvas.height}},S.controller=n,S.options.showBroadphase=!1,S.options.pixelRatio!==1&&n.setPixelRatio(S,S.options.pixelRatio),r.isElement(S.element)&&S.element.appendChild(S.canvas),S},n.run=function(x){(function y(S){x.frameRequestId=l(y),d(x,S),n.world(x,S),x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0),(x.options.showStats||x.options.showDebug)&&n.stats(x,x.context,S),(x.options.showPerformance||x.options.showDebug)&&n.performance(x,x.context,S),x.context.setTransform(1,0,0,1,0,0)})()},n.stop=function(x){f(x.frameRequestId)},n.setPixelRatio=function(x,y){var S=x.options,M=x.canvas;y==="auto"&&(y=g(M)),S.pixelRatio=y,M.setAttribute("data-pixel-ratio",y),M.width=S.width*y,M.height=S.height*y,M.style.width=S.width+"px",M.style.height=S.height+"px"},n.setSize=function(x,y,S){x.options.width=y,x.options.height=S,x.bounds.max.x=x.bounds.min.x+y,x.bounds.max.y=x.bounds.min.y+S,x.options.pixelRatio!==1?n.setPixelRatio(x,x.options.pixelRatio):(x.canvas.width=y,x.canvas.height=S)},n.lookAt=function(x,y,S,M){M=typeof M<"u"?M:!0,y=r.isArray(y)?y:[y],S=S||{x:0,y:0};for(var b={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},w=0;w<y.length;w+=1){var E=y[w],T=E.bounds?E.bounds.min:E.min||E.position||E,A=E.bounds?E.bounds.max:E.max||E.position||E;T&&A&&(T.x<b.min.x&&(b.min.x=T.x),A.x>b.max.x&&(b.max.x=A.x),T.y<b.min.y&&(b.min.y=T.y),A.y>b.max.y&&(b.max.y=A.y))}var L=b.max.x-b.min.x+2*S.x,D=b.max.y-b.min.y+2*S.y,O=x.canvas.height,k=x.canvas.width,U=k/O,G=L/D,W=1,q=1;G>U?q=G/U:W=U/G,x.options.hasBounds=!0,x.bounds.min.x=b.min.x,x.bounds.max.x=b.min.x+L*W,x.bounds.min.y=b.min.y,x.bounds.max.y=b.min.y+D*q,M&&(x.bounds.min.x+=L*.5-L*W*.5,x.bounds.max.x+=L*.5-L*W*.5,x.bounds.min.y+=D*.5-D*q*.5,x.bounds.max.y+=D*.5-D*q*.5),x.bounds.min.x-=S.x,x.bounds.max.x-=S.x,x.bounds.min.y-=S.y,x.bounds.max.y-=S.y,x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.canvas.width,y:(x.bounds.max.y-x.bounds.min.y)/x.canvas.height}),h.setOffset(x.mouse,x.bounds.min))},n.startViewTransform=function(x){var y=x.bounds.max.x-x.bounds.min.x,S=x.bounds.max.y-x.bounds.min.y,M=y/x.options.width,b=S/x.options.height;x.context.setTransform(x.options.pixelRatio/M,0,0,x.options.pixelRatio/b,0,0),x.context.translate(-x.bounds.min.x,-x.bounds.min.y)},n.endViewTransform=function(x){x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0)},n.world=function(x,y){var S=r.now(),M=x.engine,b=M.world,w=x.canvas,E=x.context,T=x.options,A=x.timing,L=a.allBodies(b),D=a.allConstraints(b),O=T.wireframes?T.wireframeBackground:T.background,k=[],U=[],G,W={timestamp:M.timing.timestamp};if(o.trigger(x,"beforeRender",W),x.currentBackground!==O&&_(x,O),E.globalCompositeOperation="source-in",E.fillStyle="transparent",E.fillRect(0,0,w.width,w.height),E.globalCompositeOperation="source-over",T.hasBounds){for(G=0;G<L.length;G++){var q=L[G];c.overlaps(q.bounds,x.bounds)&&k.push(q)}for(G=0;G<D.length;G++){var J=D[G],K=J.bodyA,ae=J.bodyB,Ne=J.pointA,X=J.pointB;K&&(Ne=u.add(K.position,J.pointA)),ae&&(X=u.add(ae.position,J.pointB)),!(!Ne||!X)&&(c.contains(x.bounds,Ne)||c.contains(x.bounds,X))&&U.push(J)}n.startViewTransform(x),x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.options.width,y:(x.bounds.max.y-x.bounds.min.y)/x.options.height}),h.setOffset(x.mouse,x.bounds.min))}else U=D,k=L,x.options.pixelRatio!==1&&x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0);!T.wireframes||M.enableSleeping&&T.showSleeping?n.bodies(x,k,E):(T.showConvexHulls&&n.bodyConvexHulls(x,k,E),n.bodyWireframes(x,k,E)),T.showBounds&&n.bodyBounds(x,k,E),(T.showAxes||T.showAngleIndicator)&&n.bodyAxes(x,k,E),T.showPositions&&n.bodyPositions(x,k,E),T.showVelocity&&n.bodyVelocity(x,k,E),T.showIds&&n.bodyIds(x,k,E),T.showSeparations&&n.separations(x,M.pairs.list,E),T.showCollisions&&n.collisions(x,M.pairs.list,E),T.showVertexNumbers&&n.vertexNumbers(x,k,E),T.showMousePosition&&n.mousePosition(x,x.mouse,E),n.constraints(U,E),T.hasBounds&&n.endViewTransform(x),o.trigger(x,"afterRender",W),A.lastElapsed=r.now()-S},n.stats=function(x,y,S){for(var M=x.engine,b=M.world,w=a.allBodies(b),E=0,T=55,A=44,L=0,D=0,O=0;O<w.length;O+=1)E+=w[O].parts.length;var k={Part:E,Body:w.length,Cons:a.allConstraints(b).length,Comp:a.allComposites(b).length,Pair:M.pairs.list.length};y.fillStyle="#0e0f19",y.fillRect(L,D,T*5.5,A),y.font="12px Arial",y.textBaseline="top",y.textAlign="right";for(var U in k){var G=k[U];y.fillStyle="#aaa",y.fillText(U,L+T,D+8),y.fillStyle="#eee",y.fillText(G,L+T,D+26),L+=T}},n.performance=function(x,y){var S=x.engine,M=x.timing,b=M.deltaHistory,w=M.elapsedHistory,E=M.timestampElapsedHistory,T=M.engineDeltaHistory,A=M.engineUpdatesHistory,L=M.engineElapsedHistory,D=S.timing.lastUpdatesPerFrame,O=S.timing.lastDelta,k=p(b),U=p(w),G=p(T),W=p(A),q=p(L),J=p(E),K=J/k||0,ae=Math.round(k/O),Ne=1e3/k||0,X=4,fe=12,ge=60,Re=34,ce=10,Fe=69;y.fillStyle="#0e0f19",y.fillRect(0,50,fe*5+ge*6+22,Re),n.status(y,ce,Fe,ge,X,b.length,Math.round(Ne)+" fps",Ne/n._goodFps,function(et){return b[et]/k-1}),n.status(y,ce+fe+ge,Fe,ge,X,T.length,O.toFixed(2)+" dt",n._goodDelta/O,function(et){return T[et]/G-1}),n.status(y,ce+(fe+ge)*2,Fe,ge,X,A.length,D+" upf",Math.pow(r.clamp(W/ae||1,0,1),4),function(et){return A[et]/W-1}),n.status(y,ce+(fe+ge)*3,Fe,ge,X,L.length,q.toFixed(2)+" ut",1-D*q/n._goodFps,function(et){return L[et]/q-1}),n.status(y,ce+(fe+ge)*4,Fe,ge,X,w.length,U.toFixed(2)+" rt",1-U/n._goodFps,function(et){return w[et]/U-1}),n.status(y,ce+(fe+ge)*5,Fe,ge,X,E.length,K.toFixed(2)+" x",K*K*K,function(et){return(E[et]/b[et]/K||0)-1})},n.status=function(x,y,S,M,b,w,E,T,A){x.strokeStyle="#888",x.fillStyle="#444",x.lineWidth=1,x.fillRect(y,S+7,M,1),x.beginPath(),x.moveTo(y,S+7-b*r.clamp(.4*A(0),-2,2));for(var L=0;L<M;L+=1)x.lineTo(y+L,S+7-(L<w?b*r.clamp(.4*A(L),-2,2):0));x.stroke(),x.fillStyle="hsl("+r.clamp(25+95*T,0,120)+",100%,60%)",x.fillRect(y,S-7,4,4),x.font="12px Arial",x.textBaseline="middle",x.textAlign="right",x.fillStyle="#eee",x.fillText(E,y+M,S-5)},n.constraints=function(x,y){for(var S=y,M=0;M<x.length;M++){var b=x[M];if(!(!b.render.visible||!b.pointA||!b.pointB)){var w=b.bodyA,E=b.bodyB,T,A;if(w?T=u.add(w.position,b.pointA):T=b.pointA,b.render.type==="pin")S.beginPath(),S.arc(T.x,T.y,3,0,2*Math.PI),S.closePath();else{if(E?A=u.add(E.position,b.pointB):A=b.pointB,S.beginPath(),S.moveTo(T.x,T.y),b.render.type==="spring")for(var L=u.sub(A,T),D=u.perp(u.normalise(L)),O=Math.ceil(r.clamp(b.length/5,12,20)),k,U=1;U<O;U+=1)k=U%2===0?1:-1,S.lineTo(T.x+L.x*(U/O)+D.x*k*4,T.y+L.y*(U/O)+D.y*k*4);S.lineTo(A.x,A.y)}b.render.lineWidth&&(S.lineWidth=b.render.lineWidth,S.strokeStyle=b.render.strokeStyle,S.stroke()),b.render.anchors&&(S.fillStyle=b.render.strokeStyle,S.beginPath(),S.arc(T.x,T.y,3,0,2*Math.PI),S.arc(A.x,A.y,3,0,2*Math.PI),S.closePath(),S.fill())}}},n.bodies=function(x,y,S){var M=S,b=x.engine,w=x.options,E=w.showInternalEdges||!w.wireframes,T,A,L,D;for(L=0;L<y.length;L++)if(T=y[L],!!T.render.visible){for(D=T.parts.length>1?1:0;D<T.parts.length;D++)if(A=T.parts[D],!!A.render.visible){if(w.showSleeping&&T.isSleeping?M.globalAlpha=.5*A.render.opacity:A.render.opacity!==1&&(M.globalAlpha=A.render.opacity),A.render.sprite&&A.render.sprite.texture&&!w.wireframes){var O=A.render.sprite,k=m(x,O.texture);M.translate(A.position.x,A.position.y),M.rotate(A.angle),M.drawImage(k,k.width*-O.xOffset*O.xScale,k.height*-O.yOffset*O.yScale,k.width*O.xScale,k.height*O.yScale),M.rotate(-A.angle),M.translate(-A.position.x,-A.position.y)}else{if(A.circleRadius)M.beginPath(),M.arc(A.position.x,A.position.y,A.circleRadius,0,2*Math.PI);else{M.beginPath(),M.moveTo(A.vertices[0].x,A.vertices[0].y);for(var U=1;U<A.vertices.length;U++)!A.vertices[U-1].isInternal||E?M.lineTo(A.vertices[U].x,A.vertices[U].y):M.moveTo(A.vertices[U].x,A.vertices[U].y),A.vertices[U].isInternal&&!E&&M.moveTo(A.vertices[(U+1)%A.vertices.length].x,A.vertices[(U+1)%A.vertices.length].y);M.lineTo(A.vertices[0].x,A.vertices[0].y),M.closePath()}w.wireframes?(M.lineWidth=1,M.strokeStyle=x.options.wireframeStrokeStyle,M.stroke()):(M.fillStyle=A.render.fillStyle,A.render.lineWidth&&(M.lineWidth=A.render.lineWidth,M.strokeStyle=A.render.strokeStyle,M.stroke()),M.fill())}M.globalAlpha=1}}},n.bodyWireframes=function(x,y,S){var M=S,b=x.options.showInternalEdges,w,E,T,A,L;for(M.beginPath(),T=0;T<y.length;T++)if(w=y[T],!!w.render.visible)for(L=w.parts.length>1?1:0;L<w.parts.length;L++){for(E=w.parts[L],M.moveTo(E.vertices[0].x,E.vertices[0].y),A=1;A<E.vertices.length;A++)!E.vertices[A-1].isInternal||b?M.lineTo(E.vertices[A].x,E.vertices[A].y):M.moveTo(E.vertices[A].x,E.vertices[A].y),E.vertices[A].isInternal&&!b&&M.moveTo(E.vertices[(A+1)%E.vertices.length].x,E.vertices[(A+1)%E.vertices.length].y);M.lineTo(E.vertices[0].x,E.vertices[0].y)}M.lineWidth=1,M.strokeStyle=x.options.wireframeStrokeStyle,M.stroke()},n.bodyConvexHulls=function(x,y,S){var M=S,b,w,E,T,A;for(M.beginPath(),E=0;E<y.length;E++)if(b=y[E],!(!b.render.visible||b.parts.length===1)){for(M.moveTo(b.vertices[0].x,b.vertices[0].y),T=1;T<b.vertices.length;T++)M.lineTo(b.vertices[T].x,b.vertices[T].y);M.lineTo(b.vertices[0].x,b.vertices[0].y)}M.lineWidth=1,M.strokeStyle="rgba(255,255,255,0.2)",M.stroke()},n.vertexNumbers=function(x,y,S){var M=S,b,w,E;for(b=0;b<y.length;b++){var T=y[b].parts;for(E=T.length>1?1:0;E<T.length;E++){var A=T[E];for(w=0;w<A.vertices.length;w++)M.fillStyle="rgba(255,255,255,0.2)",M.fillText(b+"_"+w,A.position.x+(A.vertices[w].x-A.position.x)*.8,A.position.y+(A.vertices[w].y-A.position.y)*.8)}}},n.mousePosition=function(x,y,S){var M=S;M.fillStyle="rgba(255,255,255,0.8)",M.fillText(y.position.x+"  "+y.position.y,y.position.x+5,y.position.y-5)},n.bodyBounds=function(x,y,S){var M=S,b=x.engine,w=x.options;M.beginPath();for(var E=0;E<y.length;E++){var T=y[E];if(T.render.visible)for(var A=y[E].parts,L=A.length>1?1:0;L<A.length;L++){var D=A[L];M.rect(D.bounds.min.x,D.bounds.min.y,D.bounds.max.x-D.bounds.min.x,D.bounds.max.y-D.bounds.min.y)}}w.wireframes?M.strokeStyle="rgba(255,255,255,0.08)":M.strokeStyle="rgba(0,0,0,0.1)",M.lineWidth=1,M.stroke()},n.bodyAxes=function(x,y,S){var M=S,b=x.engine,w=x.options,E,T,A,L;for(M.beginPath(),T=0;T<y.length;T++){var D=y[T],O=D.parts;if(D.render.visible)if(w.showAxes)for(A=O.length>1?1:0;A<O.length;A++)for(E=O[A],L=0;L<E.axes.length;L++){var k=E.axes[L];M.moveTo(E.position.x,E.position.y),M.lineTo(E.position.x+k.x*20,E.position.y+k.y*20)}else for(A=O.length>1?1:0;A<O.length;A++)for(E=O[A],L=0;L<E.axes.length;L++)M.moveTo(E.position.x,E.position.y),M.lineTo((E.vertices[0].x+E.vertices[E.vertices.length-1].x)/2,(E.vertices[0].y+E.vertices[E.vertices.length-1].y)/2)}w.wireframes?(M.strokeStyle="indianred",M.lineWidth=1):(M.strokeStyle="rgba(255, 255, 255, 0.4)",M.globalCompositeOperation="overlay",M.lineWidth=2),M.stroke(),M.globalCompositeOperation="source-over"},n.bodyPositions=function(x,y,S){var M=S,b=x.engine,w=x.options,E,T,A,L;for(M.beginPath(),A=0;A<y.length;A++)if(E=y[A],!!E.render.visible)for(L=0;L<E.parts.length;L++)T=E.parts[L],M.arc(T.position.x,T.position.y,3,0,2*Math.PI,!1),M.closePath();for(w.wireframes?M.fillStyle="indianred":M.fillStyle="rgba(0,0,0,0.5)",M.fill(),M.beginPath(),A=0;A<y.length;A++)E=y[A],E.render.visible&&(M.arc(E.positionPrev.x,E.positionPrev.y,2,0,2*Math.PI,!1),M.closePath());M.fillStyle="rgba(255,165,0,0.8)",M.fill()},n.bodyVelocity=function(x,y,S){var M=S;M.beginPath();for(var b=0;b<y.length;b++){var w=y[b];if(w.render.visible){var E=i.getVelocity(w);M.moveTo(w.position.x,w.position.y),M.lineTo(w.position.x+E.x,w.position.y+E.y)}}M.lineWidth=3,M.strokeStyle="cornflowerblue",M.stroke()},n.bodyIds=function(x,y,S){var M=S,b,w;for(b=0;b<y.length;b++)if(y[b].render.visible){var E=y[b].parts;for(w=E.length>1?1:0;w<E.length;w++){var T=E[w];M.font="12px Arial",M.fillStyle="rgba(255,255,255,0.5)",M.fillText(T.id,T.position.x+10,T.position.y-10)}}},n.collisions=function(x,y,S){var M=S,b=x.options,w,E,T,A,L,D,O;for(M.beginPath(),D=0;D<y.length;D++)if(w=y[D],!!w.isActive)for(E=w.collision,O=0;O<w.contactCount;O++){var k=w.contacts[O],U=k.vertex;M.rect(U.x-1.5,U.y-1.5,3.5,3.5)}for(b.wireframes?M.fillStyle="rgba(255,255,255,0.7)":M.fillStyle="orange",M.fill(),M.beginPath(),D=0;D<y.length;D++)if(w=y[D],!!w.isActive&&(E=w.collision,w.contactCount>0)){var G=w.contacts[0].vertex.x,W=w.contacts[0].vertex.y;w.contactCount===2&&(G=(w.contacts[0].vertex.x+w.contacts[1].vertex.x)/2,W=(w.contacts[0].vertex.y+w.contacts[1].vertex.y)/2),E.bodyB===E.supports[0].body||E.bodyA.isStatic===!0?M.moveTo(G-E.normal.x*8,W-E.normal.y*8):M.moveTo(G+E.normal.x*8,W+E.normal.y*8),M.lineTo(G,W)}b.wireframes?M.strokeStyle="rgba(255,165,0,0.7)":M.strokeStyle="orange",M.lineWidth=1,M.stroke()},n.separations=function(x,y,S){var M=S,b=x.options,w,E,T,A,L,D,O;for(M.beginPath(),D=0;D<y.length;D++)if(w=y[D],!!w.isActive){E=w.collision,A=E.bodyA,L=E.bodyB;var k=1;!L.isStatic&&!A.isStatic&&(k=.5),L.isStatic&&(k=0),M.moveTo(L.position.x,L.position.y),M.lineTo(L.position.x-E.penetration.x*k,L.position.y-E.penetration.y*k),k=1,!L.isStatic&&!A.isStatic&&(k=.5),A.isStatic&&(k=0),M.moveTo(A.position.x,A.position.y),M.lineTo(A.position.x+E.penetration.x*k,A.position.y+E.penetration.y*k)}b.wireframes?M.strokeStyle="rgba(255,165,0,0.5)":M.strokeStyle="orange",M.stroke()},n.inspector=function(x,y){var S=x.engine,M=x.selected,b=x.render,w=b.options,E;if(w.hasBounds){var T=b.bounds.max.x-b.bounds.min.x,A=b.bounds.max.y-b.bounds.min.y,L=T/b.options.width,D=A/b.options.height;y.scale(1/L,1/D),y.translate(-b.bounds.min.x,-b.bounds.min.y)}for(var O=0;O<M.length;O++){var k=M[O].data;switch(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.9)",y.setLineDash([1,2]),k.type){case"body":E=k.bounds,y.beginPath(),y.rect(Math.floor(E.min.x-3),Math.floor(E.min.y-3),Math.floor(E.max.x-E.min.x+6),Math.floor(E.max.y-E.min.y+6)),y.closePath(),y.stroke();break;case"constraint":var U=k.pointA;k.bodyA&&(U=k.pointB),y.beginPath(),y.arc(U.x,U.y,10,0,2*Math.PI),y.closePath(),y.stroke();break}y.setLineDash([]),y.translate(-.5,-.5)}x.selectStart!==null&&(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.6)",y.fillStyle="rgba(255,165,0,0.1)",E=x.selectBounds,y.beginPath(),y.rect(Math.floor(E.min.x),Math.floor(E.min.y),Math.floor(E.max.x-E.min.x),Math.floor(E.max.y-E.min.y)),y.closePath(),y.stroke(),y.fill(),y.translate(-.5,-.5)),w.hasBounds&&y.setTransform(1,0,0,1,0,0)};var d=function(x,y){var S=x.engine,M=x.timing,b=M.historySize,w=S.timing.timestamp;M.delta=y-M.lastTime||n._goodDelta,M.lastTime=y,M.timestampElapsed=w-M.lastTimestamp||0,M.lastTimestamp=w,M.deltaHistory.unshift(M.delta),M.deltaHistory.length=Math.min(M.deltaHistory.length,b),M.engineDeltaHistory.unshift(S.timing.lastDelta),M.engineDeltaHistory.length=Math.min(M.engineDeltaHistory.length,b),M.timestampElapsedHistory.unshift(M.timestampElapsed),M.timestampElapsedHistory.length=Math.min(M.timestampElapsedHistory.length,b),M.engineUpdatesHistory.unshift(S.timing.lastUpdatesPerFrame),M.engineUpdatesHistory.length=Math.min(M.engineUpdatesHistory.length,b),M.engineElapsedHistory.unshift(S.timing.lastElapsed),M.engineElapsedHistory.length=Math.min(M.engineElapsedHistory.length,b),M.elapsedHistory.unshift(M.lastElapsed),M.elapsedHistory.length=Math.min(M.elapsedHistory.length,b)},p=function(x){for(var y=0,S=0;S<x.length;S+=1)y+=x[S];return y/x.length||0},v=function(x,y){var S=document.createElement("canvas");return S.width=x,S.height=y,S.oncontextmenu=function(){return!1},S.onselectstart=function(){return!1},S},g=function(x){var y=x.getContext("2d"),S=window.devicePixelRatio||1,M=y.webkitBackingStorePixelRatio||y.mozBackingStorePixelRatio||y.msBackingStorePixelRatio||y.oBackingStorePixelRatio||y.backingStorePixelRatio||1;return S/M},m=function(x,y){var S=x.textures[y];return S||(S=x.textures[y]=new Image,S.src=y,S)},_=function(x,y){var S=y;/(jpg|gif|png)$/.test(y)&&(S="url("+y+")"),x.canvas.style.background=S,x.canvas.style.backgroundSize="contain",x.currentBackground=y}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(5),r=t(17),a=t(0);(function(){n._maxFrameDelta=1e3/15,n._frameDeltaFallback=1e3/60,n._timeBufferMargin=1.5,n._elapsedNextEstimate=1,n._smoothingLowerBound=.1,n._smoothingUpperBound=.9,n.create=function(o){var u={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},h=a.extend(u,o);return h.fps=0,h},n.run=function(o,u){return o.timeBuffer=n._frameDeltaFallback,(function h(l){o.frameRequestId=n._onNextFrame(o,h),l&&o.enabled&&n.tick(o,u,l)})(),o},n.tick=function(o,u,h){var l=a.now(),f=o.delta,d=0,p=h-o.timeLastTick;if((!p||!o.timeLastTick||p>Math.max(n._maxFrameDelta,o.maxFrameTime))&&(p=o.frameDelta||n._frameDeltaFallback),o.frameDeltaSmoothing){o.frameDeltaHistory.push(p),o.frameDeltaHistory=o.frameDeltaHistory.slice(-o.frameDeltaHistorySize);var v=o.frameDeltaHistory.slice(0).sort(),g=o.frameDeltaHistory.slice(v.length*n._smoothingLowerBound,v.length*n._smoothingUpperBound),m=c(g);p=m||p}o.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),o.frameDelta=p,o.timeLastTick=h,o.timeBuffer+=o.frameDelta,o.timeBuffer=a.clamp(o.timeBuffer,0,o.frameDelta+f*n._timeBufferMargin),o.lastUpdatesDeferred=0;var _=o.maxUpdates||Math.ceil(o.maxFrameTime/f),x={timestamp:u.timing.timestamp};i.trigger(o,"beforeTick",x),i.trigger(o,"tick",x);for(var y=a.now();f>0&&o.timeBuffer>=f*n._timeBufferMargin;){i.trigger(o,"beforeUpdate",x),r.update(u,f),i.trigger(o,"afterUpdate",x),o.timeBuffer-=f,d+=1;var S=a.now()-l,M=a.now()-y,b=S+n._elapsedNextEstimate*M/d;if(d>=_||b>o.maxFrameTime){o.lastUpdatesDeferred=Math.round(Math.max(0,o.timeBuffer/f-n._timeBufferMargin));break}}u.timing.lastUpdatesPerFrame=d,i.trigger(o,"afterTick",x),o.frameDeltaHistory.length>=100&&(o.lastUpdatesDeferred&&Math.round(o.frameDelta/f)>_?a.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):o.lastUpdatesDeferred&&a.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof o.isFixed<"u"&&a.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(o.deltaMin||o.deltaMax)&&a.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),o.fps!==0&&a.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},n.stop=function(o){n._cancelNextFrame(o)},n._onNextFrame=function(o,u){if(typeof window<"u"&&window.requestAnimationFrame)o.frameRequestId=window.requestAnimationFrame(u);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return o.frameRequestId},n._cancelNextFrame=function(o){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(o.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var c=function(o){for(var u=0,h=o.length,l=0;l<h;l+=1)u+=o[l];return u/h||0}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(8),r=t(0),a=r.deprecated;(function(){n.collides=function(c,o){return i.collides(c,o)},a(n,"collides","SAT.collides \u27A4 replaced by Collision.collides")})()}),(function(s,e,t){var n={};s.exports=n;var i=t(1),r=t(0);(function(){n.pathToVertices=function(a,c){typeof window<"u"&&!("SVGPathSeg"in window)&&r.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var o,u,h,l,f,d,p,v,g,m,_=[],x,y,S=0,M=0,b=0;c=c||15;var w=function(T,A,L){var D=L%2===1&&L>1;if(!g||T!=g.x||A!=g.y){g&&D?(x=g.x,y=g.y):(x=0,y=0);var O={x:x+T,y:y+A};(D||!g)&&(g=O),_.push(O),M=x+T,b=y+A}},E=function(T){var A=T.pathSegTypeAsLetter.toUpperCase();if(A!=="Z"){switch(A){case"M":case"L":case"T":case"C":case"S":case"Q":M=T.x,b=T.y;break;case"H":M=T.x;break;case"V":b=T.y;break}w(M,b,T.pathSegType)}};for(n._svgPathToAbsolute(a),h=a.getTotalLength(),d=[],o=0;o<a.pathSegList.numberOfItems;o+=1)d.push(a.pathSegList.getItem(o));for(p=d.concat();S<h;){if(m=a.getPathSegAtLength(S),f=d[m],f!=v){for(;p.length&&p[0]!=f;)E(p.shift());v=f}switch(f.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":l=a.getPointAtLength(S),w(l.x,l.y,0);break}S+=c}for(o=0,u=p.length;o<u;++o)E(p[o]);return _},n._svgPathToAbsolute=function(a){for(var c,o,u,h,l,f,d=a.pathSegList,p=0,v=0,g=d.numberOfItems,m=0;m<g;++m){var _=d.getItem(m),x=_.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(x))"x"in _&&(p=_.x),"y"in _&&(v=_.y);else switch("x1"in _&&(u=p+_.x1),"x2"in _&&(l=p+_.x2),"y1"in _&&(h=v+_.y1),"y2"in _&&(f=v+_.y2),"x"in _&&(p+=_.x),"y"in _&&(v+=_.y),x){case"m":d.replaceItem(a.createSVGPathSegMovetoAbs(p,v),m);break;case"l":d.replaceItem(a.createSVGPathSegLinetoAbs(p,v),m);break;case"h":d.replaceItem(a.createSVGPathSegLinetoHorizontalAbs(p),m);break;case"v":d.replaceItem(a.createSVGPathSegLinetoVerticalAbs(v),m);break;case"c":d.replaceItem(a.createSVGPathSegCurvetoCubicAbs(p,v,u,h,l,f),m);break;case"s":d.replaceItem(a.createSVGPathSegCurvetoCubicSmoothAbs(p,v,l,f),m);break;case"q":d.replaceItem(a.createSVGPathSegCurvetoQuadraticAbs(p,v,u,h),m);break;case"t":d.replaceItem(a.createSVGPathSegCurvetoQuadraticSmoothAbs(p,v),m);break;case"a":d.replaceItem(a.createSVGPathSegArcAbs(p,v,_.r1,_.r2,_.angle,_.largeArcFlag,_.sweepFlag),m);break;case"z":case"Z":p=c,v=o;break}(x=="M"||x=="m")&&(c=p,o=v)}}})()}),(function(s,e,t){var n={};s.exports=n;var i=t(6),r=t(0);(function(){n.create=i.create,n.add=i.add,n.remove=i.remove,n.clear=i.clear,n.addComposite=i.addComposite,n.addBody=i.addBody,n.addConstraint=i.addConstraint})()})])})});var jf=0,vu=1,Yf=2;var ws=1,Jf=2,wr=3,ai=0,sn=1,Wt=2,Es=0,Er=1,Da=2,bu=3,yu=4,Zf=5;var Ts=100,$f=101,Qf=102,ed=103,td=104,nd=200,id=201,sd=202,rd=203,_u=204,Mu=205,ad=206,od=207,ld=208,cd=209,ud=210,hd=211,fd=212,dd=213,pd=214,zo=0,Go=1,Ho=2,nr=3,Vo=4,Wo=5,qo=6,Xo=7,ml=0,md=1,gd=2,oi=0,Su=1,wu=2,Eu=3,Tu=4,Au=5,Ru=6,Na=7,nu="attached",xd="detached",Cu=300,zi=301,ts=302,Fa=303,Ua=304,ei=1e3,Nn=1001,ir=1002,Rt=1003,Tr=1004;var Oa=1005;var Ht=1006,gl=1007;var li=1008;var Sn=1009,Pu=1010,Iu=1011,Ar=1012,xl=1013,Xn=1014,fn=1015,Kn=1016,vl=1017,bl=1018,As=1020,Lu=35902,Du=35899,Nu=1021,Fu=1022,On=1023,ti=1026,ci=1027,yl=1028,_l=1029,ns=1030,Ml=1031;var Sl=1033,ka=33776,Ba=33777,za=33778,Ga=33779,wl=35840,El=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Pl=37496,Il=37488,Ll=37489,Ha=37490,Dl=37491,Nl=37808,Fl=37809,Ul=37810,Ol=37811,kl=37812,Bl=37813,zl=37814,Gl=37815,Hl=37816,Vl=37817,Wl=37818,ql=37819,Xl=37820,Kl=37821,jl=36492,Yl=36494,Jl=36495,Zl=36283,$l=36284,Va=36285,Ql=36286;var ps=2300,ms=2301,ko=2302,iu=2303,su=2400,ru=2401,au=2402,vd=2500;var Uu=0,Wa=1,Rr=2,bd=3200;var qa=0,yd=1,Gi="",wt="srgb",gn="srgb-linear",na="linear",_t="srgb";var Bo=7680;var _d=519,Md=512,Sd=513,wd=514,Ou=515,Ed=516,Td=517,ku=518,Bu=519,zu=35044;var Gu="300 es",Fn=2e3,sr=2001;function Qp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(em.Float16Array=Float16Array);function tm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ad(){let s=rr("canvas");return s.style.display="block",s}var Jh={},ar=null;function ia(...s){let e="THREE."+s.shift();ar?ar("log",e,...s):console.log(e,...s)}function Rd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ke(...s){s=Rd(s);let e="THREE."+s.shift();if(ar)ar("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function We(...s){s=Rd(s);let e="THREE."+s.shift();if(ar)ar("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Un(...s){let e=s.join(" ");e in Jh||(Jh[e]=!0,ke(...s))}function Cd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pd={[zo]:zo,[Ho]:qo,[Vo]:Vo,[nr]:Wo,[Go]:Go,[qo]:Ho,[Xo]:Xo,[Wo]:nr},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,$r=Math.PI/180,gs=180/Math.PI;function jn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[s&255]+ln[s>>8&255]+ln[s>>16&255]+ln[s>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function nt(s,e,t){return Math.max(e,Math.min(t,s))}function Hu(s,e){return(s%e+e)%e}function nm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function im(s,e,t){return s!==e?(t-s)/(e-s):0}function Qr(s,e,t){return(1-t)*s+t*e}function sm(s,e,t,n){return Qr(s,e,1-Math.exp(-t*n))}function rm(s,e=1){return e-Math.abs(Hu(s,e*2)-e)}function am(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function om(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function lm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function cm(s,e){return s+Math.random()*(e-s)}function um(s){return s*(.5-Math.random())}function hm(s){s!==void 0&&(Zh=s);let e=Zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fm(s){return s*$r}function dm(s){return s*gs}function pm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function mm(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Xa(s){return Math.pow(2,Math.floor(Math.log2(s)))}function gm(s,e,t,n,i){let r=Math.cos,a=Math.sin,c=r(t/2),o=a(t/2),u=r((e+n)/2),h=a((e+n)/2),l=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(c*h,o*l,o*f,c*u);break;case"YZY":s.set(o*f,c*h,o*l,c*u);break;case"ZXZ":s.set(o*l,o*f,c*h,c*u);break;case"XZX":s.set(c*h,o*p,o*d,c*u);break;case"YXY":s.set(o*d,c*h,o*p,c*u);break;case"ZYZ":s.set(o*p,o*d,c*h,c*u);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ec(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var tc={DEG2RAD:$r,RAD2DEG:gs,generateUUID:jn,clamp:nt,euclideanModulo:Hu,mapLinear:nm,inverseLerp:im,lerp:Qr,damp:sm,pingpong:rm,smoothstep:am,smootherstep:om,randInt:lm,randFloat:cm,randFloatSpread:um,seededRandom:hm,degToRad:fm,radToDeg:dm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:Xa,setQuaternionFromProperEuler:gm,normalize:Wu,denormalize:Vu},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,c){let o=n[i+0],u=n[i+1],h=n[i+2],l=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(l!==v||o!==f||u!==d||h!==p){let g=o*f+u*d+h*p+l*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-c;if(g<.9995){let _=Math.acos(g),x=Math.sin(_);m=Math.sin(m*_)/x,c=Math.sin(c*_)/x,o=o*m+f*c,u=u*m+d*c,h=h*m+p*c,l=l*m+v*c}else{o=o*m+f*c,u=u*m+d*c,h=h*m+p*c,l=l*m+v*c;let _=1/Math.sqrt(o*o+u*u+h*h+l*l);o*=_,u*=_,h*=_,l*=_}}e[t]=o,e[t+1]=u,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,i,r,a){let c=n[i],o=n[i+1],u=n[i+2],h=n[i+3],l=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=c*p+h*l+o*d-u*f,e[t+1]=o*p+h*f+u*l-c*d,e[t+2]=u*p+h*d+c*f-o*l,e[t+3]=h*p-c*l-o*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,u=c(n/2),h=c(i/2),l=c(r/2),f=o(n/2),d=o(i/2),p=o(r/2);switch(a){case"XYZ":this._x=f*h*l+u*d*p,this._y=u*d*l-f*h*p,this._z=u*h*p+f*d*l,this._w=u*h*l-f*d*p;break;case"YXZ":this._x=f*h*l+u*d*p,this._y=u*d*l-f*h*p,this._z=u*h*p-f*d*l,this._w=u*h*l+f*d*p;break;case"ZXY":this._x=f*h*l-u*d*p,this._y=u*d*l+f*h*p,this._z=u*h*p+f*d*l,this._w=u*h*l-f*d*p;break;case"ZYX":this._x=f*h*l-u*d*p,this._y=u*d*l+f*h*p,this._z=u*h*p-f*d*l,this._w=u*h*l+f*d*p;break;case"YZX":this._x=f*h*l+u*d*p,this._y=u*d*l+f*h*p,this._z=u*h*p-f*d*l,this._w=u*h*l-f*d*p;break;case"XZY":this._x=f*h*l-u*d*p,this._y=u*d*l-f*h*p,this._z=u*h*p+f*d*l,this._w=u*h*l+f*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],c=t[5],o=t[9],u=t[2],h=t[6],l=t[10],f=n+c+l;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-u)*d,this._z=(a-i)*d}else if(n>c&&n>l){let d=2*Math.sqrt(1+n-c-l);this._w=(h-o)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+u)/d}else if(c>l){let d=2*Math.sqrt(1+c-n-l);this._w=(r-u)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+l-n-c);this._w=(a-i)/d,this._x=(r+u)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,c=t._x,o=t._y,u=t._z,h=t._w;return this._x=n*h+a*c+i*u-r*o,this._y=i*h+a*o+r*c-n*u,this._z=r*h+a*u+n*o-i*c,this._w=a*h-n*c-i*o-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,i=-i,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let u=Math.acos(c),h=Math.sin(u);o=Math.sin(o*u)/h,t=Math.sin(t*u)/h,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,c=e.z,o=e.w,u=2*(a*i-c*n),h=2*(c*t-r*i),l=2*(r*n-a*t);return this.x=t+o*u+a*l-c*h,this.y=n+o*h+c*u-r*l,this.z=i+o*l+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=i*o-r*c,this.y=r*a-n*o,this.z=n*c-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new z,$h=new en,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,c,o,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,c,o,u)}set(e,t,n,i,r,a,c,o,u){let h=this.elements;return h[0]=e,h[1]=i,h[2]=c,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],u=n[1],h=n[4],l=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],x=i[4],y=i[7],S=i[2],M=i[5],b=i[8];return r[0]=a*v+c*_+o*S,r[3]=a*g+c*x+o*M,r[6]=a*m+c*y+o*b,r[1]=u*v+h*_+l*S,r[4]=u*g+h*x+l*M,r[7]=u*m+h*y+l*b,r[2]=f*v+d*_+p*S,r[5]=f*g+d*x+p*M,r[8]=f*m+d*y+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],c=e[5],o=e[6],u=e[7],h=e[8];return t*a*h-t*c*u-n*r*h+n*c*o+i*r*u-i*a*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],c=e[5],o=e[6],u=e[7],h=e[8],l=h*a-c*u,f=c*o-h*r,d=u*r-a*o,p=t*l+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=l*v,e[1]=(i*u-h*n)*v,e[2]=(c*n-i*a)*v,e[3]=f*v,e[4]=(h*t-i*o)*v,e[5]=(i*r-c*t)*v,e[6]=d*v,e[7]=(n*o-u*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,c){let o=Math.cos(r),u=Math.sin(r);return this.set(n*o,n*u,-n*(o*a+u*c)+a+e,-i*u,i*o,-i*(-u*a+o*c)+c+t,0,0,1),this}scale(e,t){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new Ye,Qh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let s={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?na:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[gn]:{primaries:e,whitePoint:n,transfer:na,toXYZ:Qh,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Qh,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),s}var rt=xm();function Ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function tr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Gs,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=rr("canvas")),Gs.width=e.width,Gs.height=e.height;let i=Gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vm=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,c=i.length;a<c;a++)i[a].isDataTexture?r.push(Cc(i[a].image)):r.push(Cc(i[a]))}else r=Cc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var bm=0,Pc=new z,Vt=class s extends ni{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Nn,i=Nn,r=Ht,a=li,c=On,o=Sn,u=s.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=jn(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=o,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Cu;Vt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,o=e.elements,u=o[0],h=o[4],l=o[8],f=o[1],d=o[5],p=o[9],v=o[2],g=o[6],m=o[10];if(Math.abs(h-f)<.01&&Math.abs(l-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(l+v)<.1&&Math.abs(p+g)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(u+1)/2,y=(d+1)/2,S=(m+1)/2,M=(h+f)/4,b=(l+v)/4,w=(p+g)/4;return x>y&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=M/n,r=b/n):y>S?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=b/r,i=w/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(l-v)*(l-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(l-v)/_,this.z=(f-h)/_,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new or(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,c,o,u,h,l,f,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,c,o,u,h,l,f,d,p,v,g)}set(e,t,n,i,r,a,c,o,u,h,l,f,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=c,m[13]=o,m[2]=u,m[6]=h,m[10]=l,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(i),u=Math.sin(i),h=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*l,p=c*h,v=c*l;t[0]=o*h,t[4]=-o*l,t[8]=u,t[1]=d+p*u,t[5]=f-v*u,t[9]=-c*o,t[2]=v-f*u,t[6]=p+d*u,t[10]=a*o}else if(e.order==="YXZ"){let f=o*h,d=o*l,p=u*h,v=u*l;t[0]=f+v*c,t[4]=p*c-d,t[8]=a*u,t[1]=a*l,t[5]=a*h,t[9]=-c,t[2]=d*c-p,t[6]=v+f*c,t[10]=a*o}else if(e.order==="ZXY"){let f=o*h,d=o*l,p=u*h,v=u*l;t[0]=f-v*c,t[4]=-a*l,t[8]=p+d*c,t[1]=d+p*c,t[5]=a*h,t[9]=v-f*c,t[2]=-a*u,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let f=a*h,d=a*l,p=c*h,v=c*l;t[0]=o*h,t[4]=p*u-d,t[8]=f*u+v,t[1]=o*l,t[5]=v*u+f,t[9]=d*u-p,t[2]=-u,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,d=a*u,p=c*o,v=c*u;t[0]=o*h,t[4]=v-f*l,t[8]=p*l+d,t[1]=l,t[5]=a*h,t[9]=-c*h,t[2]=-u*h,t[6]=d*l+p,t[10]=f-v*l}else if(e.order==="XZY"){let f=a*o,d=a*u,p=c*o,v=c*u;t[0]=o*h,t[4]=-l,t[8]=u*h,t[1]=f*l+v,t[5]=a*h,t[9]=d*l-p,t[2]=p*l-d,t[6]=c*h,t[10]=v*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ym,e,_m)}lookAt(e,t,n){let i=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),qi.crossVectors(n,Tn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),qi.crossVectors(n,Tn)),qi.normalize(),ro.crossVectors(Tn,qi),i[0]=qi.x,i[4]=ro.x,i[8]=Tn.x,i[1]=qi.y,i[5]=ro.y,i[9]=Tn.y,i[2]=qi.z,i[6]=ro.z,i[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],u=n[12],h=n[1],l=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],x=n[7],y=n[11],S=n[15],M=i[0],b=i[4],w=i[8],E=i[12],T=i[1],A=i[5],L=i[9],D=i[13],O=i[2],k=i[6],U=i[10],G=i[14],W=i[3],q=i[7],J=i[11],K=i[15];return r[0]=a*M+c*T+o*O+u*W,r[4]=a*b+c*A+o*k+u*q,r[8]=a*w+c*L+o*U+u*J,r[12]=a*E+c*D+o*G+u*K,r[1]=h*M+l*T+f*O+d*W,r[5]=h*b+l*A+f*k+d*q,r[9]=h*w+l*L+f*U+d*J,r[13]=h*E+l*D+f*G+d*K,r[2]=p*M+v*T+g*O+m*W,r[6]=p*b+v*A+g*k+m*q,r[10]=p*w+v*L+g*U+m*J,r[14]=p*E+v*D+g*G+m*K,r[3]=_*M+x*T+y*O+S*W,r[7]=_*b+x*A+y*k+S*q,r[11]=_*w+x*L+y*U+S*J,r[15]=_*E+x*D+y*G+S*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],c=e[5],o=e[9],u=e[13],h=e[2],l=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],_=o*d-u*f,x=c*d-u*l,y=c*f-o*l,S=a*d-u*h,M=a*f-o*h,b=a*l-c*h;return t*(v*_-g*x+m*y)-n*(p*_-g*S+m*M)+i*(p*x-v*S+m*b)-r*(p*y-v*M+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],c=e[9],o=e[2],u=e[6],h=e[10];return t*(a*h-c*u)-n*(r*h-c*o)+i*(r*u-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],c=e[5],o=e[6],u=e[7],h=e[8],l=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=t*c-n*a,x=t*o-i*a,y=t*u-r*a,S=n*o-i*c,M=n*u-r*c,b=i*u-r*o,w=h*v-l*p,E=h*g-f*p,T=h*m-d*p,A=l*g-f*v,L=l*m-d*v,D=f*m-d*g,O=_*D-x*L+y*A+S*T-M*E+b*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(c*D-o*L+u*A)*k,e[1]=(i*L-n*D-r*A)*k,e[2]=(v*b-g*M+m*S)*k,e[3]=(f*M-l*b-d*S)*k,e[4]=(o*T-a*D-u*E)*k,e[5]=(t*D-i*T+r*E)*k,e[6]=(g*y-p*b-m*x)*k,e[7]=(h*b-f*y+d*x)*k,e[8]=(a*L-c*T+u*w)*k,e[9]=(n*T-t*L-r*w)*k,e[10]=(p*M-v*y+m*_)*k,e[11]=(l*y-h*M-d*_)*k,e[12]=(c*E-a*A-o*w)*k,e[13]=(t*A-n*E+i*w)*k,e[14]=(v*x-p*S-g*_)*k,e[15]=(h*S-l*x+f*_)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,u=r*a,h=r*c;return this.set(u*a+n,u*c-i*o,u*o+i*c,0,u*c+i*o,h*c+n,h*o-i*a,0,u*o-i*c,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,u=r+r,h=a+a,l=c+c,f=r*u,d=r*h,p=r*l,v=a*h,g=a*l,m=c*l,_=o*u,x=o*h,y=o*l,S=n.x,M=n.y,b=n.z;return i[0]=(1-(v+m))*S,i[1]=(d+y)*S,i[2]=(p-x)*S,i[3]=0,i[4]=(d-y)*M,i[5]=(1-(f+m))*M,i[6]=(g+_)*M,i[7]=0,i[8]=(p+x)*b,i[9]=(g-_)*b,i[10]=(1-(f+v))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hs.set(i[0],i[1],i[2]).length(),c=Hs.set(i[4],i[5],i[6]).length(),o=Hs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Hn.copy(this);let u=1/a,h=1/c,l=1/o;return Hn.elements[0]*=u,Hn.elements[1]*=u,Hn.elements[2]*=u,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=l,Hn.elements[9]*=l,Hn.elements[10]*=l,t.setFromRotationMatrix(Hn),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,i,r,a,c=Fn,o=!1){let u=this.elements,h=2*r/(t-e),l=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,v;if(o)p=r/(a-r),v=a*r/(a-r);else if(c===Fn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(c===sr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=h,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=l,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,r,a,c=Fn,o=!1){let u=this.elements,h=2/(t-e),l=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,v;if(o)p=1/(a-r),v=a/(a-r);else if(c===Fn)p=-2/(a-r),v=-(a+r)/(a-r);else if(c===sr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=h,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=l,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new z,Hn=new je,ym=new z(0,0,0),_m=new z(1,1,1),qi=new z,ro=new z,Tn=new z,tf=new je,nf=new en,Cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],c=i[8],o=i[1],u=i[5],h=i[9],l=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(o,u)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mm=0,sf=new z,Vs=new en,_i=new je,ao=new z,Gr=new z,Sm=new z,wm=new en,rf=new z(1,0,0),af=new z(0,1,0),of=new z(0,0,1),lf={type:"added"},Em={type:"removed"},Ws={type:"childadded",child:null},Ic={type:"childremoved",child:null},Lc=!0,Dc=!0,Pt=class s extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new Cn,n=new en,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new je},normalMatrix:{value:new Ye}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Lc,this.matrixWorldAutoUpdate=Dc,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(af,e)}rotateZ(e){return this.rotateOnAxis(of,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(af,e)}translateZ(e){return this.translateOnAxis(of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Gr,ao,this.up):_i.lookAt(ao,Gr,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),Vs.setFromRotationMatrix(_i),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let u=0,h=o.length;u<h;u++){let l=o[u];r(e.shapes,l)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,u=this.material.length;o<u;o++)c.push(r(e.materials,this.material[o]));i.material=c}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];i.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),u=a(e.textures),h=a(e.images),l=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),l.length>0&&(n.shapes=l),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(c){let o=[];for(let u in c){let h=c[u];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dc=e}};Pt.DEFAULT_UP=new z(0,1,0);var ht=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tm={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,c=this._targetRay,o=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(u,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=h.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&f>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Tm)))}return c!==null&&(c.visible=i!==null),o!==null&&(o.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Nc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=Hu(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nc(a,r,e+1/3),this.g=Nc(a,r,e),this.b=Nc(a,r,e-1/3)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],c=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return rt.workingToColorSpace(cn.copy(this),e),Math.round(nt(cn.r*255,0,255))*65536+Math.round(nt(cn.g*255,0,255))*256+Math.round(nt(cn.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,r=cn.b,a=Math.max(n,i,r),c=Math.min(n,i,r),o,u,h=(c+a)/2;if(c===a)o=0,u=0;else{let l=a-c;switch(u=h<=.5?l/(a+c):l/(2-a-c),a){case n:o=(i-r)/l+(i<r?6:0);break;case i:o=(r-n)/l+2;break;case r:o=(n-i)/l+4;break}o/=6}return e.h=o,e.s=u,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=wt){rt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,i=cn.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(ls),Vn.s===0&&(Vn.h=ls.h),ls.s===0&&(ls.h=Vn.h);let n=Qr(Vn.h,ls.h,t),i=Qr(Vn.s,ls.s,t),r=Qr(Vn.l,ls.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ge;Ge.NAMES=Id;var xs=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new z,Mi=new z,Fc=new z,Si=new z,qs=new z,Xs=new z,cf=new z,Uc=new z,Oc=new z,kc=new z,Bc=new gt,zc=new gt,Gc=new gt,ra=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Wn.subVectors(e,t),i.cross(Wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Wn.subVectors(i,t),Mi.subVectors(n,t),Fc.subVectors(e,t);let a=Wn.dot(Wn),c=Wn.dot(Mi),o=Wn.dot(Fc),u=Mi.dot(Mi),h=Mi.dot(Fc),l=a*u-c*c;if(l===0)return r.set(0,0,0),null;let f=1/l,d=(u*o-c*h)*f,p=(a*h-c*o)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,i,r,a,c,o){return this.getBarycoord(e,t,n,i,Si)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Si.x),o.addScaledVector(a,Si.y),o.addScaledVector(c,Si.z),o)}static getInterpolatedAttribute(e,t,n,i,r,a){return Bc.setScalar(0),zc.setScalar(0),Gc.setScalar(0),Bc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),Gc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Bc,r.x),a.addScaledVector(zc,r.y),a.addScaledVector(Gc,r.z),a}static isFrontFacing(e,t,n,i){return Wn.subVectors(n,t),Mi.subVectors(e,t),Wn.cross(Mi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Wn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,c;qs.subVectors(i,n),Xs.subVectors(r,n),Uc.subVectors(e,n);let o=qs.dot(Uc),u=Xs.dot(Uc);if(o<=0&&u<=0)return t.copy(n);Oc.subVectors(e,i);let h=qs.dot(Oc),l=Xs.dot(Oc);if(h>=0&&l<=h)return t.copy(i);let f=o*l-h*u;if(f<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(qs,a);kc.subVectors(e,r);let d=qs.dot(kc),p=Xs.dot(kc);if(p>=0&&d<=p)return t.copy(r);let v=d*u-o*p;if(v<=0&&u>=0&&p<=0)return c=u/(u-p),t.copy(n).addScaledVector(Xs,c);let g=h*p-d*l;if(g<=0&&l-h>=0&&d-p>=0)return cf.subVectors(r,i),c=(l-h)/(l-h+(d-p)),t.copy(i).addScaledVector(cf,c);let m=1/(g+v+f);return a=v*m,c=f*m,t.copy(n).addScaledVector(qs,a).addScaledVector(Xs,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hr),lo.subVectors(this.max,Hr),Ks.subVectors(e.a,Hr),js.subVectors(e.b,Hr),Ys.subVectors(e.c,Hr),!Hc(Am,Ks,js,Ys,lo)))return!1;Xi.subVectors(js,Ks),Ki.subVectors(Ys,js),cs.subVectors(Ks,Ys);let t=[0,-Xi.z,Xi.y,0,-Ki.z,Ki.y,0,-cs.z,cs.y,Xi.z,0,-Xi.x,Ki.z,0,-Ki.x,cs.z,0,-cs.x,-Xi.y,Xi.x,0,-Ki.y,Ki.x,0,-cs.y,cs.x,0];return Hc(t,Ks,js,Ys,lo)?(co.crossVectors(Xi,Ki),t=[co.x,co.y,co.z],Hc(t,Ks,js,Ys,lo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new z,new z,new z,new z,new z,new z,new z,new z],qn=new z,oo=new Pn,Ks=new z,js=new z,Ys=new z,Xi=new z,Ki=new z,cs=new z,Hr=new z,lo=new z,co=new z,us=new z,Am=[1,0,0,0,1,0,0,0,1];function Hc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){us.fromArray(s,r);let c=i.x*Math.abs(us.x)+i.y*Math.abs(us.y)+i.z*Math.abs(us.z),o=e.dot(us),u=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(o,u,h),Math.min(o,u,h))>c)return!1}return!0}var Bt=new z,uo=new he,Rm=0,At=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.array)}};var ur=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hr=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cm=new Pn,Vr=new z,Vc=new z,bn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Vc)),this.expandByPoint(Vr.copy(e.center).sub(Vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pm=0,Dn=new je,Wc=new Pt,Js=new z,An=new Pn,Wr=new Pn,Zn=new z,ho=new z,fo=new z,Mt=class s extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qp(e)?hr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,An.min),fo.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Wr.setFromBufferAttribute(c),this.morphTargetsRelative?(ho.addVectors(An.min,Wr.min),fo.addVectors(An.max,Wr.max),An.expandByPoint(ho),An.expandByPoint(fo)):(An.expandByPoint(Wr.min),An.expandByPoint(Wr.max))}An.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Zn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Zn));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let u=0,h=c.count;u<h;u++)Zn.fromBufferAttribute(c,u),o&&(Js.fromBufferAttribute(e,u),Zn.add(Js)),i=Math.max(i,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],u=new Uint8Array(n.count);for(let E=0;E<n.count;E++)c[E]=new z,o[E]=new z;let h=new z,l=new z,f=new z,d=new he,p=new he,v=new he,g=new z,m=new z;function _(E,T,A){u[E]=u[T]=u[A]=1,h.fromBufferAttribute(n,E),l.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,A),l.sub(h),f.sub(h),p.sub(d),v.sub(d);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(g.copy(l).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(l,-v.x).multiplyScalar(L),c[E].add(g),c[T].add(g),c[A].add(g),o[E].add(m),o[T].add(m),o[A].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let E=0,T=x.length;E<T;++E){let A=x[E],L=A.start,D=A.count;for(let O=L,k=Math.min(e.count,L+D);O<k;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new z,S=new z,M=new z,b=new z;function w(E){M.fromBufferAttribute(i,E),b.copy(M);let T=c[E];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(b.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(b,y).normalize()),S.crossVectors(b,T);let L=S.dot(o[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,L)}for(let E=0,T=n.count;E<T;++E)u[E]&&w(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new z,r=new z,a=new z,c=new z,o=new z,u=new z,h=new z,l=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),l.subVectors(i,r),h.cross(l),c.fromBufferAttribute(n,p),o.fromBufferAttribute(n,v),u.fromBufferAttribute(n,g),c.add(h),o.add(h),u.add(h),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),l.subVectors(i,r),h.cross(l),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(c,o){let u=c.array,h=c.itemSize,l=c.normalized,f=new u.constructor(o.length*h),d=0,p=0;for(let v=0,g=o.length;v<g;v++){c.isInterleavedBufferAttribute?d=o[v]*c.data.stride+c.offset:d=o[v]*h;for(let m=0;m<h;m++)f[p++]=u[d++]}return new At(f,h,l)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let c in i){let o=i[c],u=e(o,n);t.setAttribute(c,u)}let r=this.morphAttributes;for(let c in r){let o=[],u=r[c];for(let h=0,l=u.length;h<l;h++){let f=u[h],d=e(f,n);o.push(d)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let u=a[c];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let u in o)o[u]!==void 0&&(e[u]=o[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let u=n[o];e.data.attributes[o]=u.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let u=this.morphAttributes[o],h=[];for(let l=0,f=u.length;l<f;l++){let d=u[l];h.push(d.toJSON(e.data))}h.length>0&&(i[o]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let h=i[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],l=r[u];for(let f=0,d=l.length;f<d;f++)h.push(l[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let l=a[u];this.addGroup(l.start,l.count,l.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zu,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function uf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=jn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var mn=new z,dr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ec(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.data.array)}},qc=new z,Im=new z,Lm=new Ye,vn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qc.subVectors(n,t).cross(Im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(qc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lm.getNormalMatrix(e),i=this.coplanarPoint(qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dm=0,un=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Er,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=Mu,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new z,Xc=new z,po=new z,mo=new z,Ji=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xc.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(Xc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(po),c=mo.dot(this.direction),o=-mo.dot(po),u=mo.lengthSq(),h=Math.abs(1-a*a),l,f,d,p;if(h>0)if(l=a*o-c,f=a*c-o,p=r*h,l>=0)if(f>=-p)if(f<=p){let v=1/h;l*=v,f*=v,d=l*(l+a*f+2*c)+f*(a*l+f+2*o)+u}else f=r,l=Math.max(0,-(a*f+c)),d=-l*l+f*(f+2*o)+u;else f=-r,l=Math.max(0,-(a*f+c)),d=-l*l+f*(f+2*o)+u;else f<=-p?(l=Math.max(0,-(-a*r+c)),f=l>0?-r:Math.min(Math.max(-r,-o),r),d=-l*l+f*(f+2*o)+u):f<=p?(l=0,f=Math.min(Math.max(-r,-o),r),d=f*(f+2*o)+u):(l=Math.max(0,-(a*r+c)),f=l>0?r:Math.min(Math.max(-r,-o),r),d=-l*l+f*(f+2*o)+u);else f=a>0?-r:r,l=Math.max(0,-(a*f+c)),d=-l*l+f*(f+2*o)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),i&&i.copy(Xc).addScaledVector(po,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,c,o,u=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,i=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,i=(e.min.x-f.x)*u),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),l>=0?(c=(e.min.z-f.z)*l,o=(e.max.z-f.z)*l):(c=(e.max.z-f.z)*l,o=(e.min.z-f.z)*l),n>o||c>i)||((c>n||n!==n)&&(n=c),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,c=this.direction,o=c.x,u=c.y,h=c.z,l=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,x=n.z-a.z,y=Math.abs(o),S=Math.abs(u),M=Math.abs(h),b,w,E,T,A,L,D,O,k,U,G,W;if(y>=S&&y>=M?(E=o,L=l,k=p,W=m,o>=0?(b=u,w=h,T=f,A=d,D=v,O=g,U=_,G=x):(b=h,w=u,T=d,A=f,D=g,O=v,U=x,G=_)):S>=M?(E=u,L=f,k=v,W=_,u>=0?(b=h,w=o,T=d,A=l,D=g,O=p,U=x,G=m):(b=o,w=h,T=l,A=d,D=p,O=g,U=m,G=x)):(E=h,L=d,k=g,W=x,h>=0?(b=o,w=u,T=l,A=f,D=p,O=v,U=m,G=_):(b=u,w=o,T=f,A=l,D=v,O=p,U=_,G=m)),E===0)return null;let q=b/E,J=w/E,K=1/E,ae=T-q*L,Ne=A-J*L,X=D-q*k,fe=O-J*k,ge=U-q*W,Re=G-J*W,ce=ge*fe-Re*X,Fe=ae*Re-Ne*ge,et=X*Ne-fe*ae;if(i){if(ce<0||Fe<0||et<0)return null}else if((ce<0||Fe<0||et<0)&&(ce>0||Fe>0||et>0))return null;let Be=ce+Fe+et;if(Be===0)return null;let Qe=K*(ce*L+Fe*k+et*W);return(Be>0?Qe<0:Qe>0)?null:this.at(Qe/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hf=new je,hs=new Ji,go=new bn,ff=new z,xo=new z,vo=new z,bo=new z,df=new z,pf=new z,mf=new z,yo=new he,_o=new he,Mo=new he,Kc=new gt,So=new gt,gf=new z,wo=new z,Ke=class extends Pt{constructor(e=new Mt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],c=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){So.setScalar(0);for(let u=0,h=a.length;u<h;u++){let l=o[u];l!==0&&(Kc.fromBufferAttribute(a[u],t),c?So.addScaledVector(Kc,l):So.addScaledVector(Kc.sub(n),l))}n.add(So)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(go.containsPoint(hs.origin)===!1&&(hs.intersectSphere(go,ff)===null||hs.origin.distanceToSquared(ff)>(e.far-e.near)**2))&&(hf.copy(r).invert(),hs.copy(e.ray).applyMatrix4(hf),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,l=r.attributes.normal,f=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=x;y<S;y+=3){let M=c.getX(y),b=c.getX(y+1),w=c.getX(y+2);i=Eo(this,m,e,n,u,h,l,M,b,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=c.getX(g),x=c.getX(g+1),y=c.getX(g+2);i=Eo(this,a,e,n,u,h,l,_,x,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=x;y<S;y+=3){let M=y,b=y+1,w=y+2;i=Eo(this,m,e,n,u,h,l,M,b,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,x=g+1,y=g+2;i=Eo(this,a,e,n,u,h,l,_,x,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Nm(s,e,t,n,i,r,a,c){let o;if(e.side===sn?o=n.intersectTriangle(a,r,i,!0,c):o=n.intersectTriangle(i,r,a,e.side===ai,c),o===null)return null;wo.copy(c),wo.applyMatrix4(s.matrixWorld);let u=t.ray.origin.distanceTo(wo);return u<t.near||u>t.far?null:{distance:u,point:wo.clone(),object:s}}function Eo(s,e,t,n,i,r,a,c,o,u){s.getVertexAttribute("position",c,xo),s.getVertexAttribute("position",o,vo),s.getVertexAttribute("position",u,bo);let h=Nm(s,e,t,n,xo,vo,bo,gf);if(h){let l=new z;ra.getBarycoord(gf,xo,vo,bo,l),i&&(s.getVertexAttribute("uv",c,yo),s.getVertexAttribute("uv",o,_o),s.getVertexAttribute("uv",u,Mo),h.uv=new he().addScaledVector(yo,l.x).addScaledVector(_o,l.y).addScaledVector(Mo,l.z)),r&&(s.getVertexAttribute("uv1",c,yo),s.getVertexAttribute("uv1",o,_o),s.getVertexAttribute("uv1",u,Mo),h.uv1=new he().addScaledVector(yo,l.x).addScaledVector(_o,l.y).addScaledVector(Mo,l.z)),a&&(s.getVertexAttribute("normal",c,df),s.getVertexAttribute("normal",o,pf),s.getVertexAttribute("normal",u,mf),h.normal=new z().addScaledVector(df,l.x).addScaledVector(pf,l.y).addScaledVector(mf,l.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:c,b:o,c:u,normal:new z,materialIndex:0};ra.getNormal(xo,vo,bo,f.normal),h.face=f,h.barycoord=l}return h}var qr=new gt,xf=new gt,vf=new gt,bf=new gt,Xr=new gt,To=new z,jc=new bn,yf=new je,Yc=new Ji,aa=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jc.copy(this.boundingSphere),jc.applyMatrix4(i),e.ray.intersectsSphere(jc)!==!1&&(yf.copy(i).invert(),Yc.copy(e.ray).applyMatrix4(yf),!(this.boundingBox!==null&&Yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Xr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Xr),n.x=Xr.x,n.y=Xr.y,n.z=Xr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;xf.fromBufferAttribute(i.attributes.skinIndex,e),vf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(qr.copy(t),t.set(0,0,0,0)):(qr.set(t.x,t.y,t.z,1),t.set(0,0,0)),qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=vf.getComponent(r);if(a!==0){let c=xf.getComponent(r);bf.copy(qr).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(bf,a)}}return t.isVector4&&(t.w=qr.w),t.applyMatrix4(this.bindMatrixInverse)}},pr=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},mr=class extends Vt{constructor(e=null,t=1,n=1,i,r,a,c,o,u=Rt,h=Rt,l,f){super(null,a,c,o,u,h,i,r,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_f=new je,Fm=new je,oa=class s{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let c=e[r]?e[r].matrixWorld:Fm;_f.multiplyMatrices(c,t[r]),_f.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mr(t,e,e,On,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new pr),this.bones.push(a),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let c=n[i];e.boneInverses.push(c.toArray())}return e}},Ri=class extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new je,Mf=new je,Ao=[],Sf=new Pn,Um=new je,Kr=new Ke,jr=new bn,vs=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Um)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Sf.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),jr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=i[a+c]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zs),Mf.multiplyMatrices(n,Zs),Kr.matrixWorld=Mf,Kr.raycast(e,Ao);for(let a=0,c=Ao.length;a<c;a++){let o=Ao[a];o.instanceId=r,o.object=this,t.push(o)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(i*this.count),i,this.count,yl,fn));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let c=this.geometry.morphTargetsRelative?1:1-a,o=i*e;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new bn,Om=new he(.5,.5),Ro=new z,Zi=class{constructor(e=new vn,t=new vn,n=new vn,i=new vn,r=new vn,a=new vn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(i),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let i=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],u=r[3],h=r[4],l=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],x=r[13],y=r[14],S=r[15];if(i[0].setComponents(u-a,d-h,m-p,S-_).normalize(),i[1].setComponents(u+a,d+h,m+p,S+_).normalize(),i[2].setComponents(u+c,d+l,m+v,S+x).normalize(),i[3].setComponents(u-c,d-l,m-v,S-x).normalize(),n)i[4].setComponents(o,f,g,y).normalize(),i[5].setComponents(u-o,d-f,m-g,S-y).normalize();else if(i[4].setComponents(u-o,d-f,m-g,S-y).normalize(),t===Fn)i[5].setComponents(u+o,d+f,m+g,S+y).normalize();else if(t===sr)i[5].setComponents(o,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Om.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ro.x=i.normal.x>0?e.max.x:e.min.x,Ro.y=i.normal.y>0?e.max.y:e.min.y,Ro.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wf=new je,Jo=class s{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];wf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zi),n[i].setFromProjectionMatrix(wf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Zi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var gr=class extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zo=new z,$o=new z,Ef=new je,Yr=new Ji,Co=new bn,Jc=new z,Tf=new z,bs=class extends Pt{constructor(e=new Mt,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Zo.fromBufferAttribute(t,i-1),$o.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Zo.distanceTo($o);e.setAttribute("lineDistance",new it(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(i),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;Ef.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Ef);let c=r/i.getMaxScaleOnAxis(),o=c*c,u=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=u){let m=h.getX(v),_=h.getX(v+1),x=Po(this,e,Yr,o,m,_,v);x&&t.push(x)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(d),m=Po(this,e,Yr,o,v,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=u){let m=Po(this,e,Yr,o,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Po(this,e,Yr,o,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Po(s,e,t,n,i,r,a){let c=s.geometry.attributes.position;if(Zo.fromBufferAttribute(c,i),$o.fromBufferAttribute(c,r),t.distanceSqToSegment(Zo,$o,Jc,Tf)>n)return;Jc.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(Jc);if(!(u<e.near||u>e.far))return{distance:u,point:Tf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Af=new z,Rf=new z,la=class extends bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Af.fromBufferAttribute(t,i),Rf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Af.distanceTo(Rf);e.setAttribute("lineDistance",new it(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cf=new je,ou=new Ji,Io=new bn,Lo=new z,Ci=class extends Pt{constructor(e=new Mt,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(i),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Cf.copy(i).invert(),ou.copy(e.ray).applyMatrix4(Cf);let c=r/i.getMaxScaleOnAxis(),o=c*c,u=n.index,l=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let g=u.getX(p);Lo.fromBufferAttribute(l,g),Pf(Lo,g,o,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,v=d;p<v;p++)Lo.fromBufferAttribute(l,p),Pf(Lo,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Pf(s,e,t,n,i,r,a){let c=ou.distanceSqToPoint(s);if(c<t){let o=new z;ou.closestPointToPoint(s,o),o.applyMatrix4(n);let u=i.ray.origin.distanceTo(o);if(u<i.near||u>i.far)return;r.push({distance:u,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends Vt{constructor(e=[],t=zi,n,i,r,a,c,o,u,h){super(e,t,n,i,r,a,c,o,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pi=class extends Vt{constructor(e,t,n,i,r,a,c,o,u){super(e,t,n,i,r,a,c,o,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Vt{constructor(e,t,n=Xn,i,r,a,c=Rt,o=Rt,u,h=ti,l=1){if(h!==ti&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:l};super(f,i,r,a,c,o,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ha=class extends Ii{constructor(e,t=Xn,n=zi,i,r,a=Rt,c=Rt,o,u=ti){let h={width:e,height:e,depth:1},l=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,c,o,u),this.image=l,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fa=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class s extends Mt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let c=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],u=[],h=[],l=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(l,2));function p(v,g,m,_,x,y,S,M,b,w,E){let T=y/b,A=S/w,L=y/2,D=S/2,O=M/2,k=b+1,U=w+1,G=0,W=0,q=new z;for(let J=0;J<U;J++){let K=J*A-D;for(let ae=0;ae<k;ae++){let Ne=ae*T-L;q[v]=Ne*_,q[g]=K*x,q[m]=O,u.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[m]=M>0?1:-1,h.push(q.x,q.y,q.z),l.push(ae/b),l.push(1-J/w),G+=1}}for(let J=0;J<w;J++)for(let K=0;K<b;K++){let ae=f+K+k*J,Ne=f+K+k*(J+1),X=f+(K+1)+k*(J+1),fe=f+(K+1)+k*J;o.push(ae,Ne,fe),o.push(Ne,X,fe),W+=6}c.addGroup(d,W,E),d+=W,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ii=class s extends Mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],c=[],o=[],u=new z,h=new he;a.push(0,0,0),c.push(0,0,1),o.push(.5,.5);for(let l=0,f=3;l<=t;l++,f+=3){let d=n+l/t*i;u.x=e*Math.cos(d),u.y=e*Math.sin(d),a.push(u.x,u.y,u.z),c.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,o.push(h.x,h.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class s extends Mt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,c=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:o};let u=this;i=Math.floor(i),r=Math.floor(r);let h=[],l=[],f=[],d=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function _(){let y=new z,S=new z,M=0,b=(t-e)/n;for(let w=0;w<=r;w++){let E=[],T=w/r,A=T*(t-e)+e;for(let L=0;L<=i;L++){let D=L/i,O=D*o+c,k=Math.sin(O),U=Math.cos(O);S.x=A*k,S.y=-T*n+g,S.z=A*U,l.push(S.x,S.y,S.z),y.set(k,b,U).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-T),E.push(p++)}v.push(E)}for(let w=0;w<i;w++)for(let E=0;E<r;E++){let T=v[E][w],A=v[E+1][w],L=v[E+1][w+1],D=v[E][w+1];(e>0||E!==0)&&(h.push(T,A,D),M+=3),(t>0||E!==r-1)&&(h.push(A,L,D),M+=3)}u.addGroup(m,M,0),m+=M}function x(y){let S=p,M=new he,b=new z,w=0,E=y===!0?e:t,T=y===!0?1:-1;for(let L=1;L<=i;L++)l.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),p++;let A=p;for(let L=0;L<=i;L++){let O=L/i*o+c,k=Math.cos(O),U=Math.sin(O);b.x=E*U,b.y=g*T,b.z=E*k,l.push(b.x,b.y,b.z),f.push(0,T,0),M.x=k*.5+.5,M.y=U*.5*T+.5,d.push(M.x,M.y),p++}for(let L=0;L<i;L++){let D=S+L,O=A+L;y===!0?h.push(O,O+1,D):h.push(O+1,O,D),w+=3}u.addGroup(m,w,y===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let c=0,o=r-1,u;for(;c<=o;)if(i=Math.floor(c+(o-c)/2),u=n[i]-a,u<0)c=i+1;else if(u>0)o=i-1;else{o=i;break}if(i=o,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),c=this.getPoint(r),o=t||(a.isVector2?new he:new z);return o.copy(c).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],a=[],c=new z,o=new je;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let u=Number.MAX_VALUE,h=Math.abs(i[0].x),l=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=u&&(u=h,n.set(1,0,0)),l<=u&&(u=l,n.set(0,1,0)),f<=u&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],c),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),c.crossVectors(i[d-1],i[d]),c.length()>Number.EPSILON){c.normalize();let p=Math.acos(nt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(c,p))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(nt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(c.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vr=class extends In{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,c=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=o}getPoint(e,t=new he){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let c=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let h=Math.cos(this.aRotation),l=Math.sin(this.aRotation),f=o-this.aX,d=u-this.aY;o=f*h-d*l+this.aX,u=f*l+d*h+this.aY}return n.set(o,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends vr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qu(){let s=0,e=0,t=0,n=0;function i(r,a,c,o){s=r,e=c,t=-3*r+3*a-2*c-o,n=2*r-2*a+c+o}return{initCatmullRom:function(r,a,c,o,u){i(a,c,u*(c-r),u*(o-a))},initNonuniformCatmullRom:function(r,a,c,o,u,h,l){let f=(a-r)/u-(c-r)/(u+h)+(c-a)/h,d=(c-a)/h-(o-a)/(h+l)+(o-c)/l;f*=h,d*=h,i(a,c,f,d)},calc:function(r){let a=r*r,c=a*r;return s+e*r+t*a+n*c}}}var If=new z,Lf=new z,Zc=new qu,$c=new qu,Qc=new qu,br=class extends In{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,c=Math.floor(a),o=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:o===0&&c===r-1&&(c=r-2,o=1);let u,h;this.closed||c>0?u=i[(c-1)%r]:(Lf.subVectors(i[0],i[1]).add(i[0]),u=Lf);let l=i[c%r],f=i[(c+1)%r];if(this.closed||c+2<r?h=i[(c+2)%r]:(If.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=If),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(l),d),v=Math.pow(l.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Zc.initNonuniformCatmullRom(u.x,l.x,f.x,h.x,p,v,g),$c.initNonuniformCatmullRom(u.y,l.y,f.y,h.y,p,v,g),Qc.initNonuniformCatmullRom(u.z,l.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(u.x,l.x,f.x,h.x,this.tension),$c.initCatmullRom(u.y,l.y,f.y,h.y,this.tension),Qc.initCatmullRom(u.z,l.z,f.z,h.z,this.tension));return n.set(Zc.calc(o),$c.calc(o),Qc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Df(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,c=s*s,o=s*c;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*c+r*s+t}function km(s,e){let t=1-s;return t*t*e}function Bm(s,e){return 2*(1-s)*s*e}function zm(s,e){return s*s*e}function ea(s,e,t,n){return km(s,e)+Bm(s,t)+zm(s,n)}function Gm(s,e){let t=1-s;return t*t*t*e}function Hm(s,e){let t=1-s;return 3*t*t*s*e}function Vm(s,e){return 3*(1-s)*s*s*e}function Wm(s,e){return s*s*s*e}function ta(s,e,t,n,i){return Gm(s,e)+Hm(s,t)+Vm(s,n)+Wm(s,i)}var da=class extends In{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(ta(e,i.x,r.x,a.x,c.x),ta(e,i.y,r.y,a.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends In{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(ta(e,i.x,r.x,a.x,c.x),ta(e,i.y,r.y,a.y,c.y),ta(e,i.z,r.z,a.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends In{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends In{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends In{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends In{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,i.x,r.x,a.x),ea(e,i.y,r.y,a.y),ea(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),c=r-a,o=i[a===0?a:a-1],u=i[a],h=i[a>i.length-2?i.length-1:a+1],l=i[a>i.length-3?i.length-1:a+2];return n.set(Df(c,o.x,u.x,h.x,l.x),Df(c,o.y,u.y,h.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:br,CubicBezierCurve:da,CubicBezierCurve3:el,EllipseCurve:vr,LineCurve:pa,LineCurve3:tl,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:xa}),il=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,c=this.curves[r],o=c.getLength(),u=o===0?0:1-a/o;return c.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],c=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(c);for(let u=0;u<o.length;u++){let h=o[u];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new nl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},va=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pa(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ma(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let c=new da(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let c=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+c,t+o,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,c,o){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,n,i,r,a,c,o),this}absellipse(e,t,n,i,r,a,c,o){let u=new vr(e,t,n,i,r,a,c,o);if(this.curves.length>0){let l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends va{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new va().fromJSON(i))}return this}};function qm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ld(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let c,o,u;if(n&&(r=Jm(s,e,r,t)),s.length>80*t){c=s[0],o=s[1];let h=c,l=o;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<c&&(c=d),p<o&&(o=p),d>h&&(h=d),p>l&&(l=p)}u=Math.max(h-c,l-o),u=u!==0?32767/u:0}return ba(r,a,t,c,o,u,0),a}function Ld(s,e,t,n,i){let r;if(i===og(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nf(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nf(a/n|0,s[a],s[a+1],r);return r&&yr(r,r.next)&&(_a(r),r=r.next),r}function ys(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(_a(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(s,e,t,n,i,r,a){if(!s)return;!a&&r&&tg(s,n,i,r);let c=s;for(;s.prev!==s.next;){let o=s.prev,u=s.next;if(r?Km(s,n,i,r):Xm(s)){e.push(o.i,s.i,u.i),_a(s),s=u.next,c=u.next;continue}if(s=u,s===c){a?a===1?(s=jm(ys(s),e),ba(s,e,t,n,i,r,2)):a===2&&Ym(s,e,t,n,i,r):ba(ys(s),e,t,n,i,r,1);break}}}function Xm(s){let e=s.prev,t=s,n=s.next;if(Dt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,c=e.y,o=t.y,u=n.y,h=Math.min(i,r,a),l=Math.min(c,o,u),f=Math.max(i,r,a),d=Math.max(c,o,u),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=l&&p.y<=d&&Jr(i,c,r,o,a,u,p.x,p.y)&&Dt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Km(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Dt(i,r,a)>=0)return!1;let c=i.x,o=r.x,u=a.x,h=i.y,l=r.y,f=a.y,d=Math.min(c,o,u),p=Math.min(h,l,f),v=Math.max(c,o,u),g=Math.max(h,l,f),m=lu(d,p,e,t,n),_=lu(v,g,e,t,n),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=m&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Jr(c,h,o,l,u,f,x.x,x.y)&&Dt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Jr(c,h,o,l,u,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Jr(c,h,o,l,u,f,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&Jr(c,h,o,l,u,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!yr(n,i)&&Nd(n,t,t.next,i)&&ya(n,i)&&ya(i,n)&&(e.push(n.i,t.i,i.i),_a(t),_a(t.next),t=s=i),t=t.next}while(t!==s);return ys(t)}function Ym(s,e,t,n,i,r){let a=s;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&sg(a,c)){let o=Fd(a,c);a=ys(a,a.next),o=ys(o,o.next),ba(a,e,t,n,i,r,0),ba(o,e,t,n,i,r,0);return}c=c.next}a=a.next}while(a!==s)}function Jm(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let c=e[r]*n,o=r<a-1?e[r+1]*n:s.length,u=Ld(s,c,o,n,!1);u===u.next&&(u.steiner=!0),i.push(ig(u))}i.sort(Zm);for(let r=0;r<i.length;r++)t=$m(i[r],t);return t}function Zm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function $m(s,e){let t=Qm(s,e);if(!t)return e;let n=Fd(t,s);return ys(n,n.next),ys(t,t.next)}function Qm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(yr(s,t))return t;do{if(yr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let l=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=n&&l>r&&(r=l,a=t.x<t.next.x?t:t.next,l===n))return a}t=t.next}while(t!==e);if(!a)return null;let c=a,o=a.x,u=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Dd(i<u?n:r,i,o,u,i<u?r:n,i,t.x,t.y)){let l=Math.abs(i-t.y)/(n-t.x);ya(t,s)&&(l<h||l===h&&(t.x>a.x||t.x===a.x&&eg(a,t)))&&(a=t,h=l)}t=t.next}while(t!==c);return a}function eg(s,e){return Dt(s.prev,s,e.prev)<0&&Dt(e.next,s,s.next)<0}function tg(s,e,t,n){let i=s;do i.z===0&&(i.z=lu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ng(i)}function ng(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,c=0;for(let u=0;u<t&&(c++,a=a.nextZ,!!a);u++);let o=t;for(;c>0||o>0&&a;)c!==0&&(o===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,c--):(i=a,a=a.nextZ,o--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function lu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ig(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Dd(s,e,t,n,i,r,a,c){return(i-a)*(e-c)>=(s-a)*(r-c)&&(s-a)*(n-c)>=(t-a)*(e-c)&&(t-a)*(r-c)>=(i-a)*(n-c)}function Jr(s,e,t,n,i,r,a,c){return!(s===a&&e===c)&&Dd(s,e,t,n,i,r,a,c)}function sg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!rg(s,e)&&(ya(s,e)&&ya(e,s)&&ag(s,e)&&(Dt(s.prev,s,e.prev)||Dt(s,e.prev,e))||yr(s,e)&&Dt(s.prev,s,s.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function yr(s,e){return s.x===e.x&&s.y===e.y}function Nd(s,e,t,n){let i=No(Dt(s,e,t)),r=No(Dt(s,e,n)),a=No(Dt(t,n,s)),c=No(Dt(t,n,e));return!!(i!==r&&a!==c||i===0&&Do(s,t,e)||r===0&&Do(s,n,e)||a===0&&Do(t,s,n)||c===0&&Do(t,e,n))}function Do(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function No(s){return s>0?1:s<0?-1:0}function rg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Nd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ya(s,e){return Dt(s.prev,s,s.next)<0?Dt(s,e,s.next)>=0&&Dt(s,s.prev,e)>=0:Dt(s,e,s.prev)<0||Dt(s,s.next,e)<0}function ag(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Fd(s,e){let t=cu(s.i,s.x,s.y),n=cu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nf(s,e,t,n){let i=cu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _a(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function cu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var uu=class{static triangulate(e,t,n=2){return qm(e,t,n)}},ds=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ff(e),Uf(n,e);let a=e.length;t.forEach(Ff);for(let o=0;o<t.length;o++)i.push(a),a+=t[o].length,Uf(n,t[o]);let c=uu.triangulate(n,i);for(let o=0;o<c.length;o+=3)r.push(c.slice(o,o+3));return r}};function Ff(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Uf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var $i=class s extends Mt{constructor(e=new Li([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let c=0,o=e.length;c<o;c++){let u=e[c];a(u)}this.setAttribute("position",new it(i,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(c){let o=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:lg,x,y=!1,S,M,b,w;if(m){x=m.getSpacedPoints(h),y=!0,f=!1;let se=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,se),M=new z,b=new z,w=new z}f||(g=0,d=0,p=0,v=0);let E=c.extractPoints(u),T=E.shape,A=E.holes;!ds.isClockWise(T)&&(T=T.reverse());for(let se=0,ve=A.length;se<ve;se++){let de=A[se];ds.isClockWise(de)&&(A[se]=de.reverse())}function D(se){let de=10000000000000001e-36,we=se[0];for(let ye=1;ye<=se.length;ye++){let Ie=ye%se.length,Le=se[Ie],qe=Le.x-we.x,tt=Le.y-we.y,lt=qe*qe+tt*tt,H=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(we.x),Math.abs(we.y)),Et=de*H*H;if(lt<=Et){se.splice(Ie,1),ye--;continue}we=Le}}D(T),A.forEach(D);let O=A.length,k=T;for(let se=0;se<O;se++){let ve=A[se];T=T.concat(ve)}function U(se,ve,de){return ve||We("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ve,de)}let G=T.length;function W(se,ve,de){let we,ye,Ie,Le=se.x-ve.x,qe=se.y-ve.y,tt=de.x-se.x,lt=de.y-se.y,H=Le*Le+qe*qe,Et=Le*lt-qe*tt;if(Math.abs(Et)>Number.EPSILON){let Ze=Math.sqrt(H),ct=Math.sqrt(tt*tt+lt*lt),me=ve.x-qe/Ze,Tt=ve.y+Le/Ze,ze=de.x-lt/ct,Xe=de.y+tt/ct,F=((ze-me)*lt-(Xe-Tt)*tt)/(Le*lt-qe*tt);we=me+Le*F-se.x,ye=Tt+qe*F-se.y;let P=we*we+ye*ye;if(P<=2)return new he(we,ye);Ie=Math.sqrt(P/2)}else{let Ze=!1;Le>Number.EPSILON?tt>Number.EPSILON&&(Ze=!0):Le<-Number.EPSILON?tt<-Number.EPSILON&&(Ze=!0):Math.sign(qe)===Math.sign(lt)&&(Ze=!0),Ze?(we=-qe,ye=Le,Ie=Math.sqrt(H)):(we=Le,ye=qe,Ie=Math.sqrt(H/2))}return new he(we/Ie,ye/Ie)}let q=[];for(let se=0,ve=k.length,de=ve-1,we=se+1;se<ve;se++,de++,we++)de===ve&&(de=0),we===ve&&(we=0),q[se]=W(k[se],k[de],k[we]);let J=[],K,ae=q.concat();for(let se=0,ve=O;se<ve;se++){let de=A[se];K=[];for(let we=0,ye=de.length,Ie=ye-1,Le=we+1;we<ye;we++,Ie++,Le++)Ie===ye&&(Ie=0),Le===ye&&(Le=0),K[we]=W(de[we],de[Ie],de[Le]);J.push(K),ae=ae.concat(K)}let Ne;if(g===0)Ne=ds.triangulateShape(k,A);else{let se=[],ve=[];for(let de=0;de<g;de++){let we=de/g,ye=d*Math.cos(we*Math.PI/2),Ie=p*Math.sin(we*Math.PI/2)+v;for(let Le=0,qe=k.length;Le<qe;Le++){let tt=U(k[Le],q[Le],Ie);Fe(tt.x,tt.y,-ye),we===0&&se.push(tt)}for(let Le=0,qe=O;Le<qe;Le++){let tt=A[Le];K=J[Le];let lt=[];for(let H=0,Et=tt.length;H<Et;H++){let Ze=U(tt[H],K[H],Ie);Fe(Ze.x,Ze.y,-ye),we===0&&lt.push(Ze)}we===0&&ve.push(lt)}}Ne=ds.triangulateShape(se,ve)}let X=Ne.length,fe=p+v;for(let se=0;se<G;se++){let ve=f?U(T[se],ae[se],fe):T[se];y?(b.copy(S.normals[0]).multiplyScalar(ve.x),M.copy(S.binormals[0]).multiplyScalar(ve.y),w.copy(x[0]).add(b).add(M),Fe(w.x,w.y,w.z)):Fe(ve.x,ve.y,0)}for(let se=1;se<=h;se++)for(let ve=0;ve<G;ve++){let de=f?U(T[ve],ae[ve],fe):T[ve];y?(b.copy(S.normals[se]).multiplyScalar(de.x),M.copy(S.binormals[se]).multiplyScalar(de.y),w.copy(x[se]).add(b).add(M),Fe(w.x,w.y,w.z)):Fe(de.x,de.y,l/h*se)}for(let se=g-1;se>=0;se--){let ve=se/g,de=d*Math.cos(ve*Math.PI/2),we=p*Math.sin(ve*Math.PI/2)+v;for(let ye=0,Ie=k.length;ye<Ie;ye++){let Le=U(k[ye],q[ye],we);Fe(Le.x,Le.y,l+de)}for(let ye=0,Ie=A.length;ye<Ie;ye++){let Le=A[ye];K=J[ye];for(let qe=0,tt=Le.length;qe<tt;qe++){let lt=U(Le[qe],K[qe],we);y?Fe(lt.x,lt.y+x[h-1].y,x[h-1].x+de):Fe(lt.x,lt.y,l+de)}}}ge(),Re();function ge(){let se=i.length/3;if(f){let ve=0,de=G*ve;for(let we=0;we<X;we++){let ye=Ne[we];et(ye[2]+de,ye[1]+de,ye[0]+de)}ve=h+g*2,de=G*ve;for(let we=0;we<X;we++){let ye=Ne[we];et(ye[0]+de,ye[1]+de,ye[2]+de)}}else{for(let ve=0;ve<X;ve++){let de=Ne[ve];et(de[2],de[1],de[0])}for(let ve=0;ve<X;ve++){let de=Ne[ve];et(de[0]+G*h,de[1]+G*h,de[2]+G*h)}}n.addGroup(se,i.length/3-se,0)}function Re(){let se=i.length/3,ve=0;ce(k,ve),ve+=k.length;for(let de=0,we=A.length;de<we;de++){let ye=A[de];ce(ye,ve),ve+=ye.length}n.addGroup(se,i.length/3-se,1)}function ce(se,ve){let de=se.length;for(;--de>=0;){let we=de,ye=de-1;ye<0&&(ye=se.length-1);for(let Ie=0,Le=h+g*2;Ie<Le;Ie++){let qe=G*Ie,tt=G*(Ie+1),lt=ve+we+qe,H=ve+ye+qe,Et=ve+ye+tt,Ze=ve+we+tt;Be(lt,H,Et,Ze)}}}function Fe(se,ve,de){o.push(se),o.push(ve),o.push(de)}function et(se,ve,de){Qe(se),Qe(ve),Qe(de);let we=i.length/3,ye=_.generateTopUV(n,i,we-3,we-2,we-1);ot(ye[0]),ot(ye[1]),ot(ye[2])}function Be(se,ve,de,we){Qe(se),Qe(ve),Qe(we),Qe(ve),Qe(de),Qe(we);let ye=i.length/3,Ie=_.generateSideWallUV(n,i,ye-6,ye-3,ye-2,ye-1);ot(Ie[0]),ot(Ie[1]),ot(Ie[3]),ot(Ie[1]),ot(Ie[2]),ot(Ie[3])}function Qe(se){i.push(o[se*3+0]),i.push(o[se*3+1]),i.push(o[se*3+2])}function ot(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let c=t[e.shapes[r]];n.push(c)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new nl[i.type]().fromJSON(i)),new s(n,e.options)}},lg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],c=e[n*3],o=e[n*3+1],u=e[i*3],h=e[i*3+1];return[new he(r,a),new he(c,o),new he(u,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],c=e[t*3+1],o=e[t*3+2],u=e[n*3],h=e[n*3+1],l=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(c-h)<Math.abs(a-u)?[new he(a,1-o),new he(u,1-l),new he(f,1-p),new he(v,1-m)]:[new he(c,1-o),new he(h,1-l),new he(d,1-p),new he(g,1-m)]}};function cg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ma=class s extends Mt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=nt(i,0,Math.PI*2);let r=[],a=[],c=[],o=[],u=[],h=1/t,l=new z,f=new he,d=new z,p=new z,v=new z,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),o.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),o.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let x=n+_*h*i,y=Math.sin(x),S=Math.cos(x);for(let M=0;M<=e.length-1;M++){l.x=e[M].x*y,l.y=e[M].y,l.z=e[M].x*S,a.push(l.x,l.y,l.z),f.x=_/t,f.y=M/(e.length-1),c.push(f.x,f.y);let b=o[3*M+0]*y,w=o[3*M+1],E=o[3*M+0]*S;u.push(b,w,E)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let y=x+_*e.length,S=y,M=y+e.length,b=y+e.length+1,w=y+1;r.push(S,M,w),r.push(b,w,M)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(c,2)),this.setAttribute("normal",new it(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var jt=class s extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(i),u=c+1,h=o+1,l=e/c,f=t/o,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let x=0;x<u;x++){let y=x*l-r;p.push(y,-_,0),v.push(0,0,1),g.push(x/c),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<c;_++){let x=_+u*m,y=_+u*(m+1),S=_+1+u*(m+1),M=_+1+u*m;d.push(x,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Sa=class s extends Mt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let c=[],o=[],u=[],h=[],l=e,f=(t-e)/i,d=new z,p=new he;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=l*Math.cos(m),d.y=l*Math.sin(m),o.push(d.x,d.y,d.z),u.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}l+=f}for(let v=0;v<i;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,x=_,y=_+n+1,S=_+n+2,M=_+1;c.push(x,y,M),c.push(y,S,M)}}this.setIndex(c),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Yt=class s extends Mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+c,Math.PI),u=0,h=[],l=new z,f=new z,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],x=m/n,y=a+x*c,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),b=0;m===0&&a===0?b=.5/t:m===n&&o===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let E=w/t,T=i+E*r;l.x=-M*Math.cos(T),l.y=S,l.z=M*Math.sin(T),p.push(l.x,l.y,l.z),f.copy(l).normalize(),v.push(f.x,f.y,f.z),g.push(E+b,1-x),_.push(u++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let x=h[m][_+1],y=h[m][_],S=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&d.push(x,y,M),(m!==n-1||o<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _n=class s extends Mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:c},n=Math.floor(n),i=Math.floor(i);let o=[],u=[],h=[],l=[],f=new z,d=new z,p=new z;for(let v=0;v<=n;v++){let g=a+v/n*c;for(let m=0;m<=i;m++){let _=m/i*r;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),u.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),l.push(m/i),l.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,_=(i+1)*(v-1)+g-1,x=(i+1)*(v-1)+g,y=(i+1)*v+g;o.push(m,_,y),o.push(_,x,y)}this.setIndex(o),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var wa=class s extends Mt{constructor(e=new ga(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new z,o=new z,u=new he,h=new z,l=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function v(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),_(),m()}function g(x){h=e.getPointAt(x/t,h);let y=a.normals[x],S=a.binormals[x];for(let M=0;M<=i;M++){let b=M/i*Math.PI*2,w=Math.sin(b),E=-Math.cos(b);o.x=E*y.x+w*S.x,o.y=E*y.y+w*S.y,o.z=E*y.z+w*S.z,o.normalize(),f.push(o.x,o.y,o.z),c.x=h.x+n*o.x,c.y=h.y+n*o.y,c.z=h.z+n*o.z,l.push(c.x,c.y,c.z)}}function m(){for(let x=1;x<=t;x++)for(let y=1;y<=i;y++){let S=(i+1)*(x-1)+(y-1),M=(i+1)*x+(y-1),b=(i+1)*x+y,w=(i+1)*(x-1)+y;p.push(S,M,w),p.push(M,b,w)}}function _(){for(let x=0;x<=t;x++)for(let y=0;y<=i;y++)u.x=x/t,u.y=y/i,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ea=class extends un{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Rs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Of(i))i.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Of(i[0])){let r=[];for(let a=0,c=i.length;a<c;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function dn(s){let e={};for(let t=0;t<s.length;t++){let n=Rs(s[t]);for(let i in n)e[i]=n[i]}return e}function Of(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ug(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Ud={clone:Rs,merge:dn},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(i.value);break;case"v2":this.uniforms[n].value=new he().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new je().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dt=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Di=class extends un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rl=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Zr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function dg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function kf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let c=t[r]*e;for(let o=0;o!==e;++o)i[a++]=s[c+o]}return i}function pg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,c=i[r],o=i[a];if(c===void 0)switch(this.getSettings_().endingStart){case ru:r=e,c=2*t-n;break;case au:r=i.length-2,c=t+i[r]-i[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case ru:a=e,o=2*n-t;break;case au:a=1,o=n+i[1]-i[0];break;default:a=e-1,o=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-c),this._weightNext=u/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,u=o-c,h=this._offsetPrev,l=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,x=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let S=0;S!==c;++S)r[S]=m*a[h+S]+_*a[u+S]+x*a[o+S]+y*a[l+S];return r}},ll=class extends si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,u=o-c,h=(n-t)/(i-t),l=1-h;for(let f=0;f!==c;++f)r[f]=a[u+f]*l+a[o+f]*h;return r}},cl=class extends si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends si{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,u=o-c,h=this.inTangents,l=this.outTangents;if(!h||!l){let p=(n-t)/(i-t),v=1-p;for(let g=0;g!==c;++g)r[g]=a[u+g]*v+a[o+g]*p;return r}let f=c*2,d=e-1;for(let p=0;p!==c;++p){let v=a[u+p],g=a[o+p],m=d*f+p*2,_=l[m],x=l[m+1],y=e*f+p*2,S=h[y],M=h[y+1],b=gg(n,t,_,S,i);r[p]=Od(b,v,x,M,g)}return r}};function Od(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function mg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function gg(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let c=Od(r,e,t,n,i)-s;if(Math.abs(c)<1e-10)break;let o=mg(r,e,t,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var Mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yi(t,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yi(e.times,Array),values:Yi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Zr(e.settings)&&(n.settings={inTangents:Yi(e.settings.inTangents,Array),outTangents:Yi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Zr(this.settings)&&(Bf(this.settings.inTangents,e),Bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Zr(this.settings)&&(zf(this.settings.inTangents,e),zf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){We("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){We("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(i!==void 0&&tm(i))for(let c=0,o=i.length;c!==o;++c){let u=i[c];if(isNaN(u)){We("KeyframeTrack: Value is not a valid number.",this,c,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ko,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,u=e[c],h=e[c+1];if(u!==h&&(c!==1||u!==e[0]))if(i)o=!0;else{let l=c*n,f=l-n,d=l+n;for(let p=0;p!==n;++p){let v=t[l+p];if(v!==t[f+p]||v!==t[d+p]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let l=c*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[l+d]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,u=0;u!==n;++u)t[o+u]=t[c+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Zr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Bf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function zf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ms;var Ni=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ps;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};Ta.prototype.ValueTypeName="color";var Fi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};Fi.prototype.ValueTypeName="number";var hl=class extends si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(i-t),u=e*c;for(let h=u+c;u!==h;u+=4)en.slerpFlat(r,0,a,u-c,a,u,o);return r}},Ui=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName="quaternion";Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ps;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};Qi.prototype.ValueTypeName="vector";var Aa=class{constructor(e="",t=-1,n=[],i=vd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(vg(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let c=0;c<r;c++){let o=[],u=[];o.push((c+r-1)%r,c,(c+1)%r),u.push(0,1,0);let h=dg(o);o=kf(o,1,h),u=kf(u,1,h),!i&&o[0]===0&&(o.push(r),u.push(u[0])),a.push(new Fi(".morphTargetInfluences["+t[c].name+"]",o,u).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,o=e.length;c<o;c++){let u=e[c],h=u.name.match(r);if(h&&h.length>1){let l=h[1],f=i[l];f||(i[l]=f=[]),f.push(u)}}let a=[];for(let c in i)a.push(this.CreateFromMorphTargetSequence(c,i[c],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Qi;case"color":return Ta;case"quaternion":return Ui;case"bool":case"boolean":return Ni;case"string":return Oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function vg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xg(s.type);if(s.times===void 0){let n=[],i=[];pg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Zr(s.settings)&&(t.settings={inTangents:Yi(s.settings.inTangents,Float32Array),outTangents:Yi(s.settings.outTangents,Float32Array)}),t}var Qn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Gf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Gf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Gf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fl=class{constructor(e,t,n){let i=this,r=!1,a=0,c=0,o,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,c),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,c),a===c&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,l){return u.push(h,l),this},this.removeHandler=function(h){let l=u.indexOf(h);return l!==-1&&u.splice(l,2),this},this.getHandler=function(h){for(let l=0,f=u.length;l<f;l+=2){let d=u[l],p=u[l+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new fl,ri=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},hu=class extends Error{constructor(e,t){super(e),this.response=t}},_r=class extends ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:i});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,o=this.responseType;fetch(a).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let h=Ti[e],l=u.body.getReader(),f=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,g=new ReadableStream({start(m){_();function _(){l.read().then(({done:x,value:y})=>{if(x)m.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let M=0,b=h.length;M<b;M++){let w=h[M];w.onProgress&&w.onProgress(S)}m.enqueue(y),_()}},x=>{m.error(x)})}}});return new Response(g)}else throw new hu(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(o){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(h=>new DOMParser().parseFromString(h,c));case"json":return u.json();default:if(c==="")return u.text();{let l=/charset="?([^;"\s]*)"?/i.exec(c),f=l&&l[1]?l[1].toLowerCase():void 0,d=new TextDecoder(f);return u.arrayBuffer().then(p=>d.decode(p))}}}).then(u=>{Qn.add(`file:${e}`,u);let h=Ti[e];delete Ti[e];for(let l=0,f=h.length;l<f;l++){let d=h[l];d.onLoad&&d.onLoad(u)}}).catch(u=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),u;delete Ti[e];for(let l=0,f=h.length;l<f;l++){let d=h[l];d.onError&&d.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $s=new WeakMap,dl=class extends ri{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let l=$s.get(a);l===void 0&&(l=[],$s.set(a,l)),l.push({onLoad:t,onError:i})}return a}let c=rr("img");function o(){h(),t&&t(this);let l=$s.get(this)||[];for(let f=0;f<l.length;f++){let d=l[f];d.onLoad&&d.onLoad(this)}$s.delete(this),r.manager.itemEnd(e)}function u(l){h(),i&&i(l),Qn.remove(`image:${e}`);let f=$s.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(l)}$s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){c.removeEventListener("load",o,!1),c.removeEventListener("error",u,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Qn.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var _s=class extends ri{constructor(e){super(e)}load(e,t,n,i){let r=new Vt,a=new dl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ms=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ra=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eu=new je,Hf=new z,Vf=new z,Mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,c=i?i.w/r.y:1,o=i?i.x/r.x:0,u=i?i.y/r.y:0;e.coordinateSystem===sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+u,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new z,Uo=new en,$n=new z,Ca=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Uo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Uo,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fo,Uo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Uo,$n.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ji=new z,Wf=new he,qf=new he,Gt=class extends Ca{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Wf,qf),t.subVectors(qf,Wf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,u=a.fullHeight;r+=a.offsetX*i/o,t-=a.offsetY*n/u,i*=a.width/o,n*=a.height/u}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fu=class extends Mr{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pa=class extends Ms{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},du=class extends Mr{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}},ki=class extends Ms{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ss=class extends Ca{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,c=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,c-=h*this.view.offsetY,o=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pu=class extends Mr{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new pu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var tu=new WeakMap,Ia=class extends ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(u=>{tu.has(a)===!0?(i&&i(tu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(u),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(u){return Qn.add(`image-bitmap:${e}`,u),t&&t(u),r.manager.itemEnd(e),u}).catch(function(u){i&&i(u),tu.set(o,u),Qn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Qn.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qs=-90,er=1,Sr=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gt(Qs,er,e,t);i.layers=this.layers,this.add(i);let r=new Gt(Qs,er,e,t);r.layers=this.layers,this.add(r);let a=new Gt(Qs,er,e,t);a.layers=this.layers,this.add(a);let c=new Gt(Qs,er,e,t);c.layers=this.layers,this.add(c);let o=new Gt(Qs,er,e,t);o.layers=this.layers,this.add(o);let u=new Gt(Qs,er,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,c,o]=t;for(let u of t)this.remove(u);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,u,h]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(l,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pl=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ku="\\[\\]\\.:\\/",bg=new RegExp("["+Ku+"]","g"),ju="[^"+Ku+"]",yg="[^"+Ku.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",ju),Mg=/(WCOD+)?/.source.replace("WCOD",yg),Sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Eg=new RegExp("^"+_g+Mg+Sg+wg+"$"),Tg=["material","materials","bones","map"],Oo=["__proto__","constructor","prototype"],mu=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Eg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oo.includes(n)||Oo.includes(t.objectIndex)||Oo.includes(i)||Oo.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[i];if(a===void 0){let u=t.nodeName;We("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=mu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=new Float32Array(1);var Xf=new je,La=class{constructor(e,t,n=0,i=1/0){this.ray=new Ji(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(e,t=!0,n=[]){return gu(e,this,n,t),n.sort(Kf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)gu(e[i],this,n,t);return n.sort(Kf),n}};function Kf(s,e){return s.distance-e.distance}function gu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,c=r.length;a<c;a++)gu(r[a],e,t,!0)}}var xu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Yu(s,e,t,n){let i=Ag(n);switch(t){case Nu:return s*e;case yl:return s*e/i.components*i.byteLength;case _l:return s*e/i.components*i.byteLength;case ns:return s*e*2/i.components*i.byteLength;case Ml:return s*e*2/i.components*i.byteLength;case Fu:return s*e*3/i.components*i.byteLength;case On:return s*e*4/i.components*i.byteLength;case Sl:return s*e*4/i.components*i.byteLength;case ka:case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case za:case Ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case El:case Al:return Math.max(s,16)*Math.max(e,8)/4;case wl:case Tl:return Math.max(s,8)*Math.max(e,8)/2;case Rl:case Cl:case Il:case Ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Ha:case Dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case jl:case Yl:case Jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zl:case $l:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Va:case Ql:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ag(s){switch(s){case Sn:case Pu:return{byteLength:1,components:1};case Ar:case Iu:case Kn:return{byteLength:2,components:1};case vl:case bl:return{byteLength:2,components:4};case Xn:case xl:case fn:return{byteLength:4,components:1};case Lu:case Du:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ap(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Cg(s){let e=new WeakMap;function t(o,u){let h=o.array,l=o.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(u,d),s.bufferData(u,h,l),o.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,u,h){let l=u.array,f=u.updateRanges;if(s.bindBuffer(h,o),f.length===0)s.bufferSubData(h,0,l);else{f.sort(i);let d=0;for(let p=1;p<f.length;p++){let v=f[d],g=f[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let g=f[p];s.bufferSubData(h,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(o,u){return o.start-u.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(s.deleteBuffer(u.buffer),e.delete(o))}function c(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,u));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,u),h.version=o.version}}return{get:r,remove:a,update:c}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ug=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,e0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,A0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,R0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,px=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ux=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ox=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$x=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ev=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ov=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Lg,alphamap_pars_fragment:Dg,alphatest_fragment:Ng,alphatest_pars_fragment:Fg,aomap_fragment:Ug,aomap_pars_fragment:Og,batching_pars_vertex:kg,batching_vertex:Bg,begin_vertex:zg,beginnormal_vertex:Gg,bsdfs:Hg,iridescence_fragment:Vg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:jg,color_fragment:Yg,color_pars_fragment:Jg,color_pars_vertex:Zg,color_vertex:$g,common:Qg,defaultnormal_vertex:e0,displacementmap_pars_vertex:t0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:a0,envmap_fragment:o0,envmap_common_pars_fragment:l0,envmap_pars_fragment:c0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:_0,envmap_vertex:h0,fog_vertex:f0,fog_pars_vertex:d0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:x0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:b0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:S0,lights_phong_fragment:w0,lights_phong_pars_fragment:E0,lights_physical_fragment:T0,lights_physical_pars_fragment:A0,lights_fragment_begin:R0,lights_fragment_maps:C0,lights_fragment_end:P0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:F0,map_fragment:U0,map_pars_fragment:O0,map_particle_fragment:k0,map_particle_pars_fragment:B0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:G0,morphinstance_vertex:H0,morphcolor_vertex:V0,morphnormal_vertex:W0,morphtarget_pars_vertex:q0,morphtarget_vertex:X0,normal_fragment_begin:K0,normal_fragment_maps:j0,normal_pars_fragment:Y0,normal_pars_vertex:J0,normal_vertex:Z0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:tx,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ax,dithering_fragment:ox,dithering_pars_fragment:lx,roughnessmap_fragment:cx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:fx,shadowmap_vertex:dx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:vx,specularmap_fragment:bx,specularmap_pars_fragment:yx,tonemapping_fragment:_x,tonemapping_pars_fragment:Mx,transmission_fragment:Sx,transmission_pars_fragment:wx,uv_pars_fragment:Ex,uv_pars_vertex:Tx,uv_vertex:Ax,worldpos_vertex:Rx,background_vert:Cx,background_frag:Px,backgroundCube_vert:Ix,backgroundCube_frag:Lx,cube_vert:Dx,cube_frag:Nx,depth_vert:Fx,depth_frag:Ux,distance_vert:Ox,distance_frag:kx,equirect_vert:Bx,equirect_frag:zx,linedashed_vert:Gx,linedashed_frag:Hx,meshbasic_vert:Vx,meshbasic_frag:Wx,meshlambert_vert:qx,meshlambert_frag:Xx,meshmatcap_vert:Kx,meshmatcap_frag:jx,meshnormal_vert:Yx,meshnormal_frag:Jx,meshphong_vert:Zx,meshphong_frag:$x,meshphysical_vert:Qx,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:lv},Ya=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ua(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new yn(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Es});r.uniforms.tEquirect.value=t;let a=new Ke(i,r),c=t.minFilter;return t.minFilter===li&&(t.minFilter=Ht),new Sr(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new Ke(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===zi||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(s,e,t){return new Ya(s,{minFilter:li,generateMipmaps:e,type:Kn,colorSpace:gn,depthBuffer:t})}function Ir(s,e,t){return new hn({name:s,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:sn,blending:Es,depthTest:!1,depthWrite:!1})}function Bd(s){return Ir(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zd(s){return Ir(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cv=256,Gd=256,uv=512,$u=class{constructor(e){this._cubeMapGenerator=new sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Xa(6/r),16),cv),c=Math.min(2*a,Gd),o=2/c,u=2/a,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-o*o/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rc(a,!1,!1),n.texture.minFilter=Ht);let l=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hv());let f=this._blurMaterial.uniforms;return f.envMap.value=l.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(l.width/c),f.sourceSize.value=c,f.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===zi||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xa(i),Gd),uv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hv(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},hi={basic:{uniforms:dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:dn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:dn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:dn([Pe.points,Pe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:dn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:dn([Pe.common,Pe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:dn([Pe.sprite,Pe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:dn([Pe.common,Pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:dn([Pe.lights,Pe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};hi.physical={uniforms:dn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var nc={r:0,b:0,g:0},fv=new je,op=new Ye;op.set(-1,0,0,0,1,0,0,0,1);function dv(s,e,t,n,i,r){let a=new Ge(0),c=i===!0?0:1,o,u,h=null,l=0,f=null,d=new WeakMap,p=null;function v(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let b=M.mapping;(b===zi||b===ts||b===Fa||b===Ua)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=e.get(M)}return M}function g(S){let M=S.background,b=d.get(S);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(S,b));let w=S.backgroundBlurriness;if(b.texture!==M||b.version!==M.pmremVersion||b.blurriness!==w){let E=M.image;if(!(E&&(M.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new $u(s)),b.renderTarget=p.fromTexture(M,w,b.renderTarget),b.texture!==M&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),M.addEventListener("dispose",b.onTextureDispose),b.texture=M),b.version=M.pmremVersion,b.blurriness=w}return b.renderTarget.texture}function m(S){let M=!1,b=v(S);b===null?x(a,c):b&&b.isColor&&(x(b,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(S,M){let b=v(M);b&&b.isCubeTexture?(u===void 0&&(u=new Ke(new yn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Rs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(op),u.material.toneMapped=rt.getTransfer(b.colorSpace)!==_t,(h!==b||l!==b.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=b,l=b.version,f=s.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(o===void 0&&(o=new Ke(new jt(2,2),new hn({name:"BackgroundMaterial",uniforms:Rs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=b,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=rt.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),o.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||l!==b.version||f!==s.toneMapping)&&(o.material.needsUpdate=!0,h=b,l=b.version,f=s.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function x(S,M){S.getRGB(nc,Xu(s)),t.buffers.color.setClear(nc.r,nc.g,nc.b,M,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,x(a,c)},render:m,addToRenderList:_,dispose:y}}function pv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function c(A,L,D,O,k){let U=!1,G=l(A,O,D,L);r!==G&&(r=G,u(r.object)),U=d(A,O,D,k),U&&p(A,O,D,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(A,L,D,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function o(){return s.createVertexArray()}function u(A){return s.bindVertexArray(A)}function h(A){return s.deleteVertexArray(A)}function l(A,L,D,O){let k=O.wireframe===!0,U=n[L.id];U===void 0&&(U={},n[L.id]=U);let G=A.isInstancedMesh===!0?A.id:0,W=U[G];W===void 0&&(W={},U[G]=W);let q=W[D.id];q===void 0&&(q={},W[D.id]=q);let J=q[k];return J===void 0&&(J=f(o()),q[k]=J),J}function f(A){let L=[],D=[],O=[];for(let k=0;k<t;k++)L[k]=0,D[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:O,object:A,attributes:{},index:null}}function d(A,L,D,O){let k=r.attributes,U=L.attributes,G=0,W=D.getAttributes();for(let q in W)if(W[q].location>=0){let K=k[q],ae=U[q];if(ae===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor)),K===void 0||K.attribute!==ae||ae&&K.data!==ae.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function p(A,L,D,O){let k={},U=L.attributes,G=0,W=D.getAttributes();for(let q in W)if(W[q].location>=0){let K=U[q];K===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(K=A.instanceColor));let ae={};ae.attribute=K,K&&K.data&&(ae.data=K.data),k[q]=ae,G++}r.attributes=k,r.attributesNum=G,r.index=O}function v(){let A=r.newAttributes;for(let L=0,D=A.length;L<D;L++)A[L]=0}function g(A){m(A,0)}function m(A,L){let D=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;D[A]=1,O[A]===0&&(s.enableVertexAttribArray(A),O[A]=1),k[A]!==L&&(s.vertexAttribDivisor(A,L),k[A]=L)}function _(){let A=r.newAttributes,L=r.enabledAttributes;for(let D=0,O=L.length;D<O;D++)L[D]!==A[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function x(A,L,D,O,k,U,G){G===!0?s.vertexAttribIPointer(A,L,D,k,U):s.vertexAttribPointer(A,L,D,O,k,U)}function y(A,L,D,O){v();let k=O.attributes,U=D.getAttributes(),G=L.defaultAttributeValues;for(let W in U){let q=U[W];if(q.location>=0){let J=k[W];if(J===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let K=J.normalized,ae=J.itemSize,Ne=e.get(J);if(Ne===void 0)continue;let X=Ne.buffer,fe=Ne.type,ge=Ne.bytesPerElement,Re=fe===s.INT||fe===s.UNSIGNED_INT||J.gpuType===xl;if(J.isInterleavedBufferAttribute){let ce=J.data,Fe=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,et=J.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Be=0;Be<q.locationSize;Be++)m(q.location+Be,ce.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Be=0;Be<q.locationSize;Be++)g(q.location+Be);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Be=0;Be<q.locationSize;Be++)x(q.location+Be,ae/q.locationSize,fe,K,Fe*ge,(et+ae/q.locationSize*Be)*ge,Re)}else{if(J.isInstancedBufferAttribute){for(let ce=0;ce<q.locationSize;ce++)m(q.location+ce,J.meshPerAttribute);A.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ce=0;ce<q.locationSize;ce++)g(q.location+ce);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ce=0;ce<q.locationSize;ce++)x(q.location+ce,ae/q.locationSize,fe,K,ae*ge,ae/q.locationSize*ce*ge,Re)}}else if(G!==void 0){let K=G[W];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(q.location,K);break;case 3:s.vertexAttrib3fv(q.location,K);break;case 4:s.vertexAttrib4fv(q.location,K);break;default:s.vertexAttrib1fv(q.location,K)}}}}_()}function S(){E();for(let A in n){let L=n[A];for(let D in L){let O=L[D];for(let k in O){let U=O[k];for(let G in U)h(U[G].object),delete U[G];delete O[k]}}delete n[A]}}function M(A){if(n[A.id]===void 0)return;let L=n[A.id];for(let D in L){let O=L[D];for(let k in O){let U=O[k];for(let G in U)h(U[G].object),delete U[G];delete O[k]}}delete n[A.id]}function b(A){for(let L in n){let D=n[L];for(let O in D){let k=D[O];if(k[A.id]===void 0)continue;let U=k[A.id];for(let G in U)h(U[G].object),delete U[G];delete k[A.id]}}}function w(A){for(let L in n){let D=n[L],O=A.isInstancedMesh===!0?A.id:0,k=D[O];if(k!==void 0){for(let U in k){let G=k[U];for(let W in G)h(G[W].object),delete G[W];delete k[U]}delete D[O],Object.keys(D).length===0&&delete n[L]}}}function E(){T(),a=!0,r!==i&&(r=i,u(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:c,reset:E,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function mv(s,e,t){let n;function i(o){n=o}function r(o,u){s.drawArrays(n,o,u),t.update(u,n,1)}function a(o,u,h){h!==0&&(s.drawArraysInstanced(n,o,u,h),t.update(u,n,h))}function c(o,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,u,0,h);let f=0;for(let d=0;d<h;d++)f+=u[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function gv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==On&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(b){let w=b===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Sn&&b!==fn&&!w&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=o(u);h!==u&&(ke("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&l===!1;t.reversedDepthBuffer===!0&&l===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:l,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,maxSamples:S,samples:M}}function xv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new vn,c=new Ye,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){let d=l.length!==0||f||n!==0||i;return i=f,n=l.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){t=h(l,f,0)},this.setState=function(l,f,d){let p=l.clippingPlanes,v=l.clipIntersection,g=l.clipShadows,m=s.get(l);if(!i||p===null||p.length===0||r&&!g)r?h(null):u();else{let _=r?0:n,x=_*4,y=m.clippingState||null;o.value=y,y=h(p,f,x,d);for(let S=0;S!==x;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function u(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(l,f,d,p){let v=l!==null?l.length:0,g=null;if(v!==0){if(g=o.value,p!==!0||g===null){let m=d+v*4,_=f.matrixWorldInverse;c.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=d;x!==v;++x,y+=4)a.copy(l[x]).applyMatrix4(_,c),a.normal.toArray(g,y),g[y+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Hd=256,vv=3,bv=20,lp=256,cp=16,yv=3,_v=new z,Mv=new Ge,Pr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:c=_v}=r,o=this._renderer;this._setSize(a);let u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let l=o.autoClear,f=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,v=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(e.background=o.getClearColor(Mv));let g=new Sr(n,i,h);return g.position.copy(c),g.update(o,e),o.autoClear=l,o.autoClearColor=f,o.autoClearDepth=d,o.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hd,Xa(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===ts?this._setSize(e.image.length===0?Hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rc(e,!1,!1),n=Math.log2(e)-vv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sv(),this._integrationMaterial=wv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cp);for(let a=0;a<=n;a++){let c=s.lodToRoughness(a,n);if(a>n-yv)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(c,4)))+.5:0;i.roughness.value=c,i.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ev());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sv(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wv(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ev(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Tv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Fa||d===Ua)if(e.has(f)){let p=e.get(f).texture;return c(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Ya(p.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",u),c(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Fa||d===Ua,v=d===zi||d===ts;if(p||v){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Pr(s)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&o(_)?(n===null&&(n=new Pr(s)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function c(f,d){return d===Fa?f.mapping=zi:d===Ua&&(f.mapping=ts),f}function o(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function l(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:l}}function Av(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Un("WebGLRenderer: "+n+" extension not supported."),i}}}function Rv(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function c(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",c),delete i[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function u(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",c),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)e.update(v[g],s.ARRAY_BUFFER)}function l(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,x=g.count>=65535?hr:ur,y=new x(Math.ceil(_/3)*6,1),S=y.array;if(v!==null){let b=v.array;m=v.version;for(let w=0,E=0;w<_;w+=3){let T=b[w+0],A=b[w+1],L=b[w+2];S[E++]=T,S[E++]=A,S[E++]=A,S[E++]=L,S[E++]=L,S[E++]=T}}else{m=g.version;for(let b=0,w=0;b<_;b+=3){let E=b+0,T=b+1,A=b+2;S[w++]=E,S[w++]=T,S[w++]=T,S[w++]=A,S[w++]=A,S[w++]=E}}y.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function f(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&l(p)}else l(p);return r.get(p)}function d(){for(let p in i){let v=i[p].deref();v!==void 0&&o(v)}}return{get:u,update:h,getWireframeAttribute:f,dispose:d}}function Cv(s,e,t){let n;function i(l){n=l}let r,a;function c(l){r=l.type,a=l.bytesPerElement}function o(l,f){s.drawElements(n,f,r,l*a),t.update(f,n,1)}function u(l,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,l*a,d),t.update(f,n,d))}function h(l,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,l,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];t.update(v,n,1)}this.setMode=i,this.setIndex=c,this.render=o,this.renderInstances=u,this.renderMultiDraw=h}function Pv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=c*(r/3);break;case s.LINES:t.lines+=c*(r/2);break;case s.LINE_STRIP:t.lines+=c*(r-1);break;case s.LINE_LOOP:t.lines+=c*r;break;case s.POINTS:t.points+=c*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Iv(s,e,t){let n=new WeakMap,i=new gt;function r(a,c,o){let u=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,l=h!==void 0?h.length:0,f=n.get(c);if(f===void 0||f.count!==l){let E=function(){b.dispose(),n.delete(c),c.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let y=c.attributes.position.count*x,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*l),b=new sa(M,y,S,l);b.type=fn,b.needsUpdate=!0;let w=x*4;for(let T=0;T<l;T++){let A=g[T],L=m[T],D=_[T],O=y*S*4*T;for(let k=0;k<A.count;k++){let U=k*w;d===!0&&(i.fromBufferAttribute(A,k),M[O+U+0]=i.x,M[O+U+1]=i.y,M[O+U+2]=i.z,M[O+U+3]=0),p===!0&&(i.fromBufferAttribute(L,k),M[O+U+4]=i.x,M[O+U+5]=i.y,M[O+U+6]=i.z,M[O+U+7]=0),v===!0&&(i.fromBufferAttribute(D,k),M[O+U+8]=i.x,M[O+U+9]=i.y,M[O+U+10]=i.z,M[O+U+11]=D.itemSize===4?i.w:1)}}f={count:l,texture:b,size:new he(y,S)},n.set(c,f),c.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<u.length;v++)d+=u[v];let p=c.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",u)}o.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Lv(s,e,t,n,i){let r=new WeakMap;function a(u){let h=i.render.frame,l=u.geometry,f=e.get(u,l);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),r.get(u)!==h&&(t.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function c(){r=new WeakMap}function o(u){let h=u.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}var Dv={[Su]:"LINEAR_TONE_MAPPING",[wu]:"REINHARD_TONE_MAPPING",[Eu]:"CINEON_TONE_MAPPING",[Tu]:"ACES_FILMIC_TONE_MAPPING",[Ru]:"AGX_TONE_MAPPING",[Na]:"NEUTRAL_TONE_MAPPING",[Au]:"CUSTOM_TONE_MAPPING"};function Nv(s,e,t,n,i,r){let a=new Rn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,u=null,h=new Mt;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let l=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ke(h,l),d=new Ss(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,x=[],y=!1,S=performance.now();this.setSize=function(M,b){a.setSize(M,b),c!==null&&c.setSize(M,b),o!==null&&o.setSize(M,b);for(let w=0;w<x.length;w++){let E=x[w];E.setSize&&E.setSize(M,b)}},this.setEffects=function(M){x=M,y=x.length>0&&x[0].isRenderPass===!0;let b=a.width,w=a.height;x.length>0&&c===null&&(c=new Rn(b,w,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),o=new Rn(b,w,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&x.some(T=>T.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&u===null&&(u=new Ii(b,w),r===!0&&(u.format=ci,u.type=As)),a.dispose(),a.depthTexture=E?u:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let T=0;T<x.length;T++){let A=x[T];A.setSize&&A.setSize(b,w),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(M,b){if(g||M.toneMapping===oi&&x.length===0)return!1;if(_=b,b!==null){let w=b.width,E=b.height;(a.width!==w||a.height!==E)&&this.setSize(w,E)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=oi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let b=performance.now(),w=(b-S)/1e3;S=b;let E=a,T=c;for(let A=0;A<x.length;A++){let L=x[A];L.enabled!==!1&&(L.render(M,T,E,w),L.needsSwap!==!1&&(E=T,T=T===c?o:c))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,l.defines={},rt.getTransfer(p)===_t&&(l.defines.SRGB_TRANSFER="");let A=Dv[v];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,M.setRenderTarget(_),M.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),h.dispose(),l.dispose()}}var up=new Vt,hp=new Ii(1,1),fp=new ha(1),dp=new sa,pp=new Yo,mp=new ua,Vd=[],Wd=[],qd=new Float32Array(16),Xd=new Float32Array(9),Kd=new Float32Array(4);function Lr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Vd[i];if(r===void 0&&(r=new Float32Array(i),Vd[i]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,s[a].toArray(r,c)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Xt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function oc(s,e){let t=Wd[e];t===void 0&&(t=new Int32Array(e),Wd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Fv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),Xt(t,e)}}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),Xt(t,e)}}function kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),Xt(t,e)}}function Bv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Kd.set(n),s.uniformMatrix2fv(this.addr,!1,Kd),Xt(t,n)}}function zv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;Xd.set(n),s.uniformMatrix3fv(this.addr,!1,Xd),Xt(t,n)}}function Gv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;qd.set(n),s.uniformMatrix4fv(this.addr,!1,qd),Xt(t,n)}}function Hv(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),Xt(t,e)}}function Wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),Xt(t,e)}}function qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),Xt(t,e)}}function Xv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),Xt(t,e)}}function jv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),Xt(t,e)}}function Yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),Xt(t,e)}}function lc(s){return s.version===0&&(s.compareFunction=Bu,s.needsUpdate=!0),s}function Jv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=lc(hp):r=up,t.setTexture2D(e||r,i)}function Zv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||pp,i)}function $v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=lc(fp):r=mp,t.setTextureCube(e||r,i)}function Qv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||dp,i)}function eb(s){switch(s){case 5126:return Fv;case 35664:return Uv;case 35665:return Ov;case 35666:return kv;case 35674:return Bv;case 35675:return zv;case 35676:return Gv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return qv;case 5125:return Xv;case 36294:return Kv;case 36295:return jv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Qv}}function tb(s,e){s.uniform1fv(this.addr,e)}function nb(s,e){let t=Lr(e,this.size,2);s.uniform2fv(this.addr,t)}function ib(s,e){let t=Lr(e,this.size,3);s.uniform3fv(this.addr,t)}function sb(s,e){let t=Lr(e,this.size,4);s.uniform4fv(this.addr,t)}function rb(s,e){let t=Lr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ab(s,e){let t=Lr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ob(s,e){let t=Lr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lb(s,e){s.uniform1iv(this.addr,e)}function cb(s,e){s.uniform2iv(this.addr,e)}function ub(s,e){s.uniform3iv(this.addr,e)}function hb(s,e){s.uniform4iv(this.addr,e)}function fb(s,e){s.uniform1uiv(this.addr,e)}function db(s,e){s.uniform2uiv(this.addr,e)}function pb(s,e){s.uniform3uiv(this.addr,e)}function mb(s,e){s.uniform4uiv(this.addr,e)}function gb(s,e,t){let n=this.cache,i=e.length,r=oc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=lc(hp):a=up;for(let c=0;c!==i;++c)t.setTexture2D(e[c]||a,r[c])}function xb(s,e,t){let n=this.cache,i=e.length,r=oc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||pp,r[a])}function vb(s,e,t){let n=this.cache,i=e.length,r=oc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=lc(fp):a=mp;for(let c=0;c!==i;++c)t.setTextureCube(e[c]||a,r[c])}function bb(s,e,t){let n=this.cache,i=e.length,r=oc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||dp,r[a])}function yb(s){switch(s){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ab;case 35676:return ob;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return ub;case 35669:case 35673:return hb;case 5125:return fb;case 36294:return db;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return bb}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eb(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yb(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let c=i[r];c.setValue(e,t[c.id],n)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function jd(s,e){s.seq.push(e),s.map[e.id]=e}function _b(s,e,t){let n=s.name,i=n.length;for(Ju.lastIndex=0;;){let r=Ju.exec(n),a=Ju.lastIndex,c=r[1],o=r[2]==="]",u=r[3];if(o&&(c=c|0),u===void 0||u==="["&&a+2===i){jd(t,u===void 0?new Qu(c,s,e):new eh(c,s,e));break}else{let l=t.map[c];l===void 0&&(l=new th(c),jd(t,l)),t=l}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);_b(c,o,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Yd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Mb=37297,Sb=0;function wb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var Jd=new Ye;function Eb(s){rt._getMatrix(Jd,rt.workingColorSpace,s);let e=`mat3( ${Jd.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case na:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wb(s.getShaderSource(e),c)}else return r}function Tb(s,e){let t=Eb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ab={[Su]:"Linear",[wu]:"Reinhard",[Eu]:"Cineon",[Tu]:"ACESFilmic",[Ru]:"AgX",[Na]:"Neutral",[Au]:"Custom"};function Rb(s,e){let t=Ab[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new z;function Cb(){rt.getLuminanceCoefficients(ic);let s=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Ib(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,c=1;r.type===s.FLOAT_MAT2&&(c=2),r.type===s.FLOAT_MAT3&&(c=3),r.type===s.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:c}}return t}function ja(s){return s!==""}function $d(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(s){return s.replace(Db,Nb)}function Nb(s,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(t)}var Fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(s){return s.replace(Fb,Ub)}function Ub(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function tp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ob={[ws]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function kb(s){return Ob[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bb={[ts]:"ENVMAP_MODE_REFRACTION"};function zb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Bb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gb={[ml]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function Hb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Gb[s.combine]||"ENVMAP_BLENDING_NONE"}function Vb(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=kb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zb(t),l=Hb(t),f=Pb(t),d=Ib(r),p=i.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ja).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ja).join(`
`),g.length>0&&(g+=`
`)):(v=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),g=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?st.tonemapping_pars_fragment:"",t.toneMapping!==oi?Rb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Tb("linearToOutputTexel",t.outputColorSpace),Cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),a=nh(a),a=$d(a,t),a=Qd(a,t),c=nh(c),c=$d(c,t),c=Qd(c,t),a=ep(a),c=ep(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,x=m+g+c,y=Yd(i,i.VERTEX_SHADER,_),S=Yd(i,i.FRAGMENT_SHADER,x);i.attachShader(p,y),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(T){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(y)||"",D=i.getShaderInfoLog(S)||"",O=A.trim(),k=L.trim(),U=D.trim(),G=!0,W=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,S);else{let q=Zd(i,y,"vertex"),J=Zd(i,S,"fragment");We("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+q+`
`+J)}else O!==""?ke("WebGLProgram: Program Info Log:",O):(k===""||U==="")&&(W=!1);W&&(T.diagnostics={runnable:G,programLog:O,vertexShader:{log:k,prefix:v},fragmentShader:{log:U,prefix:g}})}i.deleteShader(y),i.deleteShader(S),b=new Cr(i,p),w=Lb(i,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(p,Mb)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var Wb=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sh(e),t.set(e,n)),n}},sh=class{constructor(e){this.id=Wb++,this.code=e,this.usedTimes=0}};function qb(s){return s===ns||s===Ha||s===Va}function Xb(s,e,t,n,i,r){let a=new lr,c=new ih,o=new Set,u=[],h=new Map,l=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return o.add(b),b===0?"uv":`uv${b}`}function p(b,w,E,T,A,L){let D=T.fog,O=A.geometry,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,G=e.get(b.envMap||k,U),W=f[b.type],q=n.precision;b.precision!==null&&(q=n.getMaxPrecision(b.precision),q!==b.precision&&ke("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let J=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,K=J!==void 0?J.length:0,ae=0;O.morphAttributes.position!==void 0&&(ae=1),O.morphAttributes.normal!==void 0&&(ae=2),O.morphAttributes.color!==void 0&&(ae=3);let Ne,X,fe,ge;if(W){let Te=hi[W];Ne=Te.vertexShader,X=Te.fragmentShader}else{Ne=b.vertexShader,X=b.fragmentShader;let Te=c.getVertexShaderStage(b),Je=c.getFragmentShaderStage(b);c.update(b,Te,Je),fe=Te.id,ge=Je.id}let Re=s.getRenderTarget(),ce=s.state.buffers.depth.getReversed(),Fe=A.isInstancedMesh===!0,et=A.isBatchedMesh===!0,Be=!!b.map,Qe=!!b.matcap,ot=!!G,se=ot&&G.isPMREMTexture===!0,ve=!!b.aoMap,de=!!b.lightMap,we=!!b.bumpMap&&b.wireframe===!1,ye=!!b.normalMap,Ie=!!b.displacementMap,Le=!!b.emissiveMap,qe=!!b.metalnessMap,tt=!!b.roughnessMap,lt=b.anisotropy>0,H=b.clearcoat>0,Et=b.diffuseRoughness>0,Ze=b.dispersion>0,ct=b.retroreflectivity>0,me=b.iridescence>0,Tt=b.sheen>0,ze=b.transmission>0,Xe=lt&&!!b.anisotropyMap,F=H&&!!b.clearcoatMap,P=H&&!!b.clearcoatNormalMap,j=H&&!!b.clearcoatRoughnessMap,oe=Et&&!!b.diffuseRoughnessMap,ie=me&&!!b.iridescenceMap,be=me&&!!b.iridescenceThicknessMap,Me=Tt&&!!b.sheenColorMap,te=Tt&&!!b.sheenRoughnessMap,ne=!!b.specularMap,_e=!!b.specularColorMap,De=!!b.specularIntensityMap,B=ze&&!!b.transmissionMap,$=ze&&!!b.thicknessMap,le=!!b.gradientMap,pe=!!b.alphaMap,Se=b.alphaTest>0,Ee=!!b.alphaHash,He=!!b.extensions,re=oi;b.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(re=s.toneMapping);let $e=se?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Oe={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Ne,fragmentShader:X,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:ge,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:et,batchingColor:et&&A._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&A.instanceColor!==null,instancingMorph:Fe&&A.morphTexture!==null,outputColorSpace:Re===null?s.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Be,matcap:Qe,envMap:ot,envMapMode:ot&&G.mapping,envMapPMREM:se,envMapMaxLod:se?$e.length-1:null,envMapSize:se?$e[0].width:null,aoMap:ve,lightMap:de,bumpMap:we,normalMap:ye,displacementMap:Ie,emissiveMap:Le,normalMapObjectSpace:ye&&b.normalMapType===yd,normalMapTangentSpace:ye&&b.normalMapType===qa,packedNormalMap:ye&&b.normalMapType===qa&&qb(b.normalMap.format),metalnessMap:qe,roughnessMap:tt,anisotropy:lt,anisotropyMap:Xe,clearcoat:H,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:j,diffuseRoughness:Et,diffuseRoughnessMap:oe,dispersion:Ze,retroreflection:ct,iridescence:me,iridescenceMap:ie,iridescenceThicknessMap:be,sheen:Tt,sheenColorMap:Me,sheenRoughnessMap:te,specularMap:ne,specularColorMap:_e,specularIntensityMap:De,transmission:ze,transmissionMap:B,thicknessMap:$,gradientMap:le,opaque:b.transparent===!1&&b.blending===Er&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:Se,alphaHash:Ee,combine:b.combine,mapUv:Be&&d(b.map.channel),aoMapUv:ve&&d(b.aoMap.channel),lightMapUv:de&&d(b.lightMap.channel),bumpMapUv:we&&d(b.bumpMap.channel),normalMapUv:ye&&d(b.normalMap.channel),displacementMapUv:Ie&&d(b.displacementMap.channel),emissiveMapUv:Le&&d(b.emissiveMap.channel),metalnessMapUv:qe&&d(b.metalnessMap.channel),roughnessMapUv:tt&&d(b.roughnessMap.channel),anisotropyMapUv:Xe&&d(b.anisotropyMap.channel),clearcoatMapUv:F&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:be&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(b.sheenRoughnessMap.channel),specularMapUv:ne&&d(b.specularMap.channel),specularColorMapUv:_e&&d(b.specularColorMap.channel),specularIntensityMapUv:De&&d(b.specularIntensityMap.channel),transmissionMapUv:B&&d(b.transmissionMap.channel),thicknessMapUv:$&&d(b.thicknessMap.channel),alphaMapUv:pe&&d(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||lt),vertexNormals:!!O.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!O.attributes.uv&&(Be||pe),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||O.attributes.normal===void 0&&ye===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:ce,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:Be&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:Le&&b.emissiveMap.isVideoTexture===!0&&rt.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:He&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&b.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Oe.vertexUv1s=o.has(1),Oe.vertexUv2s=o.has(2),Oe.vertexUv3s=o.has(3),o.clear(),Oe}function v(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)w.push(E),w.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(g(w,b),m(w,b)),w.push(b.customProgramCacheKey),w.join()}function g(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function m(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function _(b){let w=f[b.type],E;if(w){let T=hi[w];E=Ud.clone(T.uniforms)}else E=b.uniforms;return E}function x(b,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new Vb(s,w,b,i),u.push(E),h.set(w,E)),E}function y(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){c.remove(b)}function M(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:x,releaseProgram:y,releaseShaderCache:S,programs:u,dispose:M}}function Kb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let c=s.get(a);return c===void 0&&(c={},s.set(a,c)),c}function n(a){s.delete(a)}function i(a,c,o){s.get(a)[c]=o}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function jb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function np(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ip(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function c(f,d,p,v,g,m){let _=s[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},s[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function o(f,d,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let x=c(f,d,p,v,g,m);p.transmission>0?n.push(x):p.transparent===!0?i.push(x):t.push(x)}function u(f,d,p,v,g,m){let _=c(f,d,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||jb),n.length>1&&n.sort(d||np),i.length>1&&i.sort(d||np)}function l(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:u,finish:l,sort:h}}function Yb(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new ip,s.set(n,[a])):i>=r.length?(a=new ip,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Jb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ge};break;case"SpotLight":t={position:new z,direction:new z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function Zb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var $b=0;function Qb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ey(s){let e=new Jb,t=Zb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,r=new je,a=new je;function c(u){let h=0,l=0,f=0,d=0,p=0,v=0,g=0,m=0,_=0,x=0,y=0,S=0,M=0,b=0,w=0,E=0;u.sort(Qb);for(let A=0,L=u.length;A<L;A++){let D=u[A],O=D.color,k=D.intensity,U=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ns?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*k,l+=O.g*k,f+=O.b*k;else if(D.isSunLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,J=t.get(D);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=G;let K=q.getViewportCount();for(let ae=0;ae<K;ae++)n.sunShadowMatrix[v+ae]=q.getMatrix(ae),n.sunShadowCascade[v+ae]=q._cascadeData[ae];v+=K,p++}n.sun[d]=W,d++}else if(D.isDirectionalLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,J=t.get(D);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=D.shadow.matrix,S++}n.directional[g]=W,g++}else if(D.isSpotLight){let W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(O).multiplyScalar(k),W.distance=U,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[_]=W;let q=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,q.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[_]=q.matrix,D.castShadow){let J=t.get(D);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=G,b++}_++}else if(D.isRectAreaLight){let W=e.get(D);W.color.copy(O).multiplyScalar(k),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[x]=W,x++}else if(D.isPointLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let q=D.shadow,J=t.get(D);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,M++}n.point[m]=W,m++}else if(D.isHemisphereLight){let W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(k),W.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[y]=W,y++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=l,n.ambient[2]=f;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==x||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==S||T.numPointShadows!==M||T.numSpotShadows!==b||T.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=x,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=_,T.rectAreaLength=x,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=S,T.numPointShadows=M,T.numSpotShadows=b,T.numSpotMaps=w,n.version=$b++)}function o(u,h){let l=0,f=0,d=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,x=u.length;_<x;_++){let y=u[_];if(y.isSunLight){let S=n.sun[l];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),l++}else if(y.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),f++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:c,setupView:o,state:n}}function sp(s){let e=new ey(s),t=[],n=[],i=[];function r(l){h.camera=l,t.length=0,n.length=0,i.length=0}function a(l){l.isLightProbeGrid?i.push(l):t.push(l)}function c(l){n.push(l)}function o(){e.setup(t),i.sort((l,f)=>l.priority-f.priority||l.id-f.id)}function u(l){e.setupView(t,l)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:u,pushLight:a,pushShadow:c}}function ty(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),c;return a===void 0?(c=new sp(s),e.set(i,[c])):r>=a.length?(c=new sp(s),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sy=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ry=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],rp=new je,Ka=new z,Zu=new z;function ay(s,e,t){let n=new Zi,i=new he,r=new he,a=new gt,c=new rl,o=new al,u={},h=t.maxTextureSize,l={[ai]:sn,[sn]:ai,[Wt]:Wt},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ke(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let m=this.type;this.render=function(M,b,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Jf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let E=s.getRenderTarget(),T=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Es),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=m!==this.type;D&&b.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=M.length;O<k;O++){let U=M[O],G=U.shadow;if(G===void 0){ke("WebGLShadowMap:",U,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let W=G.getFrameExtents();i.multiply(W),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/W.x),i.x=r.x*W.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/W.y),i.y=r.y*W.y,G.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===wr){if(U.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Rn(i.x,i.y,{format:ns,type:Kn,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),G.map.texture.name=U.name+".shadowMap",G.map.depthTexture=new Ii(i.x,i.y,fn),G.map.depthTexture.name=U.name+".shadowMapDepth",G.map.depthTexture.format=ti,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt}else U.isPointLight?(G.map=new Ya(i.x),G.map.depthTexture=new ha(i.x,Xn)):(G.map=new Rn(i.x,i.y),G.map.depthTexture=new Ii(i.x,i.y,Xn)),G.map.depthTexture.name=U.name+".shadowMap",G.map.depthTexture.format=ti,this.type===ws?(G.map.depthTexture.compareFunction=q?ku:Ou,G.map.depthTexture.minFilter=Ht,G.map.depthTexture.magFilter=Ht):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();U.isPointLight!==!0&&G.updateMatrices(U,w);let K=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let ae=0;ae<J;ae++){let Ne=G.getCamera(ae);if(U.isPointLight){let X=G.camera,fe=G.matrix,ge=U.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),Ka.setFromMatrixPosition(U.matrixWorld),X.position.copy(Ka),Zu.copy(X.position),Zu.add(sy[ae]),X.up.copy(ry[ae]),X.lookAt(Zu),X.updateMatrixWorld(),fe.makeTranslation(-Ka.x,-Ka.y,-Ka.z),rp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(rp,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,ae),s.clear();else{ae===0&&(s.setRenderTarget(G.map),s.clear());let X=G.getViewport(ae);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),L.viewport(a)}n=G.getFrustum(ae),y(b,w,Ne,U,K,this.type)}G.isPointLightShadow!==!0&&this.type===wr&&_(G,w),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(E,T,A)};function _(M,b){let w=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Rn(i.x,i.y,{format:ns,type:Kn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(b,null,w,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(b,null,w,d,v,null)}function x(M,b,w,E){let T=null,A=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)T=A;else if(T=w.isPointLight===!0?o:c,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=T.uuid,D=b.uuid,O=u[L];O===void 0&&(O={},u[L]=O);let k=O[D];k===void 0&&(k=T.clone(),O[D]=k,b.addEventListener("dispose",S)),T=k}if(T.visible=b.visible,T.wireframe=b.wireframe,E===wr?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:l[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=s.properties.get(T);L.light=w}return T}function y(M,b,w,E,T,A){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===wr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let O=e.update(M),k=M.material;if(Array.isArray(k)){let U=O.groups;for(let G=0,W=U.length;G<W;G++){let q=U[G],J=k[q.materialIndex];if(J&&J.visible){let K=x(M,J,E,A);M.onBeforeShadow(s,M,b,w,O,K,q),s.renderBufferDirect(w,null,O,K,M,q),M.onAfterShadow(s,M,b,w,O,K,q)}}}else if(k.visible){let U=x(M,k,E,A);M.onBeforeShadow(s,M,b,w,O,U,null),s.renderBufferDirect(w,null,O,U,M,null),M.onAfterShadow(s,M,b,w,O,U,null)}}let D=M.children;for(let O=0,k=D.length;O<k;O++)y(D[O],b,w,E,T,A)}function S(M){M.target.removeEventListener("dispose",S);for(let w in u){let E=u[w],T=M.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function oy(s,e){function t(){let B=!1,$=new gt,le=null,pe=new gt(0,0,0,0);return{setMask:function(Se){le!==Se&&!B&&(s.colorMask(Se,Se,Se,Se),le=Se)},setLocked:function(Se){B=Se},setClear:function(Se,Ee,He,re,$e){$e===!0&&(Se*=re,Ee*=re,He*=re),$.set(Se,Ee,He,re),pe.equals($)===!1&&(s.clearColor(Se,Ee,He,re),pe.copy($))},reset:function(){B=!1,le=null,pe.set(-1,0,0,0)}}}function n(){let B=!1,$=!1,le=null,pe=null,Se=null;return{setReversed:function(Ee){if($!==Ee){let He=e.get("EXT_clip_control");Ee?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),$=Ee;let re=Se;Se=null,this.setClear(re)}},getReversed:function(){return $},setTest:function(Ee){Ee?ce(s.DEPTH_TEST):Fe(s.DEPTH_TEST)},setMask:function(Ee){le!==Ee&&!B&&(s.depthMask(Ee),le=Ee)},setFunc:function(Ee){if($&&(Ee=Pd[Ee]),pe!==Ee){switch(Ee){case zo:s.depthFunc(s.NEVER);break;case Go:s.depthFunc(s.ALWAYS);break;case Ho:s.depthFunc(s.LESS);break;case nr:s.depthFunc(s.LEQUAL);break;case Vo:s.depthFunc(s.EQUAL);break;case Wo:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case Xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Ee}},setLocked:function(Ee){B=Ee},setClear:function(Ee){Se!==Ee&&(Se=Ee,$&&(Ee=1-Ee),s.clearDepth(Ee))},reset:function(){B=!1,le=null,pe=null,Se=null,$=!1}}}function i(){let B=!1,$=null,le=null,pe=null,Se=null,Ee=null,He=null,re=null,$e=null;return{setTest:function(Oe){B||(Oe?ce(s.STENCIL_TEST):Fe(s.STENCIL_TEST))},setMask:function(Oe){$!==Oe&&!B&&(s.stencilMask(Oe),$=Oe)},setFunc:function(Oe,Te,Je){(le!==Oe||pe!==Te||Se!==Je)&&(s.stencilFunc(Oe,Te,Je),le=Oe,pe=Te,Se=Je)},setOp:function(Oe,Te,Je){(Ee!==Oe||He!==Te||re!==Je)&&(s.stencilOp(Oe,Te,Je),Ee=Oe,He=Te,re=Je)},setLocked:function(Oe){B=Oe},setClear:function(Oe){$e!==Oe&&(s.clearStencil(Oe),$e=Oe)},reset:function(){B=!1,$=null,le=null,pe=null,Se=null,Ee=null,He=null,re=null,$e=null}}}let r=new t,a=new n,c=new i,o={},u=new WeakMap,h={},l={},f={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,x=null,y=null,S=null,M=null,b=null,w=new Ge(0,0,0),E=0,T=!1,A=null,L=null,D=null,O=null,k=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=W>=2);let J=null,K={},ae=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),X=new gt().fromArray(ae),fe=new gt().fromArray(Ne);function ge(B,$,le,pe){let Se=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(B,Ee),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<le;He++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D($+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return Ee}let Re={};Re[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),Re[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Re[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),ce(s.DEPTH_TEST),a.setFunc(nr),ye(!1),Ie(vu),ce(s.CULL_FACE),de(Es);function ce(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function Fe(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function et(B,$){return B===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===$&&f[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),f[s.DRAW_FRAMEBUFFER]=$,f[s.READ_FRAMEBUFFER]=$,!0):f[B]===$?!1:(s.bindFramebuffer(B,$),f[B]=$,!0)}function Be(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),f[B]||null}function Qe(B,$){let le=p,pe=!1;if(B){le=d.get($),le===void 0&&(le=[],d.set($,le));let Se=B.textures;if(le.length!==Se.length||le[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,He=Se.length;Ee<He;Ee++)le[Ee]=s.COLOR_ATTACHMENT0+Ee;le.length=Se.length,pe=!0}}else le[0]!==s.BACK&&(le[0]=s.BACK,pe=!0);pe&&s.drawBuffers(le)}function ot(B){return v!==B?(s.useProgram(B),v=B,!0):!1}let se={[Ts]:s.FUNC_ADD,[$f]:s.FUNC_SUBTRACT,[Qf]:s.FUNC_REVERSE_SUBTRACT};se[ed]=s.MIN,se[td]=s.MAX;let ve={[nd]:s.ZERO,[id]:s.ONE,[sd]:s.SRC_COLOR,[_u]:s.SRC_ALPHA,[ud]:s.SRC_ALPHA_SATURATE,[ld]:s.DST_COLOR,[ad]:s.DST_ALPHA,[rd]:s.ONE_MINUS_SRC_COLOR,[Mu]:s.ONE_MINUS_SRC_ALPHA,[cd]:s.ONE_MINUS_DST_COLOR,[od]:s.ONE_MINUS_DST_ALPHA,[hd]:s.CONSTANT_COLOR,[fd]:s.ONE_MINUS_CONSTANT_COLOR,[dd]:s.CONSTANT_ALPHA,[pd]:s.ONE_MINUS_CONSTANT_ALPHA};function de(B,$,le,pe,Se,Ee,He,re,$e,Oe){if(B===Es){g===!0&&(Fe(s.BLEND),g=!1);return}if(g===!1&&(ce(s.BLEND),g=!0),B!==Zf){if(B!==m||Oe!==T){if((_!==Ts||S!==Ts)&&(s.blendEquation(s.FUNC_ADD),_=Ts,S=Ts),Oe)switch(B){case Er:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Da:s.blendFunc(s.ONE,s.ONE);break;case bu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:We("WebGLState: Invalid blending: ",B);break}else switch(B){case Er:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Da:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case bu:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",B);break}x=null,y=null,M=null,b=null,w.set(0,0,0),E=0,m=B,T=Oe}return}Se=Se||$,Ee=Ee||le,He=He||pe,($!==_||Se!==S)&&(s.blendEquationSeparate(se[$],se[Se]),_=$,S=Se),(le!==x||pe!==y||Ee!==M||He!==b)&&(s.blendFuncSeparate(ve[le],ve[pe],ve[Ee],ve[He]),x=le,y=pe,M=Ee,b=He),(re.equals(w)===!1||$e!==E)&&(s.blendColor(re.r,re.g,re.b,$e),w.copy(re),E=$e),m=B,T=!1}function we(B,$){B.side===Wt?Fe(s.CULL_FACE):ce(s.CULL_FACE);let le=B.side===sn;$&&(le=!le),ye(le),B.blending===Er&&B.transparent===!1?de(Es):de(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let pe=B.stencilWrite;c.setTest(pe),pe&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),qe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):Fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(B){A!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),A=B)}function Ie(B){B!==jf?(ce(s.CULL_FACE),B!==L&&(B===vu?s.cullFace(s.BACK):B===Yf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Fe(s.CULL_FACE),L=B}function Le(B){B!==D&&(G&&s.lineWidth(B),D=B)}function qe(B,$,le){B?(ce(s.POLYGON_OFFSET_FILL),(O!==$||k!==le)&&(O=$,k=le,a.getReversed()&&($=-$,le=-le),s.polygonOffset($,le))):Fe(s.POLYGON_OFFSET_FILL)}function tt(B){B?ce(s.SCISSOR_TEST):Fe(s.SCISSOR_TEST)}function lt(B){B===void 0&&(B=s.TEXTURE0+U-1),J!==B&&(s.activeTexture(B),J=B)}function H(B,$,le){le===void 0&&(J===null?le=s.TEXTURE0+U-1:le=J);let pe=K[le];pe===void 0&&(pe={type:void 0,texture:void 0},K[le]=pe),(pe.type!==B||pe.texture!==$)&&(J!==le&&(s.activeTexture(le),J=le),s.bindTexture(B,$||Re[B]),pe.type=B,pe.texture=$)}function Et(){let B=K[J];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ze(){try{s.compressedTexImage2D(...arguments)}catch(B){We("WebGLState:",B)}}function ct(){try{s.compressedTexImage3D(...arguments)}catch(B){We("WebGLState:",B)}}function me(){try{s.texSubImage2D(...arguments)}catch(B){We("WebGLState:",B)}}function Tt(){try{s.texSubImage3D(...arguments)}catch(B){We("WebGLState:",B)}}function ze(){try{s.compressedTexSubImage2D(...arguments)}catch(B){We("WebGLState:",B)}}function Xe(){try{s.compressedTexSubImage3D(...arguments)}catch(B){We("WebGLState:",B)}}function F(){try{s.texStorage2D(...arguments)}catch(B){We("WebGLState:",B)}}function P(){try{s.texStorage3D(...arguments)}catch(B){We("WebGLState:",B)}}function j(){try{s.texImage2D(...arguments)}catch(B){We("WebGLState:",B)}}function oe(){try{s.texImage3D(...arguments)}catch(B){We("WebGLState:",B)}}function ie(B){return l[B]!==void 0?l[B]:s.getParameter(B)}function be(B,$){l[B]!==$&&(s.pixelStorei(B,$),l[B]=$)}function Me(B){X.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),X.copy(B))}function te(B){fe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),fe.copy(B))}function ne(B,$){let le=u.get($);le===void 0&&(le=new WeakMap,u.set($,le));let pe=le.get(B);pe===void 0&&(pe=s.getUniformBlockIndex($,B.name),s.uniformBlockBinding($,pe,pe),le.set(B,pe))}function _e(B,$,le){let Se=u.get($).get(B);o[Se]!==le&&(s.bindBufferBase(s.UNIFORM_BUFFER,Se,le),o[Se]=le)}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},l={},J=null,K={},f={},o={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,x=null,y=null,S=null,M=null,b=null,w=new Ge(0,0,0),E=0,T=!1,A=null,L=null,D=null,O=null,k=null,X.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:ce,disable:Fe,bindFramebuffer:et,getBoundFramebuffer:Be,drawBuffers:Qe,useProgram:ot,setBlending:de,setMaterial:we,setFlipSided:ye,setCullFace:Ie,setLineWidth:Le,setPolygonOffset:qe,setScissorTest:tt,activeTexture:lt,bindTexture:H,unbindTexture:Et,compressedTexImage2D:Ze,compressedTexImage3D:ct,texImage2D:j,texImage3D:oe,pixelStorei:be,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:_e,texStorage2D:F,texStorage3D:P,texSubImage2D:me,texSubImage3D:Tt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Xe,scissor:Me,viewport:te,reset:De}}function ly(s,e,t,n,i,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new he,h=new WeakMap,l=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(F=>p.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,P){return g?new OffscreenCanvas(F,P):rr("canvas")}function _(F,P,j){let oe=1,ie=Xe(F);if((ie.width>j||ie.height>j)&&(oe=j/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let be=Math.floor(oe*ie.width),Me=Math.floor(oe*ie.height);f===void 0&&(f=m(be,Me));let te=P?m(be,Me):f;return te.width=be,te.height=Me,te.getContext("2d").drawImage(F,0,0,be,Me),ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+be+"x"+Me+")."),te}else return"data"in F&&ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),F;return F}function x(F){return F.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function y(F){s.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(F,P,j,oe,ie,be=!1){if(F!==null){if(s[F]!==void 0)return s[F];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Me;oe&&(Me=e.get("EXT_texture_norm16"),Me||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=P;if(P===s.RED&&(j===s.FLOAT&&(te=s.R32F),j===s.HALF_FLOAT&&(te=s.R16F),j===s.UNSIGNED_BYTE&&(te=s.R8),j===s.UNSIGNED_SHORT&&Me&&(te=Me.R16_EXT),j===s.SHORT&&Me&&(te=Me.R16_SNORM_EXT)),P===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(te=s.R8UI),j===s.UNSIGNED_SHORT&&(te=s.R16UI),j===s.UNSIGNED_INT&&(te=s.R32UI),j===s.BYTE&&(te=s.R8I),j===s.SHORT&&(te=s.R16I),j===s.INT&&(te=s.R32I)),P===s.RG&&(j===s.FLOAT&&(te=s.RG32F),j===s.HALF_FLOAT&&(te=s.RG16F),j===s.UNSIGNED_BYTE&&(te=s.RG8),j===s.UNSIGNED_SHORT&&Me&&(te=Me.RG16_EXT),j===s.SHORT&&Me&&(te=Me.RG16_SNORM_EXT)),P===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(te=s.RG8UI),j===s.UNSIGNED_SHORT&&(te=s.RG16UI),j===s.UNSIGNED_INT&&(te=s.RG32UI),j===s.BYTE&&(te=s.RG8I),j===s.SHORT&&(te=s.RG16I),j===s.INT&&(te=s.RG32I)),P===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(te=s.RGB8UI),j===s.UNSIGNED_SHORT&&(te=s.RGB16UI),j===s.UNSIGNED_INT&&(te=s.RGB32UI),j===s.BYTE&&(te=s.RGB8I),j===s.SHORT&&(te=s.RGB16I),j===s.INT&&(te=s.RGB32I)),P===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),j===s.UNSIGNED_INT&&(te=s.RGBA32UI),j===s.BYTE&&(te=s.RGBA8I),j===s.SHORT&&(te=s.RGBA16I),j===s.INT&&(te=s.RGBA32I)),P===s.RGB&&(j===s.UNSIGNED_SHORT&&Me&&(te=Me.RGB16_EXT),j===s.SHORT&&Me&&(te=Me.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(te=s.R11F_G11F_B10F)),P===s.RGBA){let ne=be?na:rt.getTransfer(ie);j===s.FLOAT&&(te=s.RGBA32F),j===s.HALF_FLOAT&&(te=s.RGBA16F),j===s.UNSIGNED_BYTE&&(te=ne===_t?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Me&&(te=Me.RGBA16_EXT),j===s.SHORT&&Me&&(te=Me.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function b(F,P){let j;return F?P===null||P===Xn||P===As?j=s.DEPTH24_STENCIL8:P===fn?j=s.DEPTH32F_STENCIL8:P===Ar&&(j=s.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Xn||P===As?j=s.DEPTH_COMPONENT24:P===fn?j=s.DEPTH_COMPONENT32F:P===Ar&&(j=s.DEPTH_COMPONENT16),j}function w(F,P){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==Rt&&F.minFilter!==Ht?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function E(F){let P=new WeakRef(F);n.get(F).__ref=P,p.add(P),v.register(F,P,P)}function T(F){let P=n.get(F).__ref;P!==void 0&&(p.delete(P),v.unregister(P))}function A(F){D(F.target)}function L(F){O(F.target)}function D(F){F.removeEventListener("dispose",A),T(F),U(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&l.delete(F)}function O(F){F.removeEventListener("dispose",L),T(F),W(F)}function k(){for(let F of p){let P=F.deref();P!==void 0&&(P.isRenderTarget===!0?O(P):D(P))}p.clear(),l.clear()}function U(F){let P=n.get(F);if(P.__webglInit===void 0)return;let j=F.source,oe=d.get(j);if(oe){let ie=oe[P.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&G(F),Object.keys(oe).length===0&&d.delete(j)}n.remove(F)}function G(F){let P=n.get(F);s.deleteTexture(P.__webglTexture);let j=F.source,oe=d.get(j);delete oe[P.__cacheKey],a.memory.textures--}function W(F){let P=n.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();let j=F.depthTexture;if(j&&j.renderTarget===F&&D(j),F.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(P.__webglFramebuffer[ie]))for(let be=0;be<P.__webglFramebuffer[ie].length;be++)s.deleteFramebuffer(P.__webglFramebuffer[ie][be]);else s.deleteFramebuffer(P.__webglFramebuffer[ie]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[ie])}else{if(Array.isArray(P.__webglFramebuffer))for(let ie=0;ie<P.__webglFramebuffer.length;ie++)s.deleteFramebuffer(P.__webglFramebuffer[ie]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ie=0;ie<P.__webglColorRenderbuffer.length;ie++)P.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[ie]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let oe=F.textures;for(let ie=0,be=oe.length;ie<be;ie++){let Me=n.get(oe[ie]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(oe[ie])}n.remove(F)}let q=0;function J(){q=0}function K(){return q}function ae(F){q=F}function Ne(){let F=q;return F>=i.maxTextures&&ke("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,F}function X(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function fe(F,P){let j=n.get(F);if(F.isVideoTexture&&Tt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&j.__version!==F.version){let oe=F.image;if(oe===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{de(j,F,P);return}}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+P)}function ge(F,P){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){de(j,F,P);return}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+P)}function Re(F,P){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){de(j,F,P);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+P)}function ce(F,P){let j=n.get(F);if(F.version>0&&j.__version!==F.version){we(j,F,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+P)}let Fe={[ei]:s.REPEAT,[Nn]:s.CLAMP_TO_EDGE,[ir]:s.MIRRORED_REPEAT},et={[Rt]:s.NEAREST,[Tr]:s.NEAREST_MIPMAP_NEAREST,[Oa]:s.NEAREST_MIPMAP_LINEAR,[Ht]:s.LINEAR,[gl]:s.LINEAR_MIPMAP_NEAREST,[li]:s.LINEAR_MIPMAP_LINEAR},Be={[Md]:s.NEVER,[Bu]:s.ALWAYS,[Sd]:s.LESS,[Ou]:s.LEQUAL,[wd]:s.EQUAL,[ku]:s.GEQUAL,[Ed]:s.GREATER,[Td]:s.NOTEQUAL};function Qe(F,P){let j=P.magFilter,oe=P.minFilter;if(P.type===fn&&P.format!==ti&&P.format!==ci&&e.has("OES_texture_float_linear")===!1&&((j!==Rt||oe!==Rt&&oe!==Tr)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Rt,oe=oe!==Rt&&oe!==Ht&&P.mipmaps.length>0?Tr:Rt),s.texParameteri(F,s.TEXTURE_WRAP_S,Fe[P.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,Fe[P.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,Fe[P.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,et[j]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,et[oe]),P.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,Be[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Rt||P.minFilter!==Oa&&P.minFilter!==li||P.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ot(F,P){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",A),E(P));let oe=P.source,ie=d.get(oe);ie===void 0&&(ie={},d.set(oe,ie));let be=X(P);if(be!==F.__cacheKey){ie[be]===void 0&&(ie[be]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ie[be].usedTimes++;let Me=ie[F.__cacheKey];Me!==void 0&&(ie[F.__cacheKey].usedTimes--,Me.usedTimes===0&&G(P)),F.__cacheKey=be,F.__webglTexture=ie[be].texture}return j}function se(F,P,j){return Math.floor(Math.floor(F/j)/P)}function ve(F,P,j,oe){let be=F.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,j,oe,P.data);else{be.sort((De,B)=>De.start-B.start);let Me=0;for(let De=1;De<be.length;De++){let B=be[Me],$=be[De],le=B.start+B.count,pe=se($.start,P.width,4),Se=se(B.start,P.width,4);$.start<=le+1&&pe===Se&&se($.start+$.count-1,P.width,4)===pe?B.count=Math.max(B.count,$.start+$.count-B.start):(++Me,be[Me]=$)}be.length=Me+1;let te=t.getParameter(s.UNPACK_ROW_LENGTH),ne=t.getParameter(s.UNPACK_SKIP_PIXELS),_e=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,P.width);for(let De=0,B=be.length;De<B;De++){let $=be[De],le=Math.floor($.start/4),pe=Math.ceil($.count/4),Se=le%P.width,Ee=Math.floor(le/P.width),He=pe,re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(s.TEXTURE_2D,0,Se,Ee,He,re,j,oe,P.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,te),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,_e)}}function de(F,P,j){let oe=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(oe=s.TEXTURE_3D);let ie=ot(F,P),be=P.source;t.bindTexture(oe,F.__webglTexture,s.TEXTURE0+j);let Me=n.get(be);if(be.version!==Me.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let re=rt.getPrimaries(rt.workingColorSpace),$e=P.colorSpace===Gi?null:rt.getPrimaries(P.colorSpace),Oe=P.colorSpace===Gi||re===$e?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment);let ne=_(P.image,!1,i.maxTextureSize);ne=ze(P,ne);let _e=r.convert(P.format,P.colorSpace),De=r.convert(P.type),B=M(P.internalFormat,_e,De,P.normalized,P.colorSpace,P.isVideoTexture);Qe(oe,P);let $,le=P.mipmaps,pe=P.isVideoTexture!==!0,Se=Me.__version===void 0||ie===!0,Ee=be.dataReady,He=w(P,ne);if(P.isDepthTexture)B=b(P.format===ci,P.type),Se&&(pe?t.texStorage2D(s.TEXTURE_2D,1,B,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,B,ne.width,ne.height,0,_e,De,null));else if(P.isDataTexture)if(le.length>0){pe&&Se&&t.texStorage2D(s.TEXTURE_2D,He,B,le[0].width,le[0].height);for(let re=0,$e=le.length;re<$e;re++)$=le[re],pe?Ee&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,$.width,$.height,_e,De,$.data):t.texImage2D(s.TEXTURE_2D,re,B,$.width,$.height,0,_e,De,$.data);P.generateMipmaps=!1}else pe?(Se&&t.texStorage2D(s.TEXTURE_2D,He,B,ne.width,ne.height),Ee&&ve(P,ne,_e,De)):t.texImage2D(s.TEXTURE_2D,0,B,ne.width,ne.height,0,_e,De,ne.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){pe&&Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,B,le[0].width,le[0].height,ne.depth);for(let re=0,$e=le.length;re<$e;re++)if($=le[re],P.format!==On)if(_e!==null)if(pe){if(Ee)if(P.layerUpdates.size>0){let Oe=Yu($.width,$.height,P.format,P.type);for(let Te of P.layerUpdates){let Je=$.data.subarray(Te*Oe/$.data.BYTES_PER_ELEMENT,(Te+1)*Oe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,Te,$.width,$.height,1,_e,Je)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,ne.depth,_e,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,B,$.width,$.height,ne.depth,0,$.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,ne.depth,_e,De,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,B,$.width,$.height,ne.depth,0,_e,De,$.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{pe&&Se&&t.texStorage2D(s.TEXTURE_2D,He,B,le[0].width,le[0].height);for(let re=0,$e=le.length;re<$e;re++)$=le[re],P.format!==On?_e!==null?pe?Ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,$.width,$.height,_e,$.data):t.compressedTexImage2D(s.TEXTURE_2D,re,B,$.width,$.height,0,$.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ee&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,$.width,$.height,_e,De,$.data):t.texImage2D(s.TEXTURE_2D,re,B,$.width,$.height,0,_e,De,$.data)}else if(P.isDataArrayTexture)if(pe){if(Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,B,ne.width,ne.height,ne.depth),Ee)if(P.layerUpdates.size>0){let re=Yu(ne.width,ne.height,P.format,P.type);for(let $e of P.layerUpdates){let Oe=ne.data.subarray($e*re/ne.data.BYTES_PER_ELEMENT,($e+1)*re/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$e,ne.width,ne.height,1,_e,De,Oe)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,De,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,ne.width,ne.height,ne.depth,0,_e,De,ne.data);else if(P.isData3DTexture)pe?(Se&&t.texStorage3D(s.TEXTURE_3D,He,B,ne.width,ne.height,ne.depth),Ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,De,ne.data)):t.texImage3D(s.TEXTURE_3D,0,B,ne.width,ne.height,ne.depth,0,_e,De,ne.data);else if(P.isFramebufferTexture){if(Se)if(pe)t.texStorage2D(s.TEXTURE_2D,He,B,ne.width,ne.height);else{let re=ne.width,$e=ne.height;for(let Oe=0;Oe<He;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,B,re,$e,0,_e,De,null),re>>=1,$e>>=1}}else if(P.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let re=s.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==re){re.appendChild(ne),l.add(P),re.onpaint=Je=>{let Lt=Je.changedElements;for(let En of l)Lt.includes(En.image)&&(En.needsUpdate=!0)},re.requestPaint();return}let $e;try{$e=re.getElementImageDefaultSize(ne)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;re.requestPaint();return}let Oe=Math.ceil($e.width),Te=Math.ceil($e.height);if(Oe===0||Te===0)return;(Se||F.__width!==Oe||F.__height!==Te)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Oe,Te,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Oe,F.__height=Te),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ne,{width:Oe,height:Te}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(le.length>0){if(pe&&Se){let re=Xe(le[0]);t.texStorage2D(s.TEXTURE_2D,He,B,re.width,re.height)}for(let re=0,$e=le.length;re<$e;re++)$=le[re],pe?Ee&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,_e,De,$):t.texImage2D(s.TEXTURE_2D,re,B,_e,De,$);P.generateMipmaps=!1}else if(pe){if(Se){let re=Xe(ne);t.texStorage2D(s.TEXTURE_2D,He,B,re.width,re.height)}Ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,De,ne)}else t.texImage2D(s.TEXTURE_2D,0,B,_e,De,ne);x(P)&&P.mipmapsAutoUpdate===!0&&y(oe),Me.__version=be.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function we(F,P,j){if(P.image.length!==6)return;let oe=ot(F,P),ie=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+j);let be=n.get(ie);if(ie.version!==be.__version||oe===!0){t.activeTexture(s.TEXTURE0+j);let Me=rt.getPrimaries(rt.workingColorSpace),te=P.colorSpace===Gi?null:rt.getPrimaries(P.colorSpace),ne=P.colorSpace===Gi||Me===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let _e=P.isCompressedTexture||P.image[0].isCompressedTexture,De=P.image[0]&&P.image[0].isDataTexture,B=[];for(let Te=0;Te<6;Te++)!_e&&!De?B[Te]=_(P.image[Te],!0,i.maxCubemapSize):B[Te]=De?P.image[Te].image:P.image[Te],B[Te]=ze(P,B[Te]);let $=B[0],le=r.convert(P.format,P.colorSpace),pe=r.convert(P.type),Se=M(P.internalFormat,le,pe,P.normalized,P.colorSpace),Ee=P.isVideoTexture!==!0,He=be.__version===void 0||oe===!0,re=ie.dataReady,$e=w(P,$);Qe(s.TEXTURE_CUBE_MAP,P);let Oe;if(P.isDepthTexture){if(Se=b(P.format===ci,P.type),He)if(Ee)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Se,$.width,$.height);else for(let Te=0;Te<6;Te++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,$.width,$.height,0,le,pe,null)}else if(_e){Ee&&He&&t.texStorage2D(s.TEXTURE_CUBE_MAP,$e,Se,$.width,$.height);for(let Te=0;Te<6;Te++){Oe=B[Te].mipmaps;for(let Je=0;Je<Oe.length;Je++){let Lt=Oe[Je];P.format!==On?le!==null?Ee?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Je,0,0,Lt.width,Lt.height,le,Lt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Je,Se,Lt.width,Lt.height,0,Lt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Je,0,0,Lt.width,Lt.height,le,pe,Lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Je,Se,Lt.width,Lt.height,0,le,pe,Lt.data)}}}else{if(Oe=P.mipmaps,Ee&&He){Oe.length>0&&$e++;let Te=Xe(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,$e,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(De){Ee?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,B[Te].width,B[Te].height,le,pe,B[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,B[Te].width,B[Te].height,0,le,pe,B[Te].data);for(let Je=0;Je<Oe.length;Je++){let En=Oe[Je].image[Te].image;Ee?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Je+1,0,0,En.width,En.height,le,pe,En.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Je+1,Se,En.width,En.height,0,le,pe,En.data)}}else{Ee?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,le,pe,B[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,le,pe,B[Te]);for(let Je=0;Je<Oe.length;Je++){let Lt=Oe[Je];Ee?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Je+1,0,0,le,pe,Lt.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Je+1,Se,le,pe,Lt.image[Te])}}}x(P)&&P.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),be.__version=ie.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function ye(F,P,j,oe,ie,be){let Me=r.convert(j.format,j.colorSpace),te=r.convert(j.type),ne=M(j.internalFormat,Me,te,j.normalized,j.colorSpace),_e=n.get(P),De=n.get(j);if(De.__renderTarget=P,!_e.__hasExternalTextures){let B=Math.max(1,P.width>>be),$=Math.max(1,P.height>>be);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,be,ne,B,$,P.depth,0,Me,te,null):t.texImage2D(ie,be,ne,B,$,0,Me,te,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),me(P)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,ie,De.__webglTexture,0,ct(P)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,ie,De.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(F,P,j){if(s.bindRenderbuffer(s.RENDERBUFFER,F),P.depthBuffer){let oe=P.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,be=b(P.stencilBuffer,ie),Me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;me(P)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(P),be,P.width,P.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(P),be,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,be,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,F)}else{let oe=P.textures;for(let ie=0;ie<oe.length;ie++){let be=oe[ie],Me=r.convert(be.format,be.colorSpace),te=r.convert(be.type),ne=M(be.internalFormat,Me,te,be.normalized,be.colorSpace);me(P)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(P),ne,P.width,P.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(P),ne,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,ne,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(F,P,j){let oe=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(P.depthTexture);ie.__renderTarget=P;let be=oe?P.depthTexture.image[0]:P.depthTexture.image;(!ie.__webglTexture||be.width!==P.width||be.height!==P.height)&&(be.width=P.width,be.height=P.height,P.depthTexture.needsUpdate=!0),oe?ce(P.depthTexture,0):fe(P.depthTexture,0);let Me=ie.__webglTexture,te=ct(P),ne=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,_e=P.depthTexture.format===ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(P.depthTexture.format===ti)me(P)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ne,Me,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ne,Me,0);else if(P.depthTexture.format===ci)me(P)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ne,Me,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ne,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(F){let P=n.get(F),j=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let oe=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),oe){let ie=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),P.__depthDisposeCallback=ie}P.__boundDepthTexture=oe}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if(j)for(let oe=0;oe<6;oe++)Le(P.__webglFramebuffer[oe],F,oe);else F.texture.mipmaps.length>0?Le(P.__webglFramebuffer[0],F,0):Le(P.__webglFramebuffer,F,0);else if(j){P.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[oe]),P.__webglDepthbuffer[oe]===void 0)P.__webglDepthbuffer[oe]=s.createRenderbuffer(),Ie(P.__webglDepthbuffer[oe],F,!1);else{let ie=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=P.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,be)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),Ie(P.__webglDepthbuffer,F,!1);else{let ie=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(F,P,j){let oe=n.get(F);P!==void 0&&ye(oe.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&qe(F)}function lt(F){let P=F.texture,j=n.get(F),oe=n.get(P);F.addEventListener("dispose",L),E(F);let ie=F.textures,be=F.isWebGLCubeRenderTarget===!0,Me=ie.length>1;if(Me||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=P.version,a.memory.textures++),be){j.__webglFramebuffer=[];for(let te=0;te<6;te++)if(P.mipmaps.length>0){j.__webglFramebuffer[te]=[];for(let ne=0;ne<P.mipmaps.length;ne++)j.__webglFramebuffer[te][ne]=s.createFramebuffer()}else j.__webglFramebuffer[te]=s.createFramebuffer()}else{if(P.mipmaps.length>0){j.__webglFramebuffer=[];for(let te=0;te<P.mipmaps.length;te++)j.__webglFramebuffer[te]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Me)for(let te=0,ne=ie.length;te<ne;te++){let _e=n.get(ie[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture(),a.memory.textures++)}if(F.samples>0&&me(F)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){let ne=ie[te];j.__webglColorRenderbuffer[te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[te]);let _e=r.convert(ne.format,ne.colorSpace),De=r.convert(ne.type),B=M(ne.internalFormat,_e,De,ne.normalized,ne.colorSpace,F.isXRRenderTarget===!0),$=ct(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,B,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,j.__webglColorRenderbuffer[te])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(j.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,P);for(let te=0;te<6;te++)if(P.mipmaps.length>0)for(let ne=0;ne<P.mipmaps.length;ne++)ye(j.__webglFramebuffer[te][ne],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else ye(j.__webglFramebuffer[te],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);x(P)?y(s.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let te=0,ne=ie.length;te<ne;te++){let _e=ie[te],De=n.get(_e),B=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(B=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,De.__webglTexture),Qe(B,_e),ye(j.__webglFramebuffer,F,_e,s.COLOR_ATTACHMENT0+te,B,0),x(_e)&&y(B)}t.unbindTexture()}else{let te=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(te=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,oe.__webglTexture),Qe(te,P),P.mipmaps.length>0)for(let ne=0;ne<P.mipmaps.length;ne++)ye(j.__webglFramebuffer[ne],F,P,s.COLOR_ATTACHMENT0,te,ne);else ye(j.__webglFramebuffer,F,P,s.COLOR_ATTACHMENT0,te,0);x(P)?y(te):P.mipmaps.length>0&&s.texParameteri(te,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&qe(F)}function H(F){let P=F.textures;for(let j=0,oe=P.length;j<oe;j++){let ie=P[j];if(x(ie)&&ie.mipmapsAutoUpdate===!0){let be=S(F),Me=n.get(ie).__webglTexture;t.bindTexture(be,Me),y(be),t.unbindTexture()}}}let Et=[];function Ze(F){if(F.samples>0){if(me(F)===!1){let P=F.textures,j=F.width,oe=F.height,ie=s.COLOR_BUFFER_BIT,be=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(F),te=P.length>1;if(te)for(let _e=0;_e<P.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let _e=0;_e<P.length;_e++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let De=n.get(P[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,j,oe,0,0,j,oe,ie,s.NEAREST),o===!0&&(Et.length=0,Et.push(s.COLOR_ATTACHMENT0+_e),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Et.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<P.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let De=n.get(P[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&o){let P=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function ct(F){return Math.min(i.maxSamples,F.samples)}function me(F){let P=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Tt(F){let P=a.render.frame;h.get(F)!==P&&(h.set(F,P),F.update())}function ze(F,P){let j=F.colorSpace,oe=F.format,ie=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==gn&&j!==Gi&&(rt.getTransfer(j)===_t?(oe!==On||ie!==Sn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",j)),P}function Xe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(u.width=F.naturalWidth||F.width,u.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(u.width=F.displayWidth,u.height=F.displayHeight):(u.width=F.width,u.height=F.height),u}this.allocateTextureUnit=Ne,this.resetTextureUnits=J,this.getTextureUnits=K,this.setTextureUnits=ae,this.setTexture2D=fe,this.setTexture2DArray=ge,this.setTexture3D=Re,this.setTextureCube=ce,this.rebindTextures=tt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=me,this.dispose=k}function cy(s,e){function t(n,i=Gi){let r,a=rt.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===vl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pu)return s.BYTE;if(n===Iu)return s.SHORT;if(n===Ar)return s.UNSIGNED_SHORT;if(n===xl)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===Kn)return s.HALF_FLOAT;if(n===Nu)return s.ALPHA;if(n===Fu)return s.RGB;if(n===On)return s.RGBA;if(n===ti)return s.DEPTH_COMPONENT;if(n===ci)return s.DEPTH_STENCIL;if(n===yl)return s.RED;if(n===_l)return s.RED_INTEGER;if(n===ns)return s.RG;if(n===Ml)return s.RG_INTEGER;if(n===Sl)return s.RGBA_INTEGER;if(n===ka||n===Ba||n===za||n===Ga)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===El||n===Tl||n===Al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Ha||n===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Fl||n===Ul||n===Ol||n===kl||n===Bl||n===zl||n===Gl||n===Hl||n===Vl||n===Wl||n===ql||n===Xl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Yl||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===$l||n===Va||n===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:uy,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends ni{constructor(e,t){super();let n=this,i=null,r=1,a=null,c="local-floor",o=1,u=null,h=null,l=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new rh,m={},_=t.getContextAttributes(),x=null,y=null,S=[],M=[],b=new he,w=null,E=null,T=new Gt;T.viewport=new gt;let A=new Gt;A.viewport=new gt;let L=[T,A],D=new pl,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let fe=S[X];return fe===void 0&&(fe=new cr,S[X]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(X){let fe=S[X];return fe===void 0&&(fe=new cr,S[X]=fe),fe.getGripSpace()},this.getHand=function(X){let fe=S[X];return fe===void 0&&(fe=new cr,S[X]=fe),fe.getHandSpace()};function U(X){let fe=M.indexOf(X.inputSource);if(fe===-1)return;let ge=S[fe];ge!==void 0&&(ge.update(X.inputSource,X.frame,u||a),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",W);for(let X=0;X<S.length;X++){let fe=M[X];fe!==null&&(M[X]=null,S[X].disconnect(fe))}O=null,k=null,g.reset();for(let X in m)delete m[X];if(e.setRenderTarget(x),d=null,f=null,l=null,i=null,y=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),E!==null){let X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){c=X,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return l===null&&v&&(l=new XRWebGLBinding(i,t)),l},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",G),i.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Re=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?ci:ti,Re=_.stencil?As:Xn);let Fe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};l=this.getBinding(),f=l.createProjectionLayer(Fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Rn(f.textureWidth,f.textureHeight,{format:On,type:Sn,depthTexture:new Ii(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Rn(d.framebufferWidth,d.framebufferHeight,{format:On,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),u=null,a=await i.requestReferenceSpace(c),Ne.setContext(i),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(X){for(let fe=0;fe<X.removed.length;fe++){let ge=X.removed[fe],Re=M.indexOf(ge);Re>=0&&(M[Re]=null,S[Re].disconnect(ge))}for(let fe=0;fe<X.added.length;fe++){let ge=X.added[fe],Re=M.indexOf(ge);if(Re===-1){for(let Fe=0;Fe<S.length;Fe++)if(Fe>=M.length){M.push(ge),Re=Fe;break}else if(M[Fe]===null){M[Fe]=ge,Re=Fe;break}if(Re===-1)break}let ce=S[Re];ce&&ce.connect(ge)}}function q(X,fe){fe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(fe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let fe=X.near,ge=X.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),D.near=A.near=T.near=fe,D.far=A.far=T.far=ge,(O!==D.near||k!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=X.layers.mask|6,T.layers.mask=D.layers.mask&-5,A.layers.mask=D.layers.mask&-3;let Re=X.parent,ce=D.cameras;q(D,Re);for(let Fe=0;Fe<ce.length;Fe++)q(ce[Fe],Re);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),J(X,D,Re)};function J(X,fe,ge){ge===null?X.matrix.copy(fe.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(fe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(fe.projectionMatrix),X.projectionMatrixInverse.copy(fe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(X){o=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(X){return m[X]};let K=null;function ae(X,fe){if(h=fe.getViewerPose(u||a),p=fe,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Re=!1;ge.length!==D.cameras.length&&(D.cameras.length=0,Re=!0);for(let Be=0;Be<ge.length;Be++){let Qe=ge[Be],ot=null;if(d!==null)ot=d.getViewport(Qe);else{let ve=l.getViewSubImage(f,Qe);ot=ve.viewport,Be===0&&(e.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(y))}let se=L[Be];se===void 0&&(se=new Gt,se.layers.enable(Be),se.viewport=new gt,L[Be]=se),se.matrix.fromArray(Qe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Qe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ot.x,ot.y,ot.width,ot.height),Be===0&&(D.matrix.copy(se.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Re===!0&&D.cameras.push(se)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){l=n.getBinding();let Be=l.getDepthInformation(ge[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,i.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),l=n.getBinding();for(let Be=0;Be<ge.length;Be++){let Qe=ge[Be].camera;if(Qe){let ot=m[Qe];ot||(ot=new fa,m[Qe]=ot);let se=l.getCameraImage(Qe);ot.sourceTexture=se}}}}for(let ge=0;ge<S.length;ge++){let Re=M[ge],ce=S[ge];Re!==null&&ce!==void 0&&ce.update(Re,fe,u||a)}K&&K(X,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Ne=new ap;Ne.setAnimationLoop(ae),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}},fy=new je,gp=new Ye;gp.set(-1,0,0,0,1,0,0,0,1);function dy(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Xu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,x,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),l(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?o(g,m,_,x):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),x=_.envMap,y=_.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,_,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function l(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function py(s,e,t,n){let i={},r={};function a(_,x){let y=x.program;n.uniformBlockBinding(_,y,i[_.id])}function c(_,x){let y=i[_.id];y===void 0&&(p(_),y=o(_),i[_.id]=y,_.addEventListener("dispose",g));let S=x.program;n.updateUBOMapping(_,S);let M=e.render.frame;r[_.id]!==M&&(u(_),r[_.id]=M)}function o(_){let x=s.createBuffer(),y=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,y,S),s.bindBuffer(s.UNIFORM_BUFFER,null),x}function u(_){let x=i[_.id],y=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let M=0,b=y.length;M<b;M++){let w=y[M];if(Array.isArray(w))for(let E=0,T=w.length;E<T;E++)h(w[E],M,E,S);else h(w,M,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,x,y,S){if(f(_,x,y,S)===!0){let M=_.__offset,b=_.value;if(Array.isArray(b)){let w=0;for(let E=0;E<b.length;E++){let T=b[E],A=v(T,!0);l(T,_.__data,w),w+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else l(b,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,_.__data)}}function l(_,x,y){typeof _=="number"||typeof _=="boolean"?x[y]=_:_.isMatrix3?(x[y]=_.elements[0],x[y+1]=_.elements[1],x[y+2]=_.elements[2],x[y+3]=0,x[y+4]=_.elements[3],x[y+5]=_.elements[4],x[y+6]=_.elements[5],x[y+7]=0,x[y+8]=_.elements[6],x[y+9]=_.elements[7],x[y+10]=_.elements[8],x[y+11]=0):ArrayBuffer.isView(_)?x.set(_.subarray(0,x.length-y),y):_.toArray(x,y)}function f(_,x,y,S){let M=_.value,b=x+"_"+y;if(Array.isArray(M)){S[b]===void 0&&(S[b]=[]);let w=S[b],E=!1;for(let T=0;T<M.length;T++)d(M[T],w,T)===!0&&(E=!0);return E}return d(M,S,b)}function d(_,x,y){if(x[y]===void 0)return typeof _=="number"||typeof _=="boolean"?x[y]=_:ArrayBuffer.isView(_)?x[y]=_.slice():x[y]=_.clone(),!0;{let S=x[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return x[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let x=_.uniforms,y=0,S=16;for(let b=0,w=x.length;b<w;b++){let E=Array.isArray(x[b])?x[b]:[x[b]];for(let T=0,A=E.length;T<A;T++){let L=E[T],D=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(x[b])||Array.isArray(L.value),k=y;for(let G=0,W=D.length;G<W;G++){let q=D[G],J=v(q,O),K=y%S,ae=K%J.boundary,Ne=K+ae;y+=ae,Ne!==0&&S-Ne<J.storage&&(y+=S-Ne),G===0&&(k=y),y+=J.storage}let U=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new U((y-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let M=y%S;return M>0&&(y+=S-M),_.__size=y,_.__cache={},this}function v(_,x){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",_),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let x=_.target;x.removeEventListener("dispose",g),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:c,dispose:m}}var my=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function gy(){return ui===null&&(ui=new mr(my,16,16,ns,Kn),ui.name="DFG_LUT",ui.minFilter=Ht,ui.magFilter=Ht,ui.wrapS=Nn,ui.wrapT=Nn,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var ac=class{constructor(e={}){let{canvas:t=Ad(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([Sl,Ml,_l]),m=new Set([Sn,Xn,Ar,As,vl,bl]),_=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,b=[],w=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,L=null,D=null,O=null,k=null;this._outputColorSpace=wt;let U=0,G=0,W=null,q=-1,J=null,K=new gt,ae=new gt,Ne=null,X=new Ge(0),fe=0,ge=t.width,Re=t.height,ce=1,Fe=null,et=null,Be=new gt(0,0,ge,Re),Qe=new gt(0,0,ge,Re),ot=!1,se=new Zi,ve=new Jo,de=!1,we=!1,ye=new je,Ie=new z,Le=new gt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function lt(){return W===null?ce:1}let H=n;function Et(I,V){return t.getContext(I,V)}let Ze,ct,me,Tt,ze,Xe,F,P,j,oe,ie,be,Me,te,ne,_e,De,B,$,le,pe,Se,Ee;try{let I={alpha:!0,depth:i,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),H===null){let V="webgl2";if(H=Et(V,I),H===null)throw Et(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(I){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),We("WebGLRenderer: "+I.message),I}function He(){Ze=new Av(H),Ze.init(),pe=new cy(H,Ze),ct=new gv(H,Ze,e,pe),me=new oy(H,Ze),ct.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),D=H.createFramebuffer(),O=H.createFramebuffer(),k=H.createFramebuffer(),Tt=new Pv(H),ze=new Kb,Xe=new ly(H,Ze,me,ze,ct,pe,Tt),F=new Tv(T),P=new Cg(H),Se=new pv(H,P),j=new Rv(H,P,Tt,Se),oe=new Lv(H,j,P,Se,Tt),B=new Iv(H,ct,Xe),ne=new xv(ze),ie=new Xb(T,F,Ze,ct,Se,ne),be=new dy(T,ze),Me=new Yb,te=new ty(Ze),De=new dv(T,F,me,oe,p,o),_e=new ay(T,oe,ct),Ee=new py(H,Tt,ct,me),$=new mv(H,Ze,Tt),le=new Cv(H,Ze,Tt),Tt.programs=ie.programs,T.capabilities=ct,T.extensions=Ze,T.properties=ze,T.renderLists=Me,T.shadowMap=_e,T.state=me,T.info=Tt}v!==Sn&&(E=new Nv(v,t.width,t.height,c,i,r));let re=new ah(T,H);this.xr=re,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=Ze.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ze.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(I){I===void 0||I===ce||(ce=I,this.setSize(ge,Re,!1))},this.getSize=function(I){return I.set(ge,Re)},this.setSize=function(I,V,R=!0){if(re.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=I,Re=V,t.width=Math.floor(I*ce),t.height=Math.floor(V*ce),R===!0&&(t.style.width=I+"px",t.style.height=V+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(ge*ce,Re*ce).floor()},this.setDrawingBufferSize=function(I,V,R){ge=I,Re=V,ce=R,t.width=Math.floor(I*R),t.height=Math.floor(V*R),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,I,V)},this.setEffects=function(I){if(v===Sn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let V=0;V<I.length;V++)if(I[V].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(K)},this.getViewport=function(I){return I.copy(Be)},this.setViewport=function(I,V,R,C){I.isVector4?Be.set(I.x,I.y,I.z,I.w):Be.set(I,V,R,C),me.viewport(K.copy(Be).multiplyScalar(lt()).round())},this.getScissor=function(I){return I.copy(Qe)},this.setScissor=function(I,V,R,C){I.isVector4?Qe.set(I.x,I.y,I.z,I.w):Qe.set(I,V,R,C),me.scissor(ae.copy(Qe).multiplyScalar(lt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(I){me.setScissorTest(ot=I)},this.setOpaqueSort=function(I){Fe=I},this.setTransparentSort=function(I){et=I},this.getClearColor=function(I){return I.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(I=!0,V=!0,R=!0){let C=0;if(I){let N=!1;if(W!==null){let Y=W.texture.format;N=g.has(Y)}if(N){let Y=W.texture.type,ee=m.has(Y),Q=De.getClearColor(),Z=De.getClearAlpha(),ue=Q.r,xe=Q.g,Ce=Q.b;ee?(_[0]=ue,_[1]=xe,_[2]=Ce,_[3]=Z,H.clearBufferuiv(H.COLOR,0,_)):(x[0]=ue,x[1]=xe,x[2]=Ce,x[3]=Z,H.clearBufferiv(H.COLOR,0,x))}else C|=H.COLOR_BUFFER_BIT}V&&(C|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(C|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&H.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),L=I},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),E!==null&&E.dispose(),De.dispose(),Me.dispose(),te.dispose(),Xe.dispose(),ze.dispose(),F.dispose(),oe.dispose(),j.dispose(),Se.dispose(),Ee.dispose(),ie.dispose(),re.dispose(),re.removeEventListener("sessionstart",Or),re.removeEventListener("sessionend",ks),Qt.stop()};function $e(I){I.preventDefault(),ia("WebGLRenderer: Context Lost."),A=!0}function Oe(){ia("WebGLRenderer: Context Restored."),A=!1;let I=Tt.autoReset,V=_e.enabled,R=_e.autoUpdate,C=_e.needsUpdate,N=_e.type;He(),Tt.autoReset=I,_e.enabled=V,_e.autoUpdate=R,_e.needsUpdate=C,_e.type=N}function Te(I){We("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Je(I){let V=I.target;V.removeEventListener("dispose",Je),Lt(V)}function Lt(I){En(I),ze.remove(I)}function En(I){let V=ze.get(I).programs;V!==void 0&&(V.forEach(function(R){ie.releaseProgram(R)}),(I.isShaderMaterial||I.isNodeMaterial)&&ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,R,C,N,Y){V===null&&(V=qe);let ee=N.isMesh&&N.matrixWorld.determinantAffine()<0,Q=Ec(I,V,R,C,N);me.setMaterial(C,ee);let Z=R.index,ue=1;if(C.wireframe===!0){if(Z=j.getWireframeAttribute(R),Z===void 0)return;ue=2}let xe=R.drawRange,Ce=R.attributes.position,Ae=xe.start*ue,Ve=(xe.start+xe.count)*ue;Y!==null&&(Ae=Math.max(Ae,Y.start*ue),Ve=Math.min(Ve,(Y.start+Y.count)*ue)),Z!==null?(Ae=Math.max(Ae,0),Ve=Math.min(Ve,Z.count)):Ce!=null&&(Ae=Math.max(Ae,0),Ve=Math.min(Ve,Ce.count));let ut=Ve-Ae;if(ut<0||ut===1/0)return;Se.setup(N,C,Q,R,Z);let pt,bt=$;if(Z!==null&&(pt=P.get(Z),bt=le,bt.setIndex(pt)),N.isMesh)C.wireframe===!0?(me.setLineWidth(C.wireframeLinewidth*lt()),bt.setMode(H.LINES)):bt.setMode(H.TRIANGLES);else if(N.isLine){let an=C.linewidth;an===void 0&&(an=1),me.setLineWidth(an*lt()),N.isLineSegments?bt.setMode(H.LINES):N.isLineLoop?bt.setMode(H.LINE_LOOP):bt.setMode(H.LINE_STRIP)}else N.isPoints?bt.setMode(H.POINTS):N.isSprite&&bt.setMode(H.TRIANGLES);if(N.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))bt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let an=N._multiDrawStarts,Ue=N._multiDrawCounts,pn=N._multiDrawCount,yt=Z?P.get(Z).bytesPerElement:1,as=ze.get(C).currentProgram.getUniforms();for(let on=0;on<pn;on++)as.setValue(H,"_gl_DrawID",on),bt.render(an[on]/yt,Ue[on])}else if(N.isInstancedMesh)bt.renderInstances(Ae,ut,N.count);else if(R.isInstancedBufferGeometry){let an=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,Ue=Math.min(R.instanceCount,an);bt.renderInstances(Ae,ut,Ue)}else bt.render(Ae,ut)};function zn(I,V,R,C){L!==null&&I.isNodeMaterial&&L.setObject(C,I),de===!0&&ne.setState(I,R,!1),I.transparent===!0&&I.side===Wt&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,yi(I,V,C),I.side=ai,I.needsUpdate=!0,yi(I,V,C),I.side=Wt):yi(I,V,C)}this.compile=function(I,V,R=null){R===null&&(R=I),L!==null&&L.renderStart(I,V,R),M=te.get(R),M.init(V),w.push(M),R.traverseVisible(function(N){N.isLight&&N.layers.test(V.layers)&&(M.pushLight(N),N.castShadow&&M.pushShadow(N))}),I!==R&&I.traverseVisible(function(N){N.isLight&&N.layers.test(V.layers)&&(M.pushLight(N),N.castShadow&&M.pushShadow(N))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),we=this.localClippingEnabled,de=ne.init(this.clippingPlanes,we),de===!0&&ne.setGlobalState(this.clippingPlanes,V),L!==null&&_e.render(M.state.shadowsArray,R,V);let C=new Set;return I.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let Y=N.material;if(Y)if(Array.isArray(Y))for(let ee=0;ee<Y.length;ee++){let Q=Y[ee];zn(Q,R,V,N),C.add(Q)}else zn(Y,R,V,N),C.add(Y)}),M=w.pop(),L!==null&&L.renderEnd(),C},this.compileAsync=function(I,V,R=null){let C=this.compile(I,V,R);return new Promise(N=>{function Y(){if(C.forEach(function(ee){let Z=ze.get(ee).currentProgram;(Z===void 0||Z.isReady())&&C.delete(ee)}),C.size===0){N(I);return}setTimeout(Y,10)}Ze.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let Ur=null;function vi(I){Ur&&Ur(I)}function Or(){Qt.stop()}function ks(){Qt.start()}let Qt=new ap;Qt.setAnimationLoop(vi),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(I){Ur=I,re.setAnimationLoop(I),I===null?Qt.stop():Qt.start()},re.addEventListener("sessionstart",Or),re.addEventListener("sessionend",ks),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L!==null&&L.renderStart(I,V);let R=re.enabled===!0&&re.isPresenting===!0,C=E!==null&&(W===null||R)&&E.begin(T,W);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(V),V=re.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,V,W),M=te.get(I,w.length),M.init(V),M.state.textureUnits=Xe.getTextureUnits(),w.push(M),ye.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ve.setFromArrayCamera(V):se.setFromProjectionMatrix(ye,Fn,V.reversedDepth),we=this.localClippingEnabled,de=ne.init(this.clippingPlanes,we),S=Me.get(I,b.length),S.init(),b.push(S),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let ee=T.xr.getDepthSensingMesh();ee!==null&&Bs(ee,V,-1/0,T.sortObjects)}Bs(I,V,0,T.sortObjects),S.finish(),L!==null&&L.updateLights(M.state.lightsArray),T.sortObjects===!0&&S.sort(Fe,et),tt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,tt&&De.addToRenderList(S,I),this.info.autoReset===!0&&this.info.reset(),de===!0&&ne.beginShadows();let N=M.state.shadowsArray;if(_e.render(N,I,V),de===!0&&ne.endShadows(),(C&&E.hasRenderPass())===!1){let ee=S.opaque,Q=S.transmissive;if(M.setupLights(),V.isArrayCamera){let Z=V.cameras;if(Q.length>0)for(let ue=0,xe=Z.length;ue<xe;ue++){let Ce=Z[ue];Ut(ee,Q,I,Ce)}tt&&De.render(I);for(let ue=0,xe=Z.length;ue<xe;ue++){let Ce=Z[ue];kr(S,I,Ce,Ce.viewport)}}else Q.length>0&&Ut(ee,Q,I,V),tt&&De.render(I),kr(S,I,V)}W!==null&&G===0&&(Xe.updateMultisampleRenderTarget(W),Xe.updateRenderTargetMipmap(W)),C&&E.end(T),I.isScene===!0&&I.onAfterRender(T,I,V),Se.resetDefaultState(),q=-1,J=null,w.pop(),w.length>0?(M=w[w.length-1],Xe.setTextureUnits(M.state.textureUnits),de===!0&&ne.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,L!==null&&L.renderEnd()};function Bs(I,V,R,C){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)R=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let ee=V.isArrayCamera?ve:se;if(!I.frustumCulled||I.intersectsFrustum(ee)){C&&Le.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ye);let Q=oe.update(I),Z=I.material;Z.visible&&S.push(I,Q,Z,R,Le.z,null,V)}}else if(I.isMesh||I.isLine||I.isPoints){let ee=V.isArrayCamera?ve:se;if(!I.frustumCulled||I.intersectsFrustum(ee)){let Q=oe.update(I),Z=I.material;if(C&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Le.copy(I.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),Le.copy(Q.boundingSphere.center)),Le.applyMatrix4(I.matrixWorld).applyMatrix4(ye)),Array.isArray(Z)){let ue=Q.groups;for(let xe=0,Ce=ue.length;xe<Ce;xe++){let Ae=ue[xe],Ve=Z[Ae.materialIndex];Ve&&Ve.visible&&S.push(I,Q,Ve,R,Le.z,Ae,V)}}else Z.visible&&S.push(I,Q,Z,R,Le.z,null,V)}}}let Y=I.children;for(let ee=0,Q=Y.length;ee<Q;ee++)Bs(Y[ee],V,R,C)}function kr(I,V,R,C){let{opaque:N,transmissive:Y,transparent:ee}=I;M.setupLightsView(R),de===!0&&ne.setGlobalState(T.clippingPlanes,R),C&&me.viewport(K.copy(C)),N.length>0&&bi(N,V,R),Y.length>0&&bi(Y,V,R),ee.length>0&&bi(ee,V,R),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ut(I,V,R,C){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[C.id]===void 0){let Ae=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[C.id]=new Rn(1,1,{generateMipmaps:!0,type:Ae?Kn:Sn,minFilter:li,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Y=M.state.transmissionRenderTarget[C.id],ee=C.viewport||K;Y.setSize(ee.z*T.transmissionResolutionScale,ee.w*T.transmissionResolutionScale);let Q=T.getRenderTarget(),Z=T.getActiveCubeFace(),ue=T.getActiveMipmapLevel();T.setRenderTarget(Y),T.getClearColor(X),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),tt&&De.render(R);let xe=T.toneMapping;T.toneMapping=oi;let Ce=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),M.setupLightsView(C),de===!0&&ne.setGlobalState(T.clippingPlanes,C),bi(I,R,C),Xe.updateMultisampleRenderTarget(Y),Xe.updateRenderTargetMipmap(Y),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ve=0,ut=V.length;Ve<ut;Ve++){let pt=V[Ve],{object:bt,geometry:an,material:Ue,group:pn}=pt;if(Ue.side===Wt&&bt.layers.test(C.layers)){let yt=Ue.side;Ue.side=sn,Ue.needsUpdate=!0,Yn(bt,R,C,an,Ue,pn),Ue.side=yt,Ue.needsUpdate=!0,Ae=!0}}Ae===!0&&(Xe.updateMultisampleRenderTarget(Y),Xe.updateRenderTargetMipmap(Y))}T.setRenderTarget(Q,Z,ue),T.setClearColor(X,fe),Ce!==void 0&&(C.viewport=Ce),T.toneMapping=xe}function bi(I,V,R){let C=V.isScene===!0?V.overrideMaterial:null;for(let N=0,Y=I.length;N<Y;N++){let ee=I[N],{object:Q,geometry:Z,group:ue}=ee,xe=ee.material;xe.allowOverride===!0&&C!==null&&(xe=C),Q.layers.test(R.layers)&&Yn(Q,V,R,Z,xe,ue)}}function Yn(I,V,R,C,N,Y){L!==null&&N.isNodeMaterial&&L.setObject(I,N),I.onBeforeRender(T,V,R,C,N,Y),I.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),N.onBeforeRender(T,V,R,C,I,Y),N.transparent===!0&&N.side===Wt&&N.forceSinglePass===!1?(N.side=sn,N.needsUpdate=!0,T.renderBufferDirect(R,V,C,N,I,Y),N.side=ai,N.needsUpdate=!0,T.renderBufferDirect(R,V,C,N,I,Y),N.side=Wt):T.renderBufferDirect(R,V,C,N,I,Y),I.onAfterRender(T,V,R,C,N,Y)}function Hi(I){let V=0;for(let R of I)R.texture!==null&&V++;return V}function yi(I,V,R){V.isScene!==!0&&(V=qe);let C=ze.get(I),N=M.state.lights,Y=M.state.shadowsArray,ee=N.state.version,Q=ie.getParameters(I,N.state,Y,V,R,M.state.lightProbeGridArray),Z=ie.getProgramCacheKey(Q),ue=C.programs;C.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?V.environment:null,C.fog=V.fog;let xe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;C.envMap=F.get(I.envMap||C.environment,xe),C.envMapRotation=C.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,ue===void 0&&(I.addEventListener("dispose",Je),ue=new Map,C.programs=ue,C.programVariants=new Map);let Ce=ue.get(Z);if(Ce!==void 0){if(C.currentProgram===Ce&&C.lightsStateVersion===ee)return Br(I,Q),Ce}else Q.uniforms=ie.getUniforms(I),L!==null&&I.isNodeMaterial&&L.build(I,R,Q),I.onBeforeCompile(Q,T),Ce=ie.acquireProgram(Q,Z),ue.set(Z,Ce),C.uniforms=Q.uniforms;let Ae=C.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ae.clippingPlanes=ne.uniform),Br(I,Q),C.needsLights=io(I),C.lightsStateVersion=ee,C.needsLights&&(Ae.ambientLightColor.value=N.state.ambient,Ae.sunLights.value=N.state.sun,Ae.sunLightShadows.value=N.state.sunShadow,Ae.directionalLights.value=N.state.directional,Ae.directionalLightShadows.value=N.state.directionalShadow,Ae.spotLights.value=N.state.spot,Ae.spotLightShadows.value=N.state.spotShadow,Ae.rectAreaLights.value=N.state.rectArea,Ae.ltc_1.value=N.state.rectAreaLTC1,Ae.ltc_2.value=N.state.rectAreaLTC2,Ae.pointLights.value=N.state.point,Ae.pointLightShadows.value=N.state.pointShadow,Ae.hemisphereLights.value=N.state.hemi,Ae.sunShadowMatrix.value=N.state.sunShadowMatrix,Ae.sunShadowCascade.value=N.state.sunShadowCascade,Ae.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ae.spotLightMatrix.value=N.state.spotLightMatrix,Ae.spotLightMap.value=N.state.spotLightMap,Ae.pointShadowMatrix.value=N.state.pointShadowMatrix),C.numLightProbeGrids=Hi(M.state.lightProbeGridArray),C.currentProgram=Ce,C.uniformsList=null,Ce}function Vi(I,V,R,C,N){let Y=ze.get(I),ee=Y.currentProgram.id+","+C+","+N,Q=Y.programVariants.get(ee);return Q===void 0?(Q=yi(I,V,R),Y.programVariants.set(ee,Q)):(Y.currentProgram=Q,Y.uniformsList=null,Y.outputColorSpace=C,Y.toneMapping=N),Q}function zs(I){if(I.uniformsList===null){let V=I.currentProgram.getUniforms();I.uniformsList=Cr.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function Br(I,V){let R=ze.get(I);R.outputColorSpace=V.outputColorSpace,R.batching=V.batching,R.batchingColor=V.batchingColor,R.instancing=V.instancing,R.instancingColor=V.instancingColor,R.instancingMorph=V.instancingMorph,R.skinning=V.skinning,R.morphTargets=V.morphTargets,R.morphNormals=V.morphNormals,R.morphColors=V.morphColors,R.morphTargetsCount=V.morphTargetsCount,R.numClippingPlanes=V.numClippingPlanes,R.numIntersection=V.numClipIntersection,R.vertexAlphas=V.vertexAlphas,R.vertexTangents=V.vertexTangents,R.toneMapping=V.toneMapping}function Ec(I,V,R,C,N){V.isScene!==!0&&(V=qe),Xe.resetTextureUnits();let Y=V.fog,ee=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Q=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:rt.workingColorSpace,Z=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,ue=F.get(C.envMap||ee,Z),xe=C.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,Ce=!!R.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),Ae=!!R.morphAttributes.position,Ve=!!R.morphAttributes.normal,ut=!!R.morphAttributes.color,pt=oi;C.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(pt=T.toneMapping);let bt=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,an=bt!==void 0?bt.length:0,Ue=ze.get(C),pn=M.state.lights;if(de===!0&&(we===!0||I!==J)){let Ct=I===J&&C.id===q;ne.setState(C,I,Ct)}let yt=!1,as=!1;C.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==pn.state.version||N.isBatchedMesh&&Ue.batching===!1||!N.isBatchedMesh&&Ue.batching===!0||N.isBatchedMesh&&Ue.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&Ue.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&Ue.instancing===!1||!N.isInstancedMesh&&Ue.instancing===!0||N.isSkinnedMesh&&Ue.skinning===!1||!N.isSkinnedMesh&&Ue.skinning===!0||N.isInstancedMesh&&Ue.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ue.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ue.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ue.instancingMorph===!1&&N.morphTexture!==null||Ue.envMap!==ue||C.fog===!0&&Ue.fog!==Y||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ne.numPlanes||Ue.numIntersection!==ne.numIntersection)||Ue.vertexAlphas!==xe||Ue.vertexTangents!==Ce||Ue.morphTargets!==Ae||Ue.morphNormals!==Ve||Ue.morphColors!==ut||Ue.morphTargetsCount!==an||Ue.numLightProbeGrids!==Hi(M.state.lightProbeGridArray)?yt=!0:(Ue.outputColorSpace!==Q||Ue.toneMapping!==pt)&&(as=!0):(yt=!0,Ue.__version=C.version);let on=Ue.currentProgram;(yt===!0||as===!0)&&(on=as===!0?Vi(C,V,N,Q,pt):yi(C,V,N),L&&C.isNodeMaterial&&L.onUpdateProgram(C,on,Ue));let so=!1,Wi=!1,os=!1,mt=on.getUniforms(),Kt=Ue.uniforms;if(me.useProgram(on.program)&&(so=!0,Wi=!0,os=!0),C.id!==q&&(q=C.id,Wi=!0),so||J!==I){me.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),mt.setValue(H,"projectionMatrix",I.projectionMatrix),mt.setValue(H,"viewMatrix",I.matrixWorldInverse);let zt=mt.map.cameraPosition;zt!==void 0&&zt.setValue(H,Ie.setFromMatrixPosition(I.matrixWorld)),ct.logarithmicDepthBuffer&&mt.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&mt.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),J!==I&&(J=I,Wi=!0,os=!0)}if(Ue.needsLights&&(pn.state.sunShadowMap.length>0&&mt.setValue(H,"sunShadowMap",pn.state.sunShadowMap,Xe),pn.state.directionalShadowMap.length>0&&mt.setValue(H,"directionalShadowMap",pn.state.directionalShadowMap,Xe),pn.state.spotShadowMap.length>0&&mt.setValue(H,"spotShadowMap",pn.state.spotShadowMap,Xe),pn.state.pointShadowMap.length>0&&mt.setValue(H,"pointShadowMap",pn.state.pointShadowMap,Xe)),N.isSkinnedMesh){mt.setOptional(H,N,"bindMatrix"),mt.setOptional(H,N,"bindMatrixInverse");let Ct=N.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),mt.setValue(H,"boneTexture",Ct.boneTexture,Xe))}N.isBatchedMesh&&(mt.setOptional(H,N,"batchingTexture"),mt.setValue(H,"batchingTexture",N._matricesTexture,Xe),mt.setOptional(H,N,"batchingIdTexture"),mt.setValue(H,"batchingIdTexture",N._indirectTexture,Xe),mt.setOptional(H,N,"batchingColorTexture"),N._colorsTexture!==null&&mt.setValue(H,"batchingColorTexture",N._colorsTexture,Xe));let Gn=R.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&B.update(N,R,on),(Wi||Ue.receiveShadow!==N.receiveShadow)&&(Ue.receiveShadow=N.receiveShadow,mt.setValue(H,"receiveShadow",N.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&V.environment!==null&&(Kt.envMapIntensity.value=V.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=gy()),Wi){if(mt.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ue.needsLights&&Tc(Kt,os),Y&&C.fog===!0&&be.refreshFogUniforms(Kt,Y),be.refreshMaterialUniforms(Kt,C,ce,Re,M.state.transmissionRenderTarget[I.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Ct=y,zt=0;for(let Jn of M.state.lightProbeGridArray)Jn.texture!==null&&(Ct.textures[zt]=Jn.texture,Ct.min[zt]=Jn.boundingBox.min,Ct.max[zt]=Jn.boundingBox.max,Ct.resolution[zt]=Jn.resolution,Ct.intensity[zt]=Jn.intensity,zt++);for(let Jn in Ct)Ct[Jn].length=zt;Kt.probesSH.value=Ct.textures,Kt.probesMin.value=Ct.min,Kt.probesMax.value=Ct.max,Kt.probesResolution.value=Ct.resolution,Kt.probesIntensity.value=Ct.intensity}Cr.upload(H,zs(Ue),Kt,Xe)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(Cr.upload(H,zs(Ue),Kt,Xe),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&mt.setValue(H,"center",N.center),mt.setValue(H,"modelViewMatrix",N.modelViewMatrix),mt.setValue(H,"normalMatrix",N.normalMatrix),mt.setValue(H,"modelMatrix",N.matrixWorld),C.uniformsGroups!==void 0){let Ct=C.uniformsGroups;for(let zt=0,Jn=Ct.length;zt<Jn;zt++){let jh=Ct[zt];Ee.update(jh,on),Ee.bind(jh,on)}}return on}function Tc(I,V){I.ambientLightColor.needsUpdate=V,I.sunLights.needsUpdate=V,I.sunLightShadows.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function io(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(I,V,R){let C=ze.get(I);C.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),ze.get(I.texture).__webglTexture=V,ze.get(I.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:R,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,V){let R=ze.get(I);R.__webglFramebuffer=V,R.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(I,V=0,R=0){W=I,U=V,G=R;let C=null,N=!1,Y=!1;if(I){let Q=ze.get(I);if(Q.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(H.FRAMEBUFFER,Q.__webglFramebuffer),K.copy(I.viewport),ae.copy(I.scissor),Ne=I.scissorTest,me.viewport(K),me.scissor(ae),me.setScissorTest(Ne),q=-1;return}else if(Q.__webglFramebuffer===void 0)Xe.setupRenderTarget(I);else if(Q.__hasExternalTextures)Xe.rebindTextures(I,ze.get(I.texture).__webglTexture,ze.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let xe=I.depthTexture;if(Q.__boundDepthTexture!==xe){if(xe!==null&&ze.has(xe)&&(I.width!==xe.image.width||I.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(I)}}let Z=I.texture;(Z.isData3DTexture||Z.isDataArrayTexture||Z.isCompressedArrayTexture)&&(Y=!0);let ue=ze.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ue[V])?C=ue[V][R]:C=ue[V],N=!0):I.samples>0&&Xe.useMultisampledRTT(I)===!1?C=ze.get(I).__webglMultisampledFramebuffer:Array.isArray(ue)?C=ue[R]:C=ue,K.copy(I.viewport),ae.copy(I.scissor),Ne=I.scissorTest}else K.copy(Be).multiplyScalar(ce).round(),ae.copy(Qe).multiplyScalar(ce).round(),Ne=ot;if(R!==0&&(C=D),me.bindFramebuffer(H.FRAMEBUFFER,C)&&me.drawBuffers(I,C),me.viewport(K),me.scissor(ae),me.setScissorTest(Ne),N){let Q=ze.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Q.__webglTexture,R)}else if(Y){let Q=V;for(let Z=0;Z<I.textures.length;Z++){let ue=ze.get(I.textures[Z]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Z,ue.__webglTexture,R,Q)}}else if(I!==null&&R!==0){let Q=ze.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Q.__webglTexture,R)}q=-1};function zr(I){let V=ze.get(I);return(V.__readFormat!==I.format||V.__readType!==I.type)&&(V.__readFormat=I.format,V.__readType=I.type,V.__formatReadable=ct.textureFormatReadable(I.format),V.__typeReadable=ct.textureTypeReadable(I.type)),V}this.readRenderTargetPixels=function(I,V,R,C,N,Y,ee,Q=0){if(!(I&&I.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z=ze.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ee!==void 0&&(Z=Z[ee]),Array.isArray(Z)&&(Z=Z[0]),Z){let ue=me.getBoundFramebuffer(H.READ_FRAMEBUFFER);me.bindFramebuffer(H.READ_FRAMEBUFFER,Z);try{let xe=I.textures[Q],Ce=xe.format,Ae=xe.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Q);let Ve=zr(xe);if(Ve.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-C&&R>=0&&R<=I.height-N&&H.readPixels(V,R,C,N,pe.convert(Ce),pe.convert(Ae),Y)}finally{me.bindFramebuffer(H.READ_FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(I,V,R,C,N,Y,ee,Q=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z=ze.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ee!==void 0&&(Z=Z[ee]),Array.isArray(Z)&&(Z=Z[0]),Z)if(V>=0&&V<=I.width-C&&R>=0&&R<=I.height-N){let ue=me.getBoundFramebuffer(H.READ_FRAMEBUFFER);me.bindFramebuffer(H.READ_FRAMEBUFFER,Z);let xe=I.textures[Q],Ce=xe.format,Ae=xe.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Q);let Ve=zr(xe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ut),H.bufferData(H.PIXEL_PACK_BUFFER,Y.byteLength,H.STREAM_READ),H.readPixels(V,R,C,N,pe.convert(Ce),pe.convert(Ae),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(H.READ_FRAMEBUFFER,ue);let pt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Cd(H,pt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ut),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Y),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ut),H.deleteSync(pt),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,V=null,R=0){let C=Math.pow(2,-R),N=Math.floor(I.image.width*C),Y=Math.floor(I.image.height*C),ee=V!==null?V.x:0,Q=V!==null?V.y:0;Xe.setTexture2D(I,0),me.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,R,0,0,ee,Q,N,Y),me.unbindTexture()},this.copyTextureToTexture=function(I,V,R=null,C=null,N=0,Y=0){let ee,Q,Z,ue,xe,Ce,Ae,Ve,ut,pt=I.isCompressedTexture?I.mipmaps[Y]:I.image;if(R!==null)ee=R.max.x-R.min.x,Q=R.max.y-R.min.y,Z=R.isBox3?R.max.z-R.min.z:1,ue=R.min.x,xe=R.min.y,Ce=R.isBox3?R.min.z:0;else{let mt=Math.pow(2,-N);ee=Math.floor(I.width*mt),Q=Math.floor(I.height*mt),I.isDataArrayTexture?Z=pt.depth:I.isData3DTexture?Z=Math.floor(pt.depth*mt):Z=1,ue=0,xe=0,Ce=0}C!==null?(Ae=C.x,Ve=C.y,ut=C.z):(Ae=0,Ve=0,ut=0);let bt=pe.convert(V.format),an=pe.convert(V.type),Ue;V.isData3DTexture?(Xe.setTexture3D(V,0),Ue=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Xe.setTexture2DArray(V,0),Ue=H.TEXTURE_2D_ARRAY):(Xe.setTexture2D(V,0),Ue=H.TEXTURE_2D),me.activeTexture(H.TEXTURE0),me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),me.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let pn=me.getParameter(H.UNPACK_ROW_LENGTH),yt=me.getParameter(H.UNPACK_IMAGE_HEIGHT),as=me.getParameter(H.UNPACK_SKIP_PIXELS),on=me.getParameter(H.UNPACK_SKIP_ROWS),so=me.getParameter(H.UNPACK_SKIP_IMAGES);me.pixelStorei(H.UNPACK_ROW_LENGTH,pt.width),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,pt.height),me.pixelStorei(H.UNPACK_SKIP_PIXELS,ue),me.pixelStorei(H.UNPACK_SKIP_ROWS,xe),me.pixelStorei(H.UNPACK_SKIP_IMAGES,Ce);let Wi=I.isDataArrayTexture||I.isData3DTexture,os=V.isDataArrayTexture||V.isData3DTexture;if(I.isDepthTexture){let mt=ze.get(I),Kt=ze.get(V),Gn=ze.get(mt.__renderTarget),Ct=ze.get(Kt.__renderTarget);me.bindFramebuffer(H.READ_FRAMEBUFFER,Gn.__webglFramebuffer),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let zt=0;zt<Z;zt++)Wi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(I).__webglTexture,N,Ce+zt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(V).__webglTexture,Y,ut+zt)),H.blitFramebuffer(ue,xe,ue+ee,xe+Q,Ae,Ve,Ae+ee,Ve+Q,H.DEPTH_BUFFER_BIT,H.NEAREST);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(N!==0||I.isRenderTargetTexture||ze.has(I)){let mt=ze.get(I),Kt=ze.get(V);me.bindFramebuffer(H.READ_FRAMEBUFFER,O),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let Gn=0;Gn<Z;Gn++)Wi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mt.__webglTexture,N,Ce+Gn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mt.__webglTexture,N),os?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Kt.__webglTexture,Y,ut+Gn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Kt.__webglTexture,Y),N!==0?H.blitFramebuffer(ue,xe,ue+ee,xe+Q,Ae,Ve,Ae+ee,Ve+Q,H.COLOR_BUFFER_BIT,H.NEAREST):os?H.copyTexSubImage3D(Ue,Y,Ae,Ve,ut+Gn,ue,xe,ee,Q):H.copyTexSubImage2D(Ue,Y,Ae,Ve,ue,xe,ee,Q);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else os?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Ue,Y,Ae,Ve,ut,ee,Q,Z,bt,an,pt.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ue,Y,Ae,Ve,ut,pt.width,pt.height,Z,bt,pt.data):H.texSubImage3D(Ue,Y,Ae,Ve,ut,ee,Q,Z,bt,an,pt):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Y,Ae,Ve,ee,Q,bt,an,pt.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Y,Ae,Ve,pt.width,pt.height,bt,pt.data):H.texSubImage2D(H.TEXTURE_2D,Y,Ae,Ve,ee,Q,bt,an,pt);me.pixelStorei(H.UNPACK_ROW_LENGTH,pn),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,yt),me.pixelStorei(H.UNPACK_SKIP_PIXELS,as),me.pixelStorei(H.UNPACK_SKIP_ROWS,on),me.pixelStorei(H.UNPACK_SKIP_IMAGES,so),Y===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ue),me.unbindTexture()},this.initRenderTarget=function(I){ze.get(I).__webglFramebuffer===void 0&&Xe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Xe.setTextureCube(I,0):I.isData3DTexture?Xe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Xe.setTexture2DArray(I,0):Xe.setTexture2D(I,0),me.unbindTexture()},this.resetState=function(){U=0,G=0,W=null,me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function Ja(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},c=s[0].morphTargetsRelative,o=new Mt;o.morphTargetsRelative=c;let u=0;for(let h=0;h<s.length;++h){let l=s[h],f=0,d=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in l.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(l.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in l.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(l.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(l.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=l.index.count;else if(l.attributes.position!==void 0)p=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(u,p,h),u+=p}}if(t){let h=0,l=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)l.push(d.getX(p)+h);h+=s[f].attributes.position.count}o.setIndex(l)}for(let h in r){let l=xp(r[h]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,l)}for(let h in a){let l=a[h][0].length;if(l!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let f=0;f<l;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let p=xp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function xp(s){let e,t,n,i=-1,r=0;for(let u=0;u<s.length;++u){let h=s[u];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let l=h.isInterleavedBufferAttribute?fn:h.gpuType;if(i===-1&&(i=l),i!==l)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),c=new At(a,t,n),o=0;for(let u=0;u<s.length;++u){let h=s[u];if(h.isInterleavedBufferAttribute){let l=o/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let v=h.getComponent(f,p);c.setComponent(f+l,p,v)}}else a.set(h.array,o);o+=h.count*t}return i!==void 0&&(c.gpuType=i),c}var xy=new Float64Array(1),bM=new Int32Array(xy.buffer);function oh(s,e){if(e===Uu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Rr||e===Wa){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Rr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function vp(s){let e=new Map,t=new Map,n=s.clone();return bp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),c=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=c.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function bp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)bp(s.children[n],e.children[n],t)}var cc=class extends ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new uc(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new uc(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let u=Bi.extractUrlBase(e);a=Bi.resolveURL(u,this.path)}else a=Bi.extractUrlBase(e);this.manager.itemStart(e);let c=function(u){i?i(u):console.error(u),r.manager.itemError(e),r.manager.itemEnd(e)},o=new _r(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(u){try{r.parse(u,a,function(h){t(h),r.manager.itemEnd(e)},c)}catch(h){c(h)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},c={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===wp){try{a[at.KHR_BINARY_GLTF]=new Ch(e)}catch(l){i&&i(l);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Uh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let l=this.pluginCallbacks[h](u);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[l.name]=l,a[l.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let l=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(l){case at.KHR_MATERIALS_UNLIT:a[l]=new fh;break;case at.KHR_DRACO_MESH_COMPRESSION:a[l]=new Ph(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[l]=new Ih;break;case at.KHR_MESH_QUANTIZATION:a[l]=new Lh;break;default:f.indexOf(l)>=0&&c[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}u.setExtensions(a),u.setPlugins(c),u.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function vy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Nt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hh=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],u,h=new Ge(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],gn);let l=o.range!==void 0?o.range:0;switch(o.type){case"directional":u=new es(h),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new ki(h),u.distance=l;break;case"spot":u=new Pa(h),u.distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,u.angle=o.spot.outerConeAngle,u.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return u.position.set(0,0,0),fi(u,o),o.intensity!==void 0&&(u.intensity=o.intensity),u.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(u),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(o){return n._getNodeRef(t.cache,c,o)})}},fh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let i=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(i)}},dh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(r,r)}return Promise.all(i)}},mh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},gh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},xh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},vh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,wt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},bh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},yh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],gn),Promise.all(i)}},_h=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],gn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,wt)),Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},wh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Eh=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Th=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=i.images[a.source],o=n.textureLoader;if(c.uri){let u=n.options.manager.getHandler(c.uri);u!==null&&(o=u)}return n.loadTextureImage(e,a.source,o)}},Ah=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=i.images[a.source],o=n.textureLoader;if(c.uri){let u=n.options.manager.getHandler(c.uri);u!==null&&(o=u)}return n.loadTextureImage(e,a.source,o)}},uc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let o=i.byteOffset||0,u=i.byteLength||0,h=i.count,l=i.byteStride,f=new Uint8Array(c,o,u);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,l,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*l);return a.decodeGltfBuffer(new Uint8Array(d),h,l,f,i.mode,i.filter),d})})}else return null}},Rh=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let u of i.primitives)if(u.mode!==kn.TRIANGLES&&u.mode!==kn.TRIANGLE_STRIP&&u.mode!==kn.TRIANGLE_FAN&&u.mode!==void 0)return null;let a=n.extensions[this.name].attributes,c=[],o={};for(let u in a)c.push(this.parser.getDependency("accessor",a[u]).then(h=>(o[u]=h,o[u])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(u=>{let h=u.pop(),l=h.isGroup?h.children:[h],f=u[0].count,d=[];for(let p of l){let v=new je,g=new z,m=new en,_=new z(1,1,1),x=new vs(p.geometry,p.material,f);for(let S=0;S<f;S++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,S),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,S),o.SCALE&&_.fromBufferAttribute(o.SCALE,S),x.setMatrixAt(S,v.compose(g,m,_));let y=null;for(let S in o)if(S==="_COLOR_0"){let M=o[S];x.instanceColor=new Ri(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let b=x.geometry;y=new Mt,y.name=b.name;for(let w in b.attributes)y.setAttribute(w,b.attributes[w]);for(let w in b.morphAttributes)y.morphAttributes[w]=b.morphAttributes[w];b.index!==null&&y.setIndex(b.index),y.morphTargetsRelative=b.morphTargetsRelative;for(let w of b.groups)y.addGroup(w.start,w.count,w.materialIndex);b.boundingBox!==null&&(y.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(y.boundingSphere=b.boundingSphere.clone()),y.drawRange.start=b.drawRange.start,y.drawRange.count=b.drawRange.count,y.userData=Object.assign({},b.userData),x.geometry=y}let M=o[S];y.setAttribute(S,new Ri(M.array,M.itemSize,M.normalized))}Pt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},wp="glTF",Za=12,yp={JSON:1313821514,BIN:5130562},Ch=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Za,r=new DataView(e,Za),a=0;for(;a<i;){let c=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===yp.JSON){let u=new Uint8Array(e,Za+a,c);this.content=n.decode(u)}else if(o===yp.BIN){let u=Za+a;this.body=e.slice(u,u+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ph=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},o={},u={};for(let h in a){let l=Nh[h]||h.toLowerCase();c[l]=a[h]}for(let h in e.attributes){let l=Nh[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Dr[f.componentType];u[l]=d.name,o[l]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(l,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let v=d.attributes[p],g=o[p];g!==void 0&&(v.normalized=g)}l(d)},c,u,gn,f)})})}},Ih=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Lh=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},hc=class extends si{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=c*2,u=c*3,h=i-t,l=(n-t)/h,f=l*l,d=f*l,p=e*u,v=p-u,g=-2*d+3*f,m=d-f,_=1-g,x=m-f+l;for(let y=0;y!==c;y++){let S=a[v+y+c],M=a[v+y+o]*h,b=a[p+y+c],w=a[p+y]*h;r[y]=_*S+x*M+g*b+m*w}return r}},by=new en,Dh=class extends hc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return by.fromArray(r).normalize().toArray(r),r}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_p={9728:Rt,9729:Ht,9984:Tr,9985:gl,9986:Oa,9987:li},Mp={33071:Nn,33648:ir,10497:ei},lh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yy={CUBICSPLINE:void 0,LINEAR:ms,STEP:ps},ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _y(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),s.DefaultMaterial}function Ps(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function My(s,e,t){let n=!1,i=!1,r=!1;for(let u=0,h=e.length;u<h;u++){let l=e[u];if(l.POSITION!==void 0&&(n=!0),l.NORMAL!==void 0&&(i=!0),l.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],c=[],o=[];for(let u=0,h=e.length;u<h;u++){let l=e[u];if(n){let f=l.POSITION!==void 0?t.getDependency("accessor",l.POSITION):s.attributes.position;a.push(f)}if(i){let f=l.NORMAL!==void 0?t.getDependency("accessor",l.NORMAL):s.attributes.normal;c.push(f)}if(r){let f=l.COLOR_0!==void 0?t.getDependency("accessor",l.COLOR_0):s.attributes.color;o.push(f)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o)]).then(function(u){let h=u[0],l=u[1],f=u[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=l),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Sy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wy(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uh(t.attributes):e=s.indices+":"+uh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+uh(s.targets[n]);return e}function uh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Fh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ey(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ty=new je,Uh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let o=c.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,r=c.indexOf("Firefox")>-1,a=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new _s(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ia(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _r(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let c={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ps(r,c,i),fi(c,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(c)})).then(function(){for(let o of c.scenes)o.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let c=0,o=a.length;c<o;c++)e[a[c]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,c)=>{let o=this.associations.get(a);o!=null&&this.associations.set(c,o);for(let[u,h]of a.children.entries())r(h,c.children[u])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Bi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=lh[i.type],c=Dr[i.componentType],o=i.normalized===!0,u=new c(i.count*a);return Promise.resolve(new At(u,a,o))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],o=lh[i.type],u=Dr[i.componentType],h=u.BYTES_PER_ELEMENT,l=h*o,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,v,g;if(d&&d!==l){let m=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,x=t.cache.get(_);x||(v=new u(c,m*d,i.count*d/h),x=new fr(v,d/h),t.cache.add(_,x)),g=new dr(x,o,f%d/h,p)}else c===null?v=new u(i.count*o):v=new u(c,f,i.count*o),g=new At(v,o,p);if(i.sparse!==void 0){let m=lh.SCALAR,_=Dr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,S=new _(a[1],x,i.sparse.count*m),M=new u(a[2],y,i.sparse.count*o);c!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,w=S.length;b<w;b++){let E=S[b];if(g.setX(E,M[b*o]),o>=2&&g.setY(E,M[b*o+1]),o>=3&&g.setZ(E,M[b*o+2]),o>=4&&g.setW(E,M[b*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],c=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(c=o)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],c=r.images[t],o=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let u=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||c.name||"",h.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(h.name=c.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=_p[f.magFilter]||Ht,h.minFilter=_p[f.minFilter]||li,h.wrapS=Mp[f.wrapS]||ei,h.wrapT=Mp[f.wrapT]||ei,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rt&&h.minFilter!==Ht,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=u,u}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],c=self.URL||self.webkitURL,o=a.uri||"",u=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(f){u=!0;let d=new Blob([f],{type:a.mimeType});return o=c.createObjectURL(d),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(o).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let m=new Vt(g);m.needsUpdate=!0,d(m)}),t.load(Bi.resolveURL(f,r.path),v,void 0,p)})})}let l=h.then(function(f){return u===!0&&c.revokeObjectURL(o),fi(f,a),f.userData.mimeType=a.mimeType||Ey(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),f});return this.sourceCache[e]=l,l}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let o=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,o)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new xr,un.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(c,o)),n=o}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new gr,un.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(c,o)),n=o}if(i||r||a){let c="ClonedMaterial:"+n.uuid+":";i&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let o=this.cache.get(c);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(c,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return dt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,c={},o=r.extensions||{},u=[];if(o[at.KHR_MATERIALS_UNLIT]){let l=i[at.KHR_MATERIALS_UNLIT];a=l.getMaterialType(),u.push(l.extendParams(c,r,t))}else{let l=r.pbrMetallicRoughness||{};if(c.color=new Ge(1,1,1),c.opacity=1,Array.isArray(l.baseColorFactor)){let f=l.baseColorFactor;c.color.setRGB(f[0],f[1],f[2],gn),c.opacity=f[3]}l.baseColorTexture!==void 0&&u.push(t.assignTexture(c,"map",l.baseColorTexture,wt)),c.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,c.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(c,"metalnessMap",l.metallicRoughnessTexture)),u.push(t.assignTexture(c,"roughnessMap",l.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=Wt);let h=r.alphaMode||ch.OPAQUE;if(h===ch.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,h===ch.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==tn&&(u.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let l=r.normalTexture.scale;c.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&a!==tn&&(u.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==tn){let l=r.emissiveFactor;c.emissive=new Ge().setRGB(l[0],l[1],l[2],gn)}return r.emissiveTexture!==void 0&&a!==tn&&u.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,wt)),Promise.all(u).then(function(){let l=new a(c);return r.name&&(l.name=r.name),fi(l,r),t.associations.set(l,{materials:e}),r.extensions&&Ps(i,l,r),l})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(c){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(o){return Sp(o,c,t)})}let a=[];for(let c=0,o=e.length;c<o;c++){let u=e[c],h=wy(u),l=i[h];if(l)a.push(l.promise);else{let f;u.extensions&&u.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(u):f=Sp(new Mt,u,t),u.mode===kn.TRIANGLE_STRIP?f=f.then(d=>oh(d,Wa)):u.mode===kn.TRIANGLE_FAN&&(f=f.then(d=>oh(d,Rr))),i[h]={primitive:u,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,c=[];for(let o=0,u=a.length;o<u;o++){let h=a[o].material===void 0?_y(this.cache):this.getDependency("material",a[o].material);c.push(h)}return c.push(t.loadGeometries(a)),Promise.all(c).then(async function(o){let u=o.slice(0,o.length-1),h=o[o.length-1],l=[];for(let d=0,p=h.length;d<p;d++){let v=h[d],g=a[d],m,_=u[d];if(g.mode===kn.TRIANGLES||g.mode===kn.TRIANGLE_STRIP||g.mode===kn.TRIANGLE_FAN||g.mode===void 0){let x=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");x&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=x&&y?new aa(v,_):new Ke(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===kn.LINES)m=new la(v,_);else if(g.mode===kn.LINE_STRIP)m=new bs(v,_);else if(g.mode===kn.LINE_LOOP)m=new ca(v,_);else if(g.mode===kn.POINTS)m=new Ci(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Sy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),fi(m,r),g.extensions&&Ps(i,m,g),t.assignFinalMaterial(m),l.push(m)}for(let d=0,p=l.length;d<p;d++)t.associations.set(l[d],{meshes:e,primitives:d});if(l.length===1)return r.extensions&&Ps(i,l[0],r),l[0];let f=new ht;r.extensions&&Ps(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=l.length;d<p;d++)f.add(l[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(tc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ss(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,c=[],o=[];for(let u=0,h=a.length;u<h;u++){let l=a[u];if(l){c.push(l);let f=new je;r!==null&&f.fromArray(r.array,u*16),o.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new oa(c,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],c=[],o=[],u=[],h=[];for(let l=0,f=i.channels.length;l<f;l++){let d=i.channels[l],p=i.samplers[d.sampler],v=d.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),c.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",_)),u.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o),Promise.all(u),Promise.all(h)]).then(function(l){let f=l[0],d=l[1],p=l[2],v=l[3],g=l[4],m=[];for(let x=0,y=f.length;x<y;x++){let S=f[x],M=d[x],b=p[x],w=v[x],E=g[x];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let T=n._createAnimationTracks(S,M,b,w,E);if(T)for(let A=0;A<T.length;A++)m.push(T[A])}let _=new Aa(r,void 0,m);return fi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let o=0,u=i.weights.length;o<u;o++)c.morphTargetInfluences[o]=i.weights[o]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],c=i.children||[];for(let u=0,h=c.length;u<h;u++)a.push(n.getDependency("node",c[u]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),o]).then(function(u){let h=u[0],l=u[1],f=u[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Ty)});for(let d=0,p=l.length;d<p;d++)h.add(l[d]);if(h.userData.pivot!==void 0&&l.length>0){let d=h.userData.pivot,p=l[0];h.pivot=new z().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",c=[],o=i._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return o&&c.push(o),r.camera!==void 0&&c.push(i.getDependency("camera",r.camera).then(function(u){return i._getNodeRef(i.cameraCache,r.camera,u)})),i._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){c.push(u)}),this.nodeCache[e]=Promise.all(c).then(function(u){let h;if(r.isBone===!0?h=new pr:u.length>1?h=new ht:u.length===1?h=u[0]:h=new Pt,h!==u[0])for(let l=0,f=u.length;l<f;l++)h.add(u[l]);if(r.name&&(h.userData.name=r.name,h.name=a),fi(h,r),r.extensions&&Ps(n,h,r),r.matrix!==void 0){let l=new je;l.fromArray(r.matrix),h.applyMatrix4(l)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let l=i.associations.get(h);i.associations.set(h,{...l})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ht;n.name&&(r.name=i.createUniqueName(n.name)),fi(r,n),n.extensions&&Ps(t,r,n);let a=n.nodes||[],c=[];for(let o=0,u=a.length;o<u;o++)c.push(i.getDependency("node",a[o]));return Promise.all(c).then(function(o){for(let h=0,l=o.length;h<l;h++){let f=o[h];f.parent!==null?r.add(vp(f)):r.add(f)}let u=h=>{let l=new Map;for(let[f,d]of i.associations)(f instanceof un||f instanceof Vt)&&l.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&l.set(f,d)}),l};return i.associations=u(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],c=e.name?e.name:e.uuid,o=[];function u(d){d.morphTargetInfluences&&o.push(d.name?d.name:d.uuid)}is[r.path]===is.weights?(u(e),e.isGroup&&e.children.forEach(u)):o.push(c);let h;switch(is[r.path]){case is.weights:h=Fi;break;case is.rotation:h=Ui;break;case is.translation:case is.scale:h=Qi;break;default:n.itemSize===1?h=Fi:h=Qi;break}let l=i.interpolation!==void 0?yy[i.interpolation]:ms,f=this._getArrayFromAccessor(n);for(let d=0,p=o.length;d<p;d++){let v=new h(o[d]+"."+is[r.path],t.array,f,l);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fh(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ui?Dh:hc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ay(s,e,t){let n=e.attributes,i=new Pn;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],o=c.min,u=c.max;if(o!==void 0&&u!==void 0){if(i.set(new z(o[0],o[1],o[2]),new z(u[0],u[1],u[2])),c.normalized){let h=Fh(Dr[c.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new z,o=new z;for(let u=0,h=r.length;u<h;u++){let l=r[u];if(l.POSITION!==void 0){let f=t.json.accessors[l.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=Fh(Dr[f.componentType]);o.multiplyScalar(v)}c.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(c)}s.boundingBox=i;let a=new bn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Sp(s,e,t){let n=e.attributes,i=[];function r(a,c){return t.getDependency("accessor",a).then(function(o){s.setAttribute(c,o)})}for(let a in n){let c=Nh[a]||a.toLowerCase();c in s.attributes||i.push(r(n[a],c))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(c){s.setIndex(c)});i.push(a)}return rt.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),fi(s,e),Ay(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?My(s,e.targets,t):s})}var Ep=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?c(e):c(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function c(m){for(var _=new Uint8Array(m.length),x=0;x<m.length;++x){var y=m.charCodeAt(x);_[x]=y>96?y-97:y>64?y-39:y+4}for(var S=0,x=0;x<m.length;++x)_[S++]=_[x]<60?n[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,S)}function o(m,_,x,y,S,M,b){var w=m.exports.sbrk,E=y+3&-4,T=w(E*S),A=w(M.length),L=new Uint8Array(m.exports.memory.buffer);L.set(M,A);var D=_(T,y,S,A,M.length);if(D==0&&b&&b(T,E,S),x.set(L.subarray(T,T+y*S)),w(T-w(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var u={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},l=[],f=0;function d(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(x){var y=x.data;_.pending-=y.count,_.requests[y.id][y.action](y.value),delete _.requests[y.id]},_}function p(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),x=new Blob([_],{type:"text/javascript"}),y=URL.createObjectURL(x),S=l.length;S<m;++S)l[S]=d(y);for(var S=m;S<l.length;++S)l[S].object.postMessage({});l.length=m,URL.revokeObjectURL(y)}function v(m,_,x,y,S){for(var M=l[0],b=1;b<l.length;++b)l[b].pending<M.pending&&(M=l[b]);return new Promise(function(w,E){var T=new Uint8Array(x),A=++f;M.pending+=m,M.requests[A]={resolve:w,reject:E},M.object.postMessage({id:A,count:m,size:_,source:T,mode:y,filter:S},[T.buffer])})}function g(m){var _=m.data;self.ready.then(function(x){if(!_.id)return self.close();try{var y=new Uint8Array(_.count*_.size);o(x,x.exports[_.mode],y,_.count,_.size,_.source,x.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:y},[y.buffer])}catch(S){self.postMessage({id:_.id,count:_.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,x,y,S){o(r,r.exports.meshopt_decodeVertexBuffer,m,_,x,y,r.exports[u[S]])},decodeIndexBuffer:function(m,_,x,y){o(r,r.exports.meshopt_decodeIndexBuffer,m,_,x,y)},decodeIndexSequence:function(m,_,x,y){o(r,r.exports.meshopt_decodeIndexSequence,m,_,x,y)},decodeGltfBuffer:function(m,_,x,y,S,M){o(r,r.exports[h[S]],m,_,x,y,r.exports[u[M]])},decodeGltfBufferAsync:function(m,_,x,y,S){return l.length>0?v(m,_,x,h[y],u[S]):a.then(function(){var M=new Uint8Array(m*_);return o(r,r.exports[h[y]],M,m,_,x,r.exports[u[S]]),M})}}})();var fc=class extends xs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new yn;e.deleteAttribute("uv");let t=new dt({side:sn}),n=new dt,i=new ki(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new vs(e,n,6),c=new Pt;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),a.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),a.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),a.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),a.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),a.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),a.setMatrixAt(5,c.matrix),this.add(a);let o=new Ke(e,Nr(50));o.position.set(-16.116,14.37,8.208),o.scale.set(.1,2.428,2.739),this.add(o);let u=new Ke(e,Nr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let h=new Ke(e,Nr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let l=new Ke(e,Nr(43));l.position.set(-.462,8.89,14.52),l.scale.set(4.38,5.441,.088),this.add(l);let f=new Ke(e,Nr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ke(e,Nr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Nr(s){return new Di({color:0,emissive:16777215,emissiveIntensity:s})}var Wp=$p(Tp(),1);var Is={u:144,pay:16,w:2048,h:1280,e:{baklava:{h:[2,3],k:[0,0,320,464],p:[47,23,271,23,279,24,287,28,295,36,298,44,298,419,291,432,282,438,272,440,48,440,40,439,32,435,24,427,21,419,21,44,28,31,37,25]},semaver_r:{h:[2,3],k:[320,0,320,464],p:[86,47,93,48,100,52,104,60,118,71,131,72,140,77,149,90,150,104,146,114,140,121,126,128,127,141,141,166,167,170,180,178,186,186,197,185,205,188,210,192,214,200,213,220,243,222,253,230,257,240,257,280,249,292,238,297,224,295,216,288,212,281,211,265,152,266,144,322,133,357,136,368,136,379,143,383,147,388,150,396,150,407,150,413,147,419,155,424,156,432,154,438,146,441,94,445,54,444,29,441,21,438,19,435,20,424,27,420,25,413,26,392,30,385,39,379,39,368,42,359,35,338,26,295,22,253,22,214,28,181,34,165,48,141,49,127,42,115,41,109,29,97,23,83,22,74,26,65,34,61,40,61,48,65,53,74,70,61,75,52]},saz_r:{h:[2,3],k:[640,0,320,464],p:[106,28,119,28,124,32,132,32,139,36,143,44,142,53,145,59,144,69,135,77,124,78,122,83,156,322,168,330,217,338,242,347,252,356,257,373,255,387,251,395,239,408,230,414,212,422,188,429,131,438,85,441,56,437,33,425,26,416,21,402,23,386,33,373,55,360,63,351,74,351,94,341,105,329,71,88,68,86,61,88,53,87,45,81,41,53,48,44,55,42,62,35]},galata:{h:[1,3],k:[960,0,176,464],p:[84,25,91,25,99,30,102,37,102,43,135,80,144,86,146,90,146,108,144,112,138,116,138,145,150,148,154,157,153,181,149,186,148,194,142,199,142,389,148,392,152,398,152,425,150,429,144,433,91,437,36,434,27,431,23,425,23,398,27,392,33,389,33,199,27,194,26,186,21,177,22,153,28,146,37,145,37,116,33,114,29,108,29,90,72,44,76,30]},pasaport:{h:[2,2],k:[1136,0,320,320],p:[50,18,258,18,269,23,279,35,290,43,295,56,295,278,288,293,279,299,271,300,73,301,63,299,53,292,45,291,32,281,28,274,26,264,26,47,27,39,32,29,40,22]},zeytinyagi:{h:[1,2],k:[1456,0,176,320],p:[66,22,110,22,117,26,121,31,122,66,115,75,115,120,127,127,135,135,139,142,142,154,142,271,138,285,139,290,136,294,128,296,110,297,55,297,39,294,36,290,36,280,33,270,33,153,40,135,48,127,60,120,60,75,53,65,53,34,58,26]},truva:{h:[2,2],k:[1632,0,320,320],p:[85,23,106,24,119,44,128,47,134,52,135,60,139,66,139,73,142,77,141,85,145,91,144,99,147,103,146,114,149,118,149,126,147,129,151,136,148,146,152,152,149,164,152,167,263,168,281,176,288,183,294,193,297,202,297,224,293,238,286,245,292,251,294,256,294,268,290,275,284,279,277,280,271,293,260,299,248,299,242,296,236,290,232,280,211,280,182,280,178,290,172,296,165,299,153,299,147,296,141,290,137,280,87,280,83,290,77,296,70,299,58,299,49,294,42,280,30,276,25,268,25,256,27,251,32,246,45,244,47,241,47,231,40,223,36,211,36,195,44,178,47,153,53,129,36,124,27,116,22,103,23,91,27,81,37,70,74,42,80,27]},lale:{h:[3,2],k:[0,464,464,320],p:[229,21,234,21,240,24,254,45,264,32,271,27,278,27,285,32,287,38,288,62,286,82,283,92,288,90,301,78,312,78,317,85,314,119,333,114,328,105,322,82,323,46,326,32,331,25,344,25,349,30,357,44,370,29,378,23,385,23,390,26,402,50,420,34,431,36,435,42,435,63,431,85,422,107,408,125,396,134,377,143,332,148,307,156,297,162,297,175,242,290,235,295,227,295,221,290,166,175,166,162,156,156,135,149,112,145,89,144,64,132,50,120,41,107,34,92,28,62,28,42,30,38,36,34,47,36,61,50,71,29,76,24,85,23,89,25,105,44,116,27,121,24,130,24,137,32,141,55,140,88,135,105,130,114,149,119,146,84,151,78,160,77,179,93,180,92,177,82,175,62,176,38,179,31,185,27,192,27,198,31,209,45,220,28]},tiftik:{h:[2,2],k:[464,464,320,320],p:[109,19,131,21,150,29,161,38,168,52,169,66,164,79,157,86,158,87,165,87,173,91,185,89,200,91,208,87,220,87,228,91,240,89,255,91,263,87,275,87,287,93,295,104,296,127,292,149,292,157,295,167,294,195,279,227,267,239,267,267,269,269,282,271,285,274,285,286,278,290,265,292,222,294,116,294,80,290,74,288,72,285,71,278,74,272,104,266,104,247,94,239,89,229,86,214,75,207,70,200,63,173,61,173,59,179,54,183,44,182,36,173,31,163,28,143,22,132,22,119,39,80,50,60,65,49,86,28,97,22]},balon:{h:[2,2],k:[784,464,320,320],p:[155,22,164,22,188,30,212,43,231,60,242,76,248,89,252,106,253,121,249,147,236,177,221,197,195,220,189,252,192,258,192,286,190,290,183,296,164,297,136,296,129,290,127,285,127,258,130,252,124,220,98,197,82,175,71,151,66,123,67,106,72,87,78,74,88,60,113,39,126,32]},caydanlik:{h:[3,2],k:[1104,464,464,320],p:[226,24,238,24,248,31,252,39,252,50,248,57,263,66,276,78,284,94,286,106,292,114,297,127,296,143,286,162,311,164,320,171,325,179,344,176,372,176,383,178,405,187,412,192,425,207,430,220,431,235,428,248,419,263,403,276,390,282,377,285,375,292,376,301,374,302,312,307,199,308,128,306,87,301,87,286,121,281,111,259,109,244,39,205,31,194,30,183,37,173,48,169,57,169,81,173,126,192,140,178,143,171,148,166,155,163,177,163,176,106,179,94,187,78,200,66,215,57,211,49,211,39,215,31]},tursu:{h:[1,2],k:[1568,464,176,320],p:[38,32,137,32,145,35,151,41,155,49,154,93,147,104,148,271,143,285,137,292,125,299,114,301,61,301,53,300,42,295,36,290,29,279,27,270,28,104,21,93,21,60,19,52,24,41,30,35]},karagoz:{h:[1,2],k:[1744,464,176,320],p:[66,25,91,27,112,37,120,45,126,56,128,68,133,76,133,85,147,92,150,95,153,104,152,110,146,118,136,127,127,129,143,155,149,181,153,188,153,199,147,207,150,229,150,240,147,252,148,269,142,280,131,287,124,289,102,289,37,288,32,282,32,263,25,240,25,228,28,216,28,169,35,149,42,138,32,121,29,111,30,94,24,85,26,59,30,47,41,34,52,28]},cezve_l:{h:[2,2],k:[0,784,320,320],p:[212,19,220,20,229,30,234,22,240,19,248,20,253,25,257,37,280,39,294,45,298,50,298,59,289,70,278,78,273,90,274,114,291,181,296,210,297,254,295,266,289,279,294,283,294,295,287,299,255,302,208,302,173,298,169,295,169,283,174,279,168,266,166,252,166,226,159,219,140,217,105,218,39,212,28,203,25,196,25,187,30,176,42,169,116,174,131,179,156,181,164,181,172,178,186,129,190,107,190,90,185,78,169,65,169,51,175,44,199,39,205,24]},nemrut:{h:[1,2],k:[320,784,176,320],p:[86,20,98,23,107,32,131,90,140,94,145,101,146,118,143,125,143,131,150,208,150,228,148,235,142,244,151,252,153,257,153,284,146,294,140,297,89,297,35,297,29,294,22,284,22,257,24,252,33,244,25,229,25,208,32,131,32,125,29,118,29,105,32,97,45,89,68,32,77,23]},testi:{h:[1,2],k:[496,784,176,320],p:[44,27,51,27,62,31,74,28,92,28,110,34,115,39,117,45,115,55,132,62,141,69,151,86,153,94,154,121,149,144,142,160,146,180,146,211,144,224,136,249,121,272,129,277,131,285,129,290,124,293,107,296,57,296,42,293,36,288,37,277,45,271,36,260,25,235,20,208,20,183,24,164,31,150,25,139,27,128,34,121,41,118,49,118,55,121,59,110,60,64,39,44,37,40,38,32]},yelkenli:{h:[1,2],k:[672,784,176,320],p:[87,25,111,30,120,36,120,47,116,51,106,54,105,57,149,205,154,216,150,238,145,250,152,262,154,272,153,282,149,290,143,296,134,300,101,300,41,300,32,296,26,290,21,275,23,262,30,252,23,230,21,215,29,204,70,67,75,56,75,37,78,32]},kolonya:{h:[2,1],k:[848,784,320,176],p:[57,32,203,33,221,39,231,47,236,55,243,48,251,45,288,46,298,54,301,61,301,117,298,124,290,131,283,133,263,133,248,132,236,123,225,136,214,142,203,145,58,146,44,143,38,140,29,131,24,117,24,60,29,47,34,41,46,34]},simit:{h:[1,1],k:[1168,784,176,176],p:[77,20,103,21,113,24,129,33,138,41,146,52,151,62,155,77,154,103,151,113,142,129,134,138,123,146,113,151,98,155,72,154,62,151,46,142,37,134,29,123,24,113,20,98,21,72,24,62,33,46,41,37,52,29,62,24]},nazar:{h:[1,1],k:[1344,784,176,176],p:[81,20,97,21,110,31,114,41,114,52,126,61,135,73,140,85,142,97,141,111,138,121,127,138,112,149,94,154,74,153,58,146,50,140,37,121,33,103,34,89,41,71,50,60,61,52,61,41,65,31,72,24]},cay:{h:[1,1],k:[1520,784,176,176],p:[71,23,104,23,117,25,123,27,129,36,126,53,111,82,124,94,130,106,137,106,146,110,149,116,151,137,145,145,137,149,106,154,66,154,46,151,30,145,24,137,24,129,26,125,31,120,45,114,45,107,49,97,63,83,61,75,48,50,46,39,47,32,54,26]},vapur:{h:[3,1],k:[0,1104,464,176],p:[258,19,289,20,293,22,300,31,310,34,314,38,318,49,390,49,395,51,405,65,407,85,434,85,441,90,443,97,438,116,429,132,414,145,393,152,384,152,377,156,194,154,86,156,79,152,68,151,56,147,42,138,31,124,22,100,22,93,25,88,31,85,40,84,40,38,45,32,52,31,90,42,97,49,122,49,126,38,136,31,244,31,248,24]},portakal:{h:[1,1],k:[464,1104,176,176],p:[109,24,127,24,132,27,134,31,134,37,125,50,135,60,144,77,147,94,145,112,135,132,120,146,111,151,97,155,80,155,58,148,47,140,40,132,30,112,28,98,29,85,36,66,51,49,65,41,77,38,85,29,97,29]},incir:{h:[1,1],k:[640,1104,176,176],p:[107,22,127,23,132,26,134,30,134,37,131,42,115,56,124,66,134,82,137,93,137,108,132,125,121,141,106,150,90,153,69,150,52,139,45,129,40,117,38,93,46,73,75,41,82,27,88,23,102,24]},kestane:{h:[2,1],k:[816,1104,320,176],p:[71,40,79,40,94,47,108,59,117,73,130,55,142,46,156,40,164,40,180,48,192,58,202,74,207,64,216,54,237,41,249,40,269,51,284,68,288,79,289,90,294,99,293,106,288,113,284,130,283,150,278,154,257,157,231,157,211,154,205,149,206,136,202,123,198,136,198,150,189,155,147,157,126,154,121,151,121,135,117,123,113,136,113,151,108,154,88,157,62,157,45,155,37,152,35,147,36,134,32,117,25,102,26,96,30,90,31,78,39,62,50,51]}}};var Ln=matchMedia("(prefers-reduced-motion: reduce)").matches,rn=(s,e,t)=>Math.min(t,Math.max(e,s)),xt=(s,e,t)=>s+(e-s)*t,ft={cik:s=>1-Math.pow(1-s,3),gir:s=>s*s*s,duz:s=>s,iki:s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,geri:s=>1+2.4*Math.pow(s-1,3)+1.4*Math.pow(s-1,2),yay:s=>s===0||s===1?s:Math.pow(2,-9*s)*Math.sin((s*9-.75)*2.0944)+1},Qa=new Set,dc=new Map;function vt(s,e,{e:t=ft.cik,bekle:n=0,ad:i}={}){return Ln&&(s=.001,n=0),new Promise(r=>{let a={t:-n,sure:s,fn:e,e:t,bitti:r,ad:i};if(i){let c=dc.get(i);c&&(Qa.delete(c),c.bitti(!1)),dc.set(i,a)}Qa.add(a)})}function Ap(s){for(let e of[...Qa]){if(!Qa.has(e)||(e.t+=s,e.t<0))continue;let t=Math.min(1,e.t/e.sure);e.fn(e.e(t),t),t>=1&&(Qa.delete(e),e.ad&&dc.get(e.ad)===e&&dc.delete(e.ad),e.bitti(!0))}}var pc=s=>vt(s,()=>{},{}),Cy=()=>document.documentElement.lang==="en"?"en":"tr";function mc(s,e,t){s&&(s._tr=e,s.setAttribute("data-en",t),s.innerHTML=Cy()==="en"?t:e)}function di(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new Pi(n);return i.colorSpace=wt,i.anisotropy=8,i}var Rp=["D5","E5","Fs5","G5","A5","B5","D6","E6","Fs6","A6"],Jt=null,kh=!1,Cp={};async function Pp(s){if(kh=s,!!s){if(!Jt){Jt=new(window.AudioContext||window.webkitAudioContext);for(let e of[...Rp,"tik_1","tik_2","tik_3","tik_guclu","saat_tik","saat_tak"])fetch("ses/"+e+".mp3").then(t=>t.arrayBuffer()).then(t=>Jt.decodeAudioData(t)).then(t=>{Cp[e]=t}).catch(()=>{})}Jt.resume()}}function It(s,e=.5,t=1){if(!kh||!Jt)return;let n=Cp[typeof s=="number"?Rp[(s%10+10)%10]:s];if(!n)return;let i=Jt.createBufferSource(),r=Jt.createGain();i.buffer=n,i.playbackRate.value=t,r.gain.value=e,i.connect(r).connect(Jt.destination),i.start()}function Ip(s){if(!kh||!Jt)return;let e=Jt.currentTime,t=e+s,n=(c,o,u,h,l)=>{let f=Jt.createBiquadFilter(),d=Jt.createGain();f.type=o,f.frequency.value=u,f.Q.value=h,d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(l,e+s*.25),d.gain.setValueAtTime(l,e+s*.7),d.gain.exponentialRampToValueAtTime(1e-4,t),c.connect(f).connect(d).connect(Jt.destination),c.start(e),c.stop(t)};for(let c of[1,1.5]){let o=Jt.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(55*c,e),o.frequency.exponentialRampToValueAtTime(190*c,e+s*.5),o.frequency.exponentialRampToValueAtTime(60*c,t),n(o,"lowpass",700,1,.05)}let i=Jt.createBuffer(1,Jt.sampleRate*s,Jt.sampleRate),r=i.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=Math.random()*2-1;let a=Jt.createBufferSource();a.buffer=i,n(a,"bandpass",1500,5,.05)}var eo=new z;function Bn(s,e,t,n,i,r){let a=2*Math.PI*i/4,c=Math.max(r-2*i,0),o=Math.PI/4;eo.copy(e),eo[n]=0,eo.normalize();let u=.5*a/(a+c),h=1-eo.angleTo(s)/o;return Math.sign(eo[t])===1?h*u:c/(a+c)+u+u*(1-h)}var pi=class s extends yn{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let o=new z,u=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),l=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=l.length/6,v=new z,g=.5/a;for(let m=0,_=0;m<l.length;m+=3,_+=2)switch(o.fromArray(l,m),u.copy(o),u.x-=Math.sign(u.x)*g,u.y-=Math.sign(u.y)*g,u.z-=Math.sign(u.z)*g,u.normalize(),l[m+0]=h.x*Math.sign(o.x)+u.x*r,l[m+1]=h.y*Math.sign(o.y)+u.y*r,l[m+2]=h.z*Math.sign(o.z)+u.z*r,f[m+0]=u.x,f[m+1]=u.y,f[m+2]=u.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[_+0]=Bn(v,u,"z","y",r,n),d[_+1]=1-Bn(v,u,"y","z",r,t);break;case 1:v.set(-1,0,0),d[_+0]=1-Bn(v,u,"z","y",r,n),d[_+1]=1-Bn(v,u,"y","z",r,t);break;case 2:v.set(0,1,0),d[_+0]=1-Bn(v,u,"x","z",r,e),d[_+1]=Bn(v,u,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-Bn(v,u,"x","z",r,e),d[_+1]=1-Bn(v,u,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-Bn(v,u,"x","y",r,e),d[_+1]=1-Bn(v,u,"y","x",r,t);break;case 5:v.set(0,0,-1),d[_+0]=Bn(v,u,"x","y",r,e),d[_+1]=1-Bn(v,u,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var gi=.62,gc=gi/Is.u,kt=new dt({color:"#e0a83e",metalness:.85,roughness:.28}),xn=(s,e,t,n,i=.08,r=4)=>{let a=new Ke(new pi(s,e,t,r,Math.min(i,s/2.01,e/2.01,t/2.01)),n);return a.castShadow=a.receiveShadow=!0,a},vc=.15;function Lp(s,e){let{h:[t,n],k:[i,r,a,c],p:o}=Is.e[s],u=new Li,h=[];for(let v=0;v<o.length;v+=2){let g=(o[v]-a/2)*gc,m=-(o[v+1]-c/2)*gc;h.push([g,m]),v?u.lineTo(g,m):u.moveTo(g,m)}let l=new $i(u,{depth:vc,bevelEnabled:!1}),f=l.attributes.position,d=l.attributes.uv;for(let v=0;v<f.count;v++)d.setXY(v,(f.getX(v)/gc+a/2+i)/Is.w,1-(-f.getY(v)/gc+c/2+r)/Is.h);l.translate(0,0,-vc/2);let p=new Ke(l,[new tn({map:e,toneMapped:!1}),new Di({color:"#efe6d2"})]);return p.castShadow=!0,p.userData={id:s,hucre:[t,n],nok:h},p}var Ls=gi*4+.1,Ft=Ls+.36,ss=.86,mi=.34;function Dp(){let s=new ht,e=new ht,t=new ht,n=di(256,256,p=>{p.fillStyle="#178a7e",p.fillRect(0,0,256,256);for(let v=0;v<2600;v++)p.fillStyle=Math.random()<.5?"rgba(255,255,255,.035)":"rgba(0,30,40,.06)",p.beginPath(),p.arc(Math.random()*256,Math.random()*256,1+Math.random()*2.4,0,7),p.fill()});n.wrapS=n.wrapT=ei;let i=new dt({map:n,roughness:.5}),r=new dt({color:"#0f5f58",roughness:.7}),a=new dt({color:"#9a5427",roughness:.6}),c=.18,o=(Ft-c)/2,u=(p,v,g,m,_)=>(v.position.set(g,m,_),p.add(v),v);u(e,xn(Ft,.14,Ft,i,.06),0,.07,0);for(let p of[-1,1])u(e,xn(c,ss,Ft,i,.08),p*o,ss/2,0),u(e,xn(Ft,ss,c,i,.08),0,ss/2,p*o);let h=new Ke(new jt(Ls,Ls),new Di({map:di(512,512,p=>{p.fillStyle="#0f4f4b",p.fillRect(0,0,512,512);let v=512/Ls*gi,g=512/Ls*.05;for(let m=0;m<4;m++)for(let _=0;_<4;_++)p.fillStyle="#1b6e68",p.beginPath(),p.roundRect(g+m*v+5,g+_*v+5,v-10,v-10,16),p.fill()})}));h.rotation.x=-Math.PI/2,h.position.y=.145,h.receiveShadow=!0,e.add(h),t.position.set(0,ss,-Ft/2);let l=Ft/2;u(t,xn(Ft,.14,Ft,i,.06),0,mi-.07,l);for(let p of[-1,1])u(t,xn(c,mi,Ft,i,.08),p*o,mi/2,l),u(t,xn(Ft,mi,c,i,.08),0,mi/2,l+p*o);let f=new Ke(new jt(Ls,Ls),new Di({map:di(512,512,p=>{p.fillStyle="#fbe7c0",p.fillRect(0,0,512,512);for(let v=0;v<9;v++)for(let g=0;g<9;g++){let m=v*64+(g%2?32:0),_=g*60+20,x=(v+g)%3;p.fillStyle=["#e2452d","#f2a922","#1f7f86"][x];for(let y=0;y<5;y++)p.beginPath(),p.arc(m+Math.cos(y*1.2566)*9,_+Math.sin(y*1.2566)*9,7,0,7),p.fill();p.fillStyle=x===1?"#e2452d":"#ffd668",p.beginPath(),p.arc(m,_,5,0,7),p.fill()}})}));f.rotation.x=Math.PI/2,f.position.set(0,mi-.145,l),t.add(f);for(let p of[-1,1])for(let v of[-1,1])u(e,xn(.36,.3,.36,kt,.1),p*(Ft/2-.15),.14,v*(Ft/2-.15)),u(t,xn(.36,.24,.36,kt,.1),p*(Ft/2-.15),mi-.09,l+v*(Ft/2-.15));for(let p of[-1,1])u(e,xn(.24,ss+.02,.05,a,.02),p*.86,ss/2,Ft/2+.015),u(t,xn(.24,mi+.02,.05,a,.02),p*.86,mi/2,Ft+.015),u(t,xn(.24,.05,Ft,a,.02),p*.86,mi+.01,l),u(t,xn(.34,.26,.1,kt,.05),p*.86,.02,Ft+.05);let d=new Ke(new _n(.34,.065,12,28,Math.PI),a);return d.castShadow=!0,d.rotation.z=Math.PI,d.scale.y=.7,d.position.set(0,ss-.22,Ft/2+.07),e.add(d),s.add(e,t),s.userData={kapak:t,ac:p=>{t.rotation.x=-p}},s}var Bh=48,wn=1.9,xc=wn*1233/484;function Np(s){let e=new ht,t=new jt(wn,xc,6,Bh),n=new Ke(t,new tn({map:s,transparent:!0,alphaTest:.35,side:Wt,toneMapped:!1}));n.castShadow=!0,e.add(n);let i=new tn({color:"#160f0a",toneMapped:!1}),r=new tn({color:"#f63a22",toneMapped:!1}),a=[.3306,.69].map(u=>{let h=new Ke(new ii(wn*.021,20),i),l=new Ke(new jt(wn*.2,wn*.1),r),f=new Ke(new jt(wn*.19,wn*.014),i);return e.add(h,l,f),{x:u,p:h,k:l,c:f}}),c={uzun:0,egim:0,bakX:0,bakY:0,kirp:0,h:xc,w:wn},o=(u,h)=>{let l=(1-h)*xc;h<.5?l+=c.uzun:h<.62&&(l+=c.uzun*(1-(h-.5)/.12));let f=l/xc,d=c.egim*f*f;return[(u-.5)*wn+Math.sin(d)*l*.5,l*(1-Math.abs(d)*.04),-d]};return c.guncelle=()=>{let u=t.attributes.position,h=0;for(let l=0;l<=Bh;l++)for(let f=0;f<=6;f++,h++){let[d,p]=o(f/6,l/Bh);u.setXY(h,d,p)}u.needsUpdate=!0,t.computeBoundingSphere();for(let l of a){let[f,d,p]=o(l.x,.3115);l.p.position.set(f+c.bakX*wn*.052,d-Math.max(0,c.bakY)*wn*.05,.012);let[v,g]=o(l.x,.318),m=rn(c.kirp,0,1);l.k.visible=l.c.visible=m>.02,l.k.scale.y=m,l.k.position.set(v,g+wn*.05*(1-m),.016),l.c.position.set(v,g+wn*.05-wn*.1*m,.02),l.k.rotation.z=l.c.rotation.z=p}},c.guncelle(),e.userData=c,c.govde=n,e}function Fp(s,e){let t=new ht,n=new dt({color:e,roughness:.38}),i=new dt({color:"#241c2c",roughness:.5}),r=xn(2.7,1.72,1.1,n,.2,6);r.position.y=1.02,t.add(r);let a=xn(2.16,1.36,.1,i,.05,5);a.position.set(-.18,1.02,.54),t.add(a);let c=new jt(2,1.125,16,10),o=c.attributes.position;for(let l=0;l<o.count;l++)o.setZ(l,.07*(1-o.getX(l)**2/1.1)*(1-o.getY(l)**2/.4));let u=new Ke(c,new hn({uniforms:{r:{value:s},z:{value:0},k:{value:1}},vertexShader:"varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D r;uniform float z,k;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
    void main(){vec2 p=u;p.x+=k*.06*(h(vec2(floor(u.y*60.),floor(z*24.)))-.5);vec3 c=texture2D(r,p).rgb;float n=h(floor(u*vec2(160.,90.))+floor(z*24.));c=mix(c,vec3(n),k);c*=.93+.07*sin(u.y*340.+z*5.);vec2 q=abs(u-.5)*2.;c*=1.-.35*pow(max(q.x,q.y),7.);gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`}));u.position.set(-.18,1.02,.6),t.add(u);for(let l of[0,1]){let f=new Ke(new Ot(.1,.1,.1,20),kt);f.rotation.x=Math.PI/2,f.position.set(1.12,1.42-l*.32,.58),t.add(f)}for(let l=0;l<4;l++){let f=xn(.2,.03,.04,i,.01,1);f.position.set(1.12,.72-l*.08,.56),t.add(f)}for(let l of[-1,1]){let f=new Ke(new Ot(.05,.03,.24,10),i);f.position.set(l*.95,.1,.1),t.add(f)}let h=new ht;for(let l of[-1,1]){let f=new Ke(new Ot(.018,.018,.8,8),kt),d=new Ke(new Yt(.05,12,10),kt);f.position.y=.4,d.position.y=.8;let p=new ht;p.add(f,d),p.rotation.z=-l*.5,h.add(p)}return h.position.y=1.86,t.add(h),t.userData={ekran:u,anten:h,u:u.material.uniforms,hiz:0},t}var zh=.13;function Up(){let s=new ht,e=new ht,t=new ht,n={grup:s,canli:!1};s.add(e,t);let i=(E,T,A,L,D,O=e)=>{let k=new Ke(E,T);return k.position.set(A,L,D),k.castShadow=k.receiveShadow=!0,O.add(k),k},r=di(512,256,E=>{let T=E.createLinearGradient(0,0,0,256);T.addColorStop(0,"#8a4a26"),T.addColorStop(1,"#5c2c14"),E.fillStyle=T,E.fillRect(0,0,512,256);for(let A=0;A<80;A++){E.strokeStyle=`rgba(35,12,2,${.05+Math.random()*.14})`,E.lineWidth=1+Math.random()*3;let L=Math.random()*256;E.beginPath(),E.moveTo(0,L),E.bezierCurveTo(160,L+16,340,L-16,512,L+5),E.stroke()}}),a=new dt({map:r,roughness:.38}),c=new dt({color:"#3d1c0c",roughness:.5});i(new pi(3.5,.86,2.5,4,.07),a,0,-.5,0),i(new pi(3.74,.12,2.74,3,.05),c,0,-.98,0),i(new pi(3.7,.11,2.7,3,.05),c,0,-.055,0);for(let E of[-.9,-.13])i(new pi(3.6,.035,2.6,2,.015),kt,0,E,0);for(let E of[-1,1])for(let T of[-1,1])i(new Ot(.085,.085,.78,16),kt,E*1.72,-.51,T*1.22),i(new Yt(.15,20,16),kt,E*1.62,-1.15,T*1.12),i(new Yt(.09,18,14),kt,E*1.7,.06,T*1.2);let o=di(256,128,E=>{E.fillStyle="#12382c",E.fillRect(0,0,256,128),E.fillStyle="#e8c06c",E.font="600 74px Fraunces, Georgia, serif",E.textAlign="center",E.textBaseline="middle",E.fillText("E L A",128,68)}),u=i(new Ot(.5,.5,.05,48),kt,0,-.51,1.26);u.rotation.x=Math.PI/2,u.scale.z=.52;let h=i(new ii(.45,48),new dt({map:o,roughness:.4}),0,-.51,1.292);h.scale.y=.5;let l=new ht;e.add(l),i(new Ot(.92,.98,.1,64),kt,0,.05,0,l),i(new Ot(.8,.8,.03,64),c,0,.112,0,l);for(let E=0;E<16;E++){let T=E/16*Math.PI*2;i(new Yt(.035,10,8),kt,Math.cos(T)*.86,.11,Math.sin(T)*.86,l)}let f=2.35,d=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"],p=di(1024,1024,E=>{let T=E.createRadialGradient(512,512,60,512,512,512);T.addColorStop(0,"#fff1cf"),T.addColorStop(.75,"#f1d49a"),T.addColorStop(1,"#c79a55"),E.fillStyle=T,E.fillRect(0,0,1024,1024),E.translate(512,512),E.strokeStyle=E.fillStyle="#3a2210",E.lineWidth=4;for(let A of[488,452,300])E.beginPath(),E.arc(0,0,A,0,7),E.stroke();E.font="600 92px Fraunces, Georgia, serif",E.textAlign="center",E.textBaseline="middle";for(let A=0;A<60;A++)E.save(),E.rotate(A*Math.PI/30),E.fillRect(A%5?-2:-6,-486,A%5?4:12,32),A%5===0&&E.fillText(d[A/5],0,-372),E.restore()}),v=i(new ii(f,96),new dt({map:p,roughness:.6,emissive:"#ffcf87",emissiveMap:p,emissiveIntensity:.34}),0,0,0,t);v.castShadow=!1,i(new _n(f+.04,.13,20,120),kt,0,0,0,t),i(new Ot(f,f,.12,96),c,0,0,-.09,t).rotation.x=Math.PI/2;let g=new dt({color:"#2a1608",roughness:.35,metalness:.5}),m=(E,T,A)=>{let L=new ht,D=i(new pi(T,E,.04,2,.015),g,0,E/2-.22,0,L);D.castShadow=!1;let O=i(new _n(T*1.5,T*.42,10,28),g,0,E*.66,0,L);return O.castShadow=!1,L.position.z=A,t.add(L),L},_=m(1.32,.1,.05),x=m(1.95,.07,.09);i(new Yt(.12,20,14),kt,0,0,.1,t),t.position.set(0,2.1,-1.7);let y=new ki("#ffc46b",16,9,1.5);y.position.set(1.4,2.2,2.6),s.add(y);let S,M=0,b=!1,w=0;return n.bagla=E=>{S=E},n.goster=E=>{n.canli=!1,s.visible=!0,b=!1,M=0;let T=E?-7:e.position.y,A=E?11:t.position.y,L=vt(E?1:.4,O=>{e.position.y=T+((E?0:-8)-T)*O},{e:E?ft.geri:ft.gir,bekle:E?.1:0,ad:"kutu"}),D=vt(E?1.1:.4,O=>{t.position.y=A+((E?2.1:11)-A)*O,y.intensity=E?16*O:16*(1-O)},{e:E?ft.geri:ft.gir,bekle:E?.28:0,ad:"saat"});return Promise.all([L,D]).then(O=>{O.every(Boolean)&&(E?(n.canli=!0,It(2,.4)):s.visible=!1)})},n.dans=async()=>{if(!n.canli||b)return;b=!0,[4,2,4,6,5,3,5,7,6,4,6,9].forEach((T,A)=>setTimeout(()=>n.canli&&It(T,.5),A*270));let E=S.userData.yon||0;await vt(3.5,(T,A)=>{w=T*Math.PI*6,M=T*Math.PI*24,S.userData.yon=E*(1-T)+w,S.position.y=zh+Math.abs(Math.sin(A*Math.PI*6))*.16*Math.sin(A*Math.PI),y.intensity=16+Math.sin(A*Math.PI)*26},{e:ft.iki,ad:"bebekyol"}),M=0,b=!1},n.kare=(E,T)=>{if(!s.visible)return;let A=new Date,L=A.getMinutes()+A.getSeconds()/60;x.rotation.z=-L/60*Math.PI*2-M,_.rotation.z=-(A.getHours()%12+L/60)/12*Math.PI*2-M/12,n.canli&&!b&&S&&(S.userData.yon=Math.sin(T*.55)*.55),l.rotation.y=S?S.rotation.y:0},s.visible=!1,n}var bc=["baklava","pasaport","zeytinyagi","kolonya","simit","nazar"],Op={genis:{baklava:[-2.62,-.55],kolonya:[-2.62,1.05],pasaport:[2.55,-.8],zeytinyagi:[2.2,.65],simit:[3,.3],nazar:[3,1.05]},dar:{baklava:[-1.42,2.72],pasaport:[-.04,2.4],kolonya:[-.04,3.38],zeytinyagi:[1,2.42],simit:[1.7,2.12],nazar:[1.7,2.82]}};function kp(s,e){let t={canli:!1,bitis:()=>{}},n=[],i,r="genis",a=null,c=new tn({color:"#fff",transparent:!0,opacity:.35}),o=new Ke(new jt(1,1),c);o.rotation.x=-Math.PI/2,o.position.y=.165,o.visible=!1,s.add(o);let u=(m,_)=>mc(e,m,_),h=(m,_,x)=>[(_+m.w/2-2)*gi,(x+m.h/2-2)*gi],l=(m,_,x)=>{if(_<0||x<0||_+m.w>4||x+m.h>4)return!1;for(let y=0;y<m.w;y++)for(let S=0;S<m.h;S++){let M=i[(x+S)*4+_+y];if(M&&M!==m)return!1}return!0},f=m=>{for(let _=0;_<16;_++)i[_]===m&&(i[_]=null);m.yer=null},d=(m,_,x,y,S=.35,M=ft.cik)=>{let b=m.m.position.clone(),w=m.m.quaternion.clone(),E=new en().setFromEuler(new Cn(-Math.PI/2,0,0)),T=m.m.scale.x;return vt(S,(A,L)=>{m.m.position.set(b.x+(_-b.x)*A,b.y+(x-b.y)*A+Math.sin(L*Math.PI)*Math.min(1.6,S),b.z+(y-b.z)*A),m.m.quaternion.slerpQuaternions(w,E,Math.min(1,A)),m.m.scale.setScalar(T+(1-T)*A)},{ad:"p"+m.id,e:M})},p=(m,_)=>d(m,Op[r][m.id][0],.1,Op[r][m.id][1],_);t.kur=(m,_)=>{r=_?"dar":"genis",i=Array(16).fill(null),a=null,n=bc.map((x,y)=>{let S=m[x];S.visible=!0,s.attach(S);let M={id:x,m:S,w:S.userData.hucre[0],h:S.userData.hucre[1],yer:null};return setTimeout(()=>t.canli&&p(M,.8),60*y),M}),t.canli=!0,t.bitti=!1,t.bitis(!1),u("Alt\u0131 e\u015Fya, on alt\u0131 kare. <b>Bo\u015Fluk b\u0131rakmadan</b> yerle\u015Ftir.","Six things, sixteen squares. Fit them <b>without leaving a gap</b>.")},t.birak=()=>(t.canli=!1,o.visible=!1,a=null,n);let v=m=>s.worldToLocal(m.clone());t.al=(m,_)=>{if(t.bitti)return!1;let x=n.find(S=>S.m===m);if(!x)return!1;let y=v(_);return f(x),a={p:x,dx:x.m.position.x-y.x,dz:x.m.position.z-y.z,x:x.m.position.x,z:x.m.position.z},vt(.01,()=>{},{ad:"p"+x.id}),x.m.quaternion.setFromEuler(new Cn(-Math.PI/2,0,0)),x.m.scale.setScalar(1),It("tik_1",.4),!0};let g=()=>{let m=a.p,_=Math.round(a.x/gi+2-m.w/2),x=Math.round(a.z/gi+2-m.h/2);return Math.abs(a.x)<1.75&&Math.abs(a.z)<1.75?[rn(_,0,4-m.w),rn(x,0,4-m.h)]:null};return t.tasi=m=>{if(!a)return;let _=v(m);a.x=_.x+a.dx,a.z=_.z+a.dz;let x=g();if(o.visible=!!x,x){let[y,S]=h(a.p,...x);o.position.x=y,o.position.z=S,o.scale.set(a.p.w*gi-.04,a.p.h*gi-.04,1),c.color.set(l(a.p,...x)?"#ffffff":"#ff3b1f")}},t.koy=()=>{if(!a)return;let m=a.p,_=g();if(a=null,o.visible=!1,_&&l(m,..._)){for(let M=0;M<m.w;M++)for(let b=0;b<m.h;b++)i[(_[1]+b)*4+_[0]+M]=m;m.yer=_;let[x,y]=h(m,..._);d(m,x,.15+vc/2+.01,y,.16),It(i.filter(Boolean).length%10,.5),setTimeout(()=>It("tik_3",.6),120);let S=i.filter(Boolean).length;S===16?(t.bitti=!0,setTimeout(()=>t.canli&&t.bitis(!0),450)):u(S>=11?"Az kald\u0131, hepsi s\u0131\u011Facak.":"G\xFCzel. S\u0131radakini al.",S>=11?"Nearly there, it all fits.":"Good. Pick up the next one.")}else _&&(It("tik_2",.4),u("Oraya s\u0131\u011Fmad\u0131. Ba\u015Fka bir yer dene.","It doesn\u2019t fit there. Try another spot.")),p(m,.4)},t.kare=m=>{if(a){let _=a.p.m,x=Math.min(1,m*22);_.rotation.z+=(rn((_.position.x-a.x)*.5,-.3,.3)-_.rotation.z)*x,_.position.x+=(a.x-_.position.x)*x,_.position.z+=(a.z-_.position.z)*x,_.position.y+=(1.15-_.position.y)*x}},t.tutuyor=()=>!!a,t.nesneler=()=>n.map(m=>m.m),t.coz=()=>{for(let[m,_]of Object.entries({baklava:[0,0],pasaport:[2,0],zeytinyagi:[2,2],simit:[3,2],nazar:[3,3],kolonya:[0,3]})){let x=n.find(M=>M.id===m),[y,S]=h(x,..._);a={p:x,dx:0,dz:0,x:y,z:S},t.koy()}},t}function Bp(s){let e=[...s.querySelectorAll(".satir")].map(o=>{let u=o.textContent;return o.setAttribute("aria-hidden","true"),o.textContent="",{el:o,harf:[...u].map(h=>{let l=document.createElement("span");return l.textContent=h,o.append(l),{s:l,g:0,y:0,vy:0,a:0,va:0,x:0}})}}),t=0,n=!1,i=null,r=3,a=[],c={};return c.boyut=()=>{t=innerWidth,n=t/innerHeight<.85;let o=t-(n?32:t*.07),u=e[0];s.style.fontSize="100px";for(let f of e)for(let d of f.harf)d.s.style.fontVariationSettings=`"wght" 850,"wdth" ${n?84:112}`;let h=u.harf.reduce((f,d)=>f+d.s.offsetWidth,0),l=100*o*(n?1:.86)/h;l=Math.min(l,innerHeight*(n?.17:.262)),s.style.fontSize=l+"px",r=3,a=e.map(f=>f.harf.map(d=>{let p=d.s.getBoundingClientRect();return[p.left+p.width/2,p.top+p.height/2]}))},c.imlec=(o,u)=>{i=[o,u],r=40},c.savur=(o,u)=>{Ln||(e.forEach((h,l)=>h.harf.forEach((f,d)=>{let p=Math.abs(a[l][d][0]-o)/t;f.vy-=u*(1.25-p)*(.8+Math.random()*.5),f.va+=(Math.random()-.5)*u*.32})),r=240)},c.kare=o=>{r--<=0||(o=Math.min(o,.033),e.forEach((u,h)=>{let l=u.harf.map((d,p)=>{if(!i||n)return 0;let[v,g]=a[h][p];return Math.exp(-(((v-i[0])/(t*.085))**2+((g-i[1])/(t*.1))**2))}),f=l.reduce((d,p)=>d+p,0)/l.length;u.harf.forEach((d,p)=>{d.g+=(l[p]-d.g)*Math.min(1,o*9),d.vy+=(-d.y*130-d.vy*9)*o,d.y+=d.vy*o,d.va+=(-d.a*130-d.va*9)*o,d.a+=d.va*o;let v=Math.abs(d.vy)*.012;d.s.style.fontVariationSettings=`"wght" ${rn(850+d.g*50-f*120-v*200,300,900).toFixed(0)},"wdth" ${rn((n?84:112)+(l[p],d.g*26)-f*34,75,125).toFixed(1)}`,d.s.style.transform=`translateY(${d.y.toFixed(2)}px) rotate(${d.a.toFixed(2)}deg)`})}))},c}var Mc={a:"#e8431f",b:"#fff3e2",c:"#1b1230"},Gh=.84,Hh=1.2,Fr=-2.6,qh=3,Sc=1.15,Ds=qh-Fr,Py='"Avenir Next Condensed","Arial Narrow","Roboto Condensed",Arial,sans-serif',Ns=(s,e,t)=>new z(s,e,t);function Iy(){let t=document.createElement("canvas");t.width=2048,t.height=1024;let n=t.getContext("2d"),{a:i,b:r,c:a}=Mc,c=1024/2;for(let u=0;u<2;u++){let h=u*c,l=g=>(u?g-Fr:qh-g)/Ds*2048,f=g=>h+(1-g/Sc)*c;n.save(),n.beginPath(),n.rect(0,h,2048,c),n.clip(),n.fillStyle=i,n.fillRect(0,h,2048,c);let d=(g,m)=>{n.fillStyle=g,n.beginPath(),m.forEach(_=>n.lineTo(l(_[0]),f(_[1]))),n.fill()},p=(g,m)=>{n.fillStyle=g,n.beginPath(),n.moveTo(l(m[0][0]),f(m[0][1]));for(let _=1;_+2<m.length;_+=3)n.bezierCurveTo(...[0,1,2].flatMap(x=>[l(m[_+x][0]),f(m[_+x][1])]));n.fill()};p(r,[[3,0],[2,.42],[1.2,.36],[.4,.3],[-.3,.24],[-1,.5],[-2.6,.62],[-2.6,.4],[-1.4,.12],[-.4,0]]),p(a,[[3,-.05],[2,.3],[1.2,.26],[.4,.22],[-.3,.16],[-1,.36],[-2.6,.46],[-2.6,.3],[-1.4,0],[-.4,-.1]]),d(a,[[-1.55,1.05],[-1,1.05],[-1.5,.55],[-2.05,.55]]),d(r,[[-1.62,1.05],[-1.7,1.05],[-2.2,.55],[-2.12,.55]]);let v=(g,m,_,x,y,S)=>{n.save(),n.translate(l(m),f(_)),n.font=`italic 900 ${x/Sc*c}px ${Py}`,n.textAlign="center",n.textBaseline="middle";let M=y/Ds*2048;S&&(n.lineJoin="round",n.strokeStyle=a,n.lineWidth=9,n.strokeText(g,0,0,M)),n.fillStyle="#fff",n.fillText(g,0,0,M),n.restore()};v("KIVILCIM",-.22,.4,.17,1.25,1),v("56",-.98,.66,.26,.6,1),v("orbita",1.05,.47,.12,.6),v("56",2.02,.33,.13,.4,1),v("orbita",-2.3,.8,.1,.4),[i,r,a].forEach((g,m)=>{let _=l(Fr+Ds*m/3),x=l(Fr+Ds*(m+1)/3);n.fillStyle=g,n.fillRect(Math.min(_,x),h,Math.abs(x-_),c*.05)}),n.restore()}let o=new Pi(t);return o.colorSpace=wt,o.anisotropy=8,o}var Xh=(s,e,t)=>[s>0?(qh-e)/Ds:(e-Fr)/Ds,1-Math.min(.999,1-t/Sc)*.5-(s>0?0:.5)],Ly=s=>Xh(1,Fr+Ds*(s+.5)/3,Sc*.985);function Gp(s,e,t){let n=new Mt;return n.setAttribute("position",new it(s,3)),n.setAttribute("uv",new it(e,2)),n.setIndex(t),n.computeVertexNormals(),n}function Dy(s,e){let t=s.length;return Array.from({length:e+1},(n,i)=>{let r=i/e*(t-1),a=Math.min(t-2,Math.floor(r)),c=r-a,o=s[Math.max(0,a-1)],u=s[a],h=s[a+1],l=s[Math.min(t-1,a+2)],f=c*c,d=f*c;return u.map((p,v)=>u[v]*(2*d-3*f+1)+(h[v]-o[v])/2*(d-2*f+c)+h[v]*(3*f-2*d)+(l[v]-u[v])/2*(d-f))})}function yc(s,e=30,t=1,n=12){let i=Dy(s,e),r=[];for(let a of[1,-1]){let c=[],o=[],u=[],h=n+1;for(let[d,p,v,g,m,_]of i){let x=Math.max(v,.002),y=(g+m)/2,S=Math.max((m-g)/2,.002);for(let M=0;M<=n;M++){let b=-Math.PI/2+Math.PI*M/n,w=Math.sin(b),E=y+S*Math.sign(w)*Math.abs(w)**(2/_);c.push(t*p+a*x*Math.max(0,Math.cos(b))**(2/_),E,d),o.push(...Xh(p?t:a,d,E))}}for(let d=0;d<i.length-1;d++)for(let p=0;p<n;p++){let v=d*h+p,g=v+1,m=v+h,_=m+1;a>0?u.push(v,g,m,g,_,m):u.push(v,m,g,g,m,_)}for(let d of[0,i.length-1])for(let p=1;p<n;p++){let v=d*h;d===0==a>0?u.push(v,v+p+1,v+p):u.push(v,v+p,v+p+1)}let l=Gp(c,o,u),f=l.attributes.normal;for(let d=0;d<i.length;d++)for(let p of[0,n]){let v=d*h+p,g=Math.hypot(f.getY(v),f.getZ(v))||1;f.setXYZ(v,0,f.getY(v)/g,f.getZ(v)/g)}r.push(l.toNonIndexed())}return Ja(r)}function Vh(s,e,t,n=14){let i=[],r=[],a=[],c=[[0,0],[.12,.55],[.35,1],[.7,.62],[1,0],[.7,-.05],[.35,-.12],[.12,-.2]],o=c.length;for(let u=0;u<=n;u++){let h=-1+2*u/n,l=e(h),f=Math.cos(l.a),d=Math.sin(l.a);for(let[p,v]of c)i.push(h*s,l.y+v*l.th*f+(p-.5)*l.c*d,l.z-(p-.5)*l.c*f+v*l.th*d),r.push(...Ly(t))}for(let u=0;u<n;u++)for(let h=0;h<o;h++){let l=u*o+h,f=u*o+(h+1)%o,d=l+o,p=f+o;a.push(l,d,f,f,d,p)}for(let u of[0,n])for(let h=1;h<o-1;h++){let l=u*o;u?a.push(l,l+h+1,l+h):a.push(l,l+h,l+h+1)}return Gp(i,r,a).toNonIndexed()}function Wh(s,e,t,n){let i=new $i(new Li(s.map(o=>new he(o[0],o[1]))),{depth:t,bevelEnabled:!1});i.applyMatrix4(new je().makeBasis(Ns(0,0,1),Ns(0,1,0),Ns(-1,0,0))),i.translate(e+t/2,0,0);let r=i.attributes.position,a=i.attributes.uv,c=i.attributes.normal;for(let o=0;o<r.count;o++){let u=c.getX(o);a.setXY(o,...Xh(Math.abs(u)>.5?Math.sign(u):n,r.getZ(o),r.getY(o)))}return i.index?i.toNonIndexed():i}function Zt(s,e){s=s.index?s.toNonIndexed():s;let t=s.attributes.position.count,n=new Ge(e),i=new Float32Array(t*3);for(let r=0;r<t;r++)i.set([n.r,n.g,n.b],r*3);for(let r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);return s.setAttribute("color",new At(i,3)),s}var _c=(s,e,t)=>{let n=Ns(...s),i=Ns(...e),r=i.clone().sub(n),a=new Ot(t,t,r.length(),8);return a.applyQuaternion(new en().setFromUnitVectors(Ns(0,1,0),r.normalize())),a.translate(...n.add(i).multiplyScalar(.5).toArray()),a},to=(s,e,t,n,i,r,a=0)=>{let c=new yn(n,i,r);return a&&c.rotateX(a),c.translate(s,e,t),c};function zp(s){let e=s/2,t=.36,n=[],i=[[.225,-e*.86],[.24,-e*.97],[.3,-e],[.335,-e*.95],[.352,-e*.84],[t,-e*.55],[t,e*.55],[.352,e*.84],[.335,e*.95],[.3,e],[.24,e*.97],[.225,e*.86]].map(r=>new he(...r));n.push(Zt(new Ma(i,40).rotateZ(-Math.PI/2),"#1b1a20"));for(let r of[1,-1]){for(let a of[.35,.35+Math.PI])n.push(Zt(new Sa(.255,.288,40,1,a,2.1).rotateY(r*Math.PI/2).translate(r*(e+.004),0,0),"#ffc62e"));n.push(Zt(new Ot(.228,.228,.03,32).rotateZ(Math.PI/2).translate(r*e*.76,0,0),"#2b2f3a"));for(let a=0;a<8;a++)n.push(Zt(to(0,.13,0,.03,.16,.034).rotateX(a*Math.PI/4).translate(r*(e*.76+.018),0,0),"#e6e9ef"));n.push(Zt(new Yt(.05,14,10).translate(r*(e*.76+.03),0,0),Mc.a))}return Ja(n)}function Hp(){let s=[],e=[],t="#17181f",n="#23262f";s.push(yc([[2.86,0,.03,.17,.215,2],[2.8,0,.1,.14,.25,2.3],[2.5,0,.14,.14,.335,2.6],[2,0,.17,.19,.45,3],[1.5,0,.21,.2,.545,3.2],[1,0,.27,.17,.6,3.2],[.62,0,.32,.13,.635,3.4],[.3,0,.345,.11,.64,3.6],[-.1,0,.345,.1,.655,3.6],[-.5,0,.33,.1,.66,3.2],[-1,0,.29,.1,.58,2.8],[-1.6,0,.19,.12,.47,2.6],[-2.2,0,.1,.2,.4,2.4]],52)),s.push(yc([[-.3,0,.135,.56,.965,2.6],[-.36,0,.15,.5,.985,2.6],[-.6,0,.165,.4,.975,2.4],[-1,0,.155,.35,.9,2.2],[-1.5,0,.115,.3,.76,2.1],[-2,0,.07,.3,.6,2],[-2.36,0,.035,.32,.48,2]]));for(let m of[1,-1]){s.push(Wh([[-1,.86],[-1.95,.86],[-2.12,.8],[-2.1,.52],[-1.2,.7]],m*.008,.014,m)),s.push(yc([[.56,.545,.215,.3,.595,4.5],[.5,.55,.235,.27,.61,4.2],[.15,.555,.25,.2,.605,3.6],[-.3,.54,.25,.16,.57,3.2],[-.8,.47,.225,.13,.47,2.8],[-1.25,.36,.17,.12,.35,2.5],[-1.7,.26,.09,.12,.24,2.2]],30,m)),e.push(Zt(to(m*.55,.45,.565,.36,.2,.03),"#07070a")),e.push(Zt(_c([m*.3,.62,.5],[m*.52,.7,.55],.014),n)),s.push(yc([[.62,.55,.02,.69,.735,2.5],[.58,.55,.085,.665,.765,3],[.48,.55,.085,.665,.765,3]],4,m)),s.push(Wh([[2.72,.06],[2.62,.2],[2.36,.31],[2.1,.31],[2.08,.06]],m*.935,.026,m)),s.push(Wh([[-2.04,.74],[-2.1,.93],[-2.22,.985],[-2.56,.985],[-2.56,.62],[-2.42,.32],[-2.2,.32],[-2.14,.55]],m*.48,.026,m)),e.push(Zt(_c([m*.05,.42,-2.15],[m*.05,.8,-2.3],.022),n));for(let[_,x]of[[[.19,.47,1.98],[.72,.45,1.75]],[[.22,.48,1.38],[.72,.45,1.7]],[[.18,.24,2],[.72,.24,1.75]],[[.24,.22,1.35],[.72,.24,1.7]],[[.18,.45,-1.45],[.62,.46,-1.72]],[[.14,.44,-2],[.62,.46,-1.8]],[[.12,.24,-2.05],[.62,.24,-1.8]]])e.push(Zt(_c([m*_[0],_[1],_[2]],[m*x[0],x[1],x[2]],.02),n))}e.push(Zt(new Yt(1,16,10).scale(.105,.15,.03).translate(0,.8,-.315),"#07070a"));{let m=new Li([[.36,1.12],[.62,.86],[.78,.62],[.8,.1],[.74,-.7],[.72,-1.15],[.5,-1.38],[.46,-2.05],[-.46,-2.05],[-.5,-1.38],[-.72,-1.15],[-.74,-.7],[-.8,.1],[-.78,.62],[-.62,.86],[-.36,1.12]].map(_=>new he(_[0],-_[1])));e.push(Zt(new $i(m,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,.05,0),t))}e.push(Zt(to(0,.21,-2.14,.92,.03,.42,.42),t)),e.push(Zt(new Ot(1,1,.02,28).scale(.235,1,.43).translate(0,.645,.12),"#07070a")),e.push(Zt(new _n(1,.13,10,32).rotateX(Math.PI/2).scale(.245,.3,.44).translate(0,.655,.12),n));let i=new br([[-.26,.7,-.34],[-.275,.8,-.15],[-.25,.865,.1],[-.15,.885,.36],[0,.885,.45],[.15,.885,.36],[.25,.865,.1],[.275,.8,-.15],[.26,.7,-.34]].map(m=>Ns(...m)));e.push(Zt(new wa(i,48,.034,10),n),Zt(_c([0,.885,.45],[0,.61,.7],.03),n),Zt(to(0,1.02,-.42,.06,.09,.14),t),Zt(to(0,1.07,-.4,.22,.055,.1),"#ffc62e"));let r=(m,_,x,y,S,M)=>s.push(Vh(.93,b=>{let w=Math.max(0,(Math.abs(b)-.18)/.82);return{y:x+S*Math.sin(w*2.4)*.6,z:m-.2*w*w,c:_*(1-.28*w),a:y*(.35+.65*Math.min(1,w*2)),th:.03}},M,24));r(2.76,.27,.095,.1,.02,2),r(2.58,.19,.14,.4,.05,0),r(2.42,.17,.21,.56,.06,1),s.push(Vh(.475,m=>({y:.8+.035*m*m,z:-2.28,c:.3,a:.22,th:.04}),2)),s.push(Vh(.475,m=>({y:.905+.02*m*m,z:-2.47,c:.19,a:.72,th:.034}),1));let a=new ht,c=new ht;a.add(c);let o=(m,_,x=c)=>{let y=new Ke(m,_);return y.castShadow=y.receiveShadow=!0,x.add(y),y},u=m=>new nn({roughness:.36,clearcoat:1,clearcoatRoughness:.08,...m}),h=new dt({vertexColors:!0,roughness:.5,metalness:.1,side:Wt});o(Ja(s).scale(1,1,Gh),u({map:Iy(),side:Wt})),o(Ja(e).scale(1,1,Gh),h);let l=new ht,f=o(new Yt(.165,28,20),u({color:Mc.b}),l);f.scale.set(.96,1.02,1.08),o(new Yt(.169,28,10,Math.PI*.12,Math.PI*.76,Math.PI*.36,Math.PI*.22),new dt({color:"#10131d",roughness:.1,metalness:.8}),l).scale.copy(f.scale),o(new _n(.158,.018,8,30).rotateY(Math.PI/2),new dt({color:Mc.a,roughness:.4}),l),l.position.set(0,.79,0),c.add(l);let p=zp(.32),v=zp(.42),g=[[.84,1.72,p],[-.84,1.72,p],[.82,-1.75,v],[-.82,-1.75,v]].map(([m,_,x],y)=>{let S=new ht,M=o(x,h,S);return S.scale.setScalar(Hh),S.position.set(m,.36*Hh,_*Gh),a.add(S),{p:S,w:M,on:y<2}});return c.position.y=.05,a.userData={ust:c,kask:l,tekerler:g,don:0,hiz:0,kare(m,_,x){for(let y of g)y.w.rotation.x+=this.hiz*m/(.36*Hh)/a.scale.x,y.on&&(y.p.rotation.y+=(this.don-y.p.rotation.y)*Math.min(1,m*10));c.position.y=.05+Math.sin(_*74)*.008*x,l.rotation.y+=(this.don*1.3-l.rotation.y)*Math.min(1,m*6)}},a}var Fs=3.3,wc=.95,no=.72,Kh=.78;function Vp(s,e){let t=new ht,n={grup:t,canli:!1,suruyor:!1},i=s.userData,r=(U,G,W,q,J,K=t)=>{let ae=new Ke(U,G);return ae.position.set(W,q,J),ae.castShadow=ae.receiveShadow=!0,K.add(ae),ae},a=e?512:1024,c=document.createElement("canvas");c.width=c.height=a;{let U=c.getContext("2d");U.scale(a/2,a/2),U.translate(1,1),U.fillStyle="#4a4757",U.fillRect(-1,-1,2,2);for(let q=0;q<9e3;q++)U.fillStyle=Math.random()<.5?"rgba(255,240,220,.06)":"rgba(15,8,30,.13)",U.fillRect(Math.random()*2-1,Math.random()*2-1,.006,.006);let G=(q,J,K,ae,Ne)=>{U.fillStyle=Ne,U.beginPath(),U.arc(0,0,J,K,ae),U.arc(0,0,q,ae,K,!0),U.fill()};G(.845,.858,0,7,"#fff3e2");let W=40;for(let q=0;q<W;q++)G(.885,1.01,q/W*Math.PI*2,(q+1)/W*Math.PI*2+.002,q%2?"#fff3e2":"#e8431f");U.save(),U.rotate(-no);for(let q=0;q<14;q++)for(let J=0;J<2;J++)U.fillStyle=(q+J)%2?"#fff3e2":"#1b1230",U.fillRect(-.42+q*.06,.5+J*.06,.061,.061);U.restore()}let o=document.createElement("canvas");o.width=o.height=a;let u=o.getContext("2d");u.drawImage(c,0,0);let h=new Pi(o);h.colorSpace=wt,h.anisotropy=8;let l=r(new ii(Fs,96),new dt({map:h,roughness:.85}),0,0,0);l.rotation.x=-Math.PI/2,l.castShadow=!1,r(new Ot(Fs+.02,Fs-.1,.42,96,1,!0),new dt({color:"#1c2744",roughness:.5}),0,-.211,0);let f=r(new _n(Fs-.19,.13,14,80,Math.PI*.62),kt,0,.02,0);f.rotation.set(Math.PI/2,0,-.12),f.scale.z=.75;for(let U of[-.12,-.12+Math.PI*.62])r(new Yt(.13,18,14),kt,Math.cos(U)*(Fs-.19),.02,Math.sin(U)*(Fs-.19)).scale.y=.75;let d=new dt({color:"#ff6a1f",roughness:.5}),p=new dt({color:"#fff3e2",roughness:.6}),v=new dt({color:"#24222c",roughness:.75});for(let U of[2.35,2.75,3.15]){let G=new ht;G.position.set(Math.cos(U)*2.98,0,Math.sin(U)*2.98),G.rotation.y=U,t.add(G),r(new yn(.36,.05,.36),d,0,.03,0,G),r(new Ot(.035,.14,.46,20),d,0,.28,0,G),r(new Ot(.075,.1,.11,20),p,0,.32,0,G)}for(let[U,G]of[[5.35,3],[5.08,2],[5.62,2]])for(let W=0;W<G;W++)r(new _n(.17,.09,12,26),W%2?p:v,Math.cos(U)*2.98,.09+W*.17,Math.sin(U)*2.98).rotation.x=Math.PI/2;let g=new ht;g.position.set(Math.cos(3.95)*2.98,0,Math.sin(3.95)*2.98),t.add(g),r(new Ot(.035,.04,2.5,12),kt,0,1.25,0,g),r(new Yt(.08,16,12),kt,0,2.52,0,g);let m=new jt(1.35,.9,14,6).translate(.675,0,0),_=m.attributes.position.array.slice();r(m,new dt({side:Wt,roughness:.8,map:di(384,256,U=>{for(let G=0;G<6;G++)for(let W=0;W<4;W++)U.fillStyle=(G+W)%2?"#fff3e2":"#1b1230",U.fillRect(G*64,W*64,64,64)})}),.03,2,0,g);let x=90,y=new Float32Array(x*3),S=new Float32Array(x*2),M=Array.from({length:x},()=>({o:1,v:new z,p:new z,b:1})),b=0,w=new Mt;w.setAttribute("position",new At(y,3)),w.setAttribute("b",new At(S,2));let E=new Ci(w,new hn({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute vec2 b;uniform float k;varying float a;void main(){a=b.y;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=k*b.x/-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying float a;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float s=smoothstep(.5,.4,d);if(a*s<.01)discard;vec3 c=mix(vec3(.98,.86,.74),vec3(1.,.97,.92),smoothstep(.25,-.25,p.y+p.x*.4));gl_FragColor=vec4(c,a*s);}"}));E.frustumCulled=!1,t.add(E);let T=(U,G)=>{let W=M[b=(b+1)%x];W.o=0,W.b=.35+Math.random()*.4,W.p.set(U+(Math.random()-.5)*.2,.12,G+(Math.random()-.5)*.2),W.v.set((Math.random()-.5)*.9,.5+Math.random()*.7,(Math.random()-.5)*.9)},A=null,L=0,D=!0,O=new z;n.yer=(U,G=0)=>{let W=no+U;s.position.set(-Math.cos(W)*wc,0,Math.sin(W)*wc),s.rotation.set(0,W+G*.62,0)},n.durus=()=>({x:-Math.cos(no)*wc,y:0,z:Math.sin(no)*wc,yon:no,k:Kh});let k=()=>{let U=Math.cos(s.rotation.y),G=Math.sin(s.rotation.y),W=[-1,1].map(J=>[s.position.x+Kh*(J*.82*U-1.47*G),s.position.z+Kh*(-J*.82*G-1.47*U)]),q=J=>a/2+J/Fs*a/2;return A&&(u.strokeStyle="rgba(18,12,26,.34)",u.lineWidth=a*.036,u.lineCap="butt",W.forEach((J,K)=>{u.beginPath(),u.moveTo(q(A[K][0]),q(A[K][1])),u.lineTo(q(J[0]),q(J[1])),u.stroke()}),h.needsUpdate=!0),A=W,W};return n.drift=async()=>{if(!n.canli||n.suruyor)return;n.suruyor=!0,A=null;let U=3.5;Ip(U),u.globalAlpha=.55,u.drawImage(c,0,0),u.globalAlpha=1,h.needsUpdate=!0;let G=await vt(U,(W,q)=>{let J=Math.sin(Math.min(1,q*1.08)*Math.PI)**.6||0;n.yer(W*Math.PI*4,J),n.kay=J},{e:ft.iki,ad:"arabayol"});n.suruyor=!1,n.kay=0,G&&n.canli&&(n.yer(0),It("tik_guclu",.5))},n.goster=U=>{n.canli=!1,n.suruyor=!1,n.kay=0,t.visible=!0;let G=U?-8:t.position.y;return vt(U?1:.4,W=>{t.position.y=G+((U?0:-9)-G)*W},{e:U?ft.geri:ft.gir,bekle:U?.1:0,ad:"pist"}).then(W=>{W&&!U&&(t.visible=!1)})},n.hazir=()=>{n.canli=!0,It(4,.4),D&&(D=!1,n.drift())},n.olcek=U=>{E.material.uniforms.k.value=U},n.kare=(U,G,W)=>{if(!t.visible)return;let q=n.kay||0;if(n.suruyor)if(i.hiz=O.distanceTo(s.position)/Math.max(U,.001),i.don=-.5*q,i.ust.rotation.z=.07*q,q>.3){let K=k();for(L+=U*46*q;L>1;)L--,T(...K[Math.random()<.5?0:1])}else A=null;else n.canli&&(i.hiz=0,i.don=W*.45,i.ust.rotation.z*=.85);O.copy(s.position),M.forEach((K,ae)=>{K.o<1&&(K.o+=U*.95,K.v.multiplyScalar(1-U*1.6),K.p.addScaledVector(K.v,U)),y.set([K.p.x,K.p.y,K.p.z],ae*3),S[ae*2]=K.b*(.6+K.o*1.7),S[ae*2+1]=K.o<1?.72*Math.min(1,K.o*8)*(1-K.o)**.8:0}),w.attributes.position.needsUpdate=w.attributes.b.needsUpdate=!0;let J=m.attributes.position;for(let K=0;K<J.count;K++){let ae=_[K*3];J.setZ(K,Math.sin(ae*4.2-G*5)*.13*ae)}J.needsUpdate=!0,m.computeVertexNormals()},t.visible=!1,n}var Os=document.documentElement,rs=s=>document.querySelector(s),Us=s=>[...document.querySelectorAll(s)],xi=rs("#sahne"),$t;try{$t=new ac({canvas:xi,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}$t&&(Os.classList.add("sahneli"),Ny());function Ny(){$t.shadowMap.enabled=!0,$t.shadowMap.type=ws,$t.toneMapping=Na,$t.setClearColor(0,0);let s=new xs,e=new Gt(28,1,.5,90),t=new Pr($t);s.environment=t.fromScene(new fc,.04).texture;let n=matchMedia("(hover: none)").matches,i=new es("#fff4e0",2.6);i.castShadow=!0,i.shadow.mapSize.setScalar(n?1024:2048),Object.assign(i.shadow.camera,{left:-9,right:9,top:9,bottom:-7,near:1,far:40}),i.shadow.radius=5,i.shadow.bias=-4e-4,i.shadow.normalBias=.03;let r=new Ra("#ffffff","#d9b98a",1.1),a=new es("#6fb7ff",0);a.position.set(-6,5,-8),s.add(i,i.target,r,a);let c=new Ea({color:"#22304a",opacity:.2}),o=new Ke(new jt(80,40),c);o.rotation.x=-Math.PI/2,o.position.y=-.002,o.receiveShadow=!0,s.add(o);let u=new _s,h=new cc;h.setMeshoptDecoder(Ep);let l=R=>u.loadAsync(R).then(C=>(C.colorSpace=wt,C.anisotropy=$t.capabilities.getMaxAnisotropy(),C)),f=Dp(),d=f.userData;s.add(f),f.position.y=14;let p=Bp(rs("#isim")),v,g,m,_,x,y,S=[],M=[],b={},w,E,T,A,L={},D=null,O=0,k=!1,U=!1,G={x:0,y:0,px:-1,py:-1,var:!1},W=new La,q=J();s.add(q);function J(){let C=new Float32Array(1260),N=new Float32Array(420);for(let Q=0;Q<420;Q++)C[Q*3]=(Math.random()-.5)*34,C[Q*3+1]=(Math.random()-.5)*26,C[Q*3+2]=-14+Math.random()*17,N[Q]=Math.random();let Y=new Mt;Y.setAttribute("position",new At(C,3)),Y.setAttribute("a",new At(N,1));let ee=new Ci(Y,new hn({transparent:!0,depthWrite:!1,blending:Da,uniforms:{z:{value:0},g:{value:0},k:{value:1}},vertexShader:"attribute float a;uniform float z,k;varying float b;void main(){vec3 p=position;p.y+=mod(z*.12*(.4+a)+a*26.,26.)-13.;p.x+=sin(z*.3+a*40.)*.4;b=(.35+.65*abs(sin(z*(.4+a)+a*50.)))*step(.3,a)+.2;vec4 q=modelViewMatrix*vec4(p,1.);gl_PointSize=k*(26.+a*50.)/-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"uniform float g;varying float b;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);gl_FragColor=vec4(vec3(1.,.8,.46),1.)*a*a*b*g;}"}));return ee.frustumCulled=!1,ee.visible=!1,ee}let K=Wp.default,ae=K.Engine.create({enableSleeping:!0,positionIterations:10,velocityIterations:8});ae.gravity.y=1.7;let Ne=1.75,X=100,fe=560,ge=[],Re=[],ce=null,Fe=()=>[...bc,"semaver_r","truva","cay","karagoz",...A?[]:["balon","portakal","incir","galata","tiftik","caydanlik"]];function et(){fe=A?640:570,ge.length&&K.Composite.remove(ae.world,ge);let R=L.en*X,C=(L.bx-Ft/2)*X-6,N=R/2+40,Y=A?[{x:N,y:0},{x:N+30,y:0},{x:N+30,y:-30}]:[{x:C,y:0},{x:N,y:0},{x:N,y:-430},{x:C,y:-110}],ee={collisionFilter:{category:1,mask:4294967295}},Q={collisionFilter:{category:8,mask:3}},Z={isStatic:!0,friction:.8},ue=(Ae,Ve,ut,pt,bt={})=>K.Bodies.rectangle(Ae,Ve,ut,pt,{...Z,...bt});ge=[ue(0,200,6e3,400,ee),ue(-R/2-200,-1e3,400,4e3,ee),ue(R/2+200,-1e3,400,4e3,ee),ue(0,-fe-200,6e3,400,{collisionFilter:{category:2,mask:2}}),K.Bodies.fromVertices(0,0,[Y],{...Z,...Q}),ue(L.dx*X,-90,86,190,{chamfer:{radius:36},...Q})];let xe=K.Vertices.centre(Y);K.Body.setPosition(ge[4],{x:xe.x,y:xe.y});let Ce=L.ak*X;S=A?[]:[[.05,.4,4.9,.8],[-.3,.6,1.7,1.2],[-1.95,.55,.7,1.1]].map(([Ae,Ve,ut,pt])=>{let bt=ue(-4e3,-Ve*Ce,ut*Ce,pt*Ce,{chamfer:{radius:8},...Q});return bt.plugin.x=Ae*Ce,bt}),ge.push(...S),K.Composite.add(ae.world,ge)}let Be=null;function Qe(){let R=x&&x.visible&&D==="ev"&&x.position.y<.4?x.position.x*X:-4e3;for(let C of S)K.Body.setPosition(C,{x:R+C.plugin.x,y:C.position.y},R>-3e3&&Be>-3e3);if(R!==Be)for(let C of Re)K.Sleeping.set(C.b,!1);Be=R}function ot(R){let C=L.es,N=K.Vertices.hull(R.userData.nok.map(([Z,ue])=>({x:Z*X*C,y:-ue*X*C}))),Y=K.Vertices.centre(N),ee=R.userData.id==="balon",Q=K.Bodies.fromVertices(0,0,[N],{friction:.55,frictionStatic:.8,restitution:.32,density:.0012,frictionAir:ee?.05:.006,sleepThreshold:80,slop:.02});return Q.plugin.m=R,Q.plugin.dx=Y.x/X,Q.plugin.dy=-Y.y/X,Q.plugin.balon=ee,ee&&(Q.sleepThreshold=1/0),Q}function se(R){K.Composite.remove(ae.world,Re.map(N=>N.b));let C=Fe();for(let N in b)b[N].visible=!1;if(Re=C.map((N,Y)=>{let ee=b[N];ee.parent!==s&&s.attach(ee),ee.visible=!0;let Q=ot(ee);K.Body.setPosition(Q,{x:L.bx*X+(Math.random()-.5)*90,y:-110-Math.random()*40}),K.Body.setAngle(Q,(Math.random()-.5)*2.4);let Z=(Y*.618%1-.5)*L.en*.86-(A?0:L.en*.2),ue=.95+Math.random()*.35;Q.collisionFilter={category:4,mask:0,group:0};let xe=1/60;return K.Body.setVelocity(Q,{x:(Z-L.bx)*X*xe/ue*1.02,y:Q.plugin.balon?-9:-(15+Math.random()*7)*(R?.8:1)}),K.Body.setAngularVelocity(Q,(Math.random()-.5)*.22),ee.visible=!1,{b:Q,m:ee,t:-Y*.055*2.1,dz:Y%5*.012,dunyada:!1}}),Ln)for(let N=0;N<600;N++)we(1/60)}function ve(){let R=Re;return Re=[],K.Composite.remove(ae.world,R.map(C=>C.b)),ce=null,R}let de=0;K.Events.on(ae,"collisionStart",R=>{let C=performance.now();if(!(C-de<45))for(let N of R.pairs){let Y=Math.hypot(N.bodyA.velocity.x-N.bodyB.velocity.x,N.bodyA.velocity.y-N.bodyB.velocity.y);if(Y>4){de=C,It("tik_"+(1+(Math.random()*3|0)),rn(Y/40,.06,.5),.8+Math.random()*.5);break}}});function we(R){Qe();for(let C of Re){if(C.t<1||!C.serbest){if(C.t+=R*2.1,C.t<0)continue;C.dunyada||(C.dunyada=!0,C.m.visible=!0,K.Composite.add(ae.world,C.b)),C.t>=.8&&C.b.velocity.y>0&&!ge.some(ee=>K.Collision.collides(ee,C.b))&&!Re.some(ee=>ee!==C&&ee.serbest&&K.Collision.collides(ee.b,C.b))?(C.serbest=!0,C.t=Math.max(1,C.t),C.b.collisionFilter=C.b.plugin.balon?{category:2,mask:15,group:0}:{category:1,mask:4294967295,group:0}):C.b.velocity.y>0&&C.b.position.y>-130&&K.Body.setVelocity(C.b,{x:(Math.random()-.5)*9,y:-15})}C.b.plugin.balon&&K.Body.applyForce(C.b,C.b.position,{x:Math.sin(Ut*.7)*6e-5*C.b.mass,y:-C.b.mass*(.0017+55e-5)});let N=C.b.position;C.b.plugin.balon&&N.y<-fe+40&&(K.Body.setPosition(C.b,{x:N.x,y:-fe+60}),K.Body.setVelocity(C.b,{x:0,y:0})),(N.y>300||Math.abs(N.x)>L.en*X/2+250||N.y<-2600)&&(K.Body.setPosition(C.b,{x:(Math.random()-.5)*L.en*60,y:-900}),K.Body.setVelocity(C.b,{x:0,y:0}));let Y=Math.hypot(C.b.velocity.x,C.b.velocity.y);Y>42&&K.Body.setVelocity(C.b,{x:C.b.velocity.x*42/Y,y:C.b.velocity.y*42/Y})}K.Engine.update(ae,1e3/60)}let ye=()=>{for(let R of Re){let{b:C,m:N}=R,Y=-C.angle,ee=Math.cos(Y),Q=Math.sin(Y),Z=Math.min(1,R.t);N.position.set(C.position.x/X-(C.plugin.dx*ee-C.plugin.dy*Q),-C.position.y/X-(C.plugin.dx*Q+C.plugin.dy*ee),xt(0,Ne,Z)+R.dz),N.rotation.set(0,(1-Z)*5,Y),N.scale.setScalar(L.es)}},Ie={p:new z(0,3.6,17),t:new z(0,3,0),ox:0,oy:0,hp:new z,ht:new z,hox:0,hoy:0,hiz:3.2},Le={gun:2.6,gok:1.1,cev:.75,kenar:0,golge:.2,y:0},qe={...Le};function tt(){E=innerWidth,T=innerHeight,A=E/T<.85,$t.setPixelRatio(Math.min(devicePixelRatio||1,n?1.75:2)),$t.setSize(E,T,!1),e.aspect=E/T;let R=A?22:17,C=2*R*Math.tan(14*Math.PI/180),N=C*E/T;L={mes:R,yuk:C,en:N*(R-Ne)/R,bx:A?N*.12:N*.29,dx:A?-N*.33:N*.29-2.08,es:A?.66:rn(N/13.5,.85,1.25)*1.06},Object.assign(L,{ak:A?rn(N*.09,.44,.6):.76*L.es,az:A?T/E<1.95?4.2:5:T<560?Ne:Ne+.2}),L.ax=A?(R-L.az)*Math.tan(14*Math.PI/180)*E/T-2.5*L.ak-.06:-N*.27,et(),p.boyut(),q.material.uniforms.k.value=$t.getPixelRatio(),y&&y.olcek($t.getPixelRatio()*T/2/Math.tan(14*Math.PI/180)),D&&lt(D)}function lt(R){let C=Ie,{mes:N,yuk:Y,bx:ee}=L,Q=Z=>rn(Z/e.aspect,0,99);if(C.hox=C.hoy=0,R==="ev"&&(C.ht.set(0,Y*(A?.27:.335),0),C.hp.set(0,Y*.335+.7,N),Object.assign(qe,{gun:2.6,gok:1.1,cev:.75,kenar:0,golge:.2})),R==="bavul"){let Z=A?Math.max(21.5,5.1/e.aspect*2.02):Math.max(12.8,7.5/(e.aspect*.62)*2.02);C.ht.set(ee,.2,A?.75:-.1),C.hp.set(ee,.2+Z*.955,(A?.75:-.1)+Z*.3),C.hox=A?0:.185,C.hoy=A?.03:T<560?.085:.035,Object.assign(qe,{gun:2.7,gok:1.2,cev:.8,kenar:0,golge:.22})}if(R==="horavon"){let Z=A?Math.max(19.5,5.5/e.aspect*2.02):Math.max(14.4,5.6/(e.aspect*.62)*2.02);C.ht.set(0,1.65,0),C.hp.set(Z*-.2,1.65+Z*.14,Z*.97),C.hox=A?0:.17,C.hoy=A?.02:-.012,Object.assign(qe,{gun:1.5,gok:.3,cev:.34,kenar:2.2,golge:0})}if(R==="pixagor"&&(C.ht.set(0,Y*.32,0),C.hp.set(0,Y*.32+.5,N),Object.assign(qe,{gun:2.5,gok:1.3,cev:.8,kenar:0,golge:.2})),R==="viraj"){let Z=A?Math.max(21,6.75/e.aspect*2.02):Math.max(15.5,6.7/(e.aspect*.62)*2.02);C.ht.set(0,.25,0),A?C.hp.set(Z*-.08,.25+Z*.64,Z*.765):C.hp.set(Z*-.1,.25+Z*.44,Z*.89),C.hox=A?0:.18,C.hoy=A?.055:T<560?.03:.015,Object.assign(qe,{gun:2.9,gok:1,cev:.7,kenar:.6,golge:0})}}let H=()=>D==="pixagor"?{x:A?0:L.en*.06,y:A?-1.6:-2.4,z:-.4,k:A?Math.min(1.4,L.en/1.9*.56):1.72}:{x:L.bx,y:.1,z:-.1,k:A?.8:1},Et=async(R,C)=>{if(!v)return;let N=H();if(R&&(g.govde.material.clippingPlanes=D==="ev"?[oe]:null),R){v.visible=!0,v.scale.setScalar(N.k);let Y=N.y-g.h*N.k-.3;v.position.set(N.x,Y,N.z),It(7,.3),vt(.75,ee=>{v.position.y=xt(Y,N.y,ee)},{e:ft.geri,ad:"kediy"}),g.uzun=0,vt(1.7,ee=>{g.uzun=xt(1.5,D==="ev"?.35:0,ee)},{e:ft.yay,ad:"kediu",bekle:.2})}else{let Y=v.position.y,ee=g.uzun;await vt(C?.3:.42,Z=>{v.position.y=xt(Y,Y-g.h*v.scale.x*1.15,Z),g.uzun=xt(ee,0,Z)},{e:ft.gir,ad:"kediy"})&&(v.visible=!1)}},Ze=R=>{let C=f.position.y;return f.visible=!0,vt(R?.7:.45,N=>{f.position.y=xt(C,R?0:-6.5,N)},{e:R?ft.geri:ft.gir,ad:"bavuly"}).then(N=>{N&&!R&&(f.visible=!1)})},ct=(R,C=.9,N=ft.yay)=>{let Y=-d.kapak.rotation.x;return vt(C,ee=>d.ac(Math.max(0,xt(Y,R,ee))),{e:N,ad:"kapak"})},me=R=>{if(!m)return;let C=m.position.clone();if(R){let N=m.visible?C:new z(L.bx,.8,.3),Y=m.visible?m.scale.x:.4;return m.visible=!0,m.userData.yon=.25,vt(.85,(ee,Q)=>{m.position.set(xt(N.x,L.dx,ee),xt(N.y,0,ee)+Math.sin(Q*Math.PI)*2.6,xt(N.z,Ne+.05,ee)),m.scale.setScalar(xt(Y,A?1.75:2.05,ee)),m.rotation.z=Math.sin(Q*Math.PI*2)*.3},{e:ft.iki,ad:"bebekyol"})}return vt(.4,N=>{m.position.y=xt(C.y,-5,N)},{e:ft.gir,ad:"bebekyol"}).then(N=>{N&&(m.visible=!1)})},Tt=Math.PI/2-.36,ze=R=>{if(!x)return;let C=x.userData,N=x.position.clone();if(!R)return vt(.4,xe=>{x.position.y=xt(N.y,-5,xe)},{e:ft.gir,ad:"arabayol"}).then(xe=>{xe&&(x.visible=!1)});let Y=x.rotation.y,ee=x.scale.x,Q=xe=>{xe&&(C.hiz=0,C.don=0)};if(C.ust.rotation.set(0,0,0),x.visible&&!Ln)return vt(.9,(xe,Ce)=>{x.position.set(xt(N.x,L.ax,xe),xt(N.y,0,xe)+Math.sin(Ce*Math.PI)*2.4,xt(N.z,L.az,xe)),x.rotation.y=xt(Y,Tt,xe),x.scale.setScalar(xt(ee,L.ak,xe))},{e:ft.iki,ad:"arabayol"}).then(Q);let Z=-L.en/2-3*L.ak-.5;x.visible=!0,x.scale.setScalar(L.ak),x.position.set(Z,0,L.az),x.rotation.set(0,Tt,0);let ue=Z;return vt(1.5,xe=>{let Ce=xt(Z,L.ax,xe);C.hiz=(Ce-ue)*60,ue=Ce,x.position.x=Ce,x.rotation.y=Tt+Math.sin(xe*Math.PI*3)*.05*(1-xe),C.ust.rotation.x=-.05*Math.sin(xe*Math.PI)},{e:ft.cik,bekle:Ln?0:.75,ad:"arabayol"}).then(Q)},Xe=()=>{let R=x.visible?x.position.clone():new z(0,10,0),C=x.visible?x.scale.x:.78,N=x.visible?x.rotation.y:-1.6,Y=y.durus();return x.visible=!0,x.userData.hiz=0,vt(1.15,(ee,Q)=>{x.position.set(xt(R.x,Y.x,ee),xt(R.y,0,ee)+Math.sin(Q*Math.PI)*2.2,xt(R.z,Y.z,ee)),x.scale.setScalar(xt(C,Y.k,ee)),x.rotation.y=xt(N,Y.yon,ee),x.userData.ust.rotation.x=-.16*Math.sin(Q*Math.PI)},{e:ft.iki,ad:"arabayol"}).then(ee=>{ee&&D==="viraj"&&(Yn=.1,It("tik_guclu",.6),y.hazir())})},F=()=>{ve().forEach(({m:C},N)=>{let Y=C.position.y,ee=C.rotation.z,Q=(N%2?1:-1)*1.4;vt(.5,Z=>{C.position.y=xt(Y,Y-8,Z),C.rotation.z=ee+Q*Z},{e:ft.gir,bekle:N*.012,ad:"p"+C.userData.id}).then(Z=>{Z&&(C.visible=!1)})})},P=(R,C)=>{A?(R.position.set((C?1:-1)*L.en*.235,0,1.4),R.scale.setScalar(L.en/5.9*.98),R.rotation.y=C?-.1:.1):(R.position.set(L.en*.345+(C?-.16:.08),C?2.02:0,.8),R.scale.setScalar(rn(L.en/13.5,.8,1.15)*1.08),R.position.y*=R.scale.x,R.rotation.y=C?-.24:-.1)},j=R=>{M.forEach((C,N)=>{R&&(P(C,N),C.visible=!0,C.userData.u.k.value=1);let Y=C.position.y,ee=R?12:Y;vt(R?.9:.4,(Q,Z)=>{C.position.y=xt(ee,R?Y:-5,Q),C.rotation.z=R?(1-Z)*.25*(N?1:-1):0},{e:R?ie:ft.gir,bekle:R?.35+N*.28:0,ad:"tv"+N}).then(Q=>{Q&&(R?(It("tik_guclu",.6),vt(.9,Z=>{C.userData.u.k.value=1-Z},{ad:"karinca"+N})):C.visible=!1)})})},oe=new vn(new z(0,1,0),-.12);$t.localClippingEnabled=!0;let ie=R=>R<1/2.75?7.5625*R*R:R<2/2.75?7.5625*(R-=1.5/2.75)*R+.75:R<2.5/2.75?7.5625*(R-=2.25/2.75)*R+.9375:7.5625*(R-=2.625/2.75)*R+.984375,be={ev:"#ffc22e",bavul:"#8fd6f7",horavon:"#0a1330",pixagor:"#ffb0c4",viraj:"#ff8a4c"};function Me(R,C,N){let Y=document.createElement("div");Y.className="zemin z-"+R,Y.style.setProperty("--x",C+"px"),Y.style.setProperty("--y",N+"px"),rs("#zeminler").append(Y);let ee=Us(".zemin").slice(0,-1);Ln||!document.querySelector(".zemin + .zemin")?(ee.forEach(Q=>Q.remove()),Y.classList.add("tam")):Y.addEventListener("animationend",()=>{ee.forEach(Q=>Q.remove()),Y.classList.add("tam")},{once:!0}),rs("meta[name=theme-color]").content=be[R]}let te=R=>{let C=R.clone().project(e);return[(C.x*.5+.5)*E,(-C.y*.5+.5)*T]};async function ne(R,C){if(!k||R===D)return;let N=D,Y=++O;D=R;let[ee,Q]=C||[E/2,T/2];Os.dataset.dunya=R,Me(R,ee,Q),lt(R),Ie.hiz=3.4,Us("[data-git]").forEach(Ce=>Ce.toggleAttribute("aria-current",Ce.dataset.git===R)),It({ev:6,bavul:3,horavon:0,pixagor:5,viraj:7}[R],.5),$e(),N==="ev"&&_e(R),N==="bavul"&&w.birak().forEach(({m:Ae})=>{s.attach(Ae);let Ve=Ae.position.clone();vt(.35,ut=>{Ae.position.lerpVectors(Ve,f.position,ut),Ae.scale.setScalar(1-ut*.8)},{e:ft.gir,ad:"p"+Ae.userData.id}).then(ut=>{ut&&(Ae.visible=!1)})}),N==="horavon"&&(_.goster(!1),R!=="ev"&&me(!1)),N==="pixagor"&&j(!1),N==="viraj"&&(y.goster(!1),R!=="ev"&&ze(!1)),N==="ev"&&R!=="viraj"&&ze(!1);let Z=R==="ev"||R==="pixagor",ue=R==="ev"||R==="bavul",xe=v.visible?Et(!1,!0):0;if(R!=="ev"&&R!=="horavon"&&N==="ev"&&me(!1),!ue&&f.visible&&Ze(!1),Le.y=0,await(xe||pc(.05)),Y===O){if(R==="ev"){if(f.position.x=L.bx,await Ze(!0),Y!==O)return;De(!0)}if(R==="bavul"){if(f.position.x=L.bx,Ze(!0),ct(A?1.28:1.5,.8,ft.cik),await pc(.35),Y!==O)return;w.kur(b,A)}if(R==="horavon"){let Ce=m.visible?m.position.clone():new z(0,9,0),Ae=m.visible?m.scale.x:2.1;m.visible=!0,_.goster(!0),m.userData.yon=0,vt(1.15,(Ve,ut)=>{m.position.set(xt(Ce.x,0,Ve),xt(Ce.y,zh,Ve)+Math.sin(ut*Math.PI)*2.2,xt(Ce.z,0,Ve)),m.scale.setScalar(xt(Ae,2.1,Ve)),m.rotation.z*=.9},{e:ft.iki,ad:"bebekyol"})}Z&&R==="pixagor"&&(Et(!0),j(!0)),R==="viraj"&&(y.goster(!0),Xe())}}function _e(R){if(R!=="bavul")return F();let C=Re.filter(N=>bc.includes(N.m.userData.id));Re=Re.filter(N=>!C.includes(N)),K.Composite.remove(ae.world,C.map(N=>N.b)),F()}async function De(R){f.position.set(L.bx,0,0),ct(1.75,1.3),It("tik_guclu",.8),[0,2,4,6,8].forEach((N,Y)=>setTimeout(()=>It(N,.4),80+Y*60)),se(R),p.savur(te(new z(L.bx,1,0))[0],A?700:1500),Yn=.22;let C=f.position.y;vt(.5,(N,Y)=>{f.position.y=C+Math.sin(Y*Math.PI)*.5},{ad:"bavuly"}),Et(!0),setTimeout(()=>D==="ev"&&me(!0),Ln?0:260),ze(!0),Os.classList.add("acik")}let B=new vn,$=new z,le=new he,pe=(R,C)=>(B.set(R,-C),W.ray.intersectPlane(B,$)),Se=new z(0,0,1),Ee=new z(0,1,0),He=R=>{le.set(R.clientX/E*2-1,1-R.clientY/T*2),W.setFromCamera(le,e)},re=null;function $e(){ce&&(K.Composite.remove(ae.world,ce),ce=null),re=null,xi.style.cursor=""}let Oe=()=>{if(D==="ev"&&U){let R=x.visible&&W.intersectObject(x,!0).length>0;if(R&&A)return{tur:"araba"};let C=pe(Se,Ne);if(C){let N=K.Query.point(Re.filter(Y=>Y.t>=1).map(Y=>Y.b),{x:C.x*X,y:-C.y*X})[0];if(N)return{tur:"esya",b:N,p:C}}if(R)return{tur:"araba"};if(m&&W.intersectObject(m,!0).length)return{tur:"bebek"};if(v.visible&&W.intersectObject(g.govde).length)return{tur:"kedi"};if(W.intersectObject(f,!0).length)return{tur:"bavul"}}if(D==="bavul"&&w.canli){let R=W.intersectObjects(w.nesneler())[0];if(R&&!w.bitti)return{tur:"parca",m:R.object}}if(D==="horavon"&&_.canli&&(W.intersectObject(m,!0).length||W.intersectObject(_.grup,!0).length))return{tur:"kutu"};if(D==="pixagor"){for(let[R,C]of M.entries())if(C.visible&&W.intersectObject(C,!0).length)return{tur:"tv",i:R};if(v.visible&&W.intersectObject(g.govde).length)return{tur:"kedi"}}return D==="viraj"&&y.canli&&W.intersectObjects([x,y.grup],!0).length?{tur:"pist"}:null};xi.addEventListener("pointerdown",R=>{if(!k)return;G.var=!0,Te(R),He(R);let C=Oe();if(re={n:C,x:R.clientX,y:R.clientY,z:performance.now()},!!C){try{xi.setPointerCapture(R.pointerId)}catch{}if(C.tur==="esya"){K.Sleeping.set(C.b,!1);let N={x:C.p.x*X,y:-C.p.y*X};ce=K.Constraint.create({pointA:N,bodyB:C.b,pointB:{x:N.x-C.b.position.x,y:N.y-C.b.position.y},stiffness:.16,damping:.08,length:0}),K.Composite.add(ae.world,ce),xi.style.cursor="grabbing"}C.tur==="parca"&&w.al(C.m,pe(Ee,1).clone())&&(xi.style.cursor="grabbing")}});function Te(R){G.px=R.clientX,G.py=R.clientY,G.x=R.clientX/E*2-1,G.y=R.clientY/T*2-1}let Je=null;addEventListener("pointermove",R=>{if(R.pointerType!=="touch"&&(G.var=!0),Te(R),D==="ev"&&R.pointerType!=="touch"&&p.imlec(R.clientX,R.clientY),!!k)if(ce){He(R);let C=pe(Se,Ne);C&&(ce.pointA.x=C.x*X,ce.pointA.y=Math.min(-8,-C.y*X))}else w.tutuyor()?(He(R),w.tasi(pe(Ee,1))):Je=R.target===xi?R:null},{passive:!0});let Lt=R=>{if(!re)return;let C=re.n,N=Math.hypot(R.clientX-re.x,R.clientY-re.y)<8&&performance.now()-re.z<450;if(w.tutuyor()&&w.koy(),$e(),!N||!C||R.type==="pointercancel")return;let Y=[R.clientX,R.clientY];C.tur==="esya"&&(K.Body.setVelocity(C.b,{x:(Math.random()-.5)*8,y:-17}),K.Body.setAngularVelocity(C.b,(Math.random()-.5)*.35),It(Math.random()*10|0,.5)),C.tur==="bavul"&&Qt("bavul",Y),C.tur==="bebek"&&Qt("horavon",Y),C.tur==="araba"&&Qt("viraj",Y),C.tur==="pist"&&y.drift(),C.tur==="kedi"&&(D==="ev"?Qt("pixagor",Y):En()),C.tur==="kutu"&&_.dans(),C.tur==="tv"&&window.open(Us("#pixagor .videolar a")[C.i].href,"_blank","noopener")};xi.addEventListener("pointerup",Lt),xi.addEventListener("pointercancel",Lt);let En=()=>{It(9,.5,.7),vt(.28,R=>{g.uzun=xt(0,1.4,R)},{ad:"kediu"}).then(R=>R&&vt(1.3,C=>{g.uzun=xt(1.4,0,C)},{ad:"kediu",e:ft.yay}))},zn=null;function Ur(){if(!Je||!k||re)return;He(Je),Je=null;let R=Oe();xi.style.cursor=R?R.tur==="esya"||R.tur==="parca"?"grab":"pointer":"",zn=R;for(let C of Us(".kunye"))C.classList.toggle("uzerinde",!!R&&C.dataset.git==={bavul:"bavul",bebek:"horavon",kedi:"pixagor",araba:"viraj"}[R.tur])}let vi=["ev","bavul","horavon","pixagor","viraj"],Or=vi.length-1,ks=()=>{let R=location.hash.slice(1);return vi.includes(R)?R:"ev"},Qt=(R,C)=>{R!==D&&(history.pushState(null,"",R==="ev"?location.pathname+location.search:"#"+R),ne(R,C))};addEventListener("popstate",()=>ne(ks())),addEventListener("hashchange",()=>ne(ks())),document.addEventListener("click",R=>{let C=R.target.closest("[data-git]");if(C&&!R.metaKey&&!R.ctrlKey){if(R.preventDefault(),C.dataset.git==="ev"&&D==="ev"&&U){De(!0);return}let N=C.getBoundingClientRect();Qt(C.dataset.git,R.clientX?[R.clientX,R.clientY]:[N.left+N.width/2,N.top+N.height/2])}});let Bs=0;addEventListener("wheel",R=>{let C=performance.now();if(R.ctrlKey||!k||C-Bs<1100||Math.abs(R.deltaY)<12)return;let N=vi.indexOf(D)+Math.sign(R.deltaY);N<0||N>Or||(Bs=C,Qt(vi[N],[R.clientX,R.clientY]))},{passive:!0}),addEventListener("keydown",R=>{if(R.target.closest("input,textarea")||R.metaKey||R.ctrlKey||R.altKey)return;let C=vi.indexOf(D);R.key==="ArrowRight"&&C<Or&&Qt(vi[C+1]),R.key==="ArrowLeft"&&C>0&&Qt(vi[C-1]),R.key==="Escape"&&Qt("ev"),R.key===" "&&!R.target.closest("a,button")&&(D==="horavon"&&_.dans(),D==="viraj"&&y.drift())}),rs("#ses").addEventListener("click",R=>{let C=R.currentTarget,N=C.getAttribute("aria-pressed")!=="true";C.setAttribute("aria-pressed",N),Pp(N),N&&setTimeout(()=>It(4,.5),350)}),rs("#birdaha").addEventListener("click",()=>{ct(A?1.28:1.5,.7,ft.cik),w.birak(),w.kur(b,A)}),Us("#pixagor .videolar a").forEach((R,C)=>{let N=Y=>()=>{M[C]&&(M[C].userData.hiz=Y)};R.addEventListener("pointerenter",N(1)),R.addEventListener("pointerleave",N(0))});let kr=0,Ut=0,bi=0,Yn=0,Hi=2,yi=0,Vi=0,zs=0,Br=new z,Ec=Us(".kunye"),Tc={bavul:()=>$.set(L.bx+(A?.35:.2),A?1.05:.32,Ft/2+.3),horavon:()=>$.copy(m.position).setX(m.position.x-(A?0:.55)).setY(m.position.y+2.35*m.scale.x/2.05),pixagor:()=>$.set(v.position.x+(A?.2:.45),v.position.y+g.h*.5*v.scale.x,.3),viraj:()=>$.set(x.position.x+(A?-2.5*L.ak:.1),x.position.y+(A?.1:1.62*L.ak),L.az)};function io(R){requestAnimationFrame(io);let C=Math.min(.05,(R-kr)/1e3||.016);kr=R,Ut+=C,zr(C),$t.render(s,e)}function zr(R){if(Ap(R),Re.length){for(bi=Math.min(.05,bi+R);bi>=1/60;)we(1/60),bi-=1/60;ye()}p.kare(R),Ur();let C=1-Math.exp(-R*Ie.hiz);Ie.p.lerp(Ie.hp,C),Ie.t.lerp(Ie.ht,C),Ie.ox+=(Ie.hox-Ie.ox)*C,Ie.oy+=(Ie.hoy-Ie.oy)*C;for(let Z in Le)Z in qe&&(Le[Z]+=(qe[Z]-Le[Z])*C);i.intensity=Le.gun,r.intensity=Le.gok,s.environmentIntensity=Le.cev,a.intensity=Le.kenar,c.opacity=Le.golge;let N=D==="bavul"?L.bx:0;i.position.set(N-5,11,D==="horavon"?5:8),i.target.position.set(N,0,0),!n&&!Ln&&(Vi+=(G.x-Vi)*R*4,zs+=(G.y-zs)*R*4),Yn*=Math.exp(-R*7);let Y=D==="bavul"||D==="horavon"?.35:.6;if(e.position.set(Ie.p.x+Vi*Y+Math.sin(Ut*71)*Yn,Ie.p.y-zs*Y*.5+Math.cos(Ut*83)*Yn,Ie.p.z),e.lookAt(Ie.t),e.setViewOffset(E,T,-Ie.ox*E,-Ie.oy*T,E,T),e.updateMatrixWorld(),oe.constant=-(f.position.y+.12),v&&v.visible){let[Z,ue]=te(Br.set(v.position.x,v.position.y+(g.h*.69+g.uzun)*v.scale.x,0)),xe,Ce;if(G.var&&!n){let Ae=G.px-Z,Ve=G.py-ue,ut=Math.hypot(Ae,Ve)||1,pt=Math.min(1,ut/170);xe=Ae/ut*pt,Ce=Ve/ut*pt}else yi-=R,yi<0&&(yi=1.2+Math.random()*1.6,Br.x=0,v.userData.rx=Math.random()*2-1,v.userData.ry=Math.random()),xe=v.userData.rx||0,Ce=v.userData.ry||0;g.bakX+=(xe-g.bakX)*Math.min(1,R*12),g.bakY+=(Ce-g.bakY)*Math.min(1,R*12),Hi-=R,g.kirp=Hi<.16?Math.sin((.16-Hi)/.16*Math.PI):0,Hi<0&&(Hi=1.8+Math.random()*3.6),g.egim=Math.sin(Ut*.9)*.05+g.bakX*.09,g.guncelle()}if(m&&m.visible&&(m.rotation.y+=(((m.userData.yon||0)+(D==="ev"?Vi*.35:0)-m.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,R*12),D==="ev"&&!Ln&&(m.rotation.z+=(Math.sin(Ut*5.2)*.045-m.rotation.z)*Math.min(1,R*8)),D==="ev"&&n===!1&&zn&&zn.tur==="bebek"&&(m.position.y=Math.abs(Math.sin(Ut*9))*.16)),D==="ev"&&!U&&f.position.y<.01){let Z=Math.max(0,Math.sin(Ut*3.1))**3;f.rotation.z=Math.sin(Ut*46)*.022*Z,d.ac(Math.abs(Math.sin(Ut*23))*.09*Z)}else f.rotation.z*=.8;if(x&&x.visible){let Z=D==="ev";x.userData.kare(R,Ut,Ln?0:Z?zn&&zn.tur==="araba"?3:.6:1),Z&&!n&&(x.userData.don=Vi*.4)}y&&y.kare(R,Ut,Vi),_&&_.kare(R,Ut),w&&w.kare(R),M.forEach((Z,ue)=>{let xe=Z.userData,Ce=xe.hiz||(zn&&zn.tur==="tv"&&zn.i===ue?1:0);xe.u.z.value=Ut,xe.anten.rotation.z=Math.sin(Ut*3+ue)*.05+Ce*Math.sin(Ut*30)*.08,!Ln&&Z.visible&&(Z.rotation.x+=((Ce?Math.sin(Ut*14)*.03:0)-Z.rotation.x)*.2)});let ee=q.material.uniforms,Q=D==="horavon"?1:0;if(ee.g.value+=(Q-ee.g.value)*R*2.4,ee.z.value=Ut,q.visible=ee.g.value>.01,D==="ev"&&U&&v)for(let Z of Ec){let[ue,xe]=te(Tc[Z.dataset.git]()),Ce=Z.offsetWidth/2+8;Z.style.transform=`translate(${rn(A&&Z.dataset.git==="viraj"?ue-Ce:ue,Ce,E-Ce).toFixed(1)}px,${rn(xe,70,T-(A?98:60)).toFixed(1)}px) translate(-50%,-50%)`}}addEventListener("resize",()=>{if(tt(),U){if(f.position.x=L.bx,D==="ev"){for(let R of Re)K.Sleeping.set(R.b,!1);m.position.x=L.dx,x.position.set(L.ax,0,L.az),x.scale.setScalar(L.ak)}if(D==="pixagor"&&M.forEach(P),v.visible){let R=H();v.position.set(R.x,R.y,R.z),v.scale.setScalar(R.k)}}}),D="ev",Os.dataset.dunya="ev",Me("ev",0,0),tt(),Ie.p.copy(Ie.hp),Ie.t.copy(Ie.ht),f.position.x=L.bx,document.fonts.ready.then(()=>p.boyut());let I=vt(.55,R=>{f.position.y=14*(1-R)},{e:ft.gir,ad:"bavuly",bekle:.15}).then(()=>{Yn=.16,p.savur(te(new z(L.bx,0,0))[0],A?260:520)});requestAnimationFrame(io);let V=Us("#pixagor .videolar img").map(R=>R.getAttribute("src"));Promise.all([l("sahne/esya.webp"),l("img/kedi.webp"),h.loadAsync("sahne/bebek.glb"),...V.map(l)]).then(async([R,C,N,...Y])=>{for(let ue in Is.e)b[ue]=Lp(ue,R),b[ue].visible=!1,s.add(b[ue]);v=Np(C),g=v.userData,v.visible=!1,s.add(v),m=new ht,m.add(N.scene),m.traverse(ue=>{ue.isMesh&&(ue.castShadow=ue.receiveShadow=!0)}),m.visible=!1,s.add(m),M=Y.slice(0,2).map((ue,xe)=>{let Ce=Fp(ue,["#3a55e0","#f2a922"][xe]);return Ce.visible=!1,Ce.userData.anten.visible=A||xe===1,s.add(Ce),Ce}),_=Up(),s.add(_.grup),_.bagla(m),x=Hp(),x.visible=!1,s.add(x),y=Vp(x,n),s.add(y.grup),y.olcek($t.getPixelRatio()*T/2/Math.tan(14*Math.PI/180)),w=kp(f,rs("#b-ipucu")),w.bitis=ue=>{Os.classList.toggle("b-bitti",ue),ue&&(ct(0,.5,ft.gir).then(()=>{Yn=.18,It("tik_guclu",.9),[2,4,6,9].forEach((xe,Ce)=>setTimeout(()=>It(xe,.5),Ce*110)),vt(.45,(xe,Ce)=>{f.position.y=Math.sin(Ce*Math.PI)*.7},{ad:"bavuly"})}),mc(rs("#b-ipucu"),"Bavul haz\u0131r. Eline sa\u011Fl\u0131k!","Suitcase packed. Nicely done!"))};let ee=[v,m,_.grup,x,y.grup,...M,...Object.values(b)],Q=ee.map(ue=>ue.visible);ee.forEach(ue=>{ue.visible=!0}),$t.compile(s,e),ee.forEach((ue,xe)=>{ue.visible=Q[xe]}),await I,await pc(1),k=!0,U=!0;let Z=ks();Z==="ev"?De():(Os.classList.add("acik"),ne(Z))}).catch(R=>{console.error(R),Os.classList.remove("sahneli")}),/[?&]deneme/.test(location.search)&&(window._s={M:K,git:ne,S:s,K:e,R:$t,cam:Ie,coz:()=>w.coz(),kutu:()=>_,araba:()=>x,pist:()=>y,bul:()=>w,yigin:()=>Re,D0:()=>L,adim:R=>{for(let C=0;C<R;C++)Ut+=1/60,zr(1/60);$t.render(s,e)}})}})();
