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
.mp-line,.mp-tag,.mp-b{border:0;cursor:pointer;touch-action:manipulation}
.mp :is(button,input,select,[role=slider]):focus-visible{outline:2.5px solid var(--ink);outline-offset:-4px}
.mp-line{position:absolute;left:var(--m);bottom:var(--b);max-width:min(40ch,calc(100vw - 2*var(--m)));min-height:44px;padding:.46em .9em .52em;font-size:max(20px,1.55vw);line-height:1.3;text-align:left;pointer-events:auto;opacity:0;visibility:hidden;transition:opacity .35s,visibility 0s .35s,bottom .3s}
.mp-line.on{opacity:1;visibility:visible;transition:opacity .35s,bottom .3s}
.mp.open .mp-line{bottom:calc(var(--b) + 88px)}
.mp-foot{position:absolute;left:var(--m);right:var(--m);bottom:var(--b);display:flex;justify-content:flex-end;align-items:stretch;gap:10px}
.mp-quiet{transition:filter .9s,box-shadow .9s}
.mp-foot>*{pointer-events:auto}
.mp-quiet{display:flex;align-items:center;min-height:48px;padding:0 6px;order:3;flex:none}
.mp-b{position:relative;background:none;min-height:44px;min-width:44px;padding:0 12px;white-space:nowrap;flex:none}
.mp-quiet .mp-b+.mp-b::before{content:"";position:absolute;left:0;top:13px;bottom:13px;border-left:1px solid var(--rule)}
.mp-b:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.mp-b:active{color:var(--brass)}
.mp-b[aria-pressed=true]::after,.mp-b[aria-current]::after,.mp-quiet [aria-expanded=true]::after,.mp.is-paused .mp-quiet .mp-b:first-child::after{content:"";position:absolute;left:50%;bottom:5px;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff3cf,var(--brass2) 35%,var(--brass) 75%,#5d431a);box-shadow:1px 1.5px 2px #0006}
.mp.open .mp-foot{gap:0}
.mp-strip{order:2;flex:1 1 auto;min-width:0;height:72px;display:flex;align-items:center;box-shadow:.22em .32em .85em #0007,inset 1px 1px 0 #fff6;clip-path:inset(-20px 0 -30px -30px);animation:mp-roll .34s cubic-bezier(.2,.7,.2,1)}
.mp.open .mp-quiet{height:72px;border-left:1px solid var(--rule);clip-path:inset(-20px -30px -30px 0)}
@keyframes mp-roll{from{clip-path:inset(-20px 0 -30px 100%)}to{clip-path:inset(-20px 0 -30px -30px)}}
.mp-sel::after{content:"";position:absolute;right:12px;top:50%;width:7px;height:7px;margin-top:-6px;border:solid var(--ink);border-width:0 1.5px 1.5px 0;transform:rotate(45deg);pointer-events:none}
.mp select{appearance:none;-webkit-appearance:none;background:none;border:0;height:46px;padding:0 28px 0 16px;cursor:pointer}
.mp select option{background:var(--paper);color:var(--ink)}
.mp-page{flex:1 1 auto;min-width:0;height:72px;display:flex;align-items:center;gap:2px;padding:0 7px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior:contain;touch-action:pan-x}
.mp-page::-webkit-scrollbar{display:none}
.mp-page.more-r{mask-image:linear-gradient(90deg,#000 calc(100% - 44px),#0000)}
.mp-page.more-l{mask-image:linear-gradient(90deg,#0000,#000 44px)}
.mp-page.more-r.more-l{mask-image:linear-gradient(90deg,#0000,#000 44px calc(100% - 44px),#0000)}
.mp-gap{flex:none;width:1px;height:34px;background:var(--rule);margin:0 6px}
.mp-page .mp-b{padding:0 11px}
.mp-page .mp-b.sq{padding:0;width:44px;font-size:22px}
.mp-num{position:relative;flex:none;width:75px;height:60px}
.mp-num.wide{width:94px}
.mp-num.mid{width:84px}
.mp-num label{position:absolute;z-index:1;left:6px;top:5px;font:italic 400 14px/18px var(--serif);color:var(--soft);cursor:ew-resize;touch-action:none;white-space:nowrap}
.mp-num input{width:100%;height:60px;padding:22px 6px 4px;background:none;border:0;font-size:19px;font-variant-numeric:lining-nums tabular-nums;cursor:text;user-select:text;-webkit-user-select:text;background:linear-gradient(var(--rule),var(--rule)) 6px 54px/calc(100% - 12px) 1px no-repeat}
.mp-num input:hover{background-image:linear-gradient(var(--ink),var(--ink))}
.mp-num input:focus{background-image:linear-gradient(var(--brass),var(--brass));background-size:calc(100% - 12px) 2px}
.mp-num input::placeholder{color:var(--soft);font-size:16px;font-style:italic;opacity:1}
.mp-num input[aria-invalid]{text-decoration:line-through}
.mp-num.differs{width:122px}
@media (hover:none){.mp-num label{pointer-events:none}}
.mp-pick{border:0;padding:0;margin:0 2px;display:flex;align-items:center;flex:none;min-width:0}
.mp-pick legend{float:left;font-style:italic;font-weight:400;font-size:15px;color:var(--soft);padding:0 4px 0 6px}
.mp-pick.bare legend{display:none}
.mp-pick label{position:relative;min-width:44px;height:46px;display:flex;align-items:center;justify-content:center;padding:0 5px;cursor:pointer;white-space:nowrap}
.mp-pick input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.mp-pick span{padding:3px 1px;border-bottom:2px solid transparent}
.mp-pick input:checked+span{border-color:var(--brass)}
.mp-pick label:hover span{border-color:var(--rule)}
.mp-pick input:checked+span{border-color:var(--brass)!important}
.mp-pick input:focus-visible+span{outline:2.5px solid var(--ink);outline-offset:3px}
.mp-pick.scale label+label{border-left:1px solid var(--rule);height:26px;margin:10px 0}
.mp-pick.scale label{min-width:46px;height:26px;margin:10px 0}
.mp-pick.scale input{inset:-10px 0;height:46px}
.mp-sel{position:relative;display:flex;align-items:center;flex:none}
.mp-sel>span{font-style:italic;font-weight:400;font-size:15px;color:var(--soft);padding-left:8px}
.mp-sel select{padding-left:8px;padding-right:22px;width:80px;text-overflow:ellipsis}
.mp.demo :is(.mp-map,.mp-fall,.mp-keep){visibility:hidden}
.mp-tags{position:absolute;left:0;top:0;display:flex;flex-direction:column;gap:8px;align-items:flex-start;transition:opacity .4s,visibility 0s}
.mp-tags.gone{transition:opacity .4s,visibility 0s .4s}
.mp-tag{min-height:44px;padding:0 13px;white-space:nowrap;pointer-events:auto;font-size:17px}
.mp-tag:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.mp-gone,.mp-tags.gone .mp-tag{pointer-events:none}
.mp.keeping:not(.open) .mp-line{bottom:calc(var(--b) + 58px)}
.mp canvas{position:static}
.mp.dim .mp-quiet{filter:brightness(.78) sepia(.2)}
.mp.dim .mp-quiet{box-shadow:.08em .12em .3em #0008,inset 1px 1px 0 #fff3,inset -1px -1px 0 #0001}
@media (min-width:1500px){.mp{font-size:18px}
.mp-num{width:78px}}
@media (max-width:1040px){.mp.open .mp-line{bottom:calc(var(--b) + 16px + var(--row,72px))}}
@media (max-width:720px){.mp{--m:12px;--b:max(14px,env(safe-area-inset-bottom));font-size:16px}
.mp-foot{flex-wrap:wrap;gap:8px;justify-content:flex-end}
.mp-quiet{padding:0 2px}
.mp-quiet .mp-b{padding:0 10px}
.mp-line{bottom:calc(var(--b) + 60px);font-size:19px}
.mp.open .mp-foot{gap:8px}
.mp-strip{order:0;flex:1 0 100%;clip-path:none!important;animation:none}
.mp.open .mp-quiet{height:48px;border:0;clip-path:none}
.mp.open .mp-line{bottom:calc(var(--b) + 68px + var(--row,72px))}
.mp:is(.keeping,.slips):not(.open) .mp-line{bottom:calc(var(--b) + 116px)}
.mp-page{padding:0 8px}
.mp select{padding-left:12px}
.mp-num input,.mp select{font-size:18px}}
@media (max-height:480px){.mp{--b:10px}}
@media (prefers-reduced-motion:reduce){.mp *,.mp{transition:none!important;animation:none!important}}
@media (forced-colors:active){.mp-paper,.mp-line,.mp-tag{border:1px solid}
.mp-pick input:checked+span{border-color:Highlight!important}
.mp-b[aria-pressed=true]::after,.mp-b[aria-current]::after{background:Highlight;forced-color-adjust:none}}
.mp-sel select{width:auto;max-width:13em;flex:none;padding-left:12px;padding-right:30px}
.mp-page>*{flex:none}
.mp-b[disabled]{opacity:.45;text-decoration:none;cursor:default}
.mp-almost{order:0;align-self:flex-end;min-height:48px}
.mp-fixed{flex:0 0 auto;border-right:1px solid var(--rule)}.mp-way{width:44px;padding:0;font-size:24px}
@media (max-width:1100px){.mp-fixed{flex:0 1 auto}}
@media (max-width:720px){.mp-strip{flex-wrap:wrap;height:auto}.mp-fixed{flex:1 0 100%;border-right:0;border-bottom:1px solid var(--rule)}.mp-strip .mp-page:not(.mp-fixed){flex:1 1 0}.mp.open .mp-line{bottom:calc(var(--b) + 212px)}}
.mp-read{flex:none;padding:0 8px;font-variant-numeric:lining-nums tabular-nums}
`;
