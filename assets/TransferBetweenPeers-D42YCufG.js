import{$ as e,Ag as t,Ao as n,Bg as r,Bn as i,Br as a,Cg as o,Dg as s,Ea as c,Er as l,Fg as u,Ft as d,Gn as f,H as p,Hl as m,Kf as h,Lf as g,Mg as _,Ni as v,Og as y,Si as b,Tg as x,Tn as S,To as ee,Wn as te,Xf as C,Yf as w,_ as ne,_g as T,aa as re,bn as ie,bt as E,cg as D,gg as O,hg as ae,kg as oe,kr as se,lg as ce,pn as le,rt as k,sa as A,vn as ue,wn as de,xg as fe,yg as pe}from"./shared-components-C4klZzap.js";import{S as me,b as he}from"./ClashgramBadge-Cpi7Ukyj.js";import{n as ge}from"./usePrevious-oNdCxYeu.js";import{V as _e,ft as ve,gt as ye,lt as be,vt as xe}from"./ActionMessage-DaWMHWvr.js";var j={root:`Kdv89j1l`,top:`_0EdTY2mJ`,badge:`TvB5YSlK`,text:`lZY9nXge`},Se=o(({peer:t,avatarWebPhoto:n,avatarSize:r,text:i,badgeText:a,badgeIcon:o,className:s,badgeClassName:c,badgeIconClassName:l,textClassName:u,onClick:d})=>{let f=le();return T(`div`,{className:C(j.root,d&&j.clickable,s),onClick:d,children:[T(`div`,{className:j.top,children:[O(e,{size:r,peer:t,webPhoto:n}),a&&T(`div`,{className:C(j.badge,c),dir:f.isRtl?`rtl`:`ltr`,children:[o&&O(w,{name:o,className:l}),a]})]}),i&&O(`p`,{className:C(j.text,u),children:i})]})}),Ce={blue:[0,152/255,234/255],blueGradient:[[1/255,88/255,175/255],[103/255,208/255,255/255]],purple:[150/255,111/255,254/255],purpleGradient:[[107/255,147/255,255/255],[228/255,106/255,206/255]],gold:[255/255,191/255,10/255],goldGradient:[[253/255,235/255,50/255],[215/255,89/255,2/255]]},we={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},M={width:350,height:230,particleCount:100,color:[0,152/255,234/255],speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},Te=.67,Ee=1.33,De=2.2,N=new Map;function P(e,t){let n=N.get(e);return n||(n=Oe(e),N.set(e,n)),n.addSystem(t)}function Oe(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!t)throw Error(`WebGL not supported`);let n=F(t,t.VERTEX_SHADER,ke),r=F(t,t.FRAGMENT_SHADER,Ae);if(!n||!r)throw Error(`Failed to create shaders`);let i=je(t,n,r);if(!i)throw Error(`Failed to create shader program`);let a=window.devicePixelRatio||1,o=new Map,s={attributes:{startPosition:t.getAttribLocation(i,`a_startPosition`),velocity:t.getAttribLocation(i,`a_velocity`),startTime:t.getAttribLocation(i,`a_startTime`),lifetime:t.getAttribLocation(i,`a_lifetime`),size:t.getAttribLocation(i,`a_size`),baseOpacity:t.getAttribLocation(i,`a_baseOpacity`),color:t.getAttribLocation(i,`a_color`)},uniforms:{resolution:t.getUniformLocation(i,`u_resolution`),time:t.getUniformLocation(i,`u_time`),canvasWidth:t.getUniformLocation(i,`u_canvasWidth`),canvasHeight:t.getUniformLocation(i,`u_canvasHeight`),accelerationFactor:t.getUniformLocation(i,`u_accelerationFactor`),fadeInTime:t.getUniformLocation(i,`u_fadeInTime`),fadeOutTime:t.getUniformLocation(i,`u_fadeOutTime`),edgeFadeZone:t.getUniformLocation(i,`u_edgeFadeZone`),rotationMatrices:t.getUniformLocation(i,`u_rotationMatrices`),spawnCenter:t.getUniformLocation(i,`u_spawnCenter`)}},c,l;function u(e){let n=new Me(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),o=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let t=0;t<r.particleCount;t++){let f=n.next()*Math.PI*2,p=n.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[t*2]=g*a,i[t*2+1]=_*a,c[t]=n.nextBetween(r.minLifetime,r.maxLifetime),s[t]=n.next()*r.maxStartTimeDelay;let v=n.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[t]*a;o[t*2]=m*v,o[t*2+1]=h*v;let y=n.next();y<.3?l[t]=r.baseSize*Te*a:y<.7?l[t]=r.baseSize*Ee*a:l[t]=r.baseSize*De*a,u[t]=n.nextBetween(.3,.8);let b=Pe(r.color,n);d[t*3]=b[0],d[t*3+1]=b[1],d[t*3+2]=b[2]}t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startPosition),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.velocity),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startTime),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.lifetime),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.size),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.baseOpacity),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.color),t.bufferData(t.ARRAY_BUFFER,d,t.STATIC_DRAW)}function d(){let n=0,r=0;o.forEach(e=>{n=Math.max(n,e.config.width),r=Math.max(r,e.config.height)}),o.size===0&&(n=M.width,r=M.height),(e.width!==n*a||e.height!==r*a)&&(e.width=n*a,e.height=r*a,e.style.width=n+`px`,e.style.height=r+`px`),t.viewport(0,0,e.width,e.height)}function f(){t.useProgram(i),t.uniform2f(s.uniforms.resolution,e.width,e.height),t.uniformMatrix2fv(s.uniforms.rotationMatrices,!1,Ne()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}function p(e){c&&=(t.clear(t.COLOR_BUFFER_BIT),o.forEach(n=>{let r=(e-n.startTime)/1e3;t.uniform1f(s.uniforms.time,r),t.uniform1f(s.uniforms.canvasWidth,n.config.width*a),t.uniform1f(s.uniforms.canvasHeight,n.config.height*a),t.uniform1f(s.uniforms.accelerationFactor,n.config.accelerationFactor),t.uniform1f(s.uniforms.fadeInTime,n.config.fadeInTime),t.uniform1f(s.uniforms.fadeOutTime,n.config.fadeOutTime),t.uniform1f(s.uniforms.edgeFadeZone,n.config.edgeFadeZone*a),t.uniform2f(s.uniforms.spawnCenter,n.centerX*a,n.centerY*a),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startPosition),t.enableVertexAttribArray(s.attributes.startPosition),t.vertexAttribPointer(s.attributes.startPosition,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.velocity),t.enableVertexAttribArray(s.attributes.velocity),t.vertexAttribPointer(s.attributes.velocity,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startTime),t.enableVertexAttribArray(s.attributes.startTime),t.vertexAttribPointer(s.attributes.startTime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.lifetime),t.enableVertexAttribArray(s.attributes.lifetime),t.vertexAttribPointer(s.attributes.lifetime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.size),t.enableVertexAttribArray(s.attributes.size),t.vertexAttribPointer(s.attributes.size,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.baseOpacity),t.enableVertexAttribArray(s.attributes.baseOpacity),t.vertexAttribPointer(s.attributes.baseOpacity,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.color),t.enableVertexAttribArray(s.attributes.color),t.vertexAttribPointer(s.attributes.color,3,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,n.config.particleCount)}),requestAnimationFrame(p))}function m(e){let n=pe(),r={...M,...e},i={id:n,config:r,buffers:{startPosition:t.createBuffer(),velocity:t.createBuffer(),startTime:t.createBuffer(),lifetime:t.createBuffer(),size:t.createBuffer(),baseOpacity:t.createBuffer(),color:t.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:r.width/2+r.centerShift[0],centerY:r.height/2+r.centerShift[1],avgDistance:(r.width/2+r.height/2)/2};return o.set(n,i),u(i),d(),r.selfDestroyTime&&(i.selfDestroyTimeout=window.setTimeout(()=>{h(n)},r.selfDestroyTime*1e3)),o.size===1&&(f(),l=S.subscribe(()=>{let e=!S();e&&!c?c=requestAnimationFrame(p):!e&&c&&(cancelAnimationFrame(c),c=void 0)}),c=requestAnimationFrame(p)),()=>h(n)}function h(e){let n=o.get(e);n&&(n.selfDestroyTimeout&&clearTimeout(n.selfDestroyTimeout),Object.values(n.buffers).forEach(e=>{e&&t.deleteBuffer(e)}),o.delete(e),o.size===0&&g())}function g(){c!==void 0&&(cancelAnimationFrame(c),c=void 0),l?.(),o.clear(),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),N.delete(e)}return{addSystem:m}}var ke=`
    attribute vec2 a_startPosition;
    attribute vec2 a_velocity;
    attribute float a_startTime;
    attribute float a_lifetime;
    attribute float a_size;
    attribute float a_baseOpacity;
    attribute vec3 a_color;

    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_canvasWidth;
    uniform float u_canvasHeight;
    uniform float u_accelerationFactor;
    uniform float u_fadeInTime;
    uniform float u_fadeOutTime;
    uniform float u_edgeFadeZone;
    uniform mat2 u_rotationMatrices[18];
    uniform vec2 u_spawnCenter;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        float totalAge = u_time - a_startTime;
        float age = mod(totalAge, a_lifetime);

        // For the initial animation, fade in all particles
        float globalFadeIn = min(u_time / u_fadeInTime, 1.0);

        float lifeRatio = age / a_lifetime;

        // Calculate rotation based on completed lifecycles
        float lifecycleCount = floor(totalAge / a_lifetime);
        int rotationIndex = int(mod(lifecycleCount, 18.0));

        // Get rotation matrix
        mat2 rotationMatrix = u_rotationMatrices[rotationIndex];

        // Rotate start position around spawn center
        vec2 startOffset = a_startPosition - u_spawnCenter;
        vec2 rotatedStartOffset = rotationMatrix * startOffset;
        vec2 rotatedStartPosition = u_spawnCenter + rotatedStartOffset;

        // Apply rotation matrix to velocity
        vec2 rotatedVelocity = rotationMatrix * a_velocity;

        // Apply shoot-out effect: fast initial speed that slows down
        float speedMultiplier = 1.0 + u_accelerationFactor * exp(-3.0 * lifeRatio);

        vec2 position = rotatedStartPosition + rotatedVelocity * age * speedMultiplier;

        float opacity = 1.0;
        if (lifeRatio < u_fadeInTime / a_lifetime) {
            opacity = (lifeRatio * a_lifetime) / u_fadeInTime;
        } else if (lifeRatio > 1.0 - u_fadeOutTime / a_lifetime) {
            opacity = (1.0 - lifeRatio) * a_lifetime / u_fadeOutTime;
        }
        opacity *= a_baseOpacity * globalFadeIn;

        float distToLeft = position.x;
        float distToRight = u_canvasWidth - position.x;
        float distToTop = position.y;
        float distToBottom = u_canvasHeight - position.y;
        float distToEdge = min(min(distToLeft, distToRight), min(distToTop, distToBottom));

        if (distToEdge < u_edgeFadeZone) {
            opacity *= distToEdge / u_edgeFadeZone;
        }

        vec2 clipSpace = ((position / u_resolution) * 2.0 - 1.0) * vec2(1, -1);
        gl_Position = vec4(clipSpace, 0, 1);
        gl_PointSize = a_size;
        v_opacity = opacity;
        v_color = a_color;
    }
`,Ae=`
    precision mediump float;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);

        // Create a four-pointed star
        float absX = abs(coord.x);
        float absY = abs(coord.y);

        // Star parameters
        float innerSize = 0.12;    // Size of center square
        float armLength = 0.45;    // Length of star arms
        float armWidth = 0.08;     // Half-width of star arms at base

        float dist = 1.0; // Default to outside

        // Center square
        if (absX <= innerSize && absY <= innerSize) {
            dist = max(absX, absY) - innerSize;
        }
        // Horizontal arms (left and right points)
        else if (absY <= armWidth && absX <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedX = (absX - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedX * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absY - currentArmWidth;
        }
        // Vertical arms (top and bottom points)
        else if (absX <= armWidth && absY <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedY = (absY - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedY * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absX - currentArmWidth;
        }

        // Use smoothstep for anti-aliasing to reduce subpixel artifacts
        float alpha = 1.0 - smoothstep(-0.01, 0.01, dist);

        if (alpha <= 0.0) {
            discard;
        }

        gl_FragColor = vec4(v_color * v_opacity * alpha, v_opacity * alpha);
    }
`;function F(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){e.deleteShader(r);return}return r}}function je(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)){e.deleteProgram(r);return}return r}}var Me=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},I;function Ne(){if(!I){I=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);I[e*4]=n,I[e*4+1]=r,I[e*4+2]=-r,I[e*4+3]=n}}return I}function Pe(e,t){if(Array.isArray(e[0])){let[n,r]=e;return[t.nextBetween(n[0],r[0]),t.nextBetween(n[1],r[1]),t.nextBetween(n[2],r[2])]}return e}var Fe={sparkles:`JxY8hVTW`},Ie={centerShift:[0,-36]},Le=8,L=o(({color:e=`purple`,centerShift:n=Ie.centerShift,isDisabled:r,className:i,onRequestAnimation:a})=>{let o=t(),c=t(0);return y(()=>{if(!r)return P(o.current,{color:Ce[`${e}Gradient`],centerShift:n})},[n,e,r]),s(()=>{a&&a(()=>{if(r)return;let t=Date.now();t-c.current<Le||(c.current=t,P(o.current,{color:Ce[`${e}Gradient`],centerShift:n,...we}))})},[n,e,r,a]),O(`canvas`,{ref:o,className:C(Fe.sparkles,i)})}),R={root:`CHDf16MJ`,diamond:`UM7C8oRj`},Re=``+new URL(`diamond-57JalFxA.png`,import.meta.url).href,z=5,B=1,ze=300,Be=1500,V,H=!0;function Ve({className:e,onMouseMove:t}){let[n,i]=_(B),a=A(()=>{V&&=(clearTimeout(V),void 0),V=window.setTimeout(()=>{let e=Date.now();H=!0,d(()=>{if(!H)return!1;let t=Math.min((Date.now()-e)/Be,1),n=(z-B)*(1-Ue(t));return i(n),H=t<1&&n>1,H},r)},ze),H=!1,i(z),t()});return O(`div`,{className:C(R.root,e),children:O(`div`,{className:R.diamond,onMouseMove:a,children:O(ge,{speed:n,size:130,tgsUrl:me.Diamond,previewUrl:Re,nonInteractive:!0,noLoop:!1})})})}var He=o(Ve);function Ue(e){return 1-(1-e)**2}var U={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},W=50;function We({className:e,color:n,centerShift:i,onMouseMove:a}){let o=t(),s=A(e=>{let t=e.currentTarget.getBoundingClientRect(),n=t.left+t.width/2+i[0],s=t.top+t.height/2+i[1],c=e.clientX-n,l=e.clientY-s,u=Math.max(-1,Math.min(1,c/W)),d=Math.max(-1,Math.min(1,l/W)),f=u*40,p=-d*40;r(()=>{o.current.style.transform=`scale(1.1) rotateX(${p}deg) rotateY(${f}deg)`}),a()}),c=A(()=>{r(()=>{o.current.style.transform=``})});return O(`div`,{className:C(U.root,e),onMouseMove:s,onMouseLeave:c,children:O(`div`,{ref:o,className:C(U.star,U[`star_${n}`]),role:`img`,"aria-label":`Clashgram Stars`})})}var Ge=o(We),G={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,cocoon:`Rlhm9gZk`},Ke=``+new URL(`cocoon-DzgJltGQ.webp`,import.meta.url).href,K=8*a,q={centerShift:[0,-36]};function qe({model:e,sticker:n,color:r,title:i,description:a,isDisabled:o,className:s,modelClassName:c}){let l=t(),u=t(),d=A(()=>{u.current?.()}),f=A(e=>{u.current=e});return T(`div`,{className:C(G.root,G[e],s),children:[O(L,{color:r,centerShift:q.centerShift,isDisabled:o,className:G.particles,onRequestAnimation:f}),e===`swaying-star`?O(Ge,{className:c,color:r,centerShift:q.centerShift,onMouseMove:d}):e===`ai-egg`?O(`img`,{src:Ke,alt:``,role:`presentation`,"aria-hidden":`true`,className:C(G.cocoon,c),draggable:!1,onMouseMove:d}):e===`speeding-diamond`?O(He,{className:c,onMouseMove:d}):e===`sticker`&&n&&O(`div`,{ref:l,className:C(G.stickerWrapper,c),style:`width: ${K}px; height: ${K}px`,onMouseMove:d,children:O(ie,{containerRef:l,sticker:n,size:K,shouldPreloadPreview:!0,shouldLoop:!0})}),O(`h2`,{className:G.title,children:i}),O(`div`,{className:G.description,children:a})]})}var Je=o(qe),J={root:`_7NV36hp3`,wrapper:`_32sWnI-2`,down:`DkDmNeYG`,frame:`M0hUT4cv`,video:`eWi57MWV`,placeholder:`A38HRiXg`},Ye=``+new URL(`DeviceFrame-Dqm_t18H.svg`,import.meta.url).href,Xe=o(({videoId:e,videoThumbnail:t,isActive:n,isReverseAnimation:r,isDown:a,index:o,className:s,wrapperClassName:c})=>{let l=i(e?`document${e}`:void 0),u=ve(t?.dataUri),d=he(l);return O(`div`,{className:C(J.root,s),children:T(`div`,{className:C(J.wrapper,r&&J.reverse,a&&J.down,c),id:o===void 0?void 0:`premium_feature_preview_video_${o}`,children:[O(`img`,{src:Ye,alt:``,className:J.frame,draggable:!1}),!e&&O(`div`,{className:J.placeholder}),t&&O(`canvas`,{ref:u,className:J.video}),e&&O(de,{canPlay:!!n,className:C(J.video,d),src:l,disablePictureInPicture:!0,playsInline:!0,muted:!0,loop:!0})]})})}),Y={options:`Upert7zo`,option:`_2X6-9ciP`,active:`zpGahRpW`,wideOption:`dI8-J8yI`,optionTop:`wgA5YkCl`,stackedStars:`TZ71sXrE`,stackedStar:`_6CGkOJue`,optionBottom:`GRPtw1Lm`,moreOptions:`cY6CHTaj`,iconDown:`qdRs-uv4`},Ze=6,Qe=o(({isActive:e,className:t,options:n,selectedStarOption:r,selectedStarCount:i,starsNeeded:a,onClick:o})=>{let c=ue(),l=le(),[u,d,p]=f();s(()=>{e||p()},[e]);let[m,_]=oe(()=>{if(!n)return[void 0,!1];let e=n.reduce((e,t)=>e.stars>t.stars?e:t),t=a&&e.stars<a,r=[],i=0,o=!1;return n.forEach((e,s)=>{if(e.isExtended||i++,!(a&&!t&&e.stars<a)){if(!u&&e.isExtended){o=!0;return}r.push({option:e,starsCount:Math.min(i,Ze),isWide:s===n.length-1})}}),[r,o]},[u,n,a]);return T(`div`,{className:C(Y.options,t),children:[m?.map(({option:e,starsCount:t,isWide:n})=>{let a=m?.length%2==0,s=e===r,u;return e&&`winners`in e&&(u=(e.winners.find(e=>e.users===i)||e.winners.reduce((e,t)=>t.users>e.users?t:e,e.winners[0]))?.perUserStars),T(`div`,{className:C(Y.option,!a&&n&&Y.wideOption,s&&Y.active),onClick:()=>o?.(e),children:[T(`div`,{className:Y.optionTop,children:[`+`,b(e.stars),O(`div`,{className:Y.stackedStars,dir:l.isRtl?`ltr`:`rtl`,children:Array.from({length:t}).map(()=>O(h,{className:Y.stackedStar,type:`gold`,size:`big`}))})]}),O(`div`,{className:Y.optionBottom,children:g(l,e.amount,e.currency)}),(s||r&&`winners`in r)&&!!u&&O(`div`,{className:Y.optionBottom,children:O(`div`,{className:Y.perUserStars,children:re(c(`BoostGift.Stars.PerUser`,b(u)))})})]},e.stars)}),!u&&_&&T(E,{className:Y.moreOptions,isText:!0,noForcedUpperCase:!0,onClick:d,children:[c(`Stars.Purchase.ShowMore`),O(w,{className:Y.iconDown,name:`down`})]})]})}),X={content:`j63Xdo6p`,fixedHeight:`E-xx83T0`,withSearch:`sT1YPCzK`,header:`RwB3BKcO`,buttonWrapper:`Z-xvJZEk`},$e=`.${ye.pickerList}`,et=o(({confirmButtonText:e,isConfirmDisabled:n,shouldAdaptToSearch:r,withFixedHeight:i,onConfirm:a,withPremiumGradient:o,itemsContainerSelector:s=$e,...c})=>{let l=ue(),u=!!(e||a),d=t();return _e({containerRef:d,selector:`.modal-content ${s}`,isBottomNotch:u,shouldHideTopNotch:!0},[c.isOpen]),T(k,{...c,dialogRef:d,isSlim:!0,className:C(r&&X.withSearch,i&&X.fixedHeight,c.className),contentClassName:C(X.content,c.contentClassName),headerClassName:C(X.header,c.headerClassName),isCondensedHeader:!0,children:[c.children,u&&O(`div`,{className:X.buttonWrapper,children:O(E,{withPremiumGradient:o,onClick:a||c.onClose,color:`primary`,disabled:n,children:e||l(`Confirm`)})})]})}),Z={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`},tt=o(({tableData:e,className:t,onChatClick:n})=>{let{openChat:r}=D(),i=A(e=>{n?n(e):r({id:e})});if(e?.length)return O(`div`,{className:C(Z.table,t),children:e.map(([e,t])=>T(ae,{children:[!!e&&O(`div`,{className:C(Z.cell,Z.title),children:e}),O(`div`,{className:C(Z.cell,Z.value,!e&&Z.fullWidth),children:typeof t==`object`&&`chatId`in t?O(xe,{peerId:t.chatId,className:Z.chatItem,forceShowSelf:!0,withEmojiStatus:t.withEmojiStatus,clickArg:t.chatId,onClick:i}):t})]}))})}),Q={content:`rIjOLQyf`,noFooter:`ssGgYoZw`,avatar:`IdvEatvm`},nt=o(({isOpen:t,title:n,tableData:r,headerAvatarPeer:i,header:a,modalHeader:o,footer:s,buttonText:c,className:l,contentClassName:u,tableClassName:d,hasBackdrop:f,closeButtonColor:p,moreMenuItems:m,headerRightToolBar:h,onClose:g,onButtonClick:_,withBalanceBar:v,isLowStackPriority:y,currencyInBalanceBar:b})=>{let{openChat:x}=D(),S=A(e=>{x({id:e}),g()});return T(k,{isOpen:t,hasCloseButton:!!n,hasAbsoluteCloseButton:!n,absoluteCloseButtonColor:p||(f?`translucent-white`:void 0),isSlim:!0,header:o,title:n,className:l,contentClassName:C(Q.content,u),moreMenuItems:m,headerRightToolBar:h,onClose:g,withBalanceBar:v,currencyInBalanceBar:b,isLowStackPriority:y,children:[i&&O(e,{peer:i,size:`jumbo`,className:Q.avatar}),a,O(tt,{tableData:r,className:d,onChatClick:S}),s,c&&O(E,{className:s?void 0:Q.noFooter,onClick:_||g,children:c})]})}),$={root:`FEEwg5rl`,secondary:`_51eeI1vd`,topIcon:`_0fVPMdEi`,premiumGradient:`oEaPoig5`,content:`_7xJ2IMc7`,listItems:`_4Smlf3-h`,listItemTitle:`lPVHA-w3`,separator:`V6iMhrLh`},rt=o(({className:e,isOpen:t,listItemData:n,headerIconName:r,headerIconPremiumGradient:i,header:a,footer:o,buttonText:s,hasBackdrop:c,absoluteCloseButtonColor:l,withSeparator:u,contentClassName:d,onClose:f,onButtonClick:m})=>T(k,{isOpen:t,className:C($.root,e),contentClassName:C($.content,d),hasAbsoluteCloseButton:!0,absoluteCloseButtonColor:l||(c?`translucent-white`:void 0),onClose:f,children:[r&&O(`div`,{className:C($.topIcon,i&&$.premiumGradient),children:O(w,{name:r})}),a,O(`div`,{className:$.listItems,children:n?.map(([e,t,n])=>T(p,{isStatic:!0,multiline:!0,icon:e,className:$.listItem,children:[O(`span`,{className:C(`title`,$.listItemTitle),children:t}),O(`span`,{className:`subtitle`,children:n})]}))}),u&&O(ne,{className:$.separator}),o,!!s&&O(E,{onClick:m||f,children:s})]}));function it(e,t,n){let[r,i]=_(),{isFrozen:a,updateWhenUnfrozen:o}=at(),s=be(t,!0);return l(()=>{if(a){o();return}s(()=>{i(e())})},[...n,a]),r}function at(){let e=t(!1),n=x(()=>{e.current=!0},[]),r=fe();return te(ot,x(()=>{e.current&&(e.current=!1,r())},[r])),{isFrozen:u(),updateWhenUnfrozen:n}}function ot(){}var st=300;async function ct(e){let t=await c(`searchChats`,{query:e});if(t)return[...t.accountResultIds,...t.globalResultIds]}function lt(e){return async t=>{let r=t.trim();if(ee(e)){let t=m(ce(),e.id)?.members?.map(e=>e.userId)||[];return r?v({ids:t,query:r,type:`user`}):t}let i=(await c(`fetchMembers`,{chat:e,memberFilter:r?`search`:`recent`,query:r}))?.members?.map(e=>e.userId)||[];if(!n(e))return i;if(!r)return[...i,e.id];let a=v({ids:[e.id],query:r,type:`chat`});return[...i,...a]}}function ut({query:e,queryFn:t=ct,defaultValue:n,debounceTimeout:r=st,isDisabled:i}){let a=it(()=>e,r,[e]),[o,s]=_(``),c=e&&a,l=A(t);return{...se(async()=>{if(!c||i)return s(``),Promise.resolve(n);let e=await l(c);return s(c),e},[c,n,l,i],n),currentResultsQuery:o}}var dt={root:`JaXKxj2K`,arrow:`_-7ow-ETi`},ft=4*a,pt=o(({fromPeer:t,toPeer:n,avatarSize:r=ft})=>T(`div`,{className:dt.root,children:[O(e,{peer:t,size:r}),O(w,{name:`next`,className:dt.arrow}),O(e,{peer:n,size:r})]}));export{nt as a,Qe as c,L as d,Se as f,rt as i,Xe as l,lt as n,tt as o,ut as r,et as s,pt as t,Je as u};
//# sourceMappingURL=TransferBetweenPeers-D42YCufG.js.map