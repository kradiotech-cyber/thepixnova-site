(function(){
  var c=document.getElementById('wall'),stage=document.getElementById('stage');if(!c||!c.getContext)return;
  var x=c.getContext('2d'),dpr=Math.min(window.devicePixelRatio||1,2);
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var w,h,step,cols,rows,mask,mx=-999,my=-999,running=true;
  function build(){
    w=c.clientWidth;h=c.clientHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    step=w<700?7:12;cols=Math.ceil(w/step);rows=Math.ceil(h/step);
    var sh=stage.offsetHeight/step,sTop=stage.offsetTop/step;
    var two=w<700,lines=two?['PIX','NOVA']:['PIXNOVA'];
    var o=document.createElement('canvas');o.width=cols;o.height=rows;var ox=o.getContext('2d');
    var fs=two?Math.min(cols/2.6,sh/2.6):Math.min(cols/5.6,sh/1.7);
    ox.fillStyle='#fff';ox.textAlign='center';ox.textBaseline='middle';
    ox.font='900 '+fs+'px Syne, sans-serif';
    var mw=Math.max.apply(null,lines.map(function(l){return ox.measureText(l).width;}));
    if(mw>cols*.9){fs=fs*cols*.9/mw;ox.font='900 '+fs+'px Syne, sans-serif';}
    var cy=sTop+sh*(two?.6:.58);
    lines.forEach(function(l,k){ox.fillText(l,cols/2,cy+(k-(lines.length-1)/2)*fs*1.02);});
    var d=ox.getImageData(0,0,cols,rows).data;mask=new Uint8Array(cols*rows);
    for(var i=0;i<cols*rows;i++)mask[i]=d[i*4+3]>110?1:0;
  }
  function frame(t){
    t=t||0;x.fillStyle='#000';x.fillRect(0,0,w,h);var r=step*.36;
    for(var j=0;j<rows;j++)for(var i=0;i<cols;i++){
      var px=i*step+step/2,py=j*step+step/2,on=mask[j*cols+i];
      var dx=px-mx,dy=py-my,dist=Math.sqrt(dx*dx+dy*dy),rip=dist<160?1-dist/160:0;
      var wave=(Math.sin(i*.18+t*.0016)+Math.sin(j*.22-t*.0011))*.25+.5;
      if(on){var hue=225+Math.sin((i+j)*.05+t*.0008)*20;x.fillStyle='hsl('+hue+',100%,'+(52+wave*18+rip*20)+'%)';}
      else if(rip>0){x.fillStyle='rgba(255,42,42,'+(rip*.75)+')';}
      else{x.fillStyle='rgba(60,70,110,'+(.10+wave*.10)+')';}
      x.beginPath();x.arc(px,py,on?r*1.08:r,0,6.283);x.fill();
    }
    if(!still&&running)requestAnimationFrame(frame);
  }
  c.parentNode.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;if(still)frame(0);});
  c.parentNode.addEventListener('pointerleave',function(){mx=my=-999;if(still)frame(0);});
  if('IntersectionObserver' in window){new IntersectionObserver(function(en){var v=en[0].isIntersecting;if(v&&!running){running=true;if(!still)requestAnimationFrame(frame);}running=v;}).observe(c);}
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){build();if(still)frame(0);},150);});
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){build();frame(0);});
})();
