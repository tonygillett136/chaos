// The look of the controls. ui.js puts it in a <style> inside the host's root, so that it goes when the world closes.
export const STYLE = String.raw`/* The controls belong to the same table as the sand: paper labels, ink, a little brass. One lamp, upper left, so every shadow falls down and right. */
.mp{--paper:#e9e0cd;--paper2:#f1e9d8;--ink:#1e1a15;--soft:#5d5344;--rule:#1e1a1533;--brass:#9a7430;--brass2:#d9b870;--m:3.2vw;--b:5vh;--serif:"Source Serif 4","Iowan Old Style",Charter,Georgia,serif;
  position:fixed;inset:0;overflow:hidden;font:500 17px/1.25 var(--serif);color:var(--ink);pointer-events:none;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.mp *{box-sizing:border-box}.mp [hidden]{display:none!important}
.mp button,.mp input,.mp select{font:inherit;color:inherit;margin:0;border-radius:0}
.mp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mp-ground{position:absolute;inset:0;pointer-events:auto;touch-action:none;cursor:crosshair;outline:none}
.mp-ground:focus-visible{box-shadow:inset 0 0 0 3px var(--ink),inset 0 0 0 6px var(--paper)}
.mp.dragging .mp-ground{cursor:grabbing!important}
.mp-ink{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}

/* paper */
.mp-paper,.mp-line,.mp-tag{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='120'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7 .35' numOctaves='3' seed='4'/%3E%3CfeColorMatrix values='0 0 0 0 .25 0 0 0 0 .18 0 0 0 0 .1 0 0 0 .16 -.03'/%3E%3C/filter%3E%3Crect width='240' height='120' filter='url(%23f)'/%3E%3C/svg%3E"),linear-gradient(135deg,var(--paper2),var(--paper) 45%);box-shadow:.22em .32em .85em #0007,inset 1px 1px 0 #fff6,inset -1px -1px 0 #0001;border-radius:1px}
.mp-line,.mp-tag,.mp-b{border:0;cursor:pointer;touch-action:manipulation}
.mp :is(button,input,select,[role=slider]):focus-visible{outline:2.5px solid var(--ink);outline-offset:-4px}

/* the line of words */
.mp-line{position:absolute;left:var(--m);bottom:var(--b);max-width:min(40ch,calc(100vw - 2*var(--m)));min-height:44px;padding:.46em .9em .52em;font-size:max(20px,1.55vw);line-height:1.3;text-align:left;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .35s,visibility 0s .35s,bottom .3s}
.mp-line.on{opacity:1;visibility:visible;transition:opacity .35s,bottom .3s}
.mp.open .mp-line{bottom:calc(var(--b) + 88px)}

/* the foot: three quiet controls, and the row that unrolls from them */
.mp-foot{position:absolute;left:var(--m);right:calc(var(--m) + var(--taken,0px));bottom:var(--b);display:flex;justify-content:flex-end;align-items:stretch;gap:10px}
.mp-quiet,.mp-map{transition:filter .9s,box-shadow .9s}
.mp-foot>*{pointer-events:auto}
.mp-quiet{display:flex;align-items:center;min-height:48px;padding:0 6px;order:3;flex:none}
.mp-b{position:relative;background:none;min-height:44px;min-width:44px;padding:0 12px;white-space:nowrap;flex:none}
.mp-quiet .mp-b+.mp-b::before{content:"";position:absolute;left:0;top:13px;bottom:13px;border-left:1px solid var(--rule)}
.mp-b:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.mp-b:active{color:var(--brass)}
/* on: a brass pin beside the word */
.mp-b[aria-pressed=true]::after,.mp-map[aria-pressed]::after,.mp-b[aria-current]::after,.mp-quiet [aria-expanded=true]::after,.mp.is-paused .mp-quiet .mp-b:first-child::after{content:"";position:absolute;left:50%;bottom:5px;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff3cf,var(--brass2) 35%,var(--brass) 75%,#5d431a);box-shadow:1px 1.5px 2px #0006}
.mp.open .mp-foot{gap:0}
.mp-strip{order:2;flex:1 1 auto;min-width:0;height:72px;display:flex;align-items:center;box-shadow:.22em .32em .85em #0007,inset 1px 1px 0 #fff6;clip-path:inset(-20px 0 -30px -30px);animation:mp-roll .34s cubic-bezier(.2,.7,.2,1)}
.mp.open .mp-quiet{height:72px;border-left:1px solid var(--rule);clip-path:inset(-20px -30px -30px 0)}
@keyframes mp-roll{from{clip-path:inset(-20px 0 -30px 100%)}to{clip-path:inset(-20px 0 -30px -30px)}}
.mp-tabs{display:none;align-items:center;padding:0 4px 0 8px;border-right:1px solid var(--rule);flex:none;height:46px}
.mp-tabs .mp-b{padding:0 10px;color:var(--soft)}.mp-tabs .mp-b[aria-current]{color:var(--ink)}
.mp-pickwrap{flex:none;position:relative;border-right:1px solid var(--rule);height:46px;display:flex;align-items:center}
.mp-pickwrap::after,.mp-sel::after{content:"";position:absolute;right:12px;top:50%;width:7px;height:7px;margin-top:-6px;border:solid var(--ink);border-width:0 1.5px 1.5px 0;transform:rotate(45deg);pointer-events:none}
.mp select{appearance:none;-webkit-appearance:none;background:none;border:0;height:46px;padding:0 28px 0 16px;cursor:pointer}.mp select option{background:var(--paper);color:var(--ink)}
.mp-page{flex:1 1 auto;min-width:0;height:72px;display:flex;align-items:center;gap:2px;padding:0 7px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior:contain;touch-action:pan-x}
.mp-page::-webkit-scrollbar{display:none}
.mp-page.more-r{mask-image:linear-gradient(90deg,#000 calc(100% - 44px),#0000)}.mp-page.more-l{mask-image:linear-gradient(90deg,#0000,#000 44px)}.mp-page.more-r.more-l{mask-image:linear-gradient(90deg,#0000,#000 44px calc(100% - 44px),#0000)}
.mp-gap{flex:none;width:1px;height:34px;background:var(--rule);margin:0 6px}.mp-page .mp-b{padding:0 11px}.mp-page .mp-b.sq{padding:0;width:44px;font-size:22px}

/* a printed number that is also a field */
.mp-num{position:relative;flex:none;width:75px;height:60px}.mp-num.wide{width:94px}.mp-num.mid{width:84px}
.mp-num label{position:absolute;z-index:1;left:6px;top:5px;font:italic 400 14px/18px var(--serif);color:var(--soft);cursor:ew-resize;touch-action:none;white-space:nowrap}
.mp-num input{width:100%;height:60px;padding:22px 6px 4px;background:none;border:0;font-size:19px;font-variant-numeric:lining-nums tabular-nums;cursor:text;user-select:text;-webkit-user-select:text;background:linear-gradient(var(--rule),var(--rule)) 6px 54px/calc(100% - 12px) 1px no-repeat}
.mp-num input:hover{background-image:linear-gradient(var(--ink),var(--ink))}.mp-num input:focus{background-image:linear-gradient(var(--brass),var(--brass));background-size:calc(100% - 12px) 2px}
.mp-num input::placeholder{color:var(--soft);font-size:16px;font-style:italic;opacity:1}
.mp-num input[aria-invalid]{text-decoration:line-through}.mp-num .mp-was{position:absolute;right:6px;top:5px;font:400 14px/18px var(--serif);color:#7a5a1f;background:var(--paper)}.mp-num.differs{width:122px}
@media (hover:none){.mp-num label{pointer-events:none}}

/* choices printed side by side, the chosen one underlined in brass */
.mp-pick{border:0;padding:0;margin:0 2px;display:flex;align-items:center;flex:none;min-width:0}.mp-pick legend{float:left;font-style:italic;font-weight:400;font-size:15px;color:var(--soft);padding:0 4px 0 6px}.mp-pick.bare legend{display:none}
.mp-pick label{position:relative;min-width:44px;height:46px;display:flex;align-items:center;justify-content:center;padding:0 5px;cursor:pointer;white-space:nowrap}
.mp-pick input,.mp-check input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.mp-pick span{padding:3px 1px;border-bottom:2px solid transparent}.mp-pick input:checked+span{border-color:var(--brass)}.mp-pick label:hover span{border-color:var(--rule)}.mp-pick input:checked+span{border-color:var(--brass)!important}
.mp-pick input:focus-visible+span,.mp-check input:focus-visible+span{outline:2.5px solid var(--ink);outline-offset:3px}
.mp-pick.scale label+label{border-left:1px solid var(--rule);height:26px;margin:10px 0}.mp-pick.scale label{min-width:46px;height:26px;margin:10px 0}.mp-pick.scale input{inset:-10px 0;height:46px}
.mp-sel{position:relative;display:flex;align-items:center;flex:none}.mp-sel>span{font-style:italic;font-weight:400;font-size:15px;color:var(--soft);padding-left:8px}.mp-sel select{padding-left:8px;padding-right:22px;width:80px;text-overflow:ellipsis}
.mp-scale{position:relative;flex:none;width:102px;height:46px;margin:0 13px 0 4px}.mp-scale i{position:absolute;left:0;right:0;top:9px;height:13px;box-shadow:inset 0 0 0 1px var(--ink)}.mp-scale b{position:absolute;top:22px;font-weight:400;font-size:14px;transform:translateX(-50%);white-space:nowrap}.mp-scale b::before{content:"";position:absolute;left:50%;top:-6px;height:6px;border-left:1px solid var(--ink)}
.mp-check{position:relative;flex:none;height:46px;display:flex;align-items:center;padding:0 12px 0 34px}.mp-check span::before{content:"";position:absolute;left:10px;top:15px;width:15px;height:15px;border:1.5px solid var(--ink)}.mp-check input:checked+span::after{content:"";position:absolute;left:13px;top:18px;width:9px;height:9px;border-radius:50%;background:var(--brass)}
.mp-who{display:flex;align-items:center;gap:8px;flex:none;padding:0 10px 0 6px}.mp-who b{font-weight:600}
.mp-note{margin:0 10px 0 4px;flex:1 1 420px;min-width:380px;font-size:16px;line-height:1.28}.mp-at{flex:none;font-size:14px;color:var(--soft)}
.mp-keys{display:flex;margin:0;gap:18px;padding-right:30px}.mp-keys div{display:flex;flex-direction:column;flex:none;line-height:1.2}.mp-keys dt{font-weight:600}.mp-keys dd{margin:0;font-size:15px;color:var(--soft);white-space:nowrap}
.mp-out{display:flex;align-items:center;flex:none;gap:10px;padding-left:6px}.mp-out p{margin:0;max-width:34ch;font-size:16px;line-height:1.25}
.mp-plot{position:relative;margin:0;flex:none;width:270px;height:60px}.mp-plot text{font:400 14px var(--serif);fill:var(--soft)}.mp-plot .say{font-style:italic}.mp-plot .rule{stroke:var(--rule)}.mp-plot .hair{stroke:var(--brass);stroke-width:1}.mp-plot .pen{fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round}.mp-plot .bar{stroke:var(--ink);stroke-width:1.4}.mp-plot .mark{fill:var(--ink)}.mp-plot .none{fill:var(--paper);stroke:var(--ink)}
.mp-plotread{position:absolute;right:6px;top:2px;font-size:14px;background:var(--paper);padding:0 3px;pointer-events:none}

/* laid over the sand */
.mp-over .off,.mp-over .gone{opacity:0;visibility:hidden}.mp.demo .mp-over,.mp.demo .mp-ink,.mp.demo .mp-stamps,.mp.demo :is(.mp-map,.mp-fall,.mp-keep){visibility:hidden}
.mp-spot{position:absolute;left:0;top:0;width:0;height:0;padding:0;border:0;background:none;outline:none!important;box-shadow:none!important;pointer-events:none}
.mp-spot i{position:absolute;left:calc(var(--r,30px)*-1);top:calc(var(--r,30px)*-.8);width:calc(var(--r,30px)*2);height:calc(var(--r,30px)*1.6);border-radius:50%;border:3px solid var(--brass2);box-shadow:0 0 0 1.5px var(--ink),inset 0 0 0 1.5px var(--ink);opacity:0;transition:opacity .15s}
.mp-spot:focus-visible i,.mp-spot.chosen i{opacity:1}.mp-spot:focus-visible i{transition:none;border-color:var(--paper2);border-width:4px}
.mp-bob{--r:17px}.mp-bob i{border-radius:50%;height:34px;top:-17px}.mp-bob i::after{content:"";position:absolute;inset:0;background:linear-gradient(var(--ink),var(--ink)) 50% 50%/1.5px 100% no-repeat,linear-gradient(var(--ink),var(--ink)) 50% 50%/100% 1.5px no-repeat}
.mp-hand{position:absolute;left:0;top:0;width:0;height:0;opacity:0;pointer-events:none;transition:opacity .15s}.mp-hand.on{opacity:1;transition:none}
.mp-hand::before{content:"";position:absolute;left:-19px;top:-19px;width:38px;height:38px;border-radius:50%;border:2.5px solid var(--paper2);box-shadow:0 0 0 1px #0007,inset 0 0 0 1px #0005}.mp-hand::after{content:"";position:absolute;left:-2px;top:-2px;width:4px;height:4px;border-radius:50%;background:var(--paper2);box-shadow:0 0 0 1px #0007}
.mp-hand.up{transition:none}
.mp-ink .start ellipse{fill:none;stroke:var(--paper2);stroke-width:2;paint-order:stroke;filter:drop-shadow(0 0 1px #000a)}
.mp-ink .dot{stroke:var(--ink);stroke-width:1}.mp-ink .dot.old{fill:none;stroke-width:2;filter:drop-shadow(0 0 1px #000)}
.mp-ink :is(.fly,.throw){fill:none;stroke:var(--paper2);stroke-width:2;filter:drop-shadow(0 0 1px #000a)}.mp-ink .throw{stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mp-tags{position:absolute;left:0;top:0;display:flex;flex-direction:column;gap:8px;align-items:flex-start;transition:opacity .4s,visibility 0s}.mp-tags.gone{transition:opacity .4s,visibility 0s .4s}
.mp-tag{min-height:44px;padding:0 13px;white-space:nowrap;pointer-events:auto;font-size:17px}.mp-tag:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}.mp-gone,.mp-tags.gone .mp-tag{pointer-events:none}
.mp-map{position:relative;align-self:flex-end;height:48px;order:1;min-width:8.4em;text-align:center}
.mp-fall{align-self:flex-end;height:48px;order:0;text-align:center}
/* after a split: one slip of paper at the left, under the words that tell it */
.mp-keep{position:absolute;left:var(--m);bottom:var(--b);height:48px;transition:filter .9s,box-shadow .9s}.mp.keeping:not(.open) .mp-line{bottom:calc(var(--b) + 58px)}.mp.falling .mp-over,.mp.falling .mp-ink{visibility:hidden}.mp.falling .mp-over *{visibility:hidden}
.mp-bar{flex:none;width:150px;height:9px;margin:0 8px;box-shadow:inset 0 0 0 1px var(--ink)}.mp-bar i{display:block;height:100%;background:var(--ink)}.mp-save{display:flex;align-items:center;color:inherit;text-decoration:underline;text-decoration-color:var(--brass);text-decoration-thickness:2px;text-underline-offset:5px}.mp .mp-save:focus-visible{outline:2.5px solid var(--ink);outline-offset:-4px}
.mp-loupe{position:absolute;left:0;top:0;width:120px;height:120px;margin:-60px;border-radius:50%;pointer-events:auto;touch-action:none;cursor:grab;filter:drop-shadow(3px 5px 5px #0006)}
.mp-loupe svg{width:120px;height:120px;display:block}.mp-loupe .glass{fill:#f4ecd91f;stroke:none}.mp-loupe .rim{fill:none;stroke:var(--brass2);stroke-width:4}.mp-loupe .tick{stroke:var(--paper2);stroke-width:1.5}.mp-loupe .reach{fill:none;stroke:var(--paper2);stroke-width:2.5}.mp-loupe .head{fill:var(--paper2);stroke:var(--ink);stroke-width:.6}
.mp-lcap{position:absolute;left:50%;top:100%;transform:translate(-50%,-6px);background:var(--paper);padding:1px 8px 2px;font-size:15px;font-variant-numeric:lining-nums;white-space:nowrap}
.mp-loupe:focus-visible{outline-offset:2px!important}
.mp-wire{position:absolute;left:0;top:0;bottom:0;width:44px;margin-left:-22px;pointer-events:auto;cursor:ew-resize;touch-action:none}
.mp-wire::before{content:"";position:absolute;left:20.5px;width:3px;top:0;bottom:0;background:linear-gradient(90deg,#5d431a,var(--brass2) 40%,var(--brass));box-shadow:3px 0 5px #0006}
.mp-wire i{position:absolute;left:8px;top:50%;width:28px;height:28px;margin-top:-14px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,#c9ccd0 28%,#7d8288 70%,#3c4045);box-shadow:3px 4px 6px #0008}
.mp-wire b{position:absolute;top:24px;font-weight:500;font-size:16px;background:var(--paper);padding:2px 9px 3px;box-shadow:2px 3px 6px #0006}.mp-wire .l{right:32px}.mp-wire .r{left:32px}
.mp.swap .mp-wire{width:150px;height:46px;margin-left:-75px;top:14px;bottom:auto;display:flex;background:var(--paper);box-shadow:3px 4px 9px #0007}.mp.swap .mp-wire::before,.mp.swap .mp-wire i{display:none}.mp.swap .mp-wire b{position:static;flex:1;box-shadow:none;background:none;text-align:center;align-self:center;color:var(--soft)}
.mp.swap .mp-wire[aria-valuetext=held] .l,.mp.swap .mp-wire[aria-valuetext=now] .r{color:var(--ink);text-decoration:underline;text-decoration-color:var(--brass);text-decoration-thickness:2px;text-underline-offset:5px}

/* stamps: small, perforated, down the left edge */
.mp-stamps{position:absolute;left:14px;top:50%;transform:translateY(-54%);display:flex;flex-direction:column;gap:7px;pointer-events:auto;transition:filter .9s;filter:brightness(1)}.mp-stamps{box-shadow:none}
.mp-stamp{width:72px;height:56px;padding:5px;border:0;cursor:pointer;background:var(--paper2);--m2:linear-gradient(#000 0 0) 50%/calc(100% - 6px) calc(100% - 6px) no-repeat,radial-gradient(circle,#0000 2.1px,#000 2.5px) -4px -4px/8px 8px;-webkit-mask:var(--m2);mask:var(--m2)}
.mp canvas{position:static}
.mp-stamp canvas{width:62px;height:46px;display:block}.mp-stamp:focus-visible{outline:3px solid var(--ink)!important;outline-offset:-5px!important}

/* stillness: the paper moves out of the lamp and lies flat. It stays opaque and never vanishes, so no press lands on something unseen */
.mp.dim :is(.mp-quiet,.mp-map,.mp-fall,.mp-keep,.mp-stamps){filter:brightness(.78) sepia(.2)}.mp.dim :is(.mp-quiet,.mp-map,.mp-fall,.mp-keep){box-shadow:.08em .12em .3em #0008,inset 1px 1px 0 #fff3,inset -1px -1px 0 #0001}

@media (min-width:1500px){.mp-tabs{display:flex}.mp-pickwrap{display:none}.mp{font-size:18px}.mp-num{width:78px}.mp-tabs .mp-b{padding:0 8px}}
/* taking something away: everything in view, on as many rows as it needs */
@media (max-width:1040px){
  .mp-take{height:auto;min-height:72px}.mp-take .mp-page{height:auto;flex-wrap:wrap;padding:6px 4px;overflow:visible}.mp-take .mp-gap{display:none}.mp-take .mp-page .mp-b{padding:0 9px}.mp-take .mp-save{order:-1}
  .mp.open .mp-line{bottom:calc(var(--b) + 16px + var(--row,72px))}
}
@media (max-width:720px){
  .mp{--m:12px;--b:max(14px,env(safe-area-inset-bottom));font-size:16px}
  .mp-foot{flex-wrap:wrap;gap:8px;justify-content:flex-end}.mp-quiet{padding:0 2px}.mp-quiet .mp-b{padding:0 10px}.mp-map{order:0;margin-right:auto;padding:0 8px;font-size:16px;min-width:6.4em}
  .mp-line{bottom:calc(var(--b) + 60px);font-size:19px}
  .mp.open .mp-foot{gap:8px}.mp-strip{order:0;flex:1 0 100%;clip-path:none!important;animation:none}.mp.open .mp-quiet{height:48px;border:0;clip-path:none}.mp.open .mp-line{bottom:calc(var(--b) + 68px + var(--row,72px))}
  .mp-take .mp-save{flex:1 0 100%}
  .mp-fall{order:0;font-size:16px}.mp-keep{bottom:calc(var(--b) + 58px)}.mp:is(.keeping,.slips):not(.open) .mp-line{bottom:calc(var(--b) + 116px)}
  .mp-page{padding:0 8px}.mp select{padding-left:12px}.mp-note{min-width:300px;flex:0 0 330px;font-size:15px;line-height:1.2;order:-1}.mp-num input,.mp select{font-size:18px}
  .mp-stamps{left:6px}.mp-stamp{width:64px;height:48px}.mp-stamp canvas{width:54px;height:38px}
}
@media (max-height:480px){.mp{--b:10px}.mp-stamps{top:4px;transform:none;flex-direction:row}}
@media (prefers-reduced-motion:reduce){.mp *,.mp{transition:none!important;animation:none!important}}
@media (forced-colors:active){.mp-paper,.mp-line,.mp-tag{border:1px solid}.mp-pick input:checked+span{border-color:Highlight!important}.mp-b[aria-pressed=true]::after,.mp-b[aria-current]::after{background:Highlight;forced-color-adjust:none}}

/* The Chaos Game's own */
/* the dice: one bar, as long for each rule as its share of the throws */
.cg-dice{position:absolute;left:50%;top:calc(var(--b)*.7);transform:translateX(-50%);width:min(440px,calc(100vw - 2*var(--m)));padding:7px 12px 8px;pointer-events:auto}
.cg-dice p{margin:0 0 5px;display:flex;justify-content:space-between;font-size:16px;line-height:20px;font-variant-numeric:lining-nums tabular-nums}.cg-dice p span+span{color:var(--soft)}
.cg-bar{display:flex;gap:2px;height:44px;align-items:stretch}.cg-bar button{flex:1 1 0;min-width:14px;padding:0;border:0;cursor:pointer;position:relative;background:none;touch-action:manipulation}
.cg-bar button::before{content:"";position:absolute;inset:9px 0;background:var(--c);box-shadow:inset 0 0 0 1px #0003;transition:inset .09s}
.cg-bar button.on::before{inset:1px 0;box-shadow:0 2px 4px #0006,inset 0 0 0 2px var(--ink)}.cg-bar button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
/* the 1991 screen, a card on the table */
.cg-old{position:absolute;left:var(--m);top:var(--top,var(--b));width:min(590px,31vw,calc((100vh - 270px)*1.17));padding:12px 12px 4px;pointer-events:auto}
.cg-old canvas{display:block;width:100%;height:auto;background:#000}.cg-old div{display:flex;flex-wrap:wrap;align-items:center}.cg-old .mp-b{margin-left:auto}
/* More: a panel at the right, above the foot; on a phone a slip from the foot. It scrolls up and down, never sideways */
.mp-strip{position:absolute;right:0;bottom:calc(100% + 8px);width:340px;height:auto!important;max-height:calc(100vh - 2*var(--b) - 60px);display:block!important;overflow:hidden auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:var(--brass) transparent;clip-path:none!important;animation:none!important}
.mp.open .mp-foot{gap:10px}.mp.open .mp-quiet{height:48px!important;border:0!important;clip-path:none!important}
.mp-strip .mp-page{display:block;height:auto;padding:4px 12px 10px;overflow:visible;mask-image:none!important;touch-action:pan-y}
.cg-group+.cg-group{border-top:1px solid var(--rule);margin-top:6px}.cg-name{margin:0;padding:7px 2px 3px;font-style:italic;font-size:16px;color:var(--soft)}
.cg-chip{flex:none;width:16px;height:16px;border-radius:50%;margin-left:10px;background:var(--c);box-shadow:inset -2px -2px 3px #0004}.cg-row{display:flex;flex-wrap:wrap;align-items:center;margin-left:-6px}.cg-row .mp-b{padding:0 10px;height:44px}.cg-row .mp-sel:first-child select{padding-left:10px}.cg-hue .mp-sel{padding-left:10px}.cg-row.cg-hue .mp-sel select{max-width:none;padding-left:10px}.cg-row .mp-sel select{height:44px;max-width:9.5em}.cg-row .mp-num{margin-left:auto}
.cg-nums{display:grid;grid-template-columns:repeat(3,1fr)}.cg-nums .mp-num{width:auto!important}
.cg-shelf{display:grid;grid-template-columns:repeat(3,1fr);gap:4px 6px}.cg-shelf:not(.all) .cg-card:nth-child(n+10){display:none}
.cg-card{min-width:0;padding:2px 0;border:0;background:none;cursor:pointer;text-align:center;font-size:15px!important;line-height:19px;touch-action:manipulation}.cg-card canvas{display:block;width:100%;height:auto;aspect-ratio:168/120;background:#4a3527;box-shadow:1px 1px 3px #0006}.cg-card span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mp-b.cg-here{box-shadow:inset 0 0 0 2px var(--brass);border-radius:3px}.cg-bar button[hidden]{display:none}
.cg-card:hover canvas,.cg-card:focus-visible canvas{outline:2px solid var(--ink)}.cg-card[aria-pressed=true] canvas{outline:3px solid var(--brass)}
.cg-mend{display:flex;align-items:center;min-height:48px;padding:0 6px;order:1;flex:none}
.mp-note{display:block;min-width:0;margin:4px 2px 0!important;font-style:italic;color:var(--soft);font-size:15px!important}
@media (max-width:720px){.mp-strip{left:0;width:auto;max-height:calc(45vh - var(--footh,48px) - var(--b) - 10px)}.cg-shelf{grid-template-columns:repeat(4,1fr)}.cg-shelf:not(.all) .cg-card:nth-child(9){display:none}.cg-mend .mp-b,.mp-quiet .mp-b{padding:0 8px!important}}
@media (min-width:721px){.mp.open .cg-dice{left:calc(50% - 170px)}.mp.open .mp-line{max-width:min(40ch,calc(100vw - 340px - 3*var(--m)))}}
.mp .mp-line{bottom:calc(var(--b) + var(--lift,0px))!important}
.mp:is(.old,.told) .cg-dice{left:var(--mid)!important;width:min(440px,var(--free))}.mp.told .mp-line{max-width:min(40ch,calc(100vw - var(--taken,0px) - 2*var(--m)))}.mp.beside .mp-foot{flex-wrap:wrap}.mp.old:not(.told) .mp-line{max-width:var(--free)}@media (max-width:720px){.cg-old{width:64vw}.mp.old .cg-dice{top:var(--under)}.mp.told .cg-dice{padding:3px 12px}.mp.told .cg-dice p{display:none}}
.mp-sel select{width:auto;max-width:13em;flex:none;padding-left:12px;padding-right:30px}.mp-page>*{flex:none}
.mp-b[disabled]{opacity:.45;text-decoration:none;cursor:default}
.cg-stamps{position:absolute;left:14px;top:50%;transform:translateY(-54%);display:flex;flex-direction:column;gap:7px;pointer-events:auto;transition:filter .9s;max-height:min(412px,calc(100vh - 300px));overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none}.cg-stamps::-webkit-scrollbar{display:none}.cg-stamps[hidden]{display:none}.cg-stamp{flex:none;width:72px;height:56px;padding:5px;border:0;cursor:pointer;background:var(--paper2);touch-action:manipulation}.cg-stamp canvas{width:62px;height:46px;display:block;background:#4a3527}.cg-stamp:focus-visible{outline:3px solid var(--ink)!important;outline-offset:-5px!important}.mp.dim .cg-stamps{filter:brightness(.78) sepia(.2)}
@media (max-width:720px){.cg-stamps{left:6px;max-height:min(358px,calc(100vh - 400px))}.cg-stamp{width:64px;height:48px}.cg-stamp canvas{width:54px;height:38px}}@media (max-height:480px){.cg-stamps{top:4px;transform:none;flex-direction:row;max-height:none;max-width:min(320px,60vw);overflow:auto hidden}}
`;
