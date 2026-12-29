"use client";
import { useRef, useState, type KeyboardEvent } from "react";
const perspectives = [
  {id:"room",name:"The room",text:"The setting is part of the story. Space, objects, and atmosphere bring the cultural idea into view."},
  {id:"table",name:"The table",text:"Food carries histories, places, and practices. A menu can become a way into a much larger conversation."},
  {id:"people",name:"The people",text:"Artists, collaborators, and guests bring the gathering to life. The experience is made between people."},
];
export function GatheringPhotoStory() {
  const [active,setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement|null)[]>([]);
  const key = (event:KeyboardEvent<HTMLButtonElement>,index:number) => {
    let next=index;
    if(["ArrowDown","ArrowRight"].includes(event.key))next=(index+1)%3;
    else if(["ArrowUp","ArrowLeft"].includes(event.key))next=(index+2)%3;
    else if(event.key==="Home")next=0;
    else if(event.key==="End")next=2;
    else return;
    event.preventDefault();setActive(next);tabs.current[next]?.focus();
  };
  return <section className="ed-experience" aria-labelledby="perspective-heading"><div className="ed-chapter-label"><span>THE EXPERIENCE</span><span>SELECT A PERSPECTIVE ↙</span></div><div className="ed-experience-heading"><h2 id="perspective-heading">A GATHERING.<br />MANY LAYERS.</h2><p>Food, art, space, and storytelling.<br />Each element shapes how the idea is experienced.</p></div><div className="ed-photo-story"><div className="ed-photo-slot ed-gallery-frame" data-perspective={perspectives[active].id} role="img" aria-label={`Space for a new photograph of ${perspectives[active].name.toLowerCase()}`}><span className="ed-label">0{active+1} / {perspectives[active].name.toUpperCase()}</span><span className="ed-photo-cross" aria-hidden="true">+</span><span className="ed-label ed-slot-note">NEW PHOTOGRAPHS COMING SOON</span></div><div className="ed-perspectives"><div role="tablist" aria-label="Layers of a gathering" aria-orientation="vertical">{perspectives.map((item,index)=><button key={item.id} ref={node=>{tabs.current[index]=node;}} type="button" role="tab" id={`perspective-${item.id}`} aria-controls={`panel-${item.id}`} aria-selected={index===active} tabIndex={index===active?0:-1} onClick={()=>setActive(index)} onKeyDown={event=>key(event,index)}><span className="ed-label">0{index+1}</span><strong>{item.name}</strong><span aria-hidden="true">↗</span></button>)}</div>{perspectives.map((item,index)=><div role="tabpanel" id={`panel-${item.id}`} aria-labelledby={`perspective-${item.id}`} hidden={index!==active} key={item.id}><p>{item.text}</p></div>)}</div></div></section>;
}
