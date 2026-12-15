/* Твоя Мебель, Тюмень · автономный планировщик, без отправки данных */
(()=>{
'use strict';
const host=document.getElementById('kitchen-planner');
if(!host||host.shadowRoot)return;
const shadow=host.attachShadow({mode:'open'});
let installKitchenExport;
const guards=document.createElement('style');
guards.textContent="html.tm-bigStudio,body.tm-bigStudio{overflow:hidden!important;overscroll-behavior:none!important}\n\
#tm-plan-hardcopy{display:none}\n\
@media print {\n\
@page{size:A4 portrait;margin:13mm}\n\
html.tm-print,body.tm-print{margin:0!important;padding:0!important;height:auto!important;min-height:0!important;overflow:visible!important;background:#fff!important}\n\
body.tm-print>*:not(#tm-plan-hardcopy){display:none!important}\n\
body.tm-print #tm-plan-hardcopy{display:block!important;max-width:none!important;margin:0!important;padding:0!important;color:#141813!important;background:white!important;font:10pt/1.36 Arial,sans-serif;print-color-adjust:exact;-webkit-print-color-adjust:exact}\n\
body.tm-print #tm-plan-hardcopy h2{color:#141813!important;margin:0 0 4mm!important;font:500 19pt/1.25 Georgia,serif!important;letter-spacing:0!important}\n\
body.tm-print #tm-plan-hardcopy .vk-figures{display:flex;align-items:center;gap:3mm;break-inside:avoid}\n\
body.tm-print #tm-plan-hardcopy .vk-figures>*{display:block!important;width:49%!important;max-width:49%!important;height:61mm!important;object-fit:contain;margin:0!important}\n\
body.tm-print #tm-plan-hardcopy pre{font:10.1pt/1.41 Arial,sans-serif!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;overflow:visible!important;background:#fff!important;color:#141813!important;margin:5mm 0 0!important;padding:0!important}\n\
}";
document.head.appendChild(guards);
shadow.innerHTML="<style>\n\
:host{color-scheme:light;--base:#f8f6f1;--ink:#26251f;--dim:#625c53;--line:#d9d4c9;--light:#9e4b31;--focus:#9e4b31;--panel:#fdfbf8;--gap:clamp(18px,3vw,54px);font-family:inherit;font-size:16px;line-height:1.45;display:block;min-width:0;color:var(--ink)}\n\
*{box-sizing:border-box}body{margin:0;color:var(--ink);background:var(--base)}button,input,textarea{font:inherit;color:inherit}button,a{touch-action:manipulation;-webkit-tap-highlight-color:transparent}a{color:inherit;text-underline-offset:4px}button{cursor:pointer;background:transparent;border:0;padding:0}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2px solid var(--focus);outline-offset:3px}button:active{transform:translateY(1px)}.wrap{max-width:1710px;margin:auto;padding-inline:var(--gap)}header{display:flex;align-items:center;gap:26px;padding:24px 0;border-bottom:1px solid var(--line)}.brand{font-weight:620;letter-spacing:.2em;font-size:1.28rem;display:flex;gap:12px;align-items:center}.brand svg{width:37px}.location{color:var(--dim);font-size:.875rem;flex:1}.tel{display:inline-flex;align-items:center;gap:9px;text-decoration:none;font-variant-numeric:tabular-nums}.tel svg{width:19px}.tel:hover,.quiet:hover{color:var(--light)}.hero{align-self:start;position:sticky;top:24px;min-width:0}.tm-layout{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(365px,1fr);gap:var(--gap);padding-top:32px}.editor{min-width:0;padding:4px 0 20px}h1,h2,h3,p,figure{margin:0}.over{font-size:.9rem;letter-spacing:.04em;color:var(--light);margin-bottom:5px}h1,h2{font-family:var(--serif,\"Cormorant Garamond\"),Georgia,\"Times New Roman\",serif;font-weight:400;line-height:1.08;letter-spacing:-.037em}h1{font-size:clamp(2.6rem,4.35vw,5.1rem)}h2{font-size:clamp(1.95rem,2.4vw,2.8rem)}.topline,.controls,.line,.rangeTitle,.figfoot,.actions,.priceRow{display:flex;align-items:center;justify-content:space-between;gap:14px}.topline{margin-bottom:22px;align-items:end;flex-wrap:wrap}.controls{gap:20px;align-items:stretch}.mode{padding:9px 0;color:var(--dim);border-bottom:1px solid transparent;font-size:.94rem}.mode[aria-pressed=true]{color:var(--ink);border-color:var(--light)}figure{overflow:hidden;background:#212320;border-radius:4px;box-shadow:0 12px 40px #2b19110b}#drawing{display:block;width:100%;height:auto;max-height:calc(100svh - 340px);min-height:290px}.figfoot{padding:12px 18px;font-size:.875rem;color:var(--dim);border-top:1px solid #ffffff0f}.figfoot span:first-child{color:var(--ink)}.caption{color:var(--dim);font-size:.875rem;line-height:1.5;margin:12px 0}.figfoot span:last-child{text-align:right}.priceRow{margin-top:22px;padding-top:18px;border-top:1px solid var(--line);align-items:end}.amount{font-family:var(--serif,\"Cormorant Garamond\"),Georgia,serif;font-variant-numeric:lining-nums;font-size:clamp(1.6rem,2.55vw,2.7rem);line-height:1.25;white-space:nowrap;letter-spacing:-.03em}.hint,.quiet{font-size:.875rem;color:var(--dim)}.quiet{text-decoration:underline;text-underline-offset:4px;white-space:nowrap}.line{align-items:baseline}fieldset{border:0;margin:0;padding:0;min-width:0}legend,h3{font-weight:520;font-size:1.05rem;padding:0}fieldset>legend{float:left;width:100%;margin-bottom:14px}fieldset>legend+*{clear:both}.group{margin-top:22px;border-top:1px solid var(--line);padding-top:21px}.layoutGrid{display:flex;gap:8px}.layout{flex:1;min-width:0;display:grid;justify-items:center;align-content:center;gap:6px;min-height:83px;font-size:.88rem}.option{background:var(--panel);border:1px solid var(--line);border-radius:6px;transition:background .18s,border .18s}.option:hover{border-color:#9c978a}.option[aria-pressed=true]{border-color:#9e4b31;background:#f6e8df;color:#7a331f}.layout svg{width:38px;height:24px}.rangeTitle{margin:15px 0 6px;font-size:.94rem}.num{display:flex;gap:7px;align-items:center}.num input{width:77px;background:#fffdfa;border:1px solid var(--line);border-radius:5px;padding:7px 8px;text-align:right;font-size:1rem;-moz-appearance:textfield}.num input::-webkit-inner-spin-button{-webkit-appearance:none}.slider{width:100%;display:block;cursor:pointer;margin:0;accent-color:var(--light);height:30px}.finish{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.swatch{padding:5px 5px 7px;font-size:.87rem;line-height:1.25}.sample{display:block;border-radius:3px;height:42px;width:100%;margin-bottom:8px;border:1px solid #ffffff0d}.wood{background:repeating-linear-gradient(88deg,#19171015 0 2px,#ffffff05 3px 4px,#170e050d 4px 7px),linear-gradient(90deg,#72472d,#996946 30%,#653d27 52%,#835038 70%,#72442d)}.oak{background:repeating-linear-gradient(89deg,#34281217 0 1px,#fff2 2px 3px,#34281209 6px 9px),linear-gradient(90deg,#ad8257,#c2986c 25%,#ac7f55 80%,#be9164)}.desc{margin-top:10px;font-size:.88rem;color:var(--dim)}.flex{display:flex;gap:7px;flex-wrap:wrap}.flex .option{flex:1;min-width:105px;min-height:46px;font-size:.9rem;padding:10px 8px}.check{display:flex;gap:10px;align-items:center;cursor:pointer;padding:7px 0;min-height:43px;font-size:.98rem}.check input{width:20px;height:20px;accent-color:var(--light);margin:0;flex:none}.check input:disabled+span{color:#8f9189}.primary,.secondary{display:inline-flex;justify-content:center;align-items:center;border-radius:6px;min-height:49px;line-height:1.3;padding:12px 19px;font-weight:540;text-decoration:none;text-align:center}.primary{color:white;background:var(--light)}.primary:hover{background:#803a25}.secondary{border:1px solid #736d5f}.secondary:hover{border-color:var(--light)}.box{background:#efebe3;border:1px solid var(--line);border-radius:2px;padding:20px;margin-top:22px}.box .amount{font-size:clamp(1.45rem,2.1vw,2.1rem);margin-block:8px}.box .actions{align-items:stretch;flex-direction:column;gap:9px;margin-top:16px}.box details{margin-top:16px}summary{cursor:pointer;padding:7px 0}.breakdown{margin-top:8px}.breakdown .line{font-size:.9rem;padding-block:5px;color:var(--dim)}.breakdown .line span:last-child{white-space:nowrap;color:var(--ink)}#tm-plan-text{width:100%;font-size:1rem;resize:vertical;min-height:200px;background:#fffdfa;border:1px solid var(--line);border-radius:5px;padding:12px;line-height:1.5}#status{color:var(--light);font-size:.9rem;margin-top:8px}#status:empty{display:none}footer{display:flex;flex-wrap:wrap;gap:18px 32px;padding:26px 0 42px;border-top:1px solid var(--line);margin-top:32px;font-size:.94rem;color:var(--dim)}footer strong{color:var(--ink);font-weight:500}footer .legal{margin-left:auto;font-size:.85rem;max-width:400px}.mob{display:none}#result{scroll-margin:20px}svg text{font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Arial,sans-serif}.only-mobile{display:none}\n\
@media(max-width:1010px){.tm-layout{grid-template-columns:minmax(0,1.4fr) minmax(330px,1fr)}.priceRow{align-items:start;flex-direction:column}.topline{gap:10px}.figfoot{padding:12px}.priceRow .primary{display:none}.swatch{font-size:.83rem}.amount{font-size:1.8rem}}\n\
@media(max-width:800px){:host{--gap:18px}header{gap:12px;padding:16px 0;justify-content:space-between}.location{display:none}.brand{font-size:1.05rem;gap:7px}.brand svg{width:28px}.tel{font-size:.9rem;gap:5px}.tel svg{width:16px}.tm-layout{display:block;padding-top:21px}.hero{position:static}.topline{display:block;margin-bottom:10px}.topline .controls{justify-content:start;gap:25px;margin-top:8px}.over{font-size:.85rem}h1{font-size:clamp(2.32rem,9.3vw,3.8rem)}.mode{padding:8px 0;font-size:.92rem}figure{margin-inline:calc(-1 * var(--gap));border-radius:0}.figfoot{padding:10px var(--gap);font-size:.86rem}#drawing{min-height:0;max-height:none}.priceRow{display:none}.caption{font-size:.84rem;margin:10px 0 22px}.editor{padding-top:0}.group{margin-top:17px;padding-top:18px}.box{padding:17px}.box .amount{font-size:1.8rem}.box .hint{font-size:.89rem}footer{padding-bottom:calc(110px + env(safe-area-inset-bottom));display:grid;gap:12px}footer .legal{margin-left:0}.mob{position:fixed;z-index:4;display:flex;justify-content:space-between;gap:8px;align-items:center;inset:auto 0 0;padding:10px var(--gap) calc(10px + env(safe-area-inset-bottom));background:#faf8f3f5;border-top:1px solid var(--line);box-shadow:0 -6px 32px #27160812;backdrop-filter:blur(12px)}.mob .amount{font-size:clamp(1.12rem,5.15vw,1.65rem)}.mob .hint{font-size:.8rem}.mob .primary{min-height:44px;font-size:.95rem;padding:10px 15px}.only-mobile{display:inline-flex}.mob[hidden]{display:none}.editor>.line{align-items:center}.editor h2{font-size:1.95rem}.swatch{font-size:.87rem}.box{scroll-margin-bottom:100px}}\n\
@media(max-width:365px){:host{--gap:14px}.tel svg{display:none}.brand{font-size:.9rem}.brand svg{width:24px}.tel{font-size:.83rem}.swatch{font-size:.78rem}.layoutGrid,.finish{gap:6px}.layout{font-size:.8rem}.mob .primary{font-size:.9rem;padding:9px 12px}.figfoot{font-size:.8rem}}\n\
@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}\n\
\n\
\n\
#configurator [hidden],#turnTip,#planHardcopy{display:none!important}\n\
#configurator{scroll-margin:10px;--radius:8px}\n\
#configurator .topline{display:flex;align-items:center;margin-bottom:12px;gap:6px;flex-wrap:nowrap}\n\
#configurator h2{font-size:clamp(1.7rem,2.4vw,2.55rem)}\n\
#configurator .controls{justify-content:flex-start;gap:clamp(14px,3vw,30px);margin-bottom:8px}\n\
#configurator figure,#configurator .box{border-radius:8px}\n\
#configurator .primary,#configurator .secondary,#configurator .option,#configurator .num input,#configurator select,.unfold{border-radius:var(--radius)}\n\
#configurator button,#configurator .primary,#configurator .secondary,.dragThing{transition:background .16s ease,color .16s,border .16s,opacity .14s,transform .15s ease}\n\
#configurator button:active,#configurator .secondary:active{transform:scale(.965)}\n\
#configurator .layout{font-size:clamp(.72rem,.93vw,.9rem);line-height:1.13;padding:8px 3px;text-align:center;min-height:77px;white-space:normal;overflow-wrap:normal}\n\
#configurator .swatch{padding:5px 4px 8px;font-size:clamp(.73rem,1.05vw,.88rem)}\n\
#configurator .sample{border-radius:6px}\n\
#configurator .mat1{background-image:repeating-linear-gradient(86deg,#24190e1f 0 1px,#fff1 2px 3px,#34200820 3px 4px,#170e050d 5px 7px),linear-gradient(95deg,#ffffff12,#0002 45%,#fff1 68%,#0002)}\n\
#configurator .mat2{background-image:linear-gradient(133deg,#fff1 22%,#0001 23%,transparent 26%,transparent 64%,#fff2 66%,transparent 69%),repeating-linear-gradient(59deg,#1314100a 0 2px,#ffffff03 3px 4px,#22240f0d 5px 7px)}\n\
#configurator .unfold{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid #b9a596;min-height:42px;padding:8px 12px;color:#763e2e;font-size:.88rem;white-space:nowrap}\n\
#configurator .unfold svg{width:18px;height:18px}\n\
#configurator .unfold:hover,#full[aria-pressed=true]{background:#f6e8df}\n\
#configurator .align{align-items:center;gap:8px}\n\
#configurator .num{white-space:nowrap}\n\
#configurator .align .num input{width:66px}\n\
#configurator #fit{flex:1;padding:8px;min-height:44px;font-size:.88rem;background:#9e4b31;border-color:#9e4b31;color:white}\n\
#configurator #fit:hover{background:#803a25}\n\
#configurator #islandNote:empty{display:none}\n\
#configurator #islandNote{color:var(--light)}\n\
#configurator #dragMode{width:100%;margin-top:13px;font-size:.92rem}\n\
#glass{position:relative;isolation:isolate;width:100%;background:radial-gradient(ellipse at 48% 45%,#514b3d 0%,#2b2e28 57%,#1b1e19 100%)}\n\
#kitchen3,#drawing{display:block;width:100%;height:clamp(325px,min(46vw,100svh - 318px),780px);touch-action:none;max-height:none;min-height:0;-webkit-user-select:none;user-select:none;image-rendering:auto}\n\
#kitchen3{cursor:grab}\n\
#kitchen3.grabbing,.dragThing.carried{cursor:grabbing}\n\
#kitchen3:focus-visible{outline:2px solid var(--light);outline-offset:-3px}\n\
#camera,.turns{position:absolute;display:flex;gap:6px;z-index:2;align-items:center}\n\
#camera{right:11px;top:11px;flex-flow:column}\n\
.turns{left:0;right:0;justify-content:center;bottom:10px;pointer-events:none}\n\
#camera button,.turns button{pointer-events:auto;background:#20241ff2;box-shadow:0 2px 12px #1816131c;min-width:40px;height:40px;font-size:1.35rem;display:inline-flex;align-items:center;justify-content:center;gap:5px;color:#f1ede2;border:1px solid #ffffff2a;border-radius:9px}\n\
.turns button{padding:0 12px;font-size:.85rem}\n\
#camera button:hover,.turns button:hover{background:#3a3b33}\n\
.turns button[aria-pressed=true]{color:#ffe3bc;background:#393325ed;border-color:#b79667}\n\
#planTools{padding:11px 1px 0}\n\
.picker{display:flex;gap:10px}\n\
.picker label{display:block;flex:1;min-width:0;font-size:.84rem;color:var(--dim)}\n\
.picker select{font:inherit;font-size:16px;display:block;width:100%;height:41px;border:1px solid #474942;background:#222521;color:var(--ink);padding:4px 6px}\n\
#moveStatus,#feedback{font-size:.875rem;line-height:1.2;color:var(--light);margin-top:5px}\n\
#moveStatus:empty{margin-top:0}\n\
.dragThing{touch-action:none;cursor:grab}.dragThing:focus-visible{outline:2px solid #ffd8a5}\n\
.hoverSlot{stroke:#f3c793;stroke-width:6px;fill:#9d7851}\n\
.carried{opacity:.83;pointer-events:none}\n\
#draft{width:min(94vw,580px);border:1px solid #5b584e;border-radius:16px;color:var(--ink);background:#f8f6f1;padding:clamp(14px,3vw,28px);max-height:92dvh;overflow:auto;overscroll-behavior:contain}\n\
#draft::backdrop{background:#090c09bd}\n\
#draft p{color:var(--dim);margin:14px 0;font-size:.93rem}\n\
#draftText{display:block;width:100%;height:clamp(130px,37svh,360px);padding:12px;background:#fffdfa;border:1px solid var(--line);border-radius:8px;resize:vertical;font-size:1rem;line-height:1.5}\n\
#draft .actions{margin-top:16px;gap:9px;flex-wrap:wrap}\n\
#draft .actions>*{flex:1}\n\
#closeDraft{min-height:40px;padding:8px 14px}\n\
#configurator .priceRow{gap:10px;margin-top:12px;padding-top:12px}\n\
#configurator .caption{margin:10px 0;max-width:72ch}\n\
#configurator .priceRow .amount{font-size:clamp(1.45rem,2.3vw,2.25rem)}\n\
#configurator .figfoot{gap:5px;flex-wrap:wrap}\n\
@media(min-width:801px){#configurator .hero{top:14px}#configurator .hero:has(#planTools:not([hidden])) #drawing{height:clamp(250px,min(43vw,100svh - 403px),710px)}}\n\
@media(max-width:800px){\n\
 #kitchen3,#drawing{height:clamp(266px,78vw,440px)}\n\
 #camera{right:7px;top:8px;gap:5px}\n\
 #camera button{min-width:36px;height:36px}\n\
 .turns{bottom:7px;gap:5px}\n\
 .turns button{font-size:.8rem;padding:0 9px}\n\
 #configurator .caption{margin-bottom:19px}\n\
 #configurator figure{margin-inline:-8px}\n\
 #configurator .controls{gap:26px;margin-bottom:5px}\n\
 #configurator .unfold{padding:7px 10px;font-size:.82rem}\n\
 #configurator .figfoot{font-size:.78rem;padding:10px 9px}\n\
 #configurator .swatch{font-size:.8rem}\n\
 #configurator .layout{font-size:.75rem}\n\
 #configurator .box .amount{font-size:clamp(1.23rem,6.65vw,1.85rem)}\n\
 #configurator .layoutGrid{gap:5px}\n\
 .picker select{font-size:.85rem}\n\
}\n\
@media(max-width:370px){\n\
 #configurator .unfold{gap:5px;font-size:.78rem;padding:6px}\n\
 #configurator .layout,#configurator .swatch{font-size:.695rem}\n\
 #configurator h2{font-size:1.42rem}\n\
 .turns button{font-size:.75rem;padding-inline:7px}\n\
}\n\
body.bigStudio{overflow:hidden;overscroll-behavior:none}\n\
:host([data-wide]) .mob{display:none!important}\n\
#configurator.expanded{position:fixed;inset:0;z-index:9999;background:var(--base);height:100vh;height:100dvh;width:100%;max-width:none;display:grid;grid-template-columns:minmax(0,1.9fr) minmax(332px,1fr);grid-template-rows:minmax(0,1fr);align-items:stretch;gap:clamp(12px,2vw,34px);padding:clamp(12px,2vw,32px);padding-left:max(clamp(12px,2vw,32px),env(safe-area-inset-left));padding-right:max(clamp(12px,2vw,32px),env(safe-area-inset-right));padding-bottom:max(12px,env(safe-area-inset-bottom));overflow:hidden}\n\
#configurator.expanded #view{display:flex;flex-flow:column;position:static;align-self:stretch;min-height:0;height:100%;overflow:hidden}\n\
#configurator.expanded #options{min-height:0;overflow:auto;overscroll-behavior:contain;padding:2px 6px 26px 0;scrollbar-color:#aa9d8e #f3efe9;scrollbar-width:thin}\n\
#configurator.expanded figure{display:flex;flex-flow:column;margin:0!important;min-height:0;flex:1}\n\
#configurator.expanded #glass{flex:1;min-height:0}\n\
#configurator.expanded #glass #kitchen3,#configurator.expanded #glass #drawing{width:100%;height:100%;position:absolute;inset:0}\n\
#configurator.expanded .topline{margin-bottom:3px}\n\
#configurator.expanded .priceRow{margin-top:4px}\n\
#configurator.expanded .caption{margin:7px 0}\n\
@media(max-height:670px){#configurator.expanded .caption,#configurator.expanded .figfoot,#configurator.expanded .priceRow{display:none}}\n\
@media(max-width:760px) and (orientation:portrait),(max-width:599px){\n\
 #configurator.expanded{grid-template-columns:minmax(0,1fr);grid-template-rows:clamp(225px,47dvh,480px) minmax(0,1fr);padding:10px 12px max(10px,env(safe-area-inset-bottom));gap:13px}\n\
 #configurator.expanded #turnTip{display:block!important;font-size:.8rem;color:var(--dim);margin-top:8px}\n\
 #configurator.expanded .caption,#configurator.expanded .figfoot{display:none}\n\
 #configurator.expanded .topline{margin-bottom:0}\n\
 #configurator.expanded .controls{margin-bottom:4px}\n\
 #configurator.expanded #options{padding-right:0}\n\
 #configurator.expanded .group{margin-top:12px;padding-top:13px}\n\
 #configurator.expanded #planTools{padding-top:5px}\n\
 #configurator.expanded .picker label{font-size:.76rem}\n\
 #configurator.expanded .picker select{height:34px}\n\
}\n\
@media(orientation:landscape) and (min-width:600px) and (max-height:560px){\n\
 #configurator.expanded{grid-template-columns:minmax(0,1fr) clamp(254px,35vw,322px);padding-top:5px;padding-bottom:max(5px,env(safe-area-inset-bottom));gap:11px}\n\
 #configurator.expanded #view h2,#configurator.expanded .caption,#configurator.expanded .figfoot,#configurator.expanded .priceRow{display:none}\n\
 #configurator.expanded #view{position:relative;top:0}\n\
 #configurator.expanded .topline{position:absolute;right:0;top:0;z-index:2}\n\
 #configurator.expanded .unfold{font-size:.75rem;padding:5px 7px;min-height:32px}\n\
 #configurator.expanded .unfold svg{width:16px;height:16px}\n\
 #configurator.expanded .controls{margin:0 100px 4px 0;gap:clamp(7px,2vw,20px)}\n\
 #configurator.expanded .mode{font-size:.8rem}\n\
 #configurator.expanded .layoutGrid,#configurator.expanded .finish{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}\n\
 #configurator.expanded .finish{grid-template-columns:repeat(3,minmax(0,1fr))}\n\
 #configurator.expanded .layout{min-height:54px}\n\
 #configurator.expanded .layout svg{width:29px;height:17px}\n\
 #configurator.expanded .group{margin-top:10px;padding-top:12px}\n\
 #configurator.expanded #planTools{padding-top:5px}\n\
 #configurator.expanded .picker label{font-size:.76rem}\n\
 #configurator.expanded .picker select{height:33px}\n\
 #configurator.expanded #options h2,#configurator.expanded #result .amount{font-size:1.32rem}\n\
 #configurator.expanded #result{padding:12px}\n\
 .turns{gap:3px}.turns button{padding:0 7px;font-size:.76rem;min-height:33px;height:33px}\n\
}\n\
@media(prefers-reduced-motion:reduce){#configurator *,#configurator *:before,#configurator *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\n\
\n\
\n\
\n\
#kitchen3.vgl{filter:drop-shadow(0 13px 12px #100f0bac)}\n\
\n\
#configurator #view h2{font-size:clamp(1.35rem,2.4vw,2.4rem)}\n\
#cornerRow p,#warn:not(:empty){margin:12px 0 8px}#warn:empty{display:none}\n\
#configurator #example{margin:12px auto 0;display:block;white-space:normal;line-height:1.55}\n\
#configurator #arrangeDevices{width:100%;margin-top:8px;font-size:.92rem}\n\
#configurator .picker select{appearance:none;-webkit-appearance:none;padding:0 25px 0 10px;background:#fffdfa url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 9'%3E%3Cpath d='M1,1 L6,6 L11,1' fill='none' stroke='%239e4b31' stroke-width='1.5'/%3E%3C/svg%3E\") right 8px center/11px 8px no-repeat}\n\
#kitchen3.vgl{filter:none}\n\
#glass{background:radial-gradient(ellipse at 48% 47%,#58534a 0%,#33332c 53%,#22251f 100%)}\n\
#configurator .check{min-height:44px}\n\
#moveStatus{font-size:.875rem;overflow-wrap:anywhere}\n\
@media(min-width:801px){#configurator #planTools .picker label:nth-child(2){flex:1.16}}\n\
@media(max-width:565px){#configurator #view h2{font-size:clamp(1.04rem,5.1vw,1.3rem)}#configurator .picker select{font-size:16px}#configurator .priceRow,#configurator.expanded .priceRow{display:none}}\n\
@media(max-height:500px){#configurator.expanded #moveStatus{max-height:2.5em;overflow:auto}} #configurator #saveGLB,#configurator #saveImage{font-size:.92rem;min-height:44px;padding:8px 11px;text-align:center;border:1px solid #82755d70;border-radius:10px;line-height:1.28}\n\
 #configurator .vk-files{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}\n\
 #configurator #draft .vk-photo{display:block;width:100%;height:auto;max-height:28svh;object-fit:contain;background:#20231f;border-radius:10px;margin-bottom:12px}\n\
 #configurator #draftText{height:clamp(112px,21svh,204px);font:400 1rem/1.45 system-ui,sans-serif}\n\
 #configurator #draft .actions{display:grid;grid-template-columns:1fr 1fr}\n\
 #configurator #draft .actions>*{min-width:0;white-space:normal;line-height:1.3;text-align:center;min-height:44px}\n\
 #configurator #shareDraft{grid-column:1/-1}\n\
 #configurator #draft #feedback{margin:8px 0 0}\n\
 #configurator #draft .vk-draft-note{margin:10px 0 12px;line-height:1.45} \n\
:host([data-away]) #sticky,:host([data-wide]) #sticky{display:none!important}\n\
:host #sticky{z-index:39}\n\
:host .hint{font-size:.82rem}\n\
.tm-layout{padding-top:0}\n\
#configurator .option,#configurator button,#configurator .primary,#configurator .secondary{transition:background .16s ease,color .16s ease,border-color .16s ease,transform .16s ease}\n\
#configurator #view h2,#configurator #options h2{font-weight:500;line-height:1.1;letter-spacing:-.03em}\n\
#configurator #view h2{font-size:clamp(1.7rem,2.4vw,2.1rem)}\n\
#configurator #options h2{font-size:clamp(1.7rem,2.4vw,2.1rem)}\n\
#configurator .option[aria-pressed=true]{box-shadow:inset 0 0 0 .45px #9e4b31}\n\
#configurator #fit,#configurator .primary{font-weight:600}\n\
#configurator #fit:hover,#configurator .primary:hover{color:white;background:#803a25}\n\
#configurator #fit{line-height:1.2}\n\
#configurator #view{scroll-margin-top:94px}\n\
#configurator #result{scroll-margin-top:96px}\n\
#configurator .secondary{border-color:#ae9e8e}\n\
#configurator .secondary:hover{border-color:var(--light)}\n\
#configurator .box,#configurator #draft{border-color:#d7cdbf}\n\
#configurator #saveGLB,#configurator #saveImage{font-size:.85rem;line-height:1.2;overflow-wrap:anywhere;border-radius:8px}\n\
#configurator .option:focus-visible,#configurator button:focus-visible,#configurator select:focus-visible{outline:2px solid #bd6c45;outline-offset:3px}\n\
#configurator .sample{border-color:#00000013}\n\
#configurator .check{font-size:.94rem}\n\
#configurator .figfoot{background:#eee9e1;color:#575047;border-top:1px solid #27201712}\n\
#configurator .figfoot span:first-child{color:#26251f}\n\
#configurator #glass{background:radial-gradient(ellipse at 48% 49%,#e6dccb 0%,#d1c5b2 66%,#c7b9a4 100%);overflow:hidden}\n\
#configurator #glass:has(#drawing:not([style*=\"none\"])){background:#202421}\n\
#configurator #camera button,#configurator .turns button{background:#2c2a26e8;border-color:#ffffff30;min-width:40px;height:40px;border-radius:7px;box-shadow:0 2px 6px #30240e16}\n\
#configurator #camera button:hover,#configurator .turns button:hover{background:#453c34}\n\
#configurator .turns button[aria-pressed=true]{color:#fff7ee;background:#81432eed;border-color:#f1cbad77}\n\
#configurator .picker select{border:1px solid #c8bbaa}\n\
#configurator .layout{font-size:clamp(.68rem,.81vw,.82rem)}\n\
#configurator .sample{height:clamp(30px,3vw,54px)}\n\
#configurator .swatch{font-size:.76rem;overflow-wrap:anywhere}\n\
#configurator .num input{font-variant-numeric:tabular-nums}\n\
#configurator .priceRow,#configurator #options .line{flex-wrap:wrap}\n\
#configurator .priceRow .amount,#configurator #result .amount{font-weight:500;font-variant-numeric:lining-nums}\n\
#configurator .priceRow,#configurator .box{overflow-wrap:anywhere}\n\
#configurator .priceRow .primary{padding:10px 14px;min-height:44px;font-size:.92rem}\n\
#configurator .mode[aria-pressed=true]{font-weight:650;color:#813a27}\n\
#configurator .layout svg{stroke-width:3}\n\
#configurator #draft[open]{margin:auto}\n\
#configurator #draft .vk-photo[hidden]{display:none}\n\
#configurator .caption{font-size:.82rem}\n\
#configurator .new-note{font-size:.8rem;margin-top:12px;color:var(--dim);line-height:1.5}\n\
#configurator .quiet{color:#76402e}\n\
#configurator #draft .line{align-items:center}\n\
#configurator #draft .actions{gap:7px}\n\
#configurator #draft .actions>*{font-size:.91rem;padding:10px}\n\
#configurator .box .actions .quiet{margin:4px 0}\n\
#configurator .line > span:first-child{flex:1}\n\
#configurator .unfold{font-size:.84rem}\n\
#configurator .flex .option{line-height:1.25}\n\
#configurator .mobile-help{display:none}\n\
#configurator .tm-copy{padding:7px 0}\n\
@media(min-width:801px){\n\
 #configurator:not(.expanded) #view{top:82px}\n\
 #configurator:not(.expanded) #kitchen3,#configurator:not(.expanded) #drawing{height:clamp(290px,min(43vw,100svh - 345px),780px)}\n\
 #configurator:not(.expanded) #view:has(#planTools:not([hidden])) #drawing{height:clamp(225px,min(42vw,100svh - 429px),730px)}\n\
}\n\
@media(max-width:800px){\n\
 #configurator figure{margin-inline:0}\n\
 #configurator .caption{margin-bottom:20px}\n\
 #configurator .layout{font-size:.76rem}\n\
 #configurator .swatch{font-size:.79rem}\n\
 #configurator #view h2,#configurator #options h2{font-size:1.65rem}\n\
 #configurator .figfoot{font-size:.75rem}\n\
 #configurator #camera button,#configurator .turns button{height:36px;min-width:36px}\n\
 #configurator #camera button{font-size:1.13rem}\n\
 #configurator .turns button{font-size:.75rem;padding-inline:9px}\n\
 #configurator .mobile-help{display:block}\n\
 #configurator.expanded .mobile-help,#configurator.expanded .new-note{display:none}\n\
 #configurator .unfold{font-size:.78rem}\n\
 #configurator #turnTip{line-height:1.35}\n\
 #configurator .picker select{font-size:1rem}\n\
 #configurator .flex .option{min-width:96px}\n\
}\n\
@media(max-width:430px){\n\
 #configurator .layoutGrid,#configurator .finish{gap:5px}\n\
 #configurator .layout{font-size:.68rem}\n\
 #configurator .swatch{font-size:.71rem}\n\
 #configurator .layout svg{width:32px;height:22px}\n\
 #configurator .figfoot{line-height:1.4;padding:9px}\n\
 #configurator .amount,#sticky .amount{letter-spacing:-.04em}\n\
 #configurator .num input{width:65px}\n\
 #configurator .figfoot span:last-child{text-align:left}\n\
 #configurator #view h2,#configurator #options h2{font-size:1.48rem}\n\
 #configurator .align{gap:7px}\n\
 #configurator #fit{padding-inline:6px}\n\
}\n\
@media(max-width:365px){\n\
 #configurator .layoutGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}\n\
 #configurator .finish{grid-template-columns:repeat(3,minmax(0,1fr))}\n\
 #configurator #view h2{font-size:1.25rem}\n\
 #configurator .turns button{padding-inline:6px;font-size:.68rem}\n\
 #configurator .unfold{font-size:.71rem;padding:6px}\n\
 #configurator .unfold svg{width:14px}\n\
 #configurator .picker{gap:5px} #configurator .picker select{font-size:.875rem}\n\
 #configurator #result .amount{font-size:1.28rem}\n\
}\n\
@media(orientation:landscape) and (min-width:600px) and (max-height:560px){\n\
 #configurator.expanded #camera button,#configurator.expanded .turns button{font-size:.72rem;height:31px;min-width:31px;padding-inline:7px}\n\
 #configurator.expanded .layoutGrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n\
 #configurator.expanded .finish{grid-template-columns:repeat(3,minmax(0,1fr))}\n\
 #configurator.expanded .picker select{height:33px;font-size:.83rem}\n\
 #configurator.expanded #result .amount{font-size:1.32rem}\n\
 #configurator.expanded .controls{gap:10px}\n\
 #configurator.expanded .mode{font-size:.7rem;white-space:nowrap}\n\
}\n\
@media(prefers-reduced-motion:reduce){#configurator *{transition:none!important}}\n\
\n\
#tm-source{margin:0 0 12px;padding:12px 14px;border:1px solid #d5c7b5;background:#f1ece3;border-radius:8px;display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px;font-size:.81rem;line-height:1.45;color:#655646}\n\
#tm-source strong{display:block;color:#403329;font-size:.95rem;margin-bottom:2px}\n\
#configurator #tm-source .quiet{white-space:normal;max-width:112px;font-size:.79rem;line-height:1.45}\n\
#configurator.expanded #tm-source{display:none}\n\
#configurator #tm-source[hidden]{display:none}\n\
#configurator #tm-finish-note{line-height:1.35;font-size:.84rem;color:var(--dim);margin-top:7px}\n\
@media(max-width:450px){#configurator #tm-source{padding:9px 10px;font-size:.75rem;line-height:1.4;gap:6px}#configurator #tm-source strong{font-size:.84rem}#configurator #tm-source .quiet{font-size:.75rem;max-width:85px}}\n\
#configurator .topline{margin:0 0 7px;gap:8px}\n\
#configurator #tm-preview{font-weight:600;min-height:42px;padding:8px 17px;font-size:.92rem}\n\
#configurator #tm-source{margin:0 0 5px;padding:7px 12px;border:0;background:#f0eae0;font-size:.78rem}\n\
#configurator #tm-source strong{display:inline;font-size:.86rem;margin-right:8px}\n\
#configurator .controls{margin-bottom:5px}\n\
#configurator .mode{padding:7px 0}\n\
#configurator .tm-angles{display:grid;grid-template-columns:1fr 1fr .8fr;gap:6px;margin-bottom:12px}\n\
#configurator .tm-angles button{min-height:40px;padding:6px 5px;font-size:.84rem}\n\
#configurator #draft .vk-photo{background:#e5ded2;max-height:34svh;min-height:105px;aspect-ratio:850/622}\n\
#configurator #draft .vk-draft-note{margin-top:8px;font-size:.87rem}\n\
@media(min-width:801px){#configurator:not(.expanded) #view:has(#tm-source:not([hidden])) #kitchen3{height:clamp(315px,min(43vw,100svh - 381px),720px)}}\n\
@media(max-width:800px){\n\
 #configurator #tm-source{padding:5px 8px;line-height:1.28;font-size:.73rem;gap:6px}\n\
 #configurator #tm-source strong{display:block;font-size:.79rem}\n\
 #configurator #tm-source .quiet{font-size:.72rem;max-width:83px}\n\
 #configurator #tm-preview{font-size:.83rem;padding:8px 10px;min-height:42px}\n\
 #configurator .mode{font-size:.86rem;padding:6px 0}\n\
 #configurator .topline{gap:5px}\n\
 #configurator .tm-angles button{font-size:.78rem}\n\
}\n\
@media(max-width:365px){#configurator #tm-preview{font-size:.75rem;padding-inline:8px}#configurator .unfold{padding:5px;font-size:.69rem}}\n\
@media(orientation:landscape) and (min-width:600px) and (max-height:560px){\n\
 #configurator.expanded .topline{position:static;display:flex;justify-content:space-between;margin-bottom:0}\n\
 #configurator.expanded #tm-preview,#configurator.expanded .unfold{font-size:.74rem;min-height:31px;padding:4px 10px}\n\
 #configurator.expanded .controls{margin-right:0}\n\
}\n\
</style>\n\
<section id=\"configurator\" class=\"tm-layout\" aria-label=\"Интерактивный конструктор кухни\">\n\
<section class=\"hero\" id=\"view\">\n\
<div class=\"topline\"><button type=\"button\" class=\"primary\" id=\"tm-preview\">Посмотреть проект</button><button class=\"unfold\" id=\"full\" aria-pressed=\"false\" title=\"Открыть весь конструктор\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><path d=\"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6\"/></svg><span>Во весь экран</span></button></div>\n\
<div id=\"tm-source\" hidden><div role=\"status\"><strong id=\"tm-model-name\">Кухня на Молодогвардейцев</strong><span id=\"tm-model-source\">3D по эскизу и фотографиям.</span> Размеры и цена примерные.</div><button type=\"button\" class=\"quiet\" id=\"tm-restore\">Вернуть исходный вид</button></div>\n\
<div class=\"controls\" aria-label=\"Вид проекта\"><button class=\"mode\" data-view=\"orbit\" aria-pressed=\"true\">3D</button><button class=\"mode\" data-view=\"plan\" aria-pressed=\"false\">План сверху</button><button class=\"mode\" data-view=\"front\" aria-pressed=\"false\">Фасад</button></div>\n\
<figure>\n\
<div id=\"glass\"><canvas id=\"kitchen3\" tabindex=\"0\" role=\"img\"></canvas><svg id=\"drawing\" viewBox=\"0 0 760 510\" aria-label=\"План кухни. Мойка и техника перемещаются по секциям\" role=\"group\" style=\"display:none\"></svg>\n\
<div id=\"camera\" class=\"float-bar\"><button id=\"near\" title=\"Приблизить\" aria-label=\"Приблизить\">+</button><button id=\"far\" aria-label=\"Отдалить\" title=\"Отдалить\">−</button><button id=\"cameraHome\" title=\"Сброс вида\" aria-label=\"Сброс вида\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" aria-hidden=\"true\"><path d=\"M4.6 9a8 8 0 1 1-.2 5m-.7-9 .3 5 5-.7\"/></svg></button></div>\n\
<div class=\"turns\" id=\"turns\"><button class=\"small\" id=\"lighting\" aria-pressed=\"true\"><svg aria-hidden=\"true\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" viewBox=\"0 0 24 24\"><path d=\"M9 17h6c0-5 4-5 4-10C18-1 6-1 5 7c0 5 4 5 4 10Zm0 3h6m-5 3h4\"/></svg>Свет</button><button id=\"decor\" aria-pressed=\"true\" class=\"small\">Декор</button><button id=\"doors\" class=\"small\">Открыть шкафы</button></div>\n\
</div>\n\
<figcaption class=\"figfoot\"><span id=\"layoutSummary\"></span><span id=\"finishSummary\"></span></figcaption>\n\
</figure>\n\
<div id=\"planTools\" hidden><div class=\"picker\"><label>Переместить<select id=\"which\" aria-label=\"Что переместить\"></select></label><label>На место<select id=\"where\" aria-label=\"Куда переместить\"></select></label></div><div id=\"moveStatus\" role=\"status\"></div></div>\n\
<p class=\"caption\" id=\"viewNote\"></p><p class=\"mobile-help caption\">Чтобы видеть кухню при выборе материалов, нажмите «Во весь экран».</p>\n\
<div class=\"priceRow\"><div><p class=\"hint\">Пример расчёта · только мебель</p><div class=\"amount\" data-amount></div></div><button class=\"primary\" id=\"toResult\">Состав проекта</button></div>\n\
</section>\n\
<section class=\"editor\" id=\"options\"><div class=\"line\"><h2>Параметры</h2><button class=\"quiet\" id=\"reset\">Сбросить</button></div>\n\
<p id=\"turnTip\">Удобнее повернуть телефон, но это необязательно.</p>\n\
<fieldset class=\"group areaBox\"><legend>Площадь помещения</legend>\n\
<div class=\"line align\"><div class=\"num\"><input id=\"area\" type=\"number\" step=\".1\" inputmode=\"decimal\" min=\"4\" max=\"60\" aria-label=\"Площадь кухни в квадратных метрах\" value=\"8\">м²</div><button id=\"fit\" class=\"secondary\">Подобрать планировку</button></div><p class=\"desc\" id=\"suggest\" aria-live=\"polite\"></p></fieldset>\n\
<fieldset class=\"group\"><legend>Планировка</legend>\n\
<div class=\"layoutGrid\" id=\"layouts\"></div><p class=\"desc\" id=\"islandNote\" role=\"status\"></p><div id=\"ranges\"></div>\n\
<div id=\"cornerRow\"><p>Угловой шкаф</p><div class=\"flex\"><button data-k=\"corner\" data-i=\"0\" class=\"option\">Диагональ 45°</button><button data-k=\"corner\" data-i=\"1\" class=\"option\">Прямой 90°</button></div></div>\n\
<button class=\"secondary\" id=\"dragMode\">Расставить технику на плане</button>\n\
<button class=\"quiet\" id=\"example\">Пример: угловая кухня с пеналом</button>\n\
</fieldset>\n\
<fieldset class=\"group\"><legend>Встроенная техника</legend><div id=\"devices\"></div><div id=\"coldControls\" hidden><p class=\"desc\">Откройте камеру здесь или нажмите на её дверцу в 3D.</p><div class=\"flex\" role=\"group\" aria-label=\"Дверцы холодильника\"><button type=\"button\" class=\"option\" id=\"coldTop\" aria-pressed=\"false\">Холодильник</button><button type=\"button\" class=\"option\" id=\"coldBottom\" aria-pressed=\"false\">Морозилка</button></div></div><label class=\"check\"><input type=\"checkbox\" id=\"tower\"><span>Пенал для СВЧ</span></label><p class=\"desc\" role=\"status\" id=\"warn\"></p><button class=\"secondary\" id=\"arrangeDevices\">Расставить технику</button><p class=\"desc\">В стоимости только подготовка шкафов под технику, сами приборы не включены.</p></fieldset>\n\
<fieldset class=\"group\"><legend>Фасады</legend><div class=\"finish\" id=\"finishes\"></div><p class=\"desc\" id=\"surface\"></p></fieldset>\n\
<fieldset class=\"group\"><legend>Столешница</legend><div class=\"finish\" id=\"tops\"></div><p class=\"desc\" id=\"topNote\"></p></fieldset>\n\
<fieldset class=\"group\"><legend>Фурнитура</legend><div class=\"flex\" id=\"hardware\"></div></fieldset>\n\
<p class=\"desc\">Образцы материалов и комплектации служат для подбора. Наличие уточните у мастера.</p>\n\
<section class=\"box\" id=\"result\"><p class=\"hint\">Предварительно за мебель</p><div class=\"amount\" data-amount aria-live=\"polite\"></div><p class=\"hint\">Деморасчёт, не прайс «Твоей Мебели». Итоговую цену определит мастер после замера и выбора материалов.</p>\n\
<details><summary>Из чего складывается сумма</summary><div id=\"detail\" class=\"breakdown\"></div></details>\n\
<details id=\"spec\"><summary>План с размерами</summary><textarea id=\"tm-plan-text\" readonly aria-label=\"Описание проекта\"></textarea></details>\n\
<div class=\"actions\"><button class=\"primary\" id=\"apply\">Посмотреть проект</button><a class=\"secondary\" href=\"#brief\" id=\"tm-to-brief\">Перейти к заявке</a><button class=\"quiet\" id=\"copy\">Скопировать проект</button><button class=\"quiet\" id=\"printPlan\">Печать плана или PDF</button></div><p id=\"status\" role=\"status\"></p><p class=\"desc\">Это пример, не точная модель конкретной кухни. Автоматической отправки нет.</p></section>\n\
</section>\n\
<dialog id=\"draft\"><div class=\"line\"><h2>Ваш проект</h2><button class=\"secondary\" id=\"closeDraft\">Закрыть</button></div><p>Это предпросмотр заявки. Отправка пока не подключена. Скопируйте описание, чтобы передать его мастеру самостоятельно.</p><textarea id=\"draftText\" readonly aria-label=\"Текст заявки\"></textarea><div class=\"actions\"><button id=\"draftCopy\" class=\"primary\">Скопировать</button><a href=\"tel:+79220431299\" class=\"secondary\">Позвонить</a></div><p id=\"feedback\" role=\"status\"></p></dialog>\n\
</section>\n\
<div class=\"mob\" id=\"sticky\" hidden><div><p class=\"hint\">Ориентир · демо</p><div class=\"amount\" data-amount></div></div><button type=\"button\" class=\"primary\" id=\"toMobileResult\">Мой проект</button></div>";
'use strict';
const $=q=>shadow.querySelector(q),$$=q=>[...shadow.querySelectorAll(q)],clamp=(n,a,b)=>n<a?a:n>b?b:n,round=n=>Math.round(n*10)/10;
function cameraPreset(detail=false){
 const q=hasModel()?models[s.room].cams:
   s.l===2?[[-.11,.43],[-.47,.81]]:
   s.l===3?[[-.18,.43],[.58,.68]]:
   s.l===1?[[-.40,.41],[-.78,.67]]:[[-.02,.21],[.44,.47]];
 return q[detail?1:0];
}
// Furniture grouped by the published projects. All widths, areas and camera positions are illustrative.
const models={
 '2402':{name:'Молодогвардейцев',sketch:true,cams:[[-.065,.083],[-.335,.546]],opts:{area:11,w:[330,190,170],l:2,f:5,t:4,
     d:[true,false,true,false,false,true],sink:'A-2',hob:'A-0',oven:'B-0',mw:'B-0',tower:true}},
 '2403':{name:'Щербакова',sketch:true,cams:[[-.14,.24],[.39,.64]],opts:{area:10,w:[310,155,205],l:2,f:4,t:3,
     d:[true,false,true,false,false,false],sink:'A-2',hob:'A-0',oven:'A-0'}},
 '2399':{name:'Профсоюзной',cams:[[-.72,.23],[-.37,.52]],opts:{area:12,w:[300,300,180],l:1,f:5,t:3,
     d:[true,false,true,true,false,true],fridge:'A-0',mw:'A-1',sink:'A-2',hob:'B-1',oven:'B-1'}},
 '2386':{name:'Никитина',cams:[[.29,.21],[-.42,.58]],opts:{area:21,w:[420,200,180],l:3,f:1,t:7,
     d:[true,false,true,true,true,true],fridge:'A-0',mw:'A-6',sink:'A-5',hob:'I-1',oven:'A-6',tower:true}},
 '2384':{name:'Посьета',cams:[[.55,.24],[.24,.51]],opts:{area:14,w:[420,195,180],l:1,f:5,t:7,
     d:[true,true,true,true,true,true],fridge:'A-5',mw:'A-2',sink:'C-0',dish:'C-1',hob:'A-1',oven:'A-2',tower:true}},
 '2382':{name:'Трафимовой',cams:[[.50,.24],[.23,.57]],opts:{area:23,w:[480,225,240],l:3,f:11,t:4,
     d:[true,false,true,false,false,true],mw:'C-0',sink:'A-1',hob:'A-4',oven:'C-0',tower:true}}
};
const hasModel=()=>!!s.room&&models[s.room]?.opts.l===s.l;
const isRoom=()=>s.room==='2402'&&s.l===2;
const isTraf=()=>s.room==='2382',leftOnly=()=>s.room==='2384';
const islandStart=()=>Math.round((s.w[0]-s.w[1])/2)+(isTraf()?24:0);
function loadKitchenProject(id){
  if(!Object.prototype.hasOwnProperty.call(models,String(id)))return false;
  const opts=models[String(id)].opts;
  s={...initial(),...opts,room:String(id),w:[...opts.w],d:[...opts.d],corner:1,decor:false};
  focusDevice='sink';activeMove=null;
  $('#area').value=s.area;
  if($('#draft').open)$('#draft').close();
  $('#options').scrollTop=0;
  ranges();update();scene.home();return true
}
window.loadKitchenProject=loadKitchenProject;
window.hasKitchenProject=id=>Object.prototype.hasOwnProperty.call(models,String(id));
window.addEventListener('kitchen:load-project',e=>loadKitchenProject(e.detail?.id??e.detail));
$('#tm-restore').onclick=()=>loadKitchenProject(s.room);
const layout=['Прямая','Угловая','П-образная','С островом'],
finishes=[['Орех','Шпон ореха · тёплое дерево','#8b593a',15500,1],['Графит','Матовый МДФ · глубокий графит','#464c4b',8500,0],['Дуб','Шпон дуба · натуральное дерево','#bd9465',13500,1],['Шалфей','Матовый МДФ · серо-зелёный','#737d6c',8500,0],['Кашемир','Эмаль · серо-бежевый','#c1b19b',11600,0],['Айвори','Матовый МДФ · молочный','#ded8cc',8500,0],['Морёный','Морёный дуб · тёмное дерево','#513e33',16700,1],['Глина','Терракотовая эмаль','#a65d43',11600,0],['Хвоя','Эмаль · глубокий зелёный','#34574f',11600,0],['Сталь','Холодный серый · сатин','#848d98',10500,0],['Ясень','Брашированный ясень','#c8ae8a',14000,1],['Чёрный','Суперматовый МДФ','#292a2b',9800,0]],
tops=[['Графит','#363836',6500,'HPL · графит',2],['Песок','#c7bca9',6500,'HPL · светлый песок',2],['Кварц','#9d9485',22200,'Кварцевый агломерат',2],['Мрамор','#dcdad4',12300,'HPL с рисунком мрамора',2],['Базальт','#272a2a',19800,'Компакт-плита · тёмный базальт',2],['Травертин','#b79c7e',21900,'Кварц под травертин',2],['Бетон','#777c7d',9200,'HPL под бетон',2],['Дуб','#ac815a',13600,'Влагостойкая плита под дерево',1]],
hardware=[['Стандарт',0],['С доводчиками',4600]],
devices=[['Духовой шкаф',3100],['Посудомойка',2600],['Варочная панель',1500],['Встроенный холодильник',13200],['Вытяжка',2200],['СВЧ-печь',2900]];
const initial=()=>({l:1,w:[300,200,180],f:0,t:0,h:1,d:[true,true,true,false,true,false],view:'orbit',area:8,proposed:true,sink:null,hob:null,dish:null,fridge:null,mw:null,oven:null,tower:false,special:false,corner:0,light:true,decor:true,open:new Set()});let s=initial(),project,scene=null;
const rub=n=>Math.round(n).toLocaleString('ru-RU')+' ₽',widths=()=>s.w.slice(0,isTraf()?3:[1,2,3,2][s.l]),dims=()=>s.l===3?s.w[0]+(isTraf()?' × '+s.w[2]:'')+' см · остров '+s.w[1]+' × 80 см':widths().join(' × ')+' см',rangeFor=i=>i===0?[isTraf()?420:[240,250,300,300][s.l],540]:s.l===3&&i===1?[120,Math.min(240,s.w[0]-(isTraf()?228:120))]:[150,360];
function recommend(m){
 let l=m<7?0:m<12?1:m<18?2:3;
 let wall=Math.max(rangeBase(l),Math.round(Math.sqrt(m*1.16)*100/10)*10),side=Math.round(m*10000/wall);
 let w=clamp(Math.floor(wall/10)*10,rangeBase(l),540), b=clamp(Math.floor((side-60)/10)*10,150,360);
 if(l===1)b=Math.min(b,240); if(l===3)b=clamp(Math.round(w*.45/10)*10,120,240);
 return {l,w:[w,b,l===2?b:180],wall,side}
}
function rangeBase(l){return [240,270,300,300][l]}
const names={sink:'Мойка',hob:'Варочная панель',oven:'Духовка',fridge:'Холодильник',dish:'Посудомойка',mw:'СВЧ-печь'};
const feature={hob:2,oven:0,fridge:3,dish:1,mw:5};
const enabled=k=>k==='sink'||s.d[feature[k]];
const slotName=(k,u)=>u?u.label:'Не установлено';
function fits(u,k){
 if(hasModel()&&u?.corner)return false;
 if(isTraf()&&u?.run?.r==='C'&&['sink','hob','dish'].includes(k))return false;
 if(isRoom()&&u){
  if(u.corner)return false;
  // The right side in this project is a tall storage wall, not a worktop.
  if((k==='sink'||k==='hob'||k==='dish')&&u.run.r==='B')return false;
  if((k==='fridge'||k==='mw')&&u.run.r!=='B')return false;
 }
 return !!u&&(u.corner?k==='sink':u.w>=44&&!(u.run.r==='I'&&(k==='fridge'||k==='mw')))
}
function arrange(){
 const cornerSize=hasModel()?60:90;const W=s.w[0],right=s.l===1&&!leftOnly()||s.l===2,left=s.l===2||leftOnly()||isTraf(),isl=s.l===3,back0=left?cornerSize:0,back1=right?W-cornerSize:W;
 const runs=[],units=[],corners=[],all=[];
 function run(r,label,from,to,orient,depth=60){
   let len=to-from,count=Math.max(1,Math.floor((len+12)/60)),size=len/count;
   let sizes=Array.from({length:count},(_,j)=>Math.round((j+1)*size)-Math.round(j*size));
   if(isRoom()){
     count=r==='A'?Math.max(3,Math.round(len/70)):Math.max(2,Math.round(len/65));
     if(r==='A'&&count===3)sizes=[Math.round(len*.38),Math.round(len*.31),len-Math.round(len*.38)-Math.round(len*.31)];
     else sizes=Array.from({length:count},(_,j)=>Math.round((j+1)*len/count)-Math.round(j*len/count));
     size=len/count;
   }
   if(s.special&&r==='A'&&s.l===1&&len===160){sizes=[20,60,20,60];count=4}
   const group={r,label,from,to,orient,depth,count,size};runs.push(group);
   let a=from;
   sizes.forEach((v,j)=>{
     let b=a+v,mid=(a+b)/2;
     let [x,y,z]=orient(mid,0,depth/2);
     let t={id:r+'-'+j,run:group,j,x,z,a,b,mid,w:v,depth,label:label+' · '+mid+' см',corner:false};
     units.push(t);all.push(t);a=b
   })
 }
 run('A','Основная',back0,back1,(x,y,z)=>[x,y,z]);
 if(right)run('B','Правая',cornerSize,s.w[1],(x,y,z)=>[W-z,y,x]);
 if(left)run('C','Левая',cornerSize,leftOnly()?s.w[1]:s.w[2],(x,y,z)=>[z,y,x]);
 if(isl){let start=islandStart();run('I','Остров',0,s.w[1],(x,y,z)=>[start+x,y,160+z],80)}
 const cornerName=s.corner?' · 90°':' · 45°';
 if(right)corners.push({id:'R',label:'Правый угол'+cornerName,x:W-cornerSize/2,z:cornerSize/2,w:cornerSize,corner:true});
 if(left)corners.push({id:'L',label:'Левый угол'+cornerName,x:cornerSize/2,z:cornerSize/2,w:cornerSize,corner:true});
 all.push(...corners);
 const slots=units.filter(u=>u.w>=44),back=slots.filter(u=>u.run.r==='A'),wall=slots.filter(u=>u.run.r!=='I');
 const chosen={},seq=['sink','fridge','hob','dish','oven','mw'].filter(enabled);
 if(s.prior&&seq.includes(s.prior))seq.unshift(...seq.splice(seq.indexOf(s.prior),1));
 const ok=(a,b)=>a==='oven'&&b==='hob'||a==='mw'&&(b==='oven'||!s.tower&&(b==='sink'||b==='dish'||b==='hob'&&!s.d[4]));
 function fill(i){
  if(i===seq.length)return true;
  let k=seq[i],pref=k==='sink'?(corners[0]||back[1]||back[0]):k==='hob'?(back[Math.max(0,back.length-2)]||back[0]):k==='fridge'?wall.at(-1):k==='oven'?chosen.hob:k==='mw'?wall[0]:null;
  const score=u=>(s[k]===u.id?-10000:isRoom()&&k==='oven'&&u.run.r==='B'&&u.j===0?-950:u===pref?-900:0)+(k==='dish'&&chosen.sink?Math.hypot(u.x-chosen.sink.x,u.z-chosen.sink.z):0)+(u.w<53?5:0);
  let options=all.filter(u=>fits(u,k)&&Object.entries(chosen).every(([q,p])=>u!==p||ok(k,q)||ok(q,k))).sort((a,b)=>score(a)-score(b));
  for(const u of options){chosen[k]=u;if(fill(i+1))return true;delete chosen[k]}
  return false
 }
 let note='';
 if(!fill(0)){
  s.tower=false;note='СВЧ переставлена в верхний шкаф: не хватает места для пенала.';
  if(!fill(0))throw Error('Размеры не подходят для выбранной техники')
 }
 for(const k in names){s[k]=chosen[k]?.id||null}
 const {sink,fridge,hob,dish,mw,oven}=chosen;
 let tower=s.tower?mw:null;
 let rack=s.special&&s.l===1&&s.w[0]===250?units[0]:null;
 let drawer=units.find(u=>!(isTraf()&&u.run.r==='C')&&!(s.room==='2386'&&u.id==='A-1')&&!(s.room==='2399'&&u.run.r==='B'&&u.j===u.run.count-1)&&u!==fridge&&u!==tower&&u!==sink&&u!==dish&&u!==oven&&u!==rack&&u.w>32);
 let lift=units.find(u=>u!==fridge&&u!==mw&&u!==rack&&u.run.r!=='I'&&u.w>32&&u!==hob)||units.find(u=>u!==fridge&&u!==mw&&u!==rack&&u.run.r!=='I'&&u.w>32);
 s.prior=null;
 return {W,D:isl?Math.max(240,isTraf()?s.w[2]:0):Math.max(60,...widths().slice(1)),right,left,isl,runs,units,corners,all,fridge,sink,hob,dish,mw,oven,tower,drawer,lift,rack,note}
}
function changeDevice(i,on){
 s.d[i]=on;
 if(i===2&&!on)s.d[4]=false;
 if(i===4&&on)s.d[2]=true;
 if(i===5&&!on)s.tower=false;
 s.open.clear();update()
}
function placeExample(){
 s.room=null;
 s.w=[250,210,180];s.l=1;s.proposed=false;s.special=true;s.tower=true;s.corner=1;
 Object.assign(s,{sink:'R',hob:'A-3',oven:'A-1',dish:'B-0',mw:'A-1',fridge:null,d:[true,true,true,false,true,true]});
 s.view='orbit';s.open.clear();ranges();update();if(scene)scene.home();
 if(!document.body.classList.contains('tm-bigStudio'))$('#view').scrollIntoView({block:'start'})
}

function calc(){
 let c=isTraf()?1:s.l===3?0:s.l,m=(widths().reduce((a,b)=>a+b,0)-60*c)/100;
 let lines=[['Корпуса и сборка модулей',m*33400],['Фасады',m*finishes[s.f][3]],['Столешница',m*tops[s.t][2]],['Фурнитура',m*hardware[s.h][1]],['Угловые секции',c*12200],['Остров · глубина 80 см',s.l===3?18000:0],['Встраивание техники',devices.reduce((t,a,i)=>t+(s.d[i]?a[1]:0),0)]];
 let total=lines.reduce((t,a)=>t+a[1],0),min=Math.floor(total*.9/1000)*1000,max=Math.ceil(total*1.1/1000)*1000;
 return {lines,price:min.toLocaleString('ru-RU')+' – '+rub(max),min,max,total:Math.round(total)}
}
function planData(){
 const P=project,c=calc();
 const coords=e=>e?{zone:e.label,x:round(e.x),z:round(e.z),width:e.w,angle:e.corner?(s.corner?90:45):0}:null;
 const items=[['Мойка',P.sink],['Варочная панель',s.d[2]&&P.hob],['Духовой шкаф',P.oven],['Посудомойка',P.dish],['Холодильник',P.fridge],['Вытяжка',s.d[4]&&P.hob],[P.tower?'СВЧ в пенале':'СВЧ в верхнем шкафу',P.mw]].filter(e=>e[1]).map(([name,item])=>({name,...coords(item)}));
 const sections=P.runs.map(r=>({name:r.label,start:r.from,end:r.to,widths:P.units.filter(q=>q.run===r).map(u=>u.w),depth:r.depth}));
 const island=P.isl?{width:s.w[1],depth:80,offsetX:islandStart(),walkway:100}:null;
 const lines=['Здравствуйте! Хочу обсудить кухню.',...(hasModel()?['За основу взят проект на '+models[s.room].name+'. Все размеры и материалы в эскизе примерные, это не рабочий чертёж.',...(isRoom()?['Справа — высокие пеналы под дерево. Над левой столешницей нет навесных шкафов.']:[])]:[]),'Планировка: '+layout[s.l].toLowerCase()+' · '+dims()+'.','Площадь помещения: '+s.area+' м²'+(s.proposed?' (размеры подобраны приблизительно)':'')+'.','Фасады: '+finishes[s.f][0]+' · '+finishes[s.f][1].split(' · ')[0]+'. Столешница: '+tops[s.t][3]+'. Фурнитура: '+hardware[s.h][0].toLowerCase()+'.',
 hasModel()?'В эскизе глубина нижних шкафов 60 см, высота столешницы 90 см, верхний ряд до 260 см.':'Глубина нижних шкафов 60 см. Высота столешницы 90 см. Верхний ряд до 222 см.',
 ...sections.map(t=>t.name+': от '+t.start+' до '+t.end+' см; ширина секций '+t.widths.join(' + ')+' см.'),
 ...(hasModel()?(P.corners.length?['Прямые стыки в углах.']:[]):P.corners.length?['Угол 90 × 90 см '+(s.corner?'с двумя створками под 90°':'с диагональным фасадом')+': '+P.corners.map(c=>c.id==='R'?'справа':'слева').join(', ')+'.']:[]),
 ...(island?['Остров '+island.width+' × 80 см. Слева '+island.offsetX+' см, проход от столешницы 100 см.']:[]),
 'Центры модулей от левого края основной стены: X вправо, Y в глубину кухни.',
 ...items.map(t=>t.name+': '+t.zone+' (X '+t.x+', Y '+t.z+' см).'),
 ...(P.rack?['Слева узкий стеллаж 20 см; вставка 20 см между пеналом и плитой.']:[]),
 ...(P.drawer?['Блок выдвижных ящиков: '+P.drawer.label+'.']:[]),
 'Ориентир за мебель: '+c.price+' — демо, не прайс. Без техники, монтажа и доставки.',
 'Предварительный эскиз. Нужен замер помещения и проверка коммуникаций, проёмов, фурнитуры и мест под технику.'];
 return {version:3,...(hasModel()?{projectId:s.room,reference:models[s.room].name,estimatedDimensions:true}:{}),corner:s.corner?'square':'diagonal',tower:!!P.tower,unit:'cm',areaM2:s.area,approximated:s.proposed,layout:layout[s.l],lengths:widths(),sections,items,island,finishes:[finishes[s.f][0],tops[s.t][3],hardware[s.h][0]],estimateDemo:{min:c.min,max:c.max,currency:'RUB'},brief:lines.join('\n')}
}
host.getProject=planData;
function getKitchenInfo(){
 const p=planData();
 return {area:s.area,reference:p.reference,projectId:p.projectId,layout:p.layout,size:dims(),facade:p.finishes[0],countertop:tops[s.t][0],hardware:p.finishes[2],
   extras:devices.filter((d,i)=>s.d[i]).map(d=>d[0]).concat(p.tower?['Пенал для СВЧ']:[]),
   estimate:calc().total,estimateMin:p.estimateDemo.min,estimateMax:p.estimateDemo.max,price:calc().price,brief:p.brief,project:p};
}
function notifyKitchen(){window.dispatchEvent(new CustomEvent('kitchen:change',{detail:getKitchenInfo()}))}
window.getKitchenInfo=getKitchenInfo;
const fitting=()=>{let rec=recommend(s.area);return 'Для '+s.area+' м²: '+layout[rec.l].toLowerCase()+'. Пример помещения '+rec.wall+' × '+rec.side+' см. Точные длины стен задайте ниже.'+(rec.wall<rangeBase(rec.l)?' Доступные модули начинаются от 240 см. Проверьте длину стены.':'')};
function init(){
 $('#layouts').innerHTML=layout.map((n,i)=>'<button data-k="l" data-i="'+i+'" class="layout option"><svg viewBox="0 0 46 28" fill="none" stroke="currentColor" stroke-width="5" aria-hidden="true"><path d="'+['M4 13H42','M4 5H39V26','M6 26V5H40V26','M4 5H42M11 21H35'][i]+'"/></svg>'+n+'</button>').join('');
 for(const [id,key,opts,ci,ti] of [['finishes','f',finishes,2,4],['tops','t',tops,1,4]]) $('#'+id).innerHTML=opts.map((a,i)=>'<button class="swatch option" data-k="'+key+'" data-i="'+i+'"><span class="sample mat'+a[ti]+'" style="background-color:'+a[ci]+'"></span>'+a[0]+'</button>').join('');
 $('#hardware').innerHTML=hardware.map((a,i)=>'<button class="option" data-k="h" data-i="'+i+'">'+a[0]+'</button>').join('');
 $('#devices').innerHTML=devices.map((a,i)=>'<label class="check"><input type="checkbox" data-appliance="'+i+'"><span>'+a[0]+'</span></label>').join('');
 $$('[data-k]').forEach(x=>x.onclick=()=>{let k=x.dataset.k;s[k]=+x.dataset.i;if(k==='l'){if(!hasModel())s.room=null;s.proposed=false;replan()}else update()});
 $$('[data-appliance]').forEach(x=>x.onchange=()=>{changeDevice(+x.dataset.appliance,x.checked)});
 $$('[data-view]').forEach(x=>x.onclick=()=>{s.view=x.dataset.view;update()});
 $('#reset').onclick=()=>{s=initial();$('#area').value=s.area;replan();$('#status').textContent='Вернули исходные параметры.'};
 $('#dragMode').onclick=()=>{s.view='plan';update();if(!document.body.classList.contains('tm-bigStudio'))$('#view').scrollIntoView({block:'start'});};
 function fit(){let n=parseFloat($('#area').value);if(!isFinite(n)||n<4||n>60){$('#suggest').textContent='Введите площадь от 4 до 60 м².';return}
  s.room=null;s.area=round(n);let q=recommend(s.area);s.l=q.l;s.w=q.w;s.proposed=true;replan(); }
 $('#area').oninput=()=>{let n=+$('#area').value;if(n>=4&&n<=60)fit()};
 $('#area').onchange=()=>{fit();$('#area').value=s.area};$('#area').onkeydown=e=>{if(e.key==='Enter')fit()};
 $('#fit').onclick=fit; 
 $('#lighting').onclick=()=>{s.light=!s.light;update()};$('#decor').onclick=()=>{s.decor=!s.decor;update()};
 for(const [button,prefix] of [['#coldTop','u'],['#coldBottom','l']])$(button).onclick=()=>{
  if(!project.fridge)return;
  const key=prefix+project.fridge.id;
  if(s.open.has(key))s.open.delete(key);else s.open.add(key);
  update()
 };
 $('#doors').onclick=()=>{if(s.open.size)s.open.clear();else s.open=new Set([...project.all.flatMap(u=>['l'+u.id,'u'+u.id]),...(hasModel()?scene.mesh().map(q=>q.id).filter(Boolean):[])]);update()};
 $('#toResult').onclick=$('#toMobileResult').onclick=()=>$('#result').scrollIntoView({block:'start'});
 $('#tm-to-brief').onclick=async e=>{
   e.preventDefault();
   const form=document.getElementById('brief');
   if (!form) {$('#apply').click();return}
   if(document.body.classList.contains('tm-bigStudio'))await toggleFS();
   notifyKitchen();
   window.dispatchEvent(new CustomEvent('kitchen:apply',{detail:getKitchenInfo()}));
   form.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 };
 if('IntersectionObserver' in window)new IntersectionObserver(items=>{$('#sticky').hidden=items[0].isIntersecting},{threshold:.03}).observe($('#result'));
 const showBar=()=>{const r=host.getBoundingClientRect(),h=innerHeight;host.toggleAttribute('data-away',r.top>h*.55||r.bottom<h*.45)};
 showBar();window.addEventListener('resize',showBar,{passive:true});window.addEventListener('scroll',showBar,{passive:true});
 $('#full').onclick=toggleFS;
 $('#example').onclick=placeExample;
 $('#tower').onchange=e=>{s.tower=e.target.checked;if(s.tower)s.d[5]=true;s.open.clear();update()};
 $('#arrangeDevices').onclick=$('#dragMode').onclick;
 $('#closeDraft').onclick=()=>$('#draft').close();
 $('#draftCopy').onclick=()=>copyBrief('#draftText','#feedback');$('#copy').onclick=()=>copyBrief('#tm-plan-text','#status');
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#draft').open&&document.body.classList.contains('tm-bigStudio'))toggleFS()});
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('tm-bigStudio'))setFull(false)});
 ranges();update()
}
function setFull(f){host.setAttribute('data-fullscreen',String(f));host.toggleAttribute('data-wide',f);document.documentElement.classList.toggle('tm-bigStudio',f);document.body.classList.toggle('tm-bigStudio',f);$('#configurator').classList.toggle('expanded',f);$('#full').setAttribute('aria-pressed',String(f));$('#full span').textContent=f?'Свернуть':'Во весь экран';$('#full').title=f?'Свернуть':'Открыть весь конструктор';if(scene)scene.request()}
async function toggleFS(){
 let enter=!document.body.classList.contains('tm-bigStudio');setFull(enter);
 try{if(enter&&document.fullscreenEnabled&&$('#configurator').requestFullscreen)await $('#configurator').requestFullscreen();else if(!enter&&document.fullscreenElement)await document.exitFullscreen()}catch{} 
}
async function copyBrief(id,status){
 const el=$(id);let ok=false;try{await navigator.clipboard.writeText(el.value);ok=true}catch{let d=$('#spec'),was=d.open;if(id==='#tm-plan-text')d.open=true;el.focus();el.select();el.setSelectionRange(0,el.value.length);try{ok=document.execCommand('copy')}catch{}if(ok)d.open=was}
 $(status).textContent=ok?'Проект скопирован. Вставьте его в переписку с мастером.':'Выделите описание и нажмите «Скопировать».'
}
function replan(){for(const k in names)s[k]=null;s.open.clear();s.special=false;for(let i=0;i<widths().length;i++)s.w[i]=clamp(s.w[i],...rangeFor(i));ranges();update();if(scene)scene.home()}
function ranges(){ $('#ranges').innerHTML=widths().map((w,i)=>{const [mn,mx]=rangeFor(i),name=s.l===3&&i===1?'Длина острова':leftOnly()&&i===1?'Левая стена':['Основная стена','Правая стена','Левая стена'][i];return '<div class="rangeTitle"><label for="n'+i+'">'+name+'</label><div class="num"><input id="n'+i+'" type="number" inputmode="numeric" min="'+mn+'" max="'+mx+'" step="1" value="'+w+'">см</div></div><input id="r'+i+'" class="slider" type="range" min="'+mn+'" max="'+mx+'" value="'+w+'" aria-label="'+name+', см">'}).join('');
 widths().forEach((w,i)=>{const n=$('#n'+i),r=$('#r'+i);
  function put(v){let [mn,mx]=rangeFor(i);s.w[i]=clamp(Math.round(v),mn,mx);r.value=s.w[i];s.proposed=false;s.open.clear();
    if(s.l===3&&!i){let cap=rangeFor(1)[1];s.w[1]=Math.min(cap,s.w[1]);$('#n1').max=$('#r1').max=cap;$('#n1').value=$('#r1').value=s.w[1]}update()}
  r.oninput=()=>{put(+r.value);n.value=s.w[i]};
  n.oninput=()=>{let [mn,mx]=rangeFor(i);if(+n.value>=mn&&+n.value<=mx)put(+n.value)};n.onchange=()=>{put(n.value?+n.value:s.w[i]);n.value=s.w[i]};n.onkeydown=e=>{if(e.key==='Enter')n.blur()}})
}
function update(){
 project=arrange(); const P=project;
 $('#tm-source').hidden=!hasModel();
 if(hasModel()){
   $('#tm-model-name').textContent='Кухня на '+models[s.room].name;
   $('#tm-model-source').textContent=models[s.room].sketch?'3D по эскизу и фотографиям.':'3D по фотографиям.';
 }
 $('#cornerRow').hidden=hasModel()||!P.corners.length;$('#tower').checked=!!P.tower;$('#warn').textContent=P.note;
 $('#arrangeDevices').textContent=s.view==='plan'?'Техника на плане':'Расставить технику';
 $$('[data-k]').forEach(x=>x.setAttribute('aria-pressed',String(s[x.dataset.k]===+x.dataset.i)));$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(s.view===x.dataset.view)));$$('[data-appliance]').forEach(x=>x.checked=s.d[+x.dataset.appliance]);
 const c=calc();$('#layoutSummary').textContent=layout[s.l]+' · '+dims();$('#finishSummary').textContent=finishes[s.f][0]+' / '+tops[s.t][0];$('#surface').textContent=finishes[s.f][1];$('#topNote').textContent=tops[s.t][3];$('#status').textContent='';$$('[data-amount]').forEach(x=>x.textContent=c.price);
 $('#detail').innerHTML=c.lines.filter(a=>a[1]).map(a=>'<div class="line"><span>'+a[0]+'</span><span>'+rub(a[1])+'</span></div>').join('')+'<p class="desc">Базовый расчёт: '+rub(c.total)+'. Диапазон: ±10% с округлением наружу до тысячи. Углы не считаются дважды.</p>';
 $('#tm-plan-text').value=planData().brief;$('#suggest').textContent=hasModel()?'Размеры заданы для примера. Уточните длины стен ниже. Подбор по площади создаст новый вариант.':fitting();
 if(isRoom()){$('#surface').textContent+=' · справа пеналы под дуб';$('#layoutSummary').textContent='Эскиз · ≈ '+dims();$('#topNote').textContent+=' · рисунок камня для примера'}
 $('#islandNote').textContent=s.l===3?(s.area<16||s.w[0]-s.w[1]<180?'Места может не хватить. Для острова важны проходы и точные размеры комнаты.':'Проход от гарнитура до острова — 100 см. Проверьте остальные проходы на замере.'):'';
 $('#coldControls').hidden=!P.fridge||s.view==='plan';
 if(P.fridge){
  $('#coldTop').setAttribute('aria-pressed',String(s.open.has('u'+P.fridge.id)));
  $('#coldBottom').setAttribute('aria-pressed',String(s.open.has('l'+P.fridge.id)));
 }
 $('#lighting').setAttribute('aria-pressed',String(s.light));$('#decor').setAttribute('aria-pressed',String(s.decor));$('#doors').textContent=s.open.size?'Закрыть дверцы':'Открыть шкафы';
 let plan=s.view==='plan';$('#drawing').hidden= !plan;$('#drawing').style.display=plan?'block':'none';$('#kitchen3').hidden=plan;$('#camera').hidden=plan;$('#turns').hidden=plan;$('#planTools').hidden=!plan;
 $('#viewNote').textContent=plan?'Перетащите значок или выберите технику и место в списках. Вытяжка следует за плитой.':s.view==='front'?'Фасад основной стены. Для боковых секций переключитесь на 3D.':'Крутите мышью или пальцем. Колесо и щипок меняют масштаб. Нажмите на дверцу, чтобы открыть.';
 if(plan){drawPlan();}
 if(scene)scene.update();notifyKitchen();
}


;
let activeMove=null,ps=null,focusDevice='sink';
function move(k,id){
 let u=project.all.find(q=>q.id===id);if(!fits(u,k)){ $('#moveStatus').textContent='Выберите секцию подходящей ширины.';return }
 let previously={...s},from=project[k],other=Object.keys(names).filter(t=>project[t]===u&&t!==k);
 if(!enabled(k))s.d[feature[k]]=true;
 for(let t of other){
  if(t==='mw'&&k==='oven'||t==='oven'&&k==='mw'||t==='hob'&&k==='oven'||t==='oven'&&k==='hob'||!s.tower&&(t==='mw'&&k!=='hob'&&k!=='fridge'||k==='mw'&&t!=='hob'&&t!=='fridge'))continue;
  if(fits(from,t))s[t]=from.id;
 }
 s[k]=u.id;s.prior=k;s.open.clear();focusDevice=k;update();
 let also=Object.keys(names).filter(a=>a!==k&&s[a]!==previously[a]&&previously[a]);
 $('#moveStatus').textContent=project[k]?.id!==id?'Здесь не хватает места. Измените длину или состав техники.':names[k]+': '+u.label+(also.length?' · Переставлено: '+also.map(k=>names[k]).join(', '):'')
}
function drawPlan(){
 $('#drawing').innerHTML=planSVG(true);$('#moveStatus').textContent=project.note||'';
 $('#which').innerHTML=Object.entries(names).map(([k,n])=>'<option value="'+k+'" '+(k===focusDevice?'selected':'')+'>'+n+(enabled(k)?'':' · добавить')+'</option>').join('');
 const k=focusDevice;
 $('#where').innerHTML=(!enabled(k)?'<option value="" selected>Выберите место</option>':'')+project.all.filter(u=>fits(u,k)).map(u=>'<option value="'+u.id+'" '+(u===project[k]?'selected':'')+'>'+u.label+'</option>').join('');
}
function planSVG(interactive){
 let P=project,W=P.W,D=P.D,f=Math.min(604/W,364/D),X=(760-W*f)*.5,Y=(510-D*f)*.5,top=tops[s.t][1],col=finishes[s.f][2];
 if(interactive)ps={X,Y,f};
 const point=(x,z)=>[X+x*f,Y+z*f],rect=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>',line=(x,y,u,v,c='#a7a69d',t=1.5)=>'<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+t+'"/>',txt=(x,y,t,fs=22)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+fs+'" fill="#eee7da">'+t+'</text>';
 let a=rect(0,0,760,510,0,'#202421'),marks='';
 for(let i=12;i<760;i+=25)a+=line(i,0,i,510,'#ffffff07',1);
 for(let i=12;i<510;i+=25)a+=line(0,i,760,i,'#ffffff07',1);
 a+=line(X,Y-25,X+W*f,Y-25)+line(X,Y-34,X,Y-15)+line(X+W*f,Y-34,X+W*f,Y-15)+txt(380,Y-35,W+' см');
 if(P.right)a+=txt(X+W*f+37,Y+s.w[1]*f/2,s.w[1])+line(X+W*f+10,Y,X+W*f+10,Y+s.w[1]*f);
 if(P.left){const length=leftOnly()?s.w[1]:s.w[2];a+=txt(X-37,Y+length*f/2,length)+line(X-10,Y,X-10,Y+length*f)}
 if(P.isl)a+=txt(380,Y+D*f+34,s.w[1]+' × 80 см · проход 100 см');
 for(let o of P.all){
   let [x,y]=point(o.x,o.z),pts;
   if(o.corner){
    let mir=o.id==='R'?1:-1;
    pts=(hasModel()?[[0,0],[60,0],[60,60],[0,60]]:[[0,0],[90,0],[90,60],...(s.corner?[[60,60]]:[]),[60,90],[0,90]]).map(([u,v])=>point(mir===1?W-u:u,v).join(',')).join(' ');
   }else{
    let r=o.run,z=r.depth;
    pts=[[o.a,0],[o.b,0],[o.b,z],[o.a,z]].map(([a,b])=>{let [u,_,v]=r.orient(a,0,b);return point(u,v).join(',')}).join(' ')
   }
   a+='<polygon '+(interactive?'id="slot-'+o.id+'" data-slot3="'+o.id+'" ':'')+'points="'+pts+'" fill="'+(isRoom()&&(o.id==='R'||o.run?.r==='B')||isTraf()&&(o.id==='L'||o.run?.r==='C')?'#ae805e':o===P.fridge||o===P.tower||o===P.rack?col:top)+'" stroke="#181819" stroke-width="2.5"/>';
   let kinds=Object.keys(names).filter(t=>P[t]===o);
   if(!kinds.length&&interactive&&fits(o,focusDevice))marks+='<g pointer-events="none">'+rect(x-10,y-1,20,2,1,'#eee7da99')+rect(x-1,y-10,2,20,1,'#eee7da99')+'</g>';
   for(let [i,k] of kinds.entries()){
    let h=kinds.length>1?25:44,off=kinds.length>1?i*27-13.5:0,scale=Math.min(f,2.25),label={fridge:'ХЛ',mw:'СВЧ',dish:'ПМ',oven:'ДШ',sink:'Мойка',hob:'Плита'}[k],focus=interactive&&k===focusDevice;
    let mark='<g transform="translate('+x+' '+(y+off*scale)+') scale('+scale+')"><g '+(interactive?'data-move="'+k+'" class="dragThing" tabindex="0" role="button" aria-label="'+names[k]+'. '+o.label+'" ':'')+'><title>'+names[k]+' · '+o.label+'</title>';
    mark+='<rect x="-24.5" y="'+(-h/2)+'" width="49" height="'+h+'" rx="4" fill="'+(focus?'#855b32':'#1a2420')+'" stroke="'+(focus?'#ffdaa0':'#b8b2a1')+'" stroke-width="'+(focus?2:1)+'"/>';
    if(kinds.length===1&&k==='sink') mark+=rect(-20,-17,40,34,4,'#aaa99e')+rect(-18,-15,36,30,3,'#454e4b')+rect(-2,-20,4,14,1,'#e1dbcb')+rect(-3,6,6,6,3,'#a4a8a0');
    else if(kinds.length===1&&k==='hob'){for(let j=0;j<4;j++)mark+='<circle cx="'+(j%2?10:-10)+'" cy="'+(j<2?-10:10)+'" r="7" fill="none" stroke="#e0c49c" stroke-width="1.5"/>'}
    else mark+=txt(0,5,label,label.length>3?12:15);
    marks+=mark+'</g></g>'
   }
 }
 a+=marks;
 let row=P.isl?Y+D*f+58:484;
 a+=txt(380,row,'ДШ — духовка  ·  ПМ — посудомойка  ·  ХЛ — холодильник',20);
 return a
}
function mapPt(e){let D=$('#drawing'), m=D.getScreenCTM();if(!m)return null;return new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse())}
function closest(e,k){
 let pt=mapPt(e);if(!pt)return null;let x=(pt.x-ps.X)/ps.f,z=(pt.y-ps.Y)/ps.f;
 return project.all.filter(t=>fits(t,k)).map(u=>[Math.hypot(x-u.x,z-u.z),u]).sort((a,b)=>a[0]-b[0]).find(([d,u])=>d<Math.max(46,u.w*.72))?.[1]
}
function planEvents(){
 $('#which').onchange=e=>{focusDevice=e.target.value;drawPlan();$('#moveStatus').textContent='Коснитесь нужного места на плане или выберите его в списке.'};
 $('#where').onchange=e=>{if(e.target.value)move(focusDevice,e.target.value)};
 const el=$('#drawing');el.addEventListener('pointerdown',e=>{
   if(activeMove)return;
   let t=e.target.closest('[data-move]'),p=e.target.closest('[data-slot3]');
   if(!t&&!p)return;e.preventDefault();let k=t?.dataset.move||focusDevice;
   activeMove={k,id:e.pointerId,t,slot:p?.dataset.slot3,pt:mapPt(e),x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId)
 });
 el.addEventListener('pointermove',e=>{
   if(!activeMove||activeMove.id!==e.pointerId)return;let a=activeMove,p=mapPt(e);if(!p||!a.t||Math.hypot(e.clientX-a.x,e.clientY-a.y)<4&&!a.dragging)return;
   if(!a.dragging){a.dragging=true;a.t.classList.add('carried');el.appendChild(a.t.parentNode)}
   let u=closest(e,a.k);$$('.hoverSlot').forEach(t=>t.classList.remove('hoverSlot'));if(u)$('#slot-'+u.id).classList.add('hoverSlot');
   a.t.parentNode.setAttribute('transform','translate('+p.x+' '+p.y+') scale('+Math.min(ps.f,2.25)+')');$('#moveStatus').textContent=u?names[a.k]+' · '+u.label:'Перетащите на подходящую секцию.'
 });
 el.addEventListener('pointerup',e=>{
   if(!activeMove||activeMove.id!==e.pointerId)return;let a=activeMove;activeMove=null;
   if(a.dragging){let u=closest(e,a.k);if(u)move(a.k,u.id);else drawPlan()}
   else if(a.t){focusDevice=a.k;drawPlan();$('#moveStatus').textContent=names[a.k]+' · Выберите новое место в списке или коснитесь свободной секции.'}
   else if(a.slot)move(a.k,a.slot)
 });
 const cancel=()=>{if(activeMove){activeMove=null;drawPlan()}};
 el.addEventListener('pointercancel',cancel);el.addEventListener('lostpointercapture',cancel);
 el.addEventListener('keydown',e=>{let k=e.target.dataset.move;if(!k||!['Enter',' '].includes(e.key))return;e.preventDefault();focusDevice=k;drawPlan();$('#where').focus()})
}


;
(()=>{
let cv=$('#kitchen3'), W=300,D=60,quads=[],footprints=[],noise=null,anim=new Map(),zb=null,bitmap=null,colors=null;
function makeNoise(){
 let wood=new Int16Array(512*512), stone=new Int16Array(512*512);
 let seed=43354;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296-.5);
 for(let y=0;y<512;y++){let wave=Math.sin(y*Math.PI/256); for(let x=0;x<512;x++){
 let k=y*512+x, f=(x+wave*(2.5*Math.sin(x*.11)+1.2)+Math.cos(y*.02454369)*Math.sin(x*.15)*1.25)*Math.PI/256;
 wood[k]=Math.sin(f*13)*4+Math.sin(f*32)*4+Math.sin(f*72)*5+Math.sin(f*197)*3+Math.sin(f*3)*6+rnd()*11;
 const v=x*.0306796-y*.0613592+Math.sin(x*.02454369)*1.5+Math.cos(y*.03681554)*.6+.1*Math.sin(x*.2+y*.07);
 stone[k]=rnd()*13+Math.sin(v*.41)*3+Math.sin(v*1.5)*2+Math.max(0,1-Math.abs(Math.cos(v)) * 14)*23;
 }}
 return [null,wood,stone];
}
function build(){
 const P=project;W=P.W;D=P.D;quads=[];footprints=[];
 const color=finishes[s.f][2], top=tops[s.t][1], grain=finishes[s.f][4], ttex=tops[s.t][4], edge='#211f1a', metal='#b7b1a2',glass='#171c1e';
 let map=(x,y,z)=>[x,y,z],id='',decorDone=false,part=null;
 function partSeed(key){
  let h=121;for(let i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))&511;
  return h
 }
 function quad(a,b,c,d,hex,m,mat=0) {
  let n=parseInt(hex.slice(1),16),A=map(...a),B=map(...b),C=map(...c),E=map(...d);
  let u=Math.hypot(...a.map((e,i)=>e-b[i])),v=Math.hypot(...b.map((e,i)=>e-c[i]));
  quads.push({p:[A,B,C,E],r:((n>>16)&255)*m,g:((n>>8)&255)*m,b:(n&255)*m,tex:mat,w:u*4,h:v*4,off:part===null?Math.abs(Math.floor(A[0]*2+A[2]*7))%510:(part+Math.floor(a[0]*2+a[1]*7))&511,id,moving:part!==null});
 }
 function box(x,y,z,w,h,d,c,mat=0,light=1){
  const X=x+w,Y=y+h,Z=z+d;
  quad([x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z],c,light,mat);
  quad([X,y,z],[x,y,z],[x,Y,z],[X,Y,z],c,light*.55,mat);
  quad([X,y,Z],[X,y,z],[X,Y,z],[X,Y,Z],c,light*.67,mat);
  quad([x,y,z],[x,y,Z],[x,Y,Z],[x,Y,z],c,light*.81,mat);
  quad([x,Y,Z],[X,Y,Z],[X,Y,z],[x,Y,z],c,light*1.25,mat);
  quad([x,y,z],[X,y,z],[X,y,Z],[x,y,Z],c,light*.48,mat);
 }
 function loop(cx,y,cz,rx,rz,rim,c){
  for(let j=0;j<28;j++){let pt=(k,r)=>[cx+(rx-r)*Math.cos(k*Math.PI/14),y,cz+(rz-r)*Math.sin(k*Math.PI/14)];quad(pt(j,0),pt(j+1,0),pt(j+1,rim),pt(j,rim),c,1);}
 }
 function wash(mid,z,b){
  const ww=Math.min(b*.8,49);
  box(mid-ww/2,90.01,z-18,ww,.63,36,metal);box(mid-ww/2+1.25,90.66,z-16.5,ww-2.5,.1,33,'#202826');box(mid-ww/2+2,90.8,z-15,ww-4,.1,30,'#444a46');
  loop(mid,91,z+3,2.7,2.7,2.5,metal);
  box(mid-1.3,90,z-22,2.6,32,2.6,metal);box(mid-1.3,120,z-22,2.6,2.1,21,metal);box(mid-1.3,115,z-3,2.6,5.6,2.2,metal);box(mid+2.6,91,z-21,1.8,10,1.8,metal);
 }
 function panel(x,b,y,h,depth,c,grain,id0,style='normal',flip=false){
   let orig=map,k=anim.get(id0)??(s.open.has(id0)?1:0),angle=(style==='dish'?1.42:style==='corner'?1.02:(style==='fridge'||style==='freezer')?1.51:1.26)*k,co=Math.cos(angle),si=Math.sin(angle);
   const p=flip?x+b:x;id=id0;part=partSeed(id0);
   if(angle>.001)map=style==='dish'?((a,r,z)=>orig(a,y+(r-y)*co-(z-depth)*si,depth+(r-y)*si+(z-depth)*co)):((a,r,z)=>orig(p+(a-p)*co-(z-depth)*si*(flip?-1:1),r,depth+(a-p)*si*(flip?-1:1)+(z-depth)*co));
   box(x+.35,y,depth,b-.7,h,1.55,c,grain,1);
   box(x+.52,y+h-.3,depth+1.58,b-1.04,.26,.09,'#cfbda5',0,.85);
   if(style==='dish'){box(x+1.1,y+h-8,depth+1.6,b-2.2,7,.6,'#333a37');box(x+6,y+h-5,depth+2.36,b-12,1,1.5,metal);box(x+b-4,y+h-4.5,depth+2.35,.8,.8,.3,'#ecba64')}
   if(style==='freezer'){
    box(x+4,y+12,depth+1.65,1.3,39,1.5,'#272c29');
    box(x+4,y+12,depth+3.16,1.3,39,.2,metal)
   }
   if(style==='fridge'){box(x+4,y+h*.4,depth+1.65,1.3,60,1.5,'#272c29');box(x+4,y+h*.4,depth+3.16,1.3,60,.2,metal);box(x+b/2-5,145,depth+1.65,10,19,.6,'#293133');box(x+b/2-2,159,depth+2.35,4,.85,.2,'#b3deda');for(let j=0;j<3;j++){box(x+6,91+j*38,depth-11,b-12,3,11,'#dae5e6');box(x+6,91+j*38,depth-11,b-12,9,1.3,'#b1c6cc')}}
   if(style==='normal'||style==='corner')box(x+2,y+(y>130?2:h-2.6),depth+1.61,b-4,.72,.47,'#272522');
   map=orig;id='';part=null;
 }
 function carcass(x,b,y,h,z,depth,kind,id0){
  let inside=(kind==='fridge'||kind==='freezer')?'#d7d9d3':kind==='dish'?'#858b85':'#aa8c6b';
  id=id0;box(x+.15,y,z,b-.3,h,1.12,inside,0,.53);
  box(x+.1,y,z,1.5,h,depth, color,grain,.9);box(x+b-1.6,y,z,1.5,h,depth,color,grain,.89);
  box(x,y,z,b,1.35,depth,inside,0,.65);box(x,y+h-1.25,z,b,1.25,depth,color,grain,1.02);
  let levels=kind==='dish'?[.18,.56]:kind==='normal'?[.5]:[];
  for(let t of levels){box(x+1,y+h*t,z,b-2,1.3,depth-2,inside,0,.86);if(kind==='dish'){for(let i=0;i<8;i++)box(x+6+i*(b-12)/8,y+h*t,z+6,.6,8,depth-10,metal);box(x+3,y+h*t+7,z+depth-4,b-6,1,.5,metal)}}
  if(kind==='fridge')box(x+4,y+h-3,z+depth-8,b-8,1,5,'#e1f4ff');
  id='';
 }
 function wall(x,b){
  box(x,90,.18,b,58,1.34,top,ttex,.82);
  quads[quads.length-6].led=s.light;
  box(x,147.2,29.8,b,.8,3.8,s.light?'#ffe6b4':'#696458',0,s.light?1.12:.9)
 }
 function objects(x,b){
   decorDone=true;
   box(x+3,90.1,5,16,24,1.5,'#ac8155',1);box(x+8,112,5,5,7,1.6,'#a78059',1);
   for(let j=0;j<2;j++){let h=[15,21][j],a=x+4+j*7;box(a,90,13+j*3,5,h,5,['#55624a','#8e6e44'][j]);box(a+1.25,90+h,13+j*3,2.5,5,2.5,'#373a2e')}
   let mid=x+b-12;box(mid-5,90,19,10,12,10,'#b59276');
   for(let j=0;j<9;j++){let dx=Math.sin(j*3.13+j*.65)*8,dz=Math.cos(j*.85)*7;
     let t=[mid,99,23],u=[mid+dx,118+Math.cos(j*2.31)*8,23+dz];
     quad(t,u,[u[0]+.5,u[1],u[2]],[mid+.5,99,23],'#74845a',1);
     let p=[mid+dx*.6,u[1]-7,23+dz*.6];quad(p,[u[0]-3,u[1]-5,u[2]],u,[u[0]+3,u[1]-3,u[2]+2],['#728b60','#8c9a69','#6a7a4b'][j%3],1)
   }
 }
 function biFold(x,b,y,h,depth,key){
  const k=anim.get(key)??Number(s.open.has(key)),pivot=y+h,orig=map,theta=k*1.53,co=Math.cos(theta),si=Math.sin(theta),half=h*.5;
  id=key;
  for(let i=0;i<2;i++){
   part=partSeed(key)+i*173;
   const sy=pivot-i*half*co,sz=depth+i*half*si,sign=i?-1:1;
   map=(a,r,t)=>orig(a,sy+r*co+t*si*sign,sz-r*si*sign+t*co);
   box(x+.4,-half+.32,0,b-.8,half-.55,1.42,color,grain);
   if(i)box(x+1.6,-half+2.62,1.47,b-3.2,.9,.52,'#252621');
   else box(x+1,-half+.33,1.46,b-2,.35,.15,'#bbb09b');
  }
  map=orig;
  if(k>.03)for(let a of [x+2,x+b-3]){const p=depth+half*si;
   quad([a,pivot-38,11],[a+1,pivot-36,10],[a+1,pivot-half*co,p-1],[a,pivot-half*co-1,p-1],metal,.94)}
  id='';part=null
 }
 function drawer(x,b,y,h,d,key,index=0){
  let k=anim.get(key)??Number(s.open.has(key)),z=d-1.6+k*(d*.67);
  id=key;part=partSeed(key);
  if(k>.01){
   box(x+2,y+2,z-d+9,b-4,1.5,d-9,'#a9967b',1);
   box(x+2,y+3,z-d+9,b-4,h*.58,1.3,'#776454',1);
   for(let a of [x+2,x+b-3.3]){box(a,y+2,z-d+9,1.3,h*.61,d-9,'#a39b8b');box(a,y+2,z-d+9,1.35,1.6,d-9,metal)}
   if(index===2)for(let n=1;n<5;n++)box(x+(b-10)*n/5+4,y+3.4,z-d+10,.85,6,d-12,'#8a7362',1)
  }
  box(x+.35,y,z,b-.7,h,1.5,color,grain);box(x+1.75,y+h-2.8,z+1.61,b-3.5,.9,.54,'#262824');
  box(x+1.7,y+h-.3,z+1.52,b-3.4,.28,.13,'#c7b598',0,.75);id='';part=null
 }
 function plumbing(mid,depth){
   box(mid-19,71,depth-43,38,15,28,'#767f7c');
   box(mid-2,49,depth-34,4,22,4,'#adb8b5');
   box(mid-2,46,depth-34,15,5,4,'#d4d7cf');box(mid+9,48,depth-34,4,12,4,'#c6c9c4');
   box(mid+9,56,2,4,4,depth-32,'#bcc2bb');
   for(let j=0;j<2;j++){box(mid-11+j*5,25,11,1.5,60,1.7,metal);box(mid-12+j*5,40,11,3.5,3.5,3,j?'#8f5346':'#527493')}
 }
 function cold(x,b,low,up){
  id=low;
  box(x+2,12,2,b-4,59,.5,'#c5d5dd');
  for(let j=0;j<3;j++){
   let y=13+j*18;
   box(x+3,y,10,b-6,16.9,45,'#adbdc5');
   box(x+4,y+11,55,b-8,3,1.2,'#829399');box(x+4,y+15,55,b-8,1,1.2,'#edf5ff')
  }
  id=up;
  box(x+2,74.4,2,b-4,144.6,.5,'#c5d5dd');box(x+4,205,5,b-8,3,33,'#f1ffff');
  for(let y of [75,103,133,164,193]){
   box(x+2,y,3,b-4,.75,49,'#c2d6d7');box(x+2,y,52,b-4,1.5,1.4,'#ebf3f5')
  }
  if(s.decor){
   for(let j=0;j<4;j++){let t=x+5+j*7;box(t,134,25,5,17,5,j%2?'#7b9955':'#e0c591');box(t+1,151,26,3,4,3,'#384449');box(t,140,30,5,7,.3,'#efe5cf')}
   for(let j=0;j<2;j++)box(x+4+j*16,104,30,14,9,15,'#e1e6e5')
  }
  for(let j=0;j<6;j++)box(x+b/2-7,175+j*1.7,2.55,14,.55,.3,'#52656b');
  id=''
 }
 function microwave(x,b,y,z){
  box(x+.32,y,z,b-.64,36.8,2.5,'#101618');
  box(x+3,y+4,z+2.58,b-15,28,.32,'#282e2e');
  box(x+5,y+6,z+3,b-19,23,.4,'#192122');
  box(x+b-10,y+5,z+2.9,1.15,27,2.2,metal);
  box(x+b-7,y+24,z+2.76,4,2.1,.52,'#abcbb0');
  for(let i=0;i<3;i++)box(x+b-6.8,y+9+i*3,z+2.72,3.5,.6,.35,'#9b9e91')
 }
 function oven(x,b,y,z){
   box(x+.65,y,z,b-1.3,60,1.65,glass);
   box(x+4,y+4,z+1.7,b-8,41,.45,'#0e1114');box(x+6,y+7,z+2.22,b-12,32,.16,'#222626');
   for(let j=0;j<3;j++)box(x+7,y+12+j*9,z+2.45,b-14,.32,.13,'#575656');
   box(x+3,y+44,z+2.4,b-6,1.5,2.4,metal);box(x+5,y+51,z+2,4,4,1.25,metal);box(x+b-9,y+51,z+2,4,4,1.25,metal);
   box(x+b/2-3,y+52.5,z+2,6,1.3,.22,'#f3d9ae');
 }
 function unit(o){
  let x=o.a,b=o.w,mid=x+b/2,d=o.depth,sec=o.id,isl=o.run.r==='I';
  const low='l'+sec,up='u'+sec,kind=o===P.dish?'dish':o===P.fridge?'fridge':o===P.sink?'sink':'normal';
  let flipped=o.run.r==='B'?false:o.run.r==='C'?false:o.j===o.run.count-1;
  box(x,0,0,b,10,d-6,'#181917');
  if(kind==='fridge'){
   carcass(x,b,9,64,0,58.4,'freezer',low);
   carcass(x,b,73,149,0,58.4,kind,up);
   cold(x,b,low,up);
   box(x+.35,72.05,58.4,b-.7,1.9,.95,'#242a2c');
   panel(x,b,9,63.15,58.5,'#adb5b7',0,low,'freezer',true);
   panel(x,b,73.85,147.15,58.5,'#adb5b7',0,up,kind,true);return
  }
  if(o===P.tower){
   carcass(x,b,9,213,0,58.4,'tower',low);
   microwave(x,b,115,57.5);
   if(o===P.oven){oven(x,b,54,58.5);drawer(x,b,9.5,43.6,d,low)}
   else{drawer(x,b,9.5,51.9,d,low);drawer(x,b,62.2,51.4,d,'q'+sec)}
   panel(x,b,152.4,69,58.5,color,grain,up,'normal',flipped);return
  }
  if(o===P.rack){
   id=low;box(x,9,0,b,213,1.3,'#7c573c',1);
   box(x,9,0,1.5,213,58,color,grain);box(x+b-1.6,9,0,1.5,213,58,color,grain);
   for(let j=0;j<=6;j++)box(x,9+j*35.2,0,b,1.6,58,color,grain);
   id='';return
  }
  box(x,86,.02,b,4,d+2,top,ttex);box(x,89.6,d+2.01,b,.37,.09,'#ada79d');
  if(!isl){
   wall(x,b);
   const hood=o===P.hob&&s.d[4];
   carcass(x,b,148,74,0,33.5,hood?'hood':'normal',up);
   if(hood){
    id=up;
    box(mid-8,148.2,7,16,72,16,'#a5a9a7');
    box(mid-8.3,209,6.65,16.6,3,16.7,metal);
    box(mid-8.3,156,6.65,16.6,3,16.7,metal);
    box(mid-8,208,0,16,12,8,'#929d9e');
    box(mid-19,149,2,38,7,27,'#696d68');
    id='';
   }
   if(o===P.mw){
    microwave(x,b,149,32);panel(x,b,187,34,33.6,color,grain,up,'normal',flipped)
   }else if(o===P.lift)biFold(x,b,149,72,33.65,up);
   else panel(x,b,149,72,33.65,color,grain,up,'normal',flipped);
  }
  if(o===P.hob&&s.d[4]){
   if(isl){box(mid-9,148,19,18,72,24,metal);box(x+2,144,5,b-4,4,50,glass)}
   else{box(x+1,142,1,b-2,6,40,glass);box(x+3,141.65,34,b-6,1.1,6,metal);box(x+7,144,41.1,10,1,.2,metal)}
  }
  if(o===P.oven){
   box(x,9,0,b,77,d-2,edge);drawer(x,b,9.5,13,d,low);oven(x,b,24,d-1.45)
  }else if(o===P.drawer){
   carcass(x,b,9,77,0,d-1.6,'drawer',low);
   drawer(x,b,9.5,29,d,low);drawer(x,b,39.1,25.9,d,'q'+sec,1);drawer(x,b,65.6,19,d,'p'+sec,2)
  }else{
   carcass(x,b,9,77,0,d-1.6,kind,low);
   if(kind==='sink'){id=low;plumbing(mid,d);id=''}
   panel(x,b,9.5,75,d-1.5,color,grain,low,kind==='sink'?'normal':kind,flipped)
  }
  if(o===P.sink)wash(mid,d*.56,b);
  else if(o===P.hob&&s.d[2]){
   box(x+2,90,7,b-4,1.2,48,'#0d1010');
   for(let j=0;j<4;j++)loop(x+b*(j%2?.72:.28),91.4,j<2?19:41,j%2?7.2:8.6,j%2?7.2:8.6,.7,'#777c78');
   box(mid-4,91.42,52,8,.1,.6,'#d59d79')
  }else if(!decorDone&&s.decor&&b>46)objects(x,b)
 }
 // A separate, editable room built from the sketch and three installation views.
 // Each opening front is real geometry, sharing the orbit, picking, animation and export pipeline.
 if(hasModel()){
   const oak='#be936d', side='#b08966', dark='#49372b', slab=s.t===4?'#25252a':top;
   const rearW=W-60, tall=260,leftD=s.w[2],rightD=s.w[1],rear= P.runs[0],rt=P.runs[1],lt=P.runs[2];
   const identity=(x,y,z)=>[x,y,z];
   function leaf(x,b,y,h,depth,tint,tx,key,flip=false,style='frame'){
     const orig=map,k=anim.get(key)??Number(s.open.has(key)),angle=1.285*k,c=Math.cos(angle),sn=Math.sin(angle);
     const hinge=flip?x+b:x,m=flip?-1:1;
     id=key;part=partSeed(key);
     if(style==='slide'){
       map=(a,v,z)=>orig(a,v,z+36*k);
       if(k>.001){box(x+1.5,y+2,depth-48,b-3,1.3,48,'#a38c76',1);for(const t of [x+1.5,x+b-3])box(t,y+2,depth-48,1.5,h*.62,48,'#c7b5a2',1)}
     }else if(style==='wash'){
       map=(a,v,z)=>orig(a,y+(v-y)*c-(z-depth)*sn,depth+(v-y)*sn+(z-depth)*c)
     }else map=(a,v,z)=>orig(hinge+(a-hinge)*c-(z-depth)*sn*m,v,depth+(a-hinge)*sn*m+(z-depth)*c);
     box(x+.25,y+.24,depth,b-.5,h-.48,1.62,tint,tx,style==='wood'?1.04:.955);
     if(style==='reed'){for(let a=x+1;a<x+b-1;a+=2.9)quad([a,y+.3,depth+1.72],[a+.83,y+.3,depth+1.72],[a+.83,y+h-.3,depth+1.72],[a,y+h-.3,depth+1.72],tint,.86)}
     if(style!=='wood'&&style!=='reed'&&isRoom()){
       const g=1.95,z=depth+1.68;
       // Shallow stepped frames like the original fronts; no projecting hardware.
       box(x+.25,y+.24,z,g,h-.48,.45,tint,tx,1.067);
       box(x+b-g-.25,y+.24,z,g,h-.48,.45,tint,tx,1.025);
       box(x+g+.25,y+.24,z,b-2*g-.5,g,.45,tint,tx,1.09);
       box(x+g+.25,y+h-g-.24,z,b-2*g-.5,g,.45,tint,tx,1.03);
       box(x+g+.25,y+h-g-.46,z,b-2*g-.5,.2,.08,tint,tx,.76);
       box(x+g+.3,y+g+.24,z,.19,h-2*g-.48,.07,tint,tx,.82)
     }
     map=orig;part=null;id='';
   }
   function store(x,b,y,h,d,tint,tx,shelves=1){
     box(x+.05,y,.2,b-.1,h,1.5,tint,tx,.53);
     box(x,y,.4,1.55,h,d-1,tint,tx,.84); box(x+b-1.55,y,.4,1.55,h,d-1,tint,tx,.84);
     box(x,y,.4,b,1.34,d-.6,tint,tx,.82);box(x,y+h-1.32,.4,b,1.32,d-.6,tint,tx,.9);
     for(let j=1;j<=shelves;j++)box(x+1.58,y+h*j/(shelves+1),1.76,b-3.16,1.32,d-3,tint,tx,.82)
   }
   function stone(x,b,h){
     box(x,90.01,0,b,h,1.1,'#908b84',2,s.light?.97:.72);
     const q=quads[quads.length-6];if(s.light)q.led=true;
   }
   function worktop(x,w){
     box(x,86,.15,w,4,62.2,slab,ttex,.96);
     if(s.t===4){
       // The countertop has a handful of fine diagonal white veins.
       for(let j=1;j<=Math.floor(w/62);j++){
         const a=x+w*j/(Math.floor(w/62)+1),step=9*(j%2?1:-1);
         quad([a,90.035,0],[a+.44,90.035,0],[a+step+.44,90.035,33],[a+step,90.035,33],'#b4b1a9',.78);
         quad([a+step,90.035,33],[a+step+.44,90.035,33],[a+step*.5+.52,90.035,62.35],[a+step*.5,90.035,62.35],'#b4b1a9',.8);
         quad([a+step*.5,90.03,62.38],[a+step*.5+.52,90.03,62.38],[a+step*.5+1,86,62.38],[a+step*.5+.56,86,62.38],'#b4b1a9',.77)
       }
     }
   }
   function blackOven(x,b,y,h,micro=false){
     box(x+.3,y,58,b-.6,h,2.1,'#17171c');box(x+1.4,y+1.4,60.12,b-2.8,h-2.8,.24,'#25272a');
     box(x+3.4,y+4,60.37,b-(micro?15:6.8),h-(micro?8:16),.15,'#121518');
     box(x+4.4,y+5,60.56,b-(micro?17:8.8),h-(micro?10:18),.15,'#2d3234');
     if(micro){
       for(const y1 of [10,23])box(x+b-8.5,y+y1,60.5,2.9,2.9,.8,'#80817e');
       box(x+b-9.6,y+h-6,60.47,5.3,1.8,.32,'#aeccdd')
     }else{
       box(x+2.6,y+h-10.4,60.48,b-5.2,1.45,2.6,'#75746d');
       for(let q=0;q<3;q++)box(x+4.5,y+11+q*9,60.76,b-9,.31,.06,'#515253');
       box(x+6,y+h-7,60.5,3.8,3.8,1.15,'#58595a');box(x+b-19,y+h-7,60.5,12,4,.32,'#62869b')
     }
   }
   if(!isRoom()){
     const typ=s.room,sh=typ==='2403',pro=typ==='2399',nik=typ==='2386',pos=typ==='2384',traf=typ==='2382';
     const base=s.f===models[typ].opts.f?(sh?'#b6a797':pro?'#cfcdca':pos?'#ecebe6':nik?'#515254':'#393a3b'):color;
     const upper=sh?'#ebe8e3':pro?'#e4d8c1':base,upgrain=sh||pro?0:grain;
     const work=s.t===7?'#caa475':s.t===3?'#dcdad4':slab,workgrain=ttex;
     const splash=nik?'#262326':pro?'#968d83':sh?'#c3c0bd':work, walltex=nik?0:pro?2:workgrain;
     const rail=pro?'#ad864f':'#1f2020',trim='#e1bb80';
     const plain=(x,b,y,h,depth,tint,tx,key,flip=false,style='wood')=>leaf(x,b,y,h,depth,tint,tx,key,flip,style);
     // A short continuous light strip follows each run rather than the camera.
     function apron(x,b,height=58){
       box(x,90.01,0,b,height,1.35,splash,walltex,s.light?.97:.72);
       if(s.light)quads[quads.length-6].led=true;
       if((traf||sh||pro)&&Math.round(x/63)%2===1){
         let p=x+b*(.31+.19*Math.sin(x)),l=x+b*.47,r=x+b*(.45+.12*Math.cos(x)),c=traf?'#a1a1a1':sh?'#928e8b':'#b3afa7';
         for(const [x0,x1,y0,y1] of [[p,l,90,113],[l,r,113,120],[r,x+b*.73,120,90+height]])
           quad([x0,y0,1.42],[x1,y1,1.42],[x1+.48,y1,1.42],[x0+.38,y0,1.42],c,.95);
       }
     }
     function high(x,b,key,j,openShelf=false,micro=false){
       const y=148,depth=34,topY=sh?260:nik?211:traf?218:215;
       const start=micro?183:openShelf?174:y,flip=j%2===1;
       if(openShelf)store(x,b,148,26,34,upper,0,0);
       if(micro){const orig=map;map=(a,v,z)=>orig(a,v,z-24);blackOven(x,b,148,35,true);map=orig}
       store(x,b,start,topY-start,depth,upper,upgrain,sh?3:1);
       plain(x,b,start,topY-start,depth,upper,upgrain,'u'+key,flip,pro?'reed':'wood');
       if(!sh){
         const d=nik||traf?52:pos?44:36;
         const tint=traf?'#242629':nik&&s.f===1?'#73736e':upper;
         store(x,b,topY,260-topY,d,tint,upgrain,0);
         plain(x,b,topY,260-topY,d,tint,upgrain,'a'+key,!flip);
         if(traf)box(x+.8,topY+1,d+1.68,b-1.6,.57,.15,'#8a8b86');
       }
       if(s.light)box(x+.1,147.2,28,b-.2,.7,5,'#ffdea4',0,1.2);
       if(pos)box(x,260,0,b,1.35,46,work,workgrain);
     }
     function display(x,b,key){
       const trimColor=pro?'#ba9757':'#34302c';
       store(x,b,9,251,58,'#40352a',1,0);
       for(const y of [10,44,82,120,158,196,234]){
         box(x+1.7,y,2,b-3.4,1.2,53,'#796650',1);box(x+1.7,y+.4,55,b-3.4,.75,1,trimColor);
         if(s.light)box(x+1.8,y+1.3,4,b-3.6,.9,1.2,'#ffca77',0,1.3);
       }
       for(const a of [x+1.8,x+b-2.65])box(a,10,46,.82,248,1,s.light?'#ffcd81':'#4a4136',0,s.light?1.27:.82);
       const depth=58.15,orig=map,k=anim.get('g'+key)??Number(s.open.has('g'+key)),angle=1.3*k;
       id='g'+key;part=partSeed(id);
       map=(a,v,z)=>orig(x+(a-x)*Math.cos(angle)-(z-depth)*Math.sin(angle),v,depth+(a-x)*Math.sin(angle)+(z-depth)*Math.cos(angle));
       for(const a of [x+.2,x+b-1.7])box(a,9,depth,1.5,251,1.7,trimColor);
       for(const y of [9,214,258.4])box(x+.2,y,depth,b-.4,1.5,1.7,trimColor);
       map=orig;part=null;id='';
     }
     function hood(mid,b,bar){
       if(bar){
         for(let j=0;j<20;j++){
           const p=(a,y)=>[mid+16*Math.sin(a*Math.PI/10),y,36+16*Math.cos(a*Math.PI/10)];
           quad(p(j,166),p(j+1,166),p(j+1,260),p(j,260),'#28292d',.87+.34*Math.cos((j-3)*Math.PI/10));
         }
         loop(mid,166,36,16,16,15.95,'#131516');loop(mid,165.96,36,14,14,.77,s.light?'#f2dfbd':'#393939');
       }else{
         box(mid-12,166,1.4,24,94,19,'#222327');
         const a=mid-b*.49,r=mid+b*.49;
         quad([a,151,15],[r,151,15],[r,191,35],[a,191,35],'#202124',1);
         quad([a+2,154,16.9],[r-2,154,16.9],[r-2,188,33.9],[a+2,188,33.9],'#101315',1);
         for(let x of [a,r])quad([x,151,15],[x,191,35],[x,191,29],[x,151,9],'#25262a',.67);
         box(a,190,29,r-a,1.1,6,'#303236');
         box(mid-3,155,17.1,6,.5,1,'#a5bac1');
       }
     }
     function basin(mid,z,b){
       const w=Math.min(48,b*.84),rim=pro?'#c19a5e':sh?'#faf9f0':'#3e3f40';
       if(nik){
         loop(mid,90.21,z,20,20,20,'#202223');loop(mid,90.33,z,20,20,1.2,rim);
       }else{
         box(mid-w/2,90.1,z-19,w,.52,38,rim);
         box(mid-w/2+1.3,90.67,z-17.5,w-2.6,.11,35,pro?'#8f714b':sh?'#c8c8c2':'#17191b');
       }
       loop(mid,90.85,z+5,2.4,2.4,2.1,metal);
       const tap=sh?'#bfbfbb':pro?'#303030':'#333537';
       box(mid-1.3,90,z-23,2.6,32,2.6,tap);box(mid-1.3,120,z-23,2.6,2.2,21,tap);
       box(mid-1.3,114,z-4.1,2.6,6.1,2.2,pro?trim:tap);box(mid+2.6,91,z-21,1.8,10,1.8,pro?trim:tap);
     }
     // Inset floor with no enclosing walls so that rotation and the plan stay unobstructed.
     const plank=Math.ceil(W/24);
     for(let j=0;j<plank;j++)box(j*W/plank,-1.7,0,W/plank-.15,1.65,P.isl?Math.max(D,278):D,sh?'#b5b2ae':pos?'#afa394':j%2?'#b7a08a':'#bca38b',sh?2:1,.82);
     for(const corner of P.corners){
       const right=corner.id==='R',x=right?W-60:0;
       map=identity;
       if(traf){box(x,0,0,60,260,59.9,'#292929',2);continue}
       box(x,0,0,60,86,59,base,grain,.79);box(x,86,.12,60,4,62.12,work,workgrain,.96);
       apron(x,60);high(x,60,corner.id,0);
       const sideRun=P.runs.find(r=>r.r===(right?'B':'C'));
       if(sideRun){map=sideRun.orient;apron(1.45,58.55,sh&&!right?170:58);if(!(sh&&!right))high(35.9,24.1,'r'+corner.id,1)}
     }
     for(const r of P.runs){
       const bar=r.r==='I';
       map=r.orient;
       const len=r.to-r.from;
       box(r.from,0,.2,len,9,54,rail);
       if(bar){
         box(0,9,0,len,77,1.7,base,grain,.88);
         for(const c of [0,len-1.65])box(c,0,0,1.65,86,80,traf?base:work,traf?grain:workgrain);
         for(const cx of [len*.27,len*.73]){
           for(const a of [-14,14])for(const z of [75,103])box(cx+a,0,z,2.2,61,2.2,'#393634');
           box(cx-14,21,102,31,2,2,'#383532');
           box(cx-20,61,72,40,5,39,'#c7b499');
           box(cx-20,65,108,40,23,4,'#cab79e');
         }
       }
       for(const u of P.units.filter(a=>a.run===r)){
         const x=u.a,b=u.w,key=u.id,low='l'+key,up='u'+key,mid=u.mid,last=u.j===r.count-1;
         const coldHere=u===P.fridge,oven=u===P.oven,micro=u===P.mw,sink=u===P.sink,hob=u===P.hob,dish=u===P.dish;
         const timber=traf&&r.r==='C',tower=timber||u===P.tower||coldHere;
         const showcase=(nik&&key==='A-1'||pro&&r.r==='B'&&last)&&!tower&&!sink&&!hob&&!micro&&!dish&&!oven;
         if(showcase){display(x,b,key);continue}
         if(tower){
           const tint=timber?'#aa7752':pos&&coldHere?'#25272a':base,tx=timber?1:grain;
           store(x,b,9,251,58,tint,tx,coldHere?0:4);
           if(coldHere){
             cold(x,b,low,up);
             plain(x,b,9,64,58.2,tint,tx,low,true);plain(x,b,73.6,144.6,58.2,tint,tx,up,true);
           }else if(oven||micro){
             const y=oven?54:112,end=micro?151:113;
             plain(x,b,9,y-9,58.2,tint,tx,low,true);
             if(oven)blackOven(x,b,54,59);
             if(micro)blackOven(x,b,113,38,true);
             plain(x,b,end,218-end,58.2,tint,tx,up,true);
           }else plain(x,b,9,209,58.2,tint,tx,low,true);
           plain(x,b,218.3,41.7,58.2,tint,tx,'a'+key,true);
           if((nik||pos)&&!coldHere)for(const edge of [x,x+b-1.2])box(edge,90,1,1.2,58,57,work,workgrain);
           continue
         }
         store(x,b,9,77,58,base,grain,0);
         if(sink)plumbing(mid,60);
         if(oven){blackOven(x,b,26,59.5);plain(x,b,9,16.8,58.3,base,grain,low,false,'slide')}
         else if(!dish&&!sink&&(u===P.drawer||bar||hob||nik||pos)){
           plain(x,b,9,35,58.3,base,grain,low,false,'slide');
           plain(x,b,46.6,37.9,58.3,base,grain,'q'+key,false,'slide');
           box(x+.4,44,57.8,b-.8,2.6,1.3,rail);
         }else plain(x,b,9,75.5,58.3,base,grain,low,u.j%2===1,dish?'wash':'wood');
         if(!oven)box(x+.15,84.5,57.8,b-.3,1.5,1.3,rail);
         if(traf)worktop(x,b);else box(x,86,.1,b,4,62.2,work,workgrain,.96);
         if(bar)box(x,86,62.3,b,4,17.7,work,workgrain,.96);
         if(sink)basin(mid,bar?36:32,b);
         if(hob){
           const w=Math.min(b-4,58),z=bar?36:31;
           box(mid-w/2,90.1,z-24,w,.56,48,'#111215');
           for(let j=0;j<4;j++)loop(mid+(j%2?1:-1)*w*.24,90.73,z+(j<2?-11:11),8.6,8.6,.53,'#65666a');
           if(s.d[4])hood(mid,b,bar);
         }else if(!sink&&s.decor&&!decorDone&&!bar)objects(x,b);
         if(bar)continue;
         const bare=sh&&r.r==='C'&&!micro;
         apron(x,b,bare||hob&&s.d[4]?170:58);
         if(!bare&&!(hob&&s.d[4]))high(x,b,key,u.j,sh&&r.r==='B'&&last,micro);
         if(traf&&r.r==='A'&&last)for(let j=0;j<7;j++)box(x+b+j*3,0,0,1.9,260,59,'#3b3c3e');
       }
     }
     map=identity;return
   }
   // Timber planks shaded under the plinth, clipped just beyond the return.
   const planks=Math.ceil(W/18),plankW=W/planks;
   for(let j=0;j<planks;j++){
     let z=0,m=0;
     while(z<D){let len=Math.min(D-z,m===0?55+(j*47%99):141);
       box(j*plankW,-2,z,plankW-.15,1.95,len-.16,['#bb946e','#cca27e','#c5a07c','#c09970'][j%4],1,.76);
       z+=len;m++;
     }
   }
   // Full-height grey stone on the open left return and matching rear splashback.
   map=lt.orient;
   for(let j=0;j<3;j++){
     const x=leftD*j/3;stone(x,leftD/3-.13,170);
     for(const y of [145,204])box(x,y,1.14,leftD/3-.15,.17,.08,'#6c6860');
   }
   map=identity;
   for(let j=0;j<3;j++)stone(rearW*j/3,rearW/3-.12,58.4);
   box(0,.35,0,60,85,60,color,grain,.72);
   box(0,.2,1,rearW,9.2,55,'#53463a');
   map=lt.orient;box(60,.2,0,leftD-60,9.2,55,'#504438');
   box(leftD+.015,.1,0,1.47,86,59.98,color,grain,1.19);
   map=identity;worktop(0,rearW);
   map=lt.orient;worktop(62.35,leftD-62.35);
   // One uninterrupted row across the back: five tall, soft ivory panelled doors in the reference.
   map=identity;
   const n=Math.max(4,Math.round(rearW/54)),bw=rearW/n;
   for(let j=0;j<n;j++){
     const x=bw*j,tag='uWall'+j;
     store(x,bw,148,111.7,33.8,color,grain,3);
     leaf(x,bw,148,111.7,33.8,color,grain,tag,j>=Math.ceil(n/2));
     if(s.light)box(x+.5,147.45,30.65,bw-1,.55,2,'#fff2dc',0,1.09)
   }
   box(.1,259.85,.1,rearW-.2,.85,35.9,'#e1dacc');
   // The oak end wall is deliberately independent of the facade swatches.
   map=rt.orient;
   box(0,0,.2,rightD,9,55,'#443424',1);
   box(0,9,.2,60,251,59.6,side,1,.97);
   box(0,207.5,59.65,60,.55,.18,dark,1);
   for(const u of P.units){
     const x=u.a,b=u.w,key=u.id,low='l'+key,up='u'+key;
     map=u.run.orient;
     if(u.run.r==='B'){
       store(x,b,9,251,58.2,side,1,4);
       const fridge=P.fridge===u,ovenHere=P.oven===u,micro=P.mw===u;
       const start=ovenHere?50:micro?107:82;
       const end=micro?145:ovenHere?110:start;
       if(fridge){cold(x,b,low,up)}
       leaf(x,b,9,start-9,58.4,oak,1,low,true,'wood');
       if(ovenHere)blackOven(x,b,50,59.5);
       if(micro)blackOven(x,b,ovenHere?110:107,ovenHere?35:38,true);
       leaf(x,b,end,207.8-end,58.4,oak,1,up,true,'wood');
       leaf(x,b,208,52,58.4,oak,1,'t'+key,true,'wood');
       if(u.j===u.run.count-1)box(x+b+.015,0,0,1.5,260,60.5,'#c09b78',1,1.07);
       continue
     }
     const sinkHere=P.sink===u,hobHere=P.hob===u,dishHere=P.dish===u;
     store(x,b,9.1,76.8,57.95,color,grain,0);
     if(sinkHere)plumbing(u.mid,60);
     if(P.oven===u){blackOven(x,b,25.9,59.4);leaf(x,b,9.3,16.3,58,color,grain,low,false,'slide')}
     else if(P.drawer===u){
       leaf(x,b,9.4,36.4,58,color,grain,low,false,'slide');
       leaf(x,b,48.5,37.1,58,color,grain,'q'+key,false,'slide');
       box(x+1,45.55,56,b-2,3.1,2.05,'#211d1a')
     }else leaf(x,b,9.2,76.55,58,color,grain,low,u.j>0,dishHere?'wash':'frame');
     if(sinkHere){
       const ww=Math.min(b*.88,56),mid=u.mid;
       box(mid-ww/2,90.05,9,ww,.48,45,'#b2b1ad');
       box(mid-ww/2+1,90.56,10,ww-2,.16,43,'#16191b');
       box(mid-ww/2+2,90.73,11,ww-4,.07,41,'#292d2e');
       loop(mid+7,90.85,26,2.7,2.7,2.2,metal)
     }else if(hobHere){
       const ww=Math.min(60,b-5),mid=u.mid;
       box(mid-ww/2,90.06,5,ww,.6,50,'#121316');
       for(let j=0;j<4;j++)loop(mid+(j%2?1:-1)*ww*.245,90.72,j<2?17:41,8.4,8.4,.51,'#59595b');
       if(s.d[4]){box(x+.8,143,1,b-1.6,5,39,glass);box(x+6,142.8,35,b-12,.3,4.7,metal)}
     }else if(s.decor&&!decorDone&&b>46)objects(x,b)
   }
   map=identity;return
 }
 for(let r of P.runs){
  map=r.orient;P.units.filter(o=>o.run===r).forEach(unit);
  footprints.push([map(r.from,0,0),map(r.to,0,0),map(r.to,0,r.depth-7),map(r.from,0,r.depth-7)])
 }
 for(let item of P.corners){
  let isR=item.id==='R',side=(x,y,z)=>[isR?W-x:x,y,z],k=Math.SQRT1_2;
  map=side;
  function cornerPlate(y,h,a,c,tx,lum){
   box(0,y,0,90,h,a,c,tx,lum);box(0,y,a,a,h,90-a,c,tx,lum);
   if(s.corner)return;
   quad([a,y+h,a],[a,y+h,90],[90,y+h,a],[a,y+h,a],c,lum*1.25,tx);
   quad([a,y,a],[a,y,90],[90,y,a],[a,y,a],c,lum*.52,tx);
   quad([a,y,90],[90,y,a],[90,y+h,a],[a,y+h,90],c,lum,tx)
  }
  cornerPlate(0,9,54,edge,0,.62);cornerPlate(9,1.3,58,'#997e61',1,.9);cornerPlate(85,1.2,58,edge,0,.73);
  cornerPlate(86,4,62,top,ttex,1);
  cornerPlate(148,1.3,33,color,grain,.95);cornerPlate(185,1.2,32,'#967b5f',1,.95);cornerPlate(221,1.1,33.6,color,grain,1);
  for(let rot=0;rot<2;rot++){
   map=rot?((x,y,z)=>side(z,y,x)):side;
   wall(rot?1.54:0,rot?88.46:90);
   box(0,9,0,90,77,1.4,'#615348',1);box(0,149,0,90,72,1.3,'#574738',1);
   box(88.6,9,0,1.4,77,58,color,grain,.85);box(88.6,149,0,1.4,72,33.5,color,grain,.81)
  }
  if(item===P.sink){
   map=(x,y,z)=>side(44-(x-z)*k,y,44+(x+z)*k);wash(0,0,60);
   id='l'+item.id;
   map=side;plumbing(44,78);id=''
  }else{map=side;cornerPlate(45,1.5,53,'#ae906a',1,.8)}
  for(let topLvl of [false,true]){
   let z=topLvl?34:60,y=topLvl?149:9.5,d=(90-z)*Math.SQRT2;
   let middle=(90+z)/2,owner=(topLvl?'u':'l')+item.id;
   if(s.corner){
    for(let rot=0;rot<2;rot++){
      map=rot?((x,y,z)=>side(z,y,x)):side;
      panel(z+.5,89.5-z,y,topLvl?72:75,z-1.42,color,grain,rot?'s'+owner:owner,'corner',true)
    }
   }else{
    map=(a,b,t)=>side(middle-a*k+t*k,b,middle+a*k+t*k);
    if(topLvl){panel(-d/2,d/2,y,72,-.8,color,grain,owner,'corner');panel(0,d/2,y,72,-.8,color,grain,'s'+owner,'corner',true)}
    else panel(-d/2,d,y,75,-.8,color,grain,owner,'corner')
   }
  }
  footprints.push([[0,0,0],[90,0,0],[90,54,54],[54,0,54],[54,0,90],[0,0,90]].map(p=>side(p[0],0,p[2])))
 }
 map=(x,y,z)=>[x,y,z];
}

function softwareRender(w,h,r,project){
 if(!bitmap||bitmap.width!==w||bitmap.height!==h){zb=new Float32Array(w*h);bitmap=out.createImageData(w,h);colors=new Uint32Array(bitmap.data.buffer)}
 const radial=out.createRadialGradient(w*.49,h*.46,0,w*.5,h*.48,w*.64);
 radial.addColorStop(0,'#e6dccb');radial.addColorStop(.72,'#d1c5b2');radial.addColorStop(1,'#c7b9a4');
 out.fillStyle=radial;out.fillRect(0,0,w,h);
 out.save();out.fillStyle='#43362973';out.shadowBlur=15*r;out.shadowColor='#463728aa';out.shadowOffsetY=3*r;
 for(let fp of footprints){out.beginPath();for(let point of fp){let t=project(point);out.lineTo(t[0],t[1])}out.closePath();out.fill();}
 out.restore();
 bitmap.data.set(out.getImageData(0,0,w,h).data);zb.fill(-1);
 function tri(a,b,c,face){
  const dx=b[0]-a[0],dy=b[1]-a[1],sx=c[0]-a[0],sy=c[1]-a[1],det=dx*sy-dy*sx;
  if(Math.abs(det)<.01)return;
  let minX=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),maxX=Math.min(w-1,Math.ceil(Math.max(a[0],b[0],c[0]))),
  minY=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),maxY=Math.min(h-1,Math.ceil(Math.max(a[1],b[1],c[1])));
  let ux=sy/det,uy=-sx/det,vx=-dy/det,vy=dx/det,uz=b[2]-a[2],vz=c[2]-a[2],ut=b[3]-a[3],vt=c[3]-a[3],uu=b[4]-a[4],vu=c[4]-a[4],noiseTable=noise[face.tex],base=face.off,
  fr=face.r,fg=face.g,fb=face.b;
  for(let y=minY;y<=maxY;y++){
    let u=(minX+.5-a[0])*ux+(y+.5-a[1])*uy,v=(minX+.5-a[0])*vx+(y+.5-a[1])*vy,k=y*w+minX;
    let br=1.095-.17*y/h;
    for(let x=minX;x<=maxX;x++,u+=ux,v+=vx,k++){
      if(u<-.00001||v<-.00001||u+v>1.00001)continue;
      let z=a[2]+u*uz+v*vz;if(z<zb[k])continue;zb[k]=z;
      let intensity=br+.075-.15*x/w, shade=0;
      if(noiseTable){
        let X=(a[3]+u*ut+v*vt)/z+base,Y=(a[4]+u*uu+v*vu)/z;
        let ix=Math.floor(X),iy=Math.floor(Y),fx=X-ix,fy=Y-iy,x0=ix&511,x1=(ix+1)&511,y0=(iy&511)<<9,y1=((iy+1)&511)<<9;
        shade=(noiseTable[y0+x0]*(1-fx)+noiseTable[y0+x1]*fx)*(1-fy)+(noiseTable[y1+x0]*(1-fx)+noiseTable[y1+x1]*fx)*fy;
      }
      let led=face.led?Math.pow(clamp((a[4]+u*uu+v*vu)/z/face.h,0,1),2)*75:0;let red=clamp(fr*intensity+shade+led,0,255),green=clamp(fg*intensity+.87*shade+.79*led,0,255),blue=clamp(fb*intensity+.7*shade+.46*led,0,255);
      colors[k]=(255<<24)|(blue<<16)|(green<<8)|red;
    }
  }
 }
 for(const f of quads){let p=f.screen;
  for(let i=0;i<4;i++){p[i].push((i===1||i===2?f.w:0)*p[i][2],(i>1?f.h:0)*p[i][2])}
  tri(p[0],p[1],p[2],f);tri(p[0],p[2],p[3],f);
 }
 out.putImageData(bitmap,0,0);
}
const touchRender=()=>window.matchMedia?.('(pointer: coarse)').matches || (navigator.maxTouchPoints>0&&window.innerWidth<900);
let frameKey='',frameBounds=null,lastCanvasLabel='',exportFrame=false;
let raf=0,quick=false,timer=0,gl=null,drawGpu=null,out=null,bricks=[],pickAt=null, key='', lastPlan='', angle=-.31,pitch=.59,zoom=1,panX=0,panY=0;
function gpuSetup(){
 const G=cv.getContext('webgl',{antialias:true,alpha:true,depth:true,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
 if(!G)return null;
 const program=G.createProgram();
 function compile(type,src){let shader=G.createShader(type);G.shaderSource(shader,src);G.compileShader(shader);if(!G.getShaderParameter(shader,G.COMPILE_STATUS))throw new Error(G.getShaderInfoLog(shader));G.attachShader(program,shader)}
 compile(G.VERTEX_SHADER,'attribute vec3 p;attribute vec3 c;attribute vec3 tex;varying vec3 rgb;varying vec3 tc;void main(){float v=1.0/p.z;gl_Position=vec4(p.xy*v,(1.0-p.z)*v,v);rgb=c;tc=tex;}');
 const deriv=G.getExtension('OES_standard_derivatives');
 const aa=deriv?'#extension GL_OES_standard_derivatives : enable\nprecision highp float;float attenuation(float x){return 1.0-smoothstep(1.0,3.0,fwidth(x));}':'precision highp float;float attenuation(float x){return 1.0;}';
 compile(G.FRAGMENT_SHADER,aa+'varying vec3 rgb;varying vec3 tc;void main(){vec2 uv=tc.xy;float shade=0.0;if(tc.z>1.5){float k=0.026*uv.x-0.037*uv.y+0.93*sin(uv.y*0.02+uv.x*.008)+0.24*cos(uv.x*0.031);shade=.013*sin(k)+.016*cos(k*1.6)+.072*(1.0-smoothstep(0.0,.084,abs(sin(k))));}else if(tc.z>.5){float o=uv.x+2.6*sin(.012*uv.y+.023*uv.x)+.75*sin(.016*uv.y-.081*uv.x);shade=.028*sin(.083*o)*attenuation(.083*o)+.02*sin(o*.356)*attenuation(.356*o)+.012*sin(o*.892)*attenuation(.892*o)+.01*sin(1.48*o)*attenuation(1.48*o)+.009*cos(o*.295+.023*uv.y)*attenuation(.295*o);}gl_FragColor=vec4(rgb+vec3(1.,.86,.68)*shade,1.0);}');
 G.linkProgram(program);if(!G.getProgramParameter(program,G.LINK_STATUS))throw new Error(G.getProgramInfoLog(program));
 G.useProgram(program);let buf=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,buf);
 for(const [a,i] of [['p',0],['c',12],['tex',24]]){let loc=G.getAttribLocation(program,a);G.enableVertexAttribArray(loc);G.vertexAttribPointer(loc,3,G.FLOAT,false,36,i)}
 G.enable(G.DEPTH_TEST);G.depthFunc(G.LEQUAL);G.clearColor(0,0,0,0);G.clearDepth(1);
 gl=G;
 let buffer;
 return (w,h,faces)=>{
  G.viewport(0,0,w,h);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
  let len=faces.length*54;if(!buffer||buffer.length!==len)buffer=new Float32Array(len);let k=0;
  for(let f of faces)for(let i of [0,1,2,0,2,3]){
    let [x,y,z]=f.screen[i];let br=1.158-.15*x/w-.15*y/h;
    buffer[k++]=x*2/w-1;buffer[k++]=1-y*2/h;buffer[k++]=z;
    const warm=f.led&&i>1?67:0;
    buffer[k++]=(f.r*br+warm)/255;buffer[k++]=(f.g*br+warm*.8)/255;buffer[k++]=(f.b*br+warm*.48)/255;
    buffer[k++]=(i===1||i===2?f.w:0)+f.off;buffer[k++]=(i>1?f.h:0);buffer[k++]=f.tex
  }
  G.bufferData(G.ARRAY_BUFFER,buffer,G.DYNAMIC_DRAW);G.drawArrays(G.TRIANGLES,0,len/9)
 }
}
function initDevice(){
 try{drawGpu=gpuSetup()}catch(e){let replacement=cv.cloneNode(true);cv.replaceWith(replacement);cv=replacement;gl=null;drawGpu=null}
 if(!drawGpu){out=cv.getContext('2d',{alpha:false,willReadFrequently:true});noise=makeNoise()}
}
initDevice();if(drawGpu)cv.classList.add("vgl");
function hit(x,y){
 let best=-Infinity,id='';
 for(let f of quads){const p=f.screen;if(!p)continue;
 for(let i=1;i<=2;i++){let a=p[0],b=p[i],c=p[i+1],dx=b[0]-a[0],dy=b[1]-a[1],sx=c[0]-a[0],sy=c[1]-a[1],det=dx*sy-dy*sx;
  if(Math.abs(det)<.01)continue;let u=((x-a[0])*sy-(y-a[1])*sx)/det,v=(-(x-a[0])*dy+(y-a[1])*dx)/det;
  if(u<0||v<0||u+v>1)continue;let z=a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]);if(z>best){best=z;id=f.id}
 }}
 return id
}
function render(){
 raf=0;if(s.view==='plan')return;
 let cw=exportFrame?850:cv.clientWidth,ch=exportFrame?622:cv.clientHeight;if(!cw||!ch)return;
 const dpr=window.devicePixelRatio||1,res=drawGpu?clamp(dpr*1.42,1.7,3):clamp(dpr*1.36,2,3);
 const mobile=!exportFrame&&touchRender(), motion=quick||animId!==0;
 const cap=exportFrame?1.44:mobile?(drawGpu?1.50:motion?.85:1.10):quick&&!drawGpu?Math.max(1.05,Math.min(dpr,1.4)):res;
 const pixels=mobile?(drawGpu?720000:motion?200000:360000):drawGpu?6100000:quick?1200000:3500000;
 const scale=Math.min(cap,Math.sqrt(pixels/(cw*ch))),w=Math.ceil(cw*scale),h=Math.ceil(ch*scale);
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 let front=s.view==='front',ca=front?1:Math.cos(angle),sa=front?0:Math.sin(angle),cp=front?1:Math.cos(pitch),sp=front?0:Math.sin(pitch),R=front?9000:isRoom()?Math.max(320,W*.93,D*1.6)+Math.abs(Math.sin(angle))*W*.8+Math.sin(pitch)*220:Math.max(W,D)*2.65+340;
 let ax=0,ay=0,r=1;
 function projectPt(a){
  const x=a[0]-W/2,y=a[1]-(hasModel()?135:111),z=a[2]-D/2, zc=x*sa+z*ca, p=R/(R-zc*cp-y*sp);
  return [ax+(x*ca-z*sa)*p*r,ay+(zc*sp-y*cp)*p*r,p];
 }
 const stamp=key+'|'+s.view+'|'+angle+'|'+pitch+'|'+W+'|'+D;
 if(stamp!==frameKey){
  let mnX=1e6,mnY=1e6,mxX=-1e6,mxY=-1e6;
  for(let f of quads)if(!f.moving)for(let p of f.p){let [x,y]=projectPt(p);mnX=Math.min(mnX,x);mnY=Math.min(mnY,y);mxX=Math.max(mxX,x);mxY=Math.max(mxY,y)}
  frameBounds=[mnX,mnY,mxX,mxY];frameKey=stamp;
 }
 const [mnX,mnY,mxX,mxY]=frameBounds;
 let safeH=exportFrame?h:h-50*scale,safeW=exportFrame?w:w-30*scale;
 r=Math.min(safeW*(hasModel()?.985:.9)/(mxX-mnX),safeH*(hasModel()?.967:.89)/(mxY-mnY))*zoom;
 ax=(w-(mnX+mxX)*r)/2+panX*w;ay=(safeH-(mnY+mxY)*r)/2+panY*h;
 for(let f of quads)f.screen=f.p.map(projectPt);
 if(drawGpu)drawGpu(w,h,quads);else softwareRender(w,h,r,projectPt);
 const label=(hasModel()?'По проекту на '+models[s.room].name+', размеры примерные. ':'')+layout[s.l]+' кухня, '+dims()+', '+finishes[s.f][0]+'. Масштаб '+Math.round(zoom*100)+' %. Удерживайте и тяните для поворота. Клик по шкафчику открывает дверцу.';
 if(!exportFrame&&label!==lastCanvasLabel){cv.setAttribute('aria-label',label);lastCanvasLabel=label}
}
function request(fast=false){quick=fast;clearTimeout(timer);if(fast)timer=setTimeout(()=>request(false),130);if(!raf)raf=requestAnimationFrame(render)}
function home(){if(hasModel()){[angle,pitch]=cameraPreset();zoom=1;panX=panY=0;request();return}angle=s.l===2?-.21:s.l===3?-.34:s.l===1?-.49:-.4;pitch=s.l===2?.8:s.l===3?.61:s.l===1?.59:.39;zoom=1;panX=panY=0;request()}
function orbit(x,y){if(s.view==='front')return;angle=clamp(angle+x,-1.43,1.43);pitch=clamp(pitch+y,.06,1.37);request(true)}
function pan(x,y){const z=Math.max(0,zoom-.86)*.51;panX=clamp(panX+x,-z,z);panY=clamp(panY+y,-z,z)}
function zoomTo(v,x=.5,y=.5){let q=zoom;zoom=clamp(v,.63,3.8);pan((1-zoom/q)*(x-.5-panX),(1-zoom/q)*(y-.5-panY));request(true)}
function tap(e){const B=cv.getBoundingClientRect(),key=hit((e.clientX-B.left)*cv.width/B.width,(e.clientY-B.top)*cv.height/B.height);
 if(!key)return;
 if(s.open.has(key))s.open.delete(key);else{if(/^(s?)(u|l)(R|L)$/.test(key))s.open.delete(key.startsWith('s')?key.slice(1):'s'+key);s.open.add(key)}update()
}
let animId=0;
function sync(openBefore,openAfter){
 if(animId)cancelAnimationFrame(animId);animId=0;
 const set=new Set([...openBefore,...openAfter,...anim.keys()]),before=new Map(anim);
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){anim.clear();build();request();return}
 let closing=[...openBefore].some(k=>!openAfter.has(k)),duration=s.h?(closing?870:590):265;
 let t0=null,lastFrame=-Infinity;
 function step(t){
  if(t0===null)t0=t;let v=clamp((t-t0)/duration,0,1),k=closing&&s.h?1-Math.pow(1-v,3.45):v*v*(3-2*v);
  if(v<1&&touchRender()&&!drawGpu&&t-lastFrame<28){animId=requestAnimationFrame(step);return}
  lastFrame=t;
  set.forEach(id=>{let a=before.get(id)??Number(openBefore.has(id)),b=Number(openAfter.has(id));anim.set(id,a+(b-a)*k)});
  build();if(v<1)animId=requestAnimationFrame(step);else{animId=0;anim.clear()}
  request()
 }
 animId=requestAnimationFrame(step)
}
let openBefore=new Set();
function update3d(){
 let next=JSON.stringify([s.w,s.l,s.f,s.t,s.d,s.view,s.sink,s.hob,s.light,s.decor,s.fridge,s.oven,s.dish,s.mw,s.tower,s.corner,s.special,s.room]);let plan=s.l+'/'+s.view+'/'+(s.room||'');
 const changed=s.open.size!==openBefore.size||[...s.open].some(k=>!openBefore.has(k));
 if(key!==next){if(animId)cancelAnimationFrame(animId);animId=0;anim.clear();key=next;build()}
 else if(changed)sync(openBefore,new Set(s.open));
 openBefore=new Set(s.open);
 if(lastPlan!==plan){lastPlan=plan;home()}else request()
}
const contacts=new Map();
let skipTap=false;
const dist=()=>{let [a,b]=[...contacts.values()];return [Math.hypot(a.x-b.x,a.y-b.y),(a.x+b.x)/2,(a.y+b.y)/2]};
cv.addEventListener('wheel',e=>{
 if(!e.deltaY||s.view==='plan')return;
 let B=cv.getBoundingClientRect(),factor=Math.exp(-clamp(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?480:1),-200,200)*.0018);
 if((factor<1&&zoom<=.63)||(factor>1&&zoom>=3.8))return;
 e.preventDefault();zoomTo(zoom*factor,(e.clientX-B.left)/B.width,(e.clientY-B.top)/B.height)
},{passive:false});
cv.addEventListener('pointerdown',e=>{if(e.button!==0&&e.button!==1)return;cv.setPointerCapture(e.pointerId);contacts.set(e.pointerId,{x:e.clientX,y:e.clientY,a:e.clientX,b:e.clientY,pan:e.button===1||e.shiftKey||s.view==='front'});skipTap=contacts.size>1;cv.classList.add('grabbing')});
cv.addEventListener('pointermove',e=>{
 let p=contacts.get(e.pointerId);if(!p)return;let dx=e.clientX-p.x,dy=e.clientY-p.y,old=contacts.size===2?dist():null;
 if(Math.hypot(e.clientX-p.a,e.clientY-p.b)>5)skipTap=true;
 p.x=e.clientX;p.y=e.clientY;
 if(old){let d=dist(),B=cv.getBoundingClientRect();if(old[0]>2)zoomTo(zoom*d[0]/old[0],(d[1]-B.left)/B.width,(d[2]-B.top)/B.height);pan((d[1]-old[1])/B.width,(d[2]-old[2])/B.height)}
 else if(p.pan){pan(dx/cv.clientWidth,dy/cv.clientHeight);request(true)}
 else if(skipTap)orbit(-dx*3/cv.clientWidth,dy*1.6/cv.clientHeight)
});
function release(e){if(!contacts.has(e.pointerId))return;contacts.delete(e.pointerId);if(!contacts.size){if(!skipTap&&e.type==='pointerup')tap(e);cv.classList.remove('grabbing');request()}}
for(let type of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(type,release);
cv.onkeydown=e=>{let keys={ArrowLeft:()=>orbit(-.16,0),ArrowRight:()=>orbit(.16,0),ArrowUp:()=>orbit(0,.15),ArrowDown:()=>orbit(0,-.15),Home:home,'0':home,'+':()=>zoomTo(zoom*1.18),'=':()=>zoomTo(zoom*1.18),'-':()=>zoomTo(zoom/1.18)};if(keys[e.key]){e.preventDefault();keys[e.key]()}};
$('#cameraHome').onclick=home;$('#near').onclick=()=>zoomTo(zoom*1.22);$('#far').onclick=()=>zoomTo(zoom/1.22);
window.addEventListener('resize',()=>request());
if(window.ResizeObserver)new ResizeObserver(()=>request()).observe(cv);
// Capture from dedicated project cameras. Restore the exact working view, pan, zoom
// and door animation even if JPEG capture is rejected by a particular browser.
function capture(detail=false){
 const saved={angle,pitch,zoom,panX,panY,quick,view:s.view,open:s.open,anim,raf};
 try{
  [angle,pitch]=cameraPreset(detail);zoom=1;panX=panY=0;quick=false;
  s.view='orbit';s.open=new Set();anim=new Map();frameKey='';exportFrame=true;build();render();
  const c=document.createElement('canvas');
  c.width=cv.width;c.height=cv.height;
  const a=c.getContext('2d');const g=a.createRadialGradient(c.width/2,c.height/2,0,c.width/2,c.height/2,c.width*.67);
  g.addColorStop(0,'#e6dccb');g.addColorStop(.72,'#d1c5b2');g.addColorStop(1,'#c7b9a4');a.fillStyle=g;a.fillRect(0,0,c.width,c.height);a.drawImage(cv,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',.92)
 }finally{
  ({angle,pitch,zoom,panX,panY,quick,anim,raf}=saved);s.open=saved.open;s.view=saved.view;
  frameKey='';exportFrame=false;build();if(s.view!=='plan')request(quick)
 }
}
scene={update:update3d,home,request,capture,mesh:()=>quads};



})();
init();planEvents();

;
;(()=>{
'use strict';
/* Standalone glTF 2.0. Positions are metres, Y up. Face colour already
   includes the renderer's ambient lighting; unlit avoids double shading. */
function makeGLB(faces,plan){
 const pos=[],rgb=[],normal=[],min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 function linear(v){v=Math.min(255,Math.max(0,v))/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}
 for(const face of faces){
  let tint=[face.r,face.g,face.b].map(linear);
  if(!tint.every(Number.isFinite))continue;
  const vertices=face.p;
  for(let i=1;i+1<vertices.length;i++){
   const a=vertices[0],b=vertices[i],c=vertices[i+1];
   const u=b.map((v,k)=>v-a[k]),v=c.map((n,k)=>n-a[k]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
   const len=Math.hypot(...n);if(!Number.isFinite(len)||len<1e-8)continue;
   for(const p of [a,b,c]){for(let k=0;k<3;k++){
    const t=Math.fround(p[k]/100);
    min[k]=Math.min(t,min[k]);max[k]=Math.max(t,max[k]);pos.push(t);normal.push(n[k]/len);rgb.push(tint[k]);
   }}
  }
 }
 if(!pos.length)throw Error('Empty kitchen mesh');
 const count=pos.length/3,span=pos.length*4,byteLength=span*3;
 const gltf={asset:{version:'2.0',generator:'Tvoya Mebel Kitchen'},scene:0,scenes:[{nodes:[0]}],
  nodes:[{mesh:0,name:'Кухня',translation:[-(min[0]+max[0])/2,-min[1],-(min[2]+max[2])/2]}],
  meshes:[{name:'Проект кухни',primitives:[{attributes:{POSITION:0,NORMAL:1,COLOR_0:2},material:0}]}],
  materials:[{name:'Материалы кухни',doubleSided:true,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:1},extensions:{KHR_materials_unlit:{}}}],
  extensionsUsed:['KHR_materials_unlit'],buffers:[{byteLength}],
  bufferViews:[0,1,2].map(i=>({buffer:0,byteOffset:i*span,byteLength:span,target:34962})),
  accessors:[0,1,2].map(i=>({bufferView:i,componentType:5126,count,type:'VEC3',...(i?{}:{min,max})})),
  extras:{unit:'m',layout:plan.layout,dimensionsCm:plan.lengths,measureBeforeProduction:true}};
 const json=new TextEncoder().encode(JSON.stringify(gltf)),padded=Math.ceil(json.length/4)*4;
 const out=new Uint8Array(28+padded+byteLength),dv=new DataView(out.buffer);
 [0x46546c67,2,out.length,padded,0x4e4f534a].forEach((v,k)=>dv.setUint32(k*4,v,true));
 out.fill(32,20,20+padded);out.set(json,20);dv.setUint32(20+padded,byteLength,true);dv.setUint32(24+padded,0x004e4942,true);
 [pos,normal,rgb].forEach((a,i)=>new Float32Array(out.buffer,28+padded+span*i,a.length).set(a));
 return new Blob([out],{type:'model/gltf-binary'});
}
function download(blob,name){
 const link=document.createElement('a');link.download=name;link.href=URL.createObjectURL(blob);
 document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
function photoBlob(data){
 const bytes=atob(data.split(',')[1]),arr=new Uint8Array(bytes.length);
 for(let i=0;i<bytes.length;i++)arr[i]=bytes.charCodeAt(i);
 return new Blob([arr],{type:'image/jpeg'})
}
installKitchenExport=({scene,getSummary,getPlan,getState})=>{
 const q=id=>id==='planHardcopy'?document.getElementById('tm-plan-hardcopy'):shadow.getElementById(id);
 if(!q('apply')||q('saveGLB'))return;
 const files=document.createElement('div');files.className='vk-files';files.innerHTML='<button type="button" class="secondary" id="saveGLB">Скачать 3D · GLB</button><button type="button" class="secondary" id="saveImage">Общий вид · JPG</button>';
 q('printPlan').closest('.actions').after(files);
 const dialog=q('draft'),note=dialog.querySelector('p');note.className='vk-draft-note';note.textContent='Фото и размеры готовы к передаче. Это демо: заявка не уходит автоматически. Поделитесь проектом с мастером сами.';
 const photo=document.createElement('img');photo.alt='Ваш эскиз кухни';photo.className='vk-photo';q('draftText').before(photo);
 const nav=document.createElement('div');nav.className='tm-angles';nav.setAttribute('role','group');nav.setAttribute('aria-label','Ракурсы проекта');
 nav.innerHTML='<button id="tm-shot-main" type="button" class="option">Общий вид</button><button id="tm-shot-angle" type="button" class="option">Под углом</button><button id="tm-shot-plan" type="button" class="option">План</button>';
 q('draftText').before(nav);
 const shots=[['tm-shot-main','image','Общий вид кухни'],['tm-shot-angle','alternate','Кухня под углом'],['tm-shot-plan','plan','План кухни сверху']];
 function displayShot(shot){
   for(const [id,key] of shots){
     q(id).hidden=!prepared[key];q(id).setAttribute('aria-pressed',String(shot===key))
   }
   const url=prepared[shot];photo.hidden=!url;
   if(url){photo.src=url;photo.alt=shots.find(a=>a[1]===shot)[2]}else photo.removeAttribute('src')
 }
 shots.forEach(([id,key])=>q(id).onclick=()=>displayShot(key));
 q('draftCopy').className='secondary';q('draftCopy').textContent='Копировать текст';
 const share=document.createElement('button');share.type='button';share.className='primary';share.id='shareDraft';q('draftCopy').before(share);
 function snap(detail=false){
  let url='';try{url=scene.capture(detail)}catch{}
  return typeof url==='string'&&url.startsWith('data:image/jpeg;base64,')?url:''
 }
 function status(msg){q('status').textContent=msg}
 function setDraft(){
  const image=snap(),alternate=snap(true),state=getState(),brief=getSummary();
  return {image,alternate,plan:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(getPlan()),brief,project:state}
 }
 host.getDraft=setDraft;
 let prepared=null,attachment=null;
 const full=document.createElement('button');full.id='tm-all';full.type='button';full.className='secondary';
 full.textContent='Скачать проект с планом · HTML';full.onclick=()=>packageFile();q('draftCopy').before(full);
 function offerImages(draft){
   if(!draft.image||!draft.alternate||typeof File==='undefined'||!navigator.canShare||!navigator.share)return;
   try{
     const pair=[new File([photoBlob(draft.image)],'tvoya-mebel-vid.jpg',{type:'image/jpeg'}),new File([photoBlob(draft.alternate)],'tvoya-mebel-ugol.jpg',{type:'image/jpeg'})];
     if(!navigator.canShare({files:pair}))return;
     attachment=pair;
     if(!draft.plan||typeof Image==='undefined')return;
     // Pre-render the plan before the share tap: Safari requires user activation on share().
     const plan=new Image();
     plan.onload=()=>{
       if(prepared!==draft||attachment!==pair)return;
       try{
         const cv=document.createElement('canvas');cv.width=1520;cv.height=1020;
         cv.getContext('2d').drawImage(plan,0,0,cv.width,cv.height);
         cv.toBlob(blob=>{
           if(!blob||prepared!==draft||attachment!==pair)return;
           try{const files=pair.concat(new File([blob],'tvoya-mebel-plan.png',{type:'image/png'}));
             if(navigator.canShare({files})){attachment=files;share.textContent='Поделиться: 2 вида и план'}
           }catch{}
         },'image/png')
       }catch{}
     };
     plan.src=draft.plan
   }catch{}
 }
 q('tm-preview').onclick=q('apply').onclick=()=>{
  if(dialog.open)return;
  prepared=setDraft();attachment=null;q('draftText').value=prepared.brief;
  q('feedback').textContent='';photo.hidden=!prepared.image;
  displayShot(prepared.image?'image':prepared.alternate?'alternate':'plan');
  offerImages(prepared);full.hidden=!attachment;
  share.textContent=attachment?'Поделиться двумя снимками':prepared.image?'Скачать проект с планом · HTML':'Скачать описание';
  note.textContent=prepared.image?'Фото и размеры собраны. Это демо: автоматической отправки нет. '+(attachment?'Выберите получателя сами.':'Сохраните проект и перешлите файл мастеру.'):'Снимок не получился. Описание можно скопировать и передать мастеру. Автоматической отправки нет.';
  dialog.showModal();dialog.scrollTop=0;
 };
 function packageFile(){
  const summary=q('draftText').value;
  if(!prepared.image){download(new Blob([summary],{type:'text/plain;charset=utf-8'}),'tvoya-mebel-kitchen.txt');return}
  const escaped=summary.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const other=prepared.alternate?'<img alt="Под углом" src="'+prepared.alternate+'">':'';
  const schematic=prepared.plan?'<img alt="План сверху" src="'+prepared.plan+'">':'';
  const html='<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'"><title>Твоя Мебель · Проект кухни</title><style>body{margin:24px auto;padding:0 16px;max-width:760px;font:16px/1.5 system-ui,sans-serif;color:#171c1b}h1{font:500 26px Georgia,serif}img{width:100%;max-height:54vh;object-fit:contain;background:#20231f;border-radius:8px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}@media print{body{font-size:10pt}img{max-height:8cm}}</style><h1>Твоя Мебель · Проект кухни</h1><img alt="Эскиз" src="'+prepared.image+'">'+other+schematic+'<pre>'+escaped+'</pre></html>';
  download(new Blob([html],{type:'text/html;charset=utf-8'}),'tvoya-mebel-kitchen.html')
 }
 share.onclick=async()=>{
  if(!prepared)return;
  if(attachment){try{await navigator.share({title:'Проект кухни',text:q('draftText').value,files:attachment});q('feedback').textContent='Проверьте в переписке, что прикрепились все снимки и описание.';return}
  catch(e){if(e.name==='AbortError')return;attachment=null;full.hidden=true;share.textContent='Скачать проект с планом · HTML'}}
  try{packageFile();q('feedback').textContent=prepared.image?'В файле HTML есть 3D-виды, план и размеры. Он откроется в браузере без интернета.':'Описание сохранено в текстовом файле.'}catch{q('feedback').textContent='Сохранение не удалось. Скопируйте текст и сохраните снимок отдельно.'}
 };
 q('saveGLB').onclick=()=>{try{download(makeGLB(scene.mesh(),getState()),'tvoya-mebel-kitchen.glb');status('Модель GLB для 3D-просмотра. Размеры предварительные, анимация не сохраняется.')}catch{status('Не получилось собрать 3D. Перейдите в режим «3D» и повторите.')}};
 q('saveImage').onclick=()=>{try{const url=snap();if(!url)throw Error();download(photoBlob(url),'tvoya-mebel-kitchen.jpg');status('Общий вид кухни сохранён в JPG.')}catch{status('Не получилось сделать снимок. Откройте вид «3D» и повторите.')}};
 q('printPlan').onclick=async()=>{
  let page=q('planHardcopy');if(!page){page=document.createElement('section');page.id='tm-plan-hardcopy';document.body.appendChild(page)}
  const data=setDraft();
  const figures=document.createElement('div');figures.className='vk-figures';
  const heading=document.createElement('h2');heading.textContent='Твоя Мебель · Эскиз кухни';
  const body=document.createElement('pre');body.textContent=data.brief;
  const svg=new DOMParser().parseFromString(getPlan(),'image/svg+xml').documentElement;
  if(svg.localName==='svg'){for(const el of svg.querySelectorAll('[id]'))el.removeAttribute('id');figures.appendChild(document.importNode(svg,true))}
  const picture=data.image?new Image():null;
  if(picture){picture.src=data.image;picture.alt='3D-вид кухни';figures.appendChild(picture)}
  page.replaceChildren(heading,figures,body);
  try{if(picture?.decode)await picture.decode()}catch{}
  if(document.body.classList.contains('tm-bigStudio')) await toggleFS();
  const resetPrint=()=>{document.documentElement.classList.remove('tm-print');document.body.classList.remove('tm-print')};
  document.documentElement.classList.add('tm-print');document.body.classList.add('tm-print');
  window.addEventListener('afterprint',resetPrint,{once:true});
  try{window.print()}catch{resetPrint();status('Откройте проект в браузере и выберите «Печать».')}
 };
};
})();

;
installKitchenExport?.({scene,getSummary:()=>$('#tm-plan-text').value,getPlan:()=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 510">'+planSVG(false)+'</svg>',getState:planData});
})();
