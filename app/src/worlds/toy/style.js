// Paper, ink and type as in world 1 (pendulum/ui/ui.css): the parts this world uses, and the split for two beds.
export const STYLE=String.raw`.mp{--paper:#e9e0cd;--paper2:#f1e9d8;--ink:#1e1a15;--soft:#5d5344;--rule:#1e1a1533;--brass:#9a7430;--brass2:#d9b870;--m:3.2vw;--b:5vh;--serif:"Source Serif 4","Iowan Old Style",Charter,Georgia,serif; position:fixed;inset:0;overflow:hidden;font:500 17px/1.25 var(--serif);color:var(--ink);pointer-events:none;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.mp *{box-sizing:border-box}
.mp [hidden]{display:none!important}
.mp button,.mp input,.mp select{font:inherit;color:inherit;margin:0;border-radius:0}
.mp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mp-ground{position:absolute;inset:0;pointer-events:auto;touch-action:none;cursor:crosshair;outline:none}
.mp-ground:focus-visible{box-shadow:inset 0 0 0 3px var(--ink),inset 0 0 0 6px var(--paper)}
.mp.dragging .mp-ground{cursor:grabbing!important}
.mp-paper,.mp-line,.mp-tag{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='120'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7 .35' numOctaves='3' seed='4'/%3E%3CfeColorMatrix values='0 0 0 0 .25 0 0 0 0 .18 0 0 0 0 .1 0 0 0 .16 -.03'/%3E%3C/filter%3E%3Crect width='240' height='120' filter='url(%23f)'/%3E%3C/svg%3E"),linear-gradient(135deg,var(--paper2),var(--paper) 45%);box-shadow:.22em .32em .85em #0007,inset 1px 1px 0 #fff6,inset -1px -1px 0 #0001;border-radius:1px}
.mp-line{border:0}.mp-tag,.mp-b{border:0;cursor:pointer;touch-action:manipulation}
.mp :is(button,input,select,[role=slider]):focus-visible{outline:2.5px solid var(--ink);outline-offset:-4px}
.mp-line{position:absolute;left:var(--m);bottom:var(--b);max-width:min(40ch,calc(100% - 2*var(--m)));min-height:44px;padding:.46em .9em .52em;font-size:max(20px,1.55vw);line-height:1.3;text-align:left;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .35s,visibility 0s .35s,bottom .3s}
.mp-line.on{opacity:1;visibility:visible;transition:opacity .35s,bottom .3s}
.mp-foot{position:absolute;left:var(--m);right:var(--m);bottom:var(--b);display:flex;justify-content:flex-end;align-items:stretch;gap:10px}
.mp-quiet{transition:filter .9s,box-shadow .9s}
.mp-foot>*{pointer-events:auto}
.mp-quiet{display:flex;align-items:center;min-height:48px;padding:0 6px;order:3;flex:none}
.mp-b{position:relative;background:none;min-height:44px;min-width:44px;padding:0 12px;white-space:nowrap;flex:none}
.mp-quiet .mp-b+.mp-b::before{content:"";position:absolute;left:0;top:13px;bottom:13px;border-left:1px solid var(--rule)}
.mp-b:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.mp-b:active{color:var(--brass)}
.mp-b[aria-pressed=true]::after,.mp-b[aria-current]::after,.mp-quiet [aria-expanded=true]::after,.mp.is-paused .mp-quiet .mp-b:first-child::after{content:"";position:absolute;left:50%;bottom:5px;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff3cf,var(--brass2) 35%,var(--brass) 75%,#5d431a);box-shadow:1px 1.5px 2px #0006}
.mp-sel::after{content:"";position:absolute;right:12px;top:50%;width:7px;height:7px;margin-top:-6px;border:solid var(--ink);border-width:0 1.5px 1.5px 0;transform:rotate(45deg);pointer-events:none}
.mp select{appearance:none;-webkit-appearance:none;background:none;border:0;height:46px;padding:0 28px 0 16px;cursor:pointer}
.mp select option{background:var(--paper);color:var(--ink)}
.mp-num label{position:absolute;z-index:1;left:6px;top:5px;font:italic 400 14px/18px var(--serif);color:var(--soft);cursor:ew-resize;touch-action:none;white-space:nowrap}
.mp-num input{width:100%;height:60px;padding:22px 6px 4px;background:none;border:0;font-size:19px;font-variant-numeric:lining-nums tabular-nums;cursor:text;user-select:text;-webkit-user-select:text;background:linear-gradient(var(--rule),var(--rule)) 6px 54px/calc(100% - 12px) 1px no-repeat}
.mp-num input:hover{background-image:linear-gradient(var(--ink),var(--ink))}
.mp-num input:focus{background-image:linear-gradient(var(--brass),var(--brass));background-size:calc(100% - 12px) 2px}
.mp-num input::placeholder{color:var(--soft);font-size:16px;font-style:italic;opacity:1}
.mp-num input[aria-invalid]{text-decoration:line-through}
@media (hover:none){.mp-num label{pointer-events:none}}
.mp-sel{position:relative;display:flex;align-items:center;flex:none}
.mp-sel>span{font-style:italic;font-weight:400;font-size:15px;color:var(--soft);padding-left:8px}
.mp-tag{min-height:44px;padding:0 13px;white-space:nowrap;pointer-events:auto;font-size:17px}
.mp-tag:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.mp-gone,.mp-tags.gone .mp-tag{pointer-events:none}
.mp canvas{position:static}
.mp.dim .mp-quiet{filter:brightness(.78) sepia(.2)}
.mp.dim .mp-quiet{box-shadow:.08em .12em .3em #0008,inset 1px 1px 0 #fff3,inset -1px -1px 0 #0001}
@media (min-width:1500px){.mp{font-size:18px}}
@media (max-width:720px){.mp{--m:12px;--b:max(14px,env(safe-area-inset-bottom));font-size:16px}
.mp-foot{flex-wrap:wrap;gap:8px;justify-content:flex-end}
.mp-quiet{padding:0 2px}
.mp-quiet .mp-b{padding:0 10px}
.mp-line{font-size:19px}
.mp select{padding-left:12px}
.mp-num input,.mp select{font-size:18px}}
.mp.slim .mp-line{bottom:calc(var(--b) + var(--foot,48px) + 12px)}
.mp.slim .mp-foot{flex-wrap:wrap}
@media (max-height:480px){.mp{--b:10px}}
@media (prefers-reduced-motion:reduce){.mp *,.mp{transition:none!important;animation:none!important}}
@media (forced-colors:active){.mp-paper,.mp-line,.mp-tag{border:1px solid}
.mp-b[aria-pressed=true]::after,.mp-b[aria-current]::after{background:Highlight;forced-color-adjust:none}}
.mp-b[disabled]{opacity:.45;text-decoration:none;cursor:default}
.mp-almost{order:0;align-self:flex-end;min-height:48px}
.mp-read{flex:none;padding:0 8px;font-variant-numeric:lining-nums tabular-nums}
.mp-panel{position:absolute;right:var(--m);bottom:calc(var(--b) + 60px);width:340px;max-height:calc(100% - var(--b) - 60px - 5vh);overflow:hidden auto;overscroll-behavior:contain;touch-action:pan-y;pointer-events:auto;padding:4px 8px 8px;scrollbar-width:thin;scrollbar-color:var(--rule) transparent;animation:mp-rise .3s cubic-bezier(.2,.7,.2,1)}
@keyframes mp-rise{from{opacity:0;transform:translateY(10px)}}
.mp-group{margin:0;padding:8px 10px 6px}
.mp-group+.mp-group{border-top:1px solid var(--rule)}
.mp-group h3{margin:0 0 2px;font:italic 400 15px/20px var(--serif);color:var(--soft)}
.mp-row{display:flex;flex-wrap:wrap;align-items:center;gap:0 20px}
.mp-panel .mp-b{padding:0}
.mp-panel .mp-sel{margin:0}
.mp-panel .mp-sel select{width:auto;max-width:240px;height:44px;padding:0 26px 0 0}
.mp-panel .mp-sel::after{right:6px}
.mp-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:6px 10px;margin-top:4px}
.mp-card{position:relative;display:block;border:0;background:none;padding:0 0 8px;cursor:pointer;font-size:16px;text-align:center;touch-action:manipulation}
.mp-card img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;margin-bottom:3px;box-shadow:.08em .12em .3em #0006;pointer-events:none}
.mp-card:hover span{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}
.mp-card[aria-pressed=true]::after{content:"";position:absolute;left:50%;bottom:1px;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff3cf,var(--brass2) 35%,var(--brass) 75%,#5d431a)}
.mp-nums{display:grid;grid-template-columns:repeat(3,1fr);gap:4px 10px}
.mp-num{position:relative;height:60px;width:auto;margin-left:-6px;min-width:0}
.mp-force{width:96px;flex:none}
.mp-read{padding:0 0 4px;color:var(--soft);font-size:16px}
.mp-undo{order:1;min-height:48px;font-size:inherit}
@media (min-width:721px) and (max-width:960px){.mp.open .mp-line{max-width:calc(100vw - 340px - 3*var(--m))}}
@media (max-width:720px){.mp-panel{left:var(--m);width:auto;bottom:calc(var(--b) + var(--foot,48px) + 8px);max-height:calc(45% - 8px - var(--foot,48px) - var(--b))}.mp.slim.open .mp-line{bottom:calc(var(--slip,45vh) + 8px)}}
@media (prefers-reduced-motion:reduce){.mp-panel{animation:none!important}}
.mp-names{margin:6px 0 0;font-size:15px;line-height:20px;color:var(--soft)}
.mp-help{margin:4px 0 2px;min-height:60px;font-size:15px;line-height:20px;color:var(--soft)}
`;
