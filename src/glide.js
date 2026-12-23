// Smooth movement for the zoom and turn buttons. A tap moves the goal by one
// step, holding a button keeps the goal moving, and the camera follows it like
// a damped spring, so taps add up and nothing starts or stops abruptly.
const HOLD=300;
export function spring(speed){
  let value=0,goal=0,velocity=0;
  return {
    get left(){return goal-value;},
    push(amount){goal+=amount;},
    limit(low,high){goal=value+Math.min(high,Math.max(low,goal-value));},
    stop(){goal=value;velocity=0;},
    // The exact solution of a critically damped spring, equal at any frame rate.
    step(dt){
      const off=value-goal,pull=(velocity+speed*off)*dt,fade=Math.exp(-speed*dt),before=value;
      value=goal+(off+pull)*fade;
      velocity=(velocity-speed*pull)*fade;
      if(Math.abs(goal-value)<1e-4&&Math.abs(velocity)<1e-3){value=goal;velocity=0;}
      return value-before;
    }
  };
}

// `turn` is in radians and `zoom` in natural logarithms of the distance.
export function createGlide({calm=false}={}){
  const turn=spring(calm?80:10),zoom=spring(calm?80:10);
  let held=null;
  return {
    get moving(){return !!held||Math.abs(turn.left)>.01||Math.abs(zoom.left)>.01;},
    tap(angle,scale){turn.push(angle);zoom.push(scale);},
    hold(angle,scale){held=[angle,scale];},
    release(){held=null;},
    stop(){held=null;turn.stop();zoom.stop();},
    // Turns and scales the camera's offset from its target.
    step(dt,offset,axis,nearest,farthest){
      if(held){turn.push(held[0]*dt);zoom.push(held[1]*dt);}
      const distance=offset.length();
      zoom.limit(Math.min(0,Math.log(nearest/distance)),Math.max(0,Math.log(farthest/distance)));
      const angle=turn.step(dt),scale=zoom.step(dt);
      if(!angle&&!scale)return false;
      offset.applyAxisAngle(axis,angle).multiplyScalar(Math.exp(scale));
      return true;
    }
  };
}

export function glideButton(button,glide,[angle,scale],[turning,zooming],onPress){
  let timer,pointer=null;
  const end=()=>{
    clearTimeout(timer);
    pointer=null;
    glide.release();
  };
  button.addEventListener('pointerdown',e=>{
    if(e.button||pointer!==null)return;
    pointer=e.pointerId;
    button.setPointerCapture?.(pointer);
    onPress();
    glide.tap(angle,scale);
    timer=setTimeout(()=>{onPress();glide.hold(turning,zooming);},HOLD);
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])
    button.addEventListener(type,e=>{if(e.pointerId===pointer)end();});
  button.addEventListener('contextmenu',e=>e.preventDefault());
  // The pointer has done its work above; this is for keyboards and screen readers.
  button.addEventListener('click',e=>{
    if(e.detail)return;
    onPress();
    glide.tap(angle,scale);
  });
}
