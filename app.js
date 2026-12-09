(function () {
  'use strict';
  var h = preact.h;
  var TREE = [["div",{"style":"position: relative; height: 100vh; min-height: 560px; overflow: hidden; background: #1A0E16; color: #FFE4F0; font-family: Inter, system-ui, sans-serif"},[["div",{"class":"stage","ref":"{{setStage}}","tabIndex":"0","aria-label":"3D walk-through of Chino's Tattoo Studio. Use W A S D or the arrow keys to walk, drag to look around.","onKeyDown":"{{onKeyDown}}","onKeyUp":"{{onKeyUp}}","onBlur":"{{onBlur}}","onPointerDown":"{{onDown}}","onPointerMove":"{{onMove}}","onPointerUp":"{{onUp}}","onPointerCancel":"{{onUp}}","style":"position: absolute; inset: 0; background: {{c.sky}}; perspective: {{persp}}px; perspective-origin: 50% 46%; overflow: hidden; touch-action: none; user-select: none; cursor: {{cursor}}"},[["sc-if",{"value":"{{night}}"},[["div",{"aria-hidden":"true","style":"position: absolute; inset: 0; pointer-events: none"},[["span",{"style":"position: absolute; left: 8%; top: 9%; width: 3px; height: 3px; border-radius: 50%; background: #FFFFFF"},[]],["span",{"style":"position: absolute; left: 22%; top: 4%; width: 2px; height: 2px; border-radius: 50%; background: #FFFFFF"},[]],["span",{"style":"position: absolute; left: 41%; top: 12%; width: 3px; height: 3px; border-radius: 50%; background: #FFE4F0"},[]],["span",{"style":"position: absolute; left: 63%; top: 6%; width: 2px; height: 2px; border-radius: 50%; background: #FFFFFF"},[]],["span",{"style":"position: absolute; left: 78%; top: 14%; width: 3px; height: 3px; border-radius: 50%; background: #FFFFFF"},[]],["span",{"style":"position: absolute; left: 91%; top: 5%; width: 2px; height: 2px; border-radius: 50%; background: #FFE4F0"},[]]]]]],["div",{"ref":"{{setWorld}}","style":"position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform-style: preserve-3d; transform: {{worldTransform}}"},[["div",{"class":"p pave","aria-hidden":"true","style":"width: 2600px; height: 430px; transform: translate(-50%,-50%) translate3d(0px,0px,215px) rotateX(90deg); background-color: {{c.walk}}"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 2600px; height: 1400px; transform: translate(-50%,-50%) translate3d(0px,18px,1130px) rotateX(90deg); background-color: {{c.street}}"},[["div",{"style":"position: absolute; left: 0; right: 0; top: 420px; height: 8px; background: repeating-linear-gradient(90deg, #F2E28A 0 90px, transparent 90px 170px)"},[]]]],["div",{"class":"p brick","aria-hidden":"true","style":"width: 2600px; height: 520px; transform: translate(-50%,-50%) translate3d(0px,-242px,1830px) rotateY(180deg); background-color: {{c.nB}}"},[["div",{"style":"position: absolute; left: 300px; top: 120px; width: 160px; height: 200px; background: {{c.darkGlass}}; border: 10px solid #FFFFFF"},[]],["div",{"style":"position: absolute; left: 900px; top: 120px; width: 160px; height: 200px; background: {{c.darkGlass}}; border: 10px solid #FFFFFF"},[]],["div",{"style":"position: absolute; left: 1500px; top: 120px; width: 160px; height: 200px; background: {{c.darkGlass}}; border: 10px solid #FFFFFF"},[]],["div",{"style":"position: absolute; left: 2100px; top: 120px; width: 160px; height: 200px; background: {{c.darkGlass}}; border: 10px solid #FFFFFF"},[]]]],["div",{"class":"p","aria-hidden":"true","style":"width: 600px; height: 520px; transform: translate(-50%,-50%) translate3d(-750px,-260px,-10px); background-color: {{c.nA}}; overflow: hidden"},[["div",{"style":"position: absolute; left: 0; right: 0; top: 0; height: 22px; background: rgba(0,0,0,.18)"},[]],["div",{"style":"position: absolute; left: 34px; top: 46px; width: 150px; height: 110px; background: #F3EDE0; transform: rotate(-3deg); padding: 10px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; box-shadow: 3px 4px 0 rgba(0,0,0,.12)"},[["span",{"style":"font-family: 'Pinyon Script', cursive; font-size: 30px; line-height: 1; color: #2A2A2A; text-align: center"},["good ink takes time"]]]],["svg",{"viewBox":"0 0 120 140","style":"position: absolute; left: 520px; top: 300px; width: 70px; height: 82px; transform: rotate(8deg)"},[["path",{"d":"M60 136 C10 100 6 70 18 50 Q22 30 14 12 Q32 26 34 44 Q38 22 50 6 Q54 28 60 40 Q68 22 82 8 Q84 30 88 44 Q96 26 108 14 Q104 34 104 52 C114 74 108 102 60 136 Z","fill":"#FFB8D9","stroke":"#FFFFFF","stroke-width":"6"},[]],["path",{"d":"M60 122 C30 100 28 80 40 72 C50 66 58 72 60 78 C62 72 70 66 80 72 C92 80 90 100 60 122 Z","fill":"#E8344E"},[]]]],["div",{"style":"position: absolute; left: 520px; top: 80px; width: 60px; height: 44px; border-radius: 22px; background: #A6E22E; transform: rotate(-10deg); display: flex; align-items: center; justify-content: center; font-family: Shrikhand, cursive; font-size: 12px; color: #141414; border: 3px solid #FFFFFF"},["wow"]]]],["div",{"class":"p","aria-hidden":"true","style":"width: 600px; height: 400px; transform: translate(-50%,-50%) translate3d(-750px,-520px,-210px) rotateX(90deg); background-color: {{c.roof}}"},[]],["div",{"class":"p brick","aria-hidden":"true","style":"width: 600px; height: 560px; transform: translate(-50%,-50%) translate3d(750px,-280px,-10px); background-color: {{c.nB}}"},[["div",{"style":"position: absolute; left: 70px; top: 70px; width: 140px; height: 180px; background: {{c.darkGlass}}; border: 10px solid #FFFFFF"},[]],["div",{"style":"position: absolute; left: 390px; top: 70px; width: 140px; height: 180px; background: {{c.darkGlass}}; border: 10px solid #FFFFFF"},[]],["div",{"style":"position: absolute; left: 60px; bottom: 0; width: 480px; height: 230px; background: repeating-linear-gradient(0deg, #A8A8A6 0 6px, #8E8E8C 6px 12px); border: 8px solid #5A5A58; border-bottom: 0"},[]]]],["div",{"class":"p","aria-hidden":"true","style":"width: 600px; height: 400px; transform: translate(-50%,-50%) translate3d(750px,-560px,-210px) rotateX(90deg); background-color: {{c.roof}}"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 72px; height: 260px; transform: translate(-50%,-50%) translate3d(-794px,-356px,-3.5px); display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none"},[["span",{"style":"font-family: Rye, serif; font-size: 22px; line-height: 1.05; color: #FFF5F8; text-shadow: 2px 2px 0 #8E1450"},["T"]],["span",{"style":"font-family: Rye, serif; font-size: 22px; line-height: 1.05; color: #FFF5F8; text-shadow: 2px 2px 0 #8E1450"},["A"]],["span",{"style":"font-family: Rye, serif; font-size: 22px; line-height: 1.05; color: #FFF5F8; text-shadow: 2px 2px 0 #8E1450"},["T"]],["span",{"style":"font-family: Rye, serif; font-size: 22px; line-height: 1.05; color: #FFF5F8; text-shadow: 2px 2px 0 #8E1450"},["T"]],["span",{"style":"font-family: Rye, serif; font-size: 22px; line-height: 1.05; color: #FFF5F8; text-shadow: 2px 2px 0 #8E1450"},["O"]],["span",{"style":"font-family: Rye, serif; font-size: 22px; line-height: 1.05; color: #FFF5F8; text-shadow: 2px 2px 0 #8E1450"},["O"]],["span",{"style":"font-family: Rye, serif; font-size: 22px; line-height: 1.05; color: #FFF5F8; text-shadow: 2px 2px 0 #8E1450"},["S"]],["span",{"style":"font-family: Rye, serif; font-size: 11px; color: #FFF5F8; text-shadow: 1px 1px 0 #8E1450; margin-top: 4px"},["HERE"]]]],["div",{"class":"p","aria-hidden":"true","style":"width: 72px; height: 260px; transform: translate(-50%,-50%) translate3d(-536px,-356px,-3.5px); display: flex; align-items: center; justify-content: center; pointer-events: none"},[["span",{"style":"writing-mode: vertical-rl; transform: rotate(180deg); font-family: Shrikhand, cursive; font-size: 30px; color: #2B3FD6"},["stay inked"]]]],["div",{"class":"p","aria-hidden":"true","style":"width: 880px; height: 900px; transform: translate(-50%,-50%) translate3d(0px,-1px,-450px) rotateX(90deg); background: repeating-conic-gradient({{c.floorA}} 0 25%, {{c.floorB}} 0 50%); background-size: 120px 120px"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 880px; height: 900px; transform: translate(-50%,-50%) translate3d(0px,-460px,-450px) rotateX(90deg); background-color: {{c.ceiling}}"},[]],["div",{"class":"p w3","style":"width: 900px; height: 460px; transform: translate(-50%,-50%) translate3d(-440px,-230px,-450px) rotateY(90deg); background-color: {{c.interior}}"},[["div",{"style":"position: absolute; left: 0; right: 0; bottom: 0; height: 150px; background: #E0308A"},[]],["div",{"aria-hidden":"true","style":"position: absolute; left: 0; right: 0; top: 8px; height: 20px; background: radial-gradient(circle, {{c.fairy}} 0 4px, transparent 5px) 0 0 / 34px 20px; transform: translateZ(5px)"},[]],["div",{"style":"position: absolute; left: 150px; top: 30px; font-family: Shrikhand, cursive; font-size: 30px; color: #B5196A"},["pick your flash"]]]],["div",{"class":"p w3","style":"width: 900px; height: 460px; transform: translate(-50%,-50%) translate3d(440px,-230px,-450px) rotateY(-90deg); background-color: {{c.interior}}"},[["div",{"style":"position: absolute; left: 0; right: 0; bottom: 0; height: 150px; background: #E0308A"},[]],["div",{"aria-hidden":"true","style":"position: absolute; left: 0; right: 0; top: 8px; height: 20px; background: radial-gradient(circle, {{c.fairy}} 0 4px, transparent 5px) 0 0 / 34px 20px; transform: translateZ(5px)"},[]],["div",{"style":"position: absolute; left: 50px; top: 56px; width: 180px; padding: 16px 14px; box-sizing: border-box; background: #FFF5F8; border: 6px solid #141414; color: #141414; display: flex; flex-direction: column; gap: 6px; transform: translateZ(3px); box-shadow: 3px 4px 0 rgba(0,0,0,.18)"},[["span",{"style":"font-family: Rye, serif; font-size: 22px"},["AFTERCARE"]],["span",{"style":"font-size: 14px"},["wash it gently"]],["span",{"style":"font-size: 14px"},["keep it lightly moisturised"]],["span",{"style":"font-size: 14px"},["no soaking for a while"]],["span",{"style":"font-family: Shrikhand, cursive; font-size: 15px; color: #E0308A"},["ask Chino anything"]]]],["div",{"style":"position: absolute; left: 360px; top: 34px; width: 300px; text-align: center; transform: translateZ(16px)"},[["span",{"class":"flicker","style":"font-family: Shrikhand, cursive; font-size: 60px; color: #FFE8F2; text-shadow: 0 0 4px #FFFFFF, 0 0 12px {{c.neon}}, 0 0 28px {{c.neon}}, 0 0 50px {{c.neon}}"},["Chino's"]]]],["svg",{"viewBox":"0 0 120 140","style":"position: absolute; left: 730px; top: 76px; width: 130px; height: 152px; transform: translateZ(2px)"},[["path",{"d":"M60 136 C10 100 6 70 18 50 Q22 30 14 12 Q32 26 34 44 Q38 22 50 6 Q54 28 60 40 Q68 22 82 8 Q84 30 88 44 Q96 26 108 14 Q104 34 104 52 C114 74 108 102 60 136 Z","fill":"#FFB8D9","stroke":"#FFFFFF","stroke-width":"6"},[]],["path",{"d":"M60 122 C30 100 28 80 40 72 C50 66 58 72 60 78 C62 72 70 66 80 72 C92 80 90 100 60 122 Z","fill":"#E8344E"},[]],["text",{"x":"60","y":"64","text-anchor":"middle","font-family":"Shrikhand","font-size":"15","fill":"#B5196A"},["fresh ink"]]]]]],["div",{"class":"p w3","style":"width: 880px; height: 460px; transform: translate(-50%,-50%) translate3d(0px,-230px,-900px); background-color: {{c.interior}}"},[["div",{"style":"position: absolute; left: 0; right: 0; bottom: 0; height: 150px; background: #E0308A"},[]],["button",{"type":"button","class":"hot","onClick":"{{toggleFairy}}","aria-pressed":"{{fairyOn}}","aria-label":"{{fairyLabel}}","style":"position: absolute; left: 0; right: 0; top: 4px; height: 28px; padding: 0; border: 0; cursor: pointer; background: radial-gradient(circle, {{c.fairy}} 0 4px, transparent 5px) 0 4px / 34px 20px; transform: translateZ(5px)"},[]],["div",{"style":"position: absolute; left: 290px; top: 40px; width: 300px; height: 92px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; background: #141414; border: 3px solid #7FD3FF; border-radius: 18px; box-shadow: 0 0 10px #7FD3FF, 0 0 24px #3FA9FF, inset 0 0 10px #7FD3FF; transform: translateZ(14.5px)"},[["span",{"class":"flicker","style":"font-family: Rye, serif; font-size: 58px; color: #FFF0F6; text-shadow: 0 0 4px #FFFFFF, 0 0 12px {{c.neon}}, 0 0 28px {{c.neon}}, 0 0 50px {{c.neon}}"},["TATTOO"]]]],["div",{"style":"position: absolute; left: 205px; top: 144px; width: 170px; height: 166px; padding: 8px; box-sizing: border-box; background: #141414; border-radius: 10px; display: flex; flex-direction: column; gap: 6px; transform: translateZ(18.5px)"},[["div",{"style":"height: 118px; background: #FBFAF4; border-radius: 5px; box-shadow: 0 0 26px rgba(255,248,225,.55); display: flex; align-items: center; justify-content: center"},[["img",{"src":"{{light.img}}","alt":"{{light.name}}","style":"max-width: 140px; max-height: 108px; object-fit: contain; {{lightFilter}}"},[]]]],["div",{"role":"group","aria-label":"Light box mode","style":"display: flex; gap: 4px"},[["sc-for",{"list":"{{modes}}","as":"m"},[["button",{"type":"button","onClick":"{{m.pick}}","aria-pressed":"{{m.on}}","style":"{{m.style}}"},["{{m.label}}"]]]]]]]],["div",{"style":"position: absolute; left: 692px; bottom: 0; width: 126px; height: 300px; background: #141414; overflow: hidden; transform: translateZ(-1px)"},[["svg",{"viewBox":"0 0 100 100","preserveAspectRatio":"none","style":"position: absolute; left: 0; bottom: 0; width: 100%; height: 60%"},[["path",{"d":"M0 100 L0 52 Q6 38 3 22 Q15 36 14 54 Q22 28 16 6 Q32 30 28 54 Q36 40 40 30 Q42 50 45 60 Q52 32 49 12 Q64 36 58 58 Q67 44 72 24 Q78 48 72 64 Q81 50 86 36 Q90 56 86 70 Q94 56 100 44 L100 100 Z","fill":"#FF5DB1"},[]]]],["span",{"style":"position: absolute; left: 14px; right: 14px; top: 26px; padding: 4px; background: #FFF5F8; color: #141414; font-family: 'IBM Plex Mono', monospace; font-size: 11px; text-align: center; letter-spacing: 0.1em"},["STAFF ONLY"]]]]]],["div",{"class":"p psych-dark","aria-hidden":"true","style":"width: 300px; height: 300px; transform: translate(-50%,-50%) translate3d(-150px,-2px,-700px) rotateX(90deg); border-radius: 50%; opacity: .85"},[]],["sc-for",{"list":"{{figures}}","as":"fg"},[["div",{"class":"g","aria-hidden":"true","style":"{{fg.g}}"},[["sc-for",{"list":"{{fg.faces}}","as":"fc"},[["div",{"class":"p","style":"{{fc.s}}"},[]]]]]]]],["sc-for",{"list":"{{tiles}}","as":"t"},[["div",{"class":"g","style":"{{t.g}}"},[["sc-for",{"list":"{{t.sides}}","as":"fc"},[["div",{"class":"p","aria-hidden":"true","style":"{{fc.s}}"},[]]]],["button",{"type":"button","class":"p hot","onClick":"{{t.inspect}}","aria-label":"{{t.ariaLabel}}","style":"{{t.frontStyle}}"},[["img",{"src":"{{t.img}}","alt":"","style":"width: 100%; height: 100%; object-fit: contain; pointer-events: none"},[]]]]]]]],["sc-for",{"list":"{{wallPhotos}}","as":"ph"},[["button",{"type":"button","class":"p hot","onClick":"{{ph.view}}","aria-label":"{{ph.label}}","style":"{{ph.style}}"},[["div",{"style":"width: 150px; height: 182px; transform: scale(.31); transform-origin: 0 0; pointer-events: none"},[["div",{"style":"width: 150px; height: 182px; box-sizing: border-box; padding: 10px 10px 0 10px; background: #FFFDF8; box-shadow: 0 2px 0 rgba(0,0,0,.08)"},[["svg",{"viewBox":"0 0 130 130","width":"130","height":"130","aria-hidden":"true","style":"display: block"},[["rect",{"width":"130","height":"130","fill":"{{ph.bg}}"},[]],["circle",{"cx":"30","cy":"26","r":"34","fill":"#FFFFFF","opacity":".22"},[]],["path",{"d":"M0 114 H130 V130 H0 Z","fill":"#141414","opacity":".18"},[]],["path",{"d":"M44 74 Q65 66 86 74 L90 122 H40 Z","fill":"#F5F5F0"},[]],["rect",{"x":"41","y":"118","width":"48","height":"12","fill":"#3A5A8C"},[]],["rect",{"x":"34","y":"74","width":"15","height":"17","rx":"6","fill":"#F5F5F0"},[]],["rect",{"x":"36","y":"88","width":"10","height":"30","rx":"5","fill":"#D9A57E"},[]],["rect",{"x":"82","y":"71","width":"16","height":"15","rx":"6","fill":"#F5F5F0"},[]],["rect",{"x":"94","y":"72","width":"22","height":"11","rx":"5.5","fill":"#D9A57E"},[]],["rect",{"x":"102","y":"31","width":"17","height":"50","rx":"8","fill":"#D9A57E"},[]],["circle",{"cx":"110.5","cy":"29","r":"9","fill":"#D9A57E"},[]],["image",{"href":"{{ph.img}}","x":"103","y":"36","width":"15","height":"42","preserveAspectRatio":"xMidYMid meet","style":"mix-blend-mode: multiply"},[]],["rect",{"x":"59","y":"60","width":"12","height":"10","fill":"#C99470"},[]],["rect",{"x":"48","y":"30","width":"34","height":"36","rx":"15","fill":"#D9A57E"},[]],["circle",{"cx":"48","cy":"49","r":"4","fill":"#D9A57E"},[]],["circle",{"cx":"82","cy":"49","r":"4","fill":"#D9A57E"},[]],["path",{"d":"M47 44 Q45 24 64 23 Q85 22 83 42 Q79 33 70 34 Q60 30 52 37 Z","fill":"#2A1C14"},[]],["path",{"d":"M58 27 Q70 12 84 25 Q75 22 66 30 Z","fill":"#2A1C14"},[]],["path",{"d":"M54 42 Q58 40 61 42 M69 42 Q72 40 76 42","stroke":"#2A1C14","stroke-width":"1.6","fill":"none","stroke-linecap":"round"},[]],["circle",{"cx":"58","cy":"47","r":"2","fill":"#141414"},[]],["path",{"d":"M69 47 Q72 45 75 47","stroke":"#141414","stroke-width":"1.8","fill":"none","stroke-linecap":"round"},[]],["path",{"d":"M57 55 Q65 62 73 55","stroke":"#6A2A1A","stroke-width":"2","fill":"none","stroke-linecap":"round"},[]],["ellipse",{"cx":"54","cy":"53","rx":"3","ry":"1.6","fill":"#E0907A","opacity":".6"},[]],["ellipse",{"cx":"77","cy":"53","rx":"3","ry":"1.6","fill":"#E0907A","opacity":".6"},[]],["path",{"d":"M95 14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z","fill":"#FFFFFF"},[]],["path",{"d":"M122 52 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z","fill":"#FFFFFF"},[]],["text",{"x":"124","y":"125","text-anchor":"end","font-family":"IBM Plex Mono, monospace","font-size":"7","fill":"#FF8A2A"},["{{ph.date}}"]]]],["div",{"style":"height: 42px; display: flex; flex-direction: column; justify-content: center; gap: 1px; padding: 0 2px"},[["span",{"style":"font-family: 'Permanent Marker', cursive; font-size: 13px; line-height: 1.1; color: #141414; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"},["Phil × {{ph.name}}"]],["span",{"style":"font-family: 'IBM Plex Mono', monospace; font-size: 8px; letter-spacing: .06em; color: #8A6A7A"},["INKED AT CHINO’S"]]]]]]]],["span",{"aria-hidden":"true","style":"position: absolute; left: 50%; top: -3px; width: 9px; height: 9px; margin-left: -4.5px; border-radius: 50%; background: #E0308A; box-shadow: 0 1px 0 rgba(0,0,0,.35)"},[]]]]]],["div",{"class":"p","aria-hidden":"true","style":"width: 232px; height: 30px; display: flex; align-items: center; justify-content: center; transform: translate(-50%,-50%) translate3d(433px,-398px,-134px) rotateY(-90deg); font-family: Rye, serif; font-size: 20px; letter-spacing: .04em; color: #FF5DB1; text-shadow: 0 0 6px rgba(255,93,177,.55)"},["Wall of Ink"]],["sc-if",{"value":"{{noPhotos}}"},[["div",{"class":"p","aria-hidden":"true","style":"width: 180px; height: 80px; display: flex; align-items: center; justify-content: center; text-align: center; transform: translate(-50%,-50%) translate3d(433px,-280px,-134px) rotateY(-90deg); padding: 10px; box-sizing: border-box; background: #FFFDF8; font-family: 'Permanent Marker', cursive; font-size: 13px; line-height: 1.25; color: #141414"},["Get Phil inked, snap his pic — it lands here"]]]],["div",{"class":"g","aria-hidden":"true","ref":"{{setGuy}}","style":"{{guyG}}"},[["sc-for",{"list":"{{guyParts}}","as":"fg"},[["div",{"class":"g","style":"{{fg.g}}"},[["sc-for",{"list":"{{fg.faces}}","as":"fc"},[["div",{"class":"p","style":"{{fc.s}}"},[]]]]]]]],["svg",{"class":"p","viewBox":"0 0 30 32","style":"{{guyFaceStyle}}"},[["path",{"d":"M7 10.5 Q10 8.6 13 9.8 M17 9.8 Q20 8.6 23 10.5","stroke":"#2A1C14","stroke-width":"1.9","fill":"none","stroke-linecap":"round"},[]],["ellipse",{"cx":"10.5","cy":"14","rx":"1.9","ry":"2.3","fill":"#141414"},[]],["ellipse",{"cx":"19.5","cy":"14","rx":"1.9","ry":"2.3","fill":"#141414"},[]],["circle",{"cx":"11.1","cy":"13.2","r":".6","fill":"#FFFFFF"},[]],["circle",{"cx":"20.1","cy":"13.2","r":".6","fill":"#FFFFFF"},[]],["path",{"d":"M15 15.5 Q16.6 19 14.6 19.6","stroke":"#B07850","stroke-width":"1.2","fill":"none","stroke-linecap":"round"},[]],["path",{"d":"M10.5 22.5 Q15 26.5 19.5 22.5","stroke":"#6A2A1A","stroke-width":"1.8","fill":"none","stroke-linecap":"round"},[]],["ellipse",{"cx":"7.5","cy":"19.5","rx":"2.4","ry":"1.3","fill":"#E0907A","opacity":".55"},[]],["ellipse",{"cx":"22.5","cy":"19.5","rx":"2.4","ry":"1.3","fill":"#E0907A","opacity":".55"},[]],["path",{"d":"M8 26 Q15 31 22 26","stroke":"#5A3A28","stroke-width":".8","fill":"none","opacity":".35","stroke-dasharray":"1 1.4"},[]]]],["sc-if",{"value":"{{showDecal}}"},[["div",{"class":"p","style":"{{decalStyle}}"},[["img",{"ref":"{{setDecal}}","src":"{{decalImg}}","alt":"","style":"{{decalImgStyle}}"},[]]]]]]]],["div",{"class":"g","aria-hidden":"true","style":"transform: translate3d(-45px,0px,-645px) rotateY(-148deg)"},[["sc-for",{"list":"{{chinoParts}}","as":"fg"},[["div",{"class":"g","style":"{{fg.g}}"},[["sc-for",{"list":"{{fg.faces}}","as":"fc"},[["div",{"class":"p","style":"{{fc.s}}"},[]]]]]]]],["div",{"class":"g","style":"{{chinoArmStyle}}"},[["sc-for",{"list":"{{chinoArm}}","as":"fg"},[["div",{"class":"g","style":"{{fg.g}}"},[["sc-for",{"list":"{{fg.faces}}","as":"fc"},[["div",{"class":"p","style":"{{fc.s}}"},[]]]]]]]]]],["svg",{"class":"p","viewBox":"0 0 30 30","style":"width: 28px; height: 28px; transform: translate(-50%,-50%) translate3d(0px,-186px,9.5px) rotateX(-20deg)"},[["path",{"d":"M8 11 Q11 9.6 14 10.6 M17 10.6 Q20 9.6 23 11","stroke":"#141414","stroke-width":"1.3","fill":"none","stroke-linecap":"round"},[]],["path",{"d":"M8 15 Q11 17.4 14 15 M17 15 Q20 17.4 23 15","stroke":"#141414","stroke-width":"2","fill":"none","stroke-linecap":"round"},[]],["path",{"d":"M7.6 14.6 L4.6 12.2 M23.4 14.6 L26.4 12.2","stroke":"#141414","stroke-width":"1.5","stroke-linecap":"round"},[]],["path",{"d":"M15.5 16.5 Q16.8 19.6 15 20","stroke":"#D0A090","stroke-width":"1","fill":"none","stroke-linecap":"round"},[]],["path",{"d":"M12.4 23 Q15.5 21.6 18.6 23 Q15.5 25.6 12.4 23 Z","fill":"#B5196A"},[]],["ellipse",{"cx":"8.5","cy":"20.5","rx":"2.4","ry":"1.3","fill":"#F2A0B8","opacity":".7"},[]],["ellipse",{"cx":"22.5","cy":"20.5","rx":"2.4","ry":"1.3","fill":"#F2A0B8","opacity":".7"},[]],["circle",{"cx":"18.8","cy":"19.6","r":".7","fill":"#C8C8D0"},[]]]],["sc-if",{"value":"{{inking}}"},[["div",{"class":"p","style":"padding: 4px 12px; background: #FFFFFF; color: #141414; border: 3px solid #141414; border-radius: 16px; font-family: Shrikhand, cursive; font-size: 18px; white-space: nowrap; transform: translate(-50%,-50%) translate3d(0px,-270px,0px) rotateY(-60deg)"},["bzzzz…"]]]]]],["sc-for",{"list":"{{clickables}}","as":"cg"},[["div",{"class":"g","style":"{{cg.g}}"},[["sc-for",{"list":"{{cg.faces}}","as":"cf"},[["button",{"type":"button","class":"p hot","tabIndex":"{{cf.tab}}","aria-hidden":"{{cf.hidden}}","aria-label":"{{cg.label}}","aria-pressed":"{{cg.on}}","onClick":"{{cg.click}}","style":"{{cf.s}}"},[]]]]]]]],["svg",{"class":"p","aria-hidden":"true","viewBox":"0 0 40 40","style":"width: 38px; height: 38px; transform: translate(-50%,-50%) translate3d(-190px,-194px,106.5px)"},[["path",{"d":"M9 20 Q13 23 17 20 M23 20 Q27 23 31 20","stroke":"#141414","stroke-width":"2","fill":"none","stroke-linecap":"round"},[]],["path",{"d":"M8.5 19.5 L5.5 16.5 M31.5 19.5 L34.5 16.5","stroke":"#141414","stroke-width":"1.6","stroke-linecap":"round"},[]],["ellipse",{"cx":"20","cy":"31","rx":"4.4","ry":"2.2","fill":"#5A1030"},[]],["ellipse",{"cx":"11","cy":"26","rx":"3.4","ry":"1.8","fill":"#F2B8C0"},[]],["ellipse",{"cx":"29","cy":"26","rx":"3.4","ry":"1.8","fill":"#F2B8C0"},[]]]],["div",{"class":"p","aria-hidden":"true","style":"width: 900px; height: 900px; transform: translate(-50%,-50%) translate3d(0px,-640px,-450px) rotateX(90deg); background-color: {{c.roof}}"},[]],["sc-for",{"list":"{{signLayers}}","as":"sl"},[["div",{"class":"p","aria-hidden":"true","style":"{{sl.s}}"},[["span",{"style":"{{sl.t}}"},["CHINO'S TATTOO"]]]]]],["div",{"class":"p","style":"width: 240px; height: 34px; transform: translate(-50%,-50%) translate3d(0px,-490px,27.5px); display: flex; align-items: center; justify-content: center; pointer-events: none"},[["span",{"style":"font-family: 'IBM Plex Mono', monospace; font-size: 15px; font-weight: 500; letter-spacing: 0.4em; color: #FF8FC4"},["STUDIO"]]]],["div",{"class":"p","aria-hidden":"true","style":"width: 780px; height: 6px; transform: translate(-50%,-50%) translate3d(-55px,-440px,63px); background: repeating-linear-gradient(90deg, {{c.led}} 0 8px, transparent 8px 16px); box-shadow: 0 0 14px {{c.ledGlow}}, 0 0 34px {{c.ledGlow}}"},[]],["div",{"class":"p","style":"width: 488px; height: 368px; transform: translate(-50%,-50%) translate3d(-150px,-270px,-8px); background: {{c.glass}}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; pointer-events: none"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 54px; line-height: 1; color: #FF5DB1; text-shadow: -2px -2px 0 #FFFFFF, 2px -2px 0 #FFFFFF, -2px 2px 0 #FFFFFF, 2px 2px 0 #FFFFFF, 5px 5px 0 #2B3FD6"},["you a"]],["span",{"style":"font-family: Shrikhand, cursive; font-size: 84px; line-height: 1.05; color: #E0308A; text-shadow: -3px -3px 0 #FFFFFF, 3px -3px 0 #FFFFFF, -3px 3px 0 #FFFFFF, 3px 3px 0 #FFFFFF, 7px 7px 0 #5FC8F0"},["hotmess"]],["span",{"style":"margin-top: 10px; font-family: Rye, serif; font-size: 28px; letter-spacing: 0.12em; color: #FFF5F8; text-shadow: 3px 3px 0 #8E1450"},["CHINO TATTOO DESIGN"]],["div",{"class":"sheen","style":"position: absolute; inset: 0"},[]]]],["div",{"class":"p","aria-hidden":"true","style":"width: 100px; height: 46px; transform: translate(-50%,-50%) translate3d(390px,-176px,24.5px) rotate(-6deg); padding: 8px 4px; background: #A6E22E; color: #141414; border-radius: 28px; border: 4px solid #FFFFFF; text-align: center; font-family: Shrikhand, cursive; font-size: 15px; line-height: 1.05; display: flex; align-items: center; justify-content: center"},["no bad vibes"]],["div",{"class":"p","aria-hidden":"true","style":"width: 40px; height: 400px; transform: translate(-50%,-50%) translate3d(160px,-200px,-20px) rotateY(90deg); background: {{c.facadeDark}}"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 40px; height: 400px; transform: translate(-50%,-50%) translate3d(330px,-200px,-20px) rotateY(90deg); background: {{c.facadeDark}}"},[]],["div",{"class":"p checker","aria-hidden":"true","style":"width: 170px; height: 70px; transform: translate(-50%,-50%) translate3d(245px,-2px,35px) rotateX(90deg); border: 8px solid #E0308A; display: flex; align-items: center; justify-content: center"},[["span",{"style":"padding: 2px 10px; background: #E0308A; font-family: Shrikhand, cursive; font-size: 20px; color: #FFF5F8; transform: rotate(180deg)"},["Chino's"]]]],["button",{"type":"button","class":"p","onClick":"{{toggleDoor}}","aria-pressed":"{{doorOpen}}","aria-label":"{{doorLabel}}","style":"width: 170px; height: 400px; padding: 0; cursor: pointer; transform-style: preserve-3d; transform-origin: 0% 50%; transform: translate(-50%,-50%) translate3d(245px,-200px,-40px) rotateY({{doorAngle}}deg); transition: transform 1.1s cubic-bezier(.3,.7,.2,1); background: #141414; border: 8px solid #E0308A"},[["svg",{"aria-hidden":"true","viewBox":"0 0 100 100","preserveAspectRatio":"none","style":"position: absolute; left: 0; bottom: 0; width: 100%; height: 62%"},[["path",{"d":"M0 100 L0 52 Q6 38 3 22 Q15 36 14 54 Q22 28 16 6 Q32 30 28 54 Q36 40 40 30 Q42 50 45 60 Q52 32 49 12 Q64 36 58 58 Q67 44 72 24 Q78 48 72 64 Q81 50 86 36 Q90 56 86 70 Q94 56 100 44 L100 100 Z","fill":"#FF5DB1"},[]]]],["span",{"style":"position: absolute; left: 16px; right: 16px; top: 16px; height: 150px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: {{c.doorGlass}}; border: 4px solid #E0308A"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 18px; color: #FF8FC4"},["Chino's"]],["span",{"class":"flicker","style":"font-family: Rye, serif; font-size: 40px; color: #FFE8F2; text-shadow: 0 0 4px #FFFFFF, 0 0 10px #FF3BA0, 0 0 24px #FF3BA0, 0 0 44px #FF3BA0"},["OPEN"]]]],["span",{"style":"position: absolute; left: 34px; right: 34px; top: 184px; padding: 4px 0; background: #D8D8DC; color: #141414; font-family: 'IBM Plex Mono', monospace; font-weight: 500; font-size: 13px; letter-spacing: 0.24em; text-align: center; transform: translateZ(3px)"},["PUSH"]],["span",{"aria-hidden":"true","style":"position: absolute; top: -8px; left: calc(100% + 8px); width: 10px; height: calc(100% + 16px); background: #8E1450; transform-origin: 0 50%; transform: rotateY(90deg)"},[]],["span",{"aria-hidden":"true","style":"position: absolute; top: -8px; left: -18px; width: 10px; height: calc(100% + 16px); background: #8E1450; transform-origin: 100% 50%; transform: rotateY(-90deg)"},[]],["span",{"aria-hidden":"true","style":"position: absolute; top: -18px; left: -8px; width: calc(100% + 16px); height: 10px; background: #A01A5C; transform-origin: 50% 100%; transform: rotateX(90deg)"},[]],["span",{"aria-hidden":"true","style":"position: absolute; top: -8px; left: -8px; width: calc(100% + 16px); height: calc(100% + 16px); background: #2A1420; transform: translateZ(-10px)"},[]]]],["div",{"class":"g","style":"transform: translate3d(410px,-430px,24px)"},[["div",{"class":"p","aria-hidden":"true","style":"width: 150px; height: 6px; transform: translate(-50%,-50%) translate3d(0px,0px,75px) rotateY(90deg); background: #141414"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 150px; height: 6px; transform: translate(-50%,-50%) translate3d(0px,0px,75px) rotateY(90deg) rotateX(90deg); background: #2A2A2A"},[]],["div",{"class":"g","style":"transform: translate3d(0px,0px,100px)"},[["div",{"class":"swing"},[["div",{"class":"p","aria-hidden":"true","style":"width: 2px; height: 16px; transform: translate(-50%,-50%) translate3d(0px,8px,-28px); background: #141414"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 2px; height: 16px; transform: translate(-50%,-50%) translate3d(0px,8px,28px); background: #141414"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 10px; height: 262px; transform: translate(-50%,-50%) translate3d(0px,151px,-47px); background: #8E1450; border-radius: 5px"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 10px; height: 262px; transform: translate(-50%,-50%) translate3d(0px,151px,47px); background: #8E1450; border-radius: 5px"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 10px; height: 80px; transform: translate(-50%,-50%) translate3d(0px,18px,0px) rotateX(90deg); background: #A01A5C; border-radius: 5px"},[]],["div",{"class":"p","aria-hidden":"true","style":"width: 10px; height: 80px; transform: translate(-50%,-50%) translate3d(0px,284px,0px) rotateX(90deg); background: #6A1446; border-radius: 5px"},[]],["div",{"class":"p psych-dark","aria-hidden":"true","style":"width: 96px; height: 270px; transform: translate(-50%,-50%) translate3d(5px,151px,0px) rotateY(90deg); backface-visibility: hidden; border: 4px solid #FFF5F8; border-radius: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 17px; color: #A6E22E; text-shadow: 2px 2px 0 #141414; margin-bottom: 4px"},["Chino's"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["T"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["A"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["T"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["T"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["O"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["O"]]]],["div",{"class":"p psych-dark","aria-hidden":"true","style":"width: 96px; height: 270px; transform: translate(-50%,-50%) translate3d(-5px,151px,0px) rotateY(-90deg); backface-visibility: hidden; border: 4px solid #FFF5F8; border-radius: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 17px; color: #A6E22E; text-shadow: 2px 2px 0 #141414; margin-bottom: 4px"},["Chino's"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["T"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["A"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["T"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["T"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["O"]],["span",{"style":"font-family: Rye, serif; font-size: 32px; line-height: 1.02; color: #FFF5F8; text-shadow: 2px 2px 0 #141414"},["O"]]]]]]]]]],["button",{"type":"button","class":"p","onClick":"{{patPuppy}}","aria-label":"Pat the puppy","style":"width: 76px; height: 110px; padding: 0; background: transparent; border: 0; cursor: pointer; transform: translate(-50%,-50%) translate3d(-60px,-118px,136px)"},[]],["sc-if",{"value":"{{woof}}"},[["div",{"class":"p","aria-hidden":"true","style":"padding: 6px 14px; background: #FFFFFF; color: #141414; border: 3px solid #141414; border-radius: 18px; font-family: Shrikhand, cursive; font-size: 20px; white-space: nowrap; transform: translate(-50%,-50%) translate3d(-40px,-200px,100px)"},["woof! ♥"]]]],["button",{"type":"button","class":"p hot","onClick":"{{openDaily}}","aria-label":"{{dailyLabel}}","style":"width: 120px; height: 182px; padding: 8px 6px; cursor: pointer; transform: translate(-50%,-50%) translate3d(-560px,-95px,275px) rotateX(12deg) translateZ(3.4px); background: #1F1A1E; border: 0; display: flex; flex-direction: column; align-items: center; justify-content: space-between"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 16px; line-height: 1; color: #FFB8D9; text-align: center"},["flash of the day"]],["img",{"src":"{{daily.img}}","alt":"","style":"width: 96px; height: 96px; object-fit: contain; filter: invert(1) grayscale(1)"},[]],["span",{"style":"font-family: Rye, serif; font-size: 13px; color: #FFF5F8; text-transform: uppercase; text-align: center"},["{{daily.name}}"]]]]]],["span",{"aria-hidden":"true","style":"position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: rgba(255,255,255,.85); box-shadow: 0 0 0 2px rgba(20,6,14,.5); pointer-events: none"},[]]]],["sc-if",{"value":"{{hasToast}}"},[["div",{"role":"status","style":"position: absolute; left: 50%; top: 22px; transform: translateX(-50%); max-width: min(560px, calc(100% - 380px)); padding: 12px 18px; background: #FFF5F8; color: #141414; border: 3px solid #141414; border-radius: 18px; box-shadow: 4px 4px 0 #FF5DB1; font-size: 15px; line-height: 1.45; animation: pop .25s ease; pointer-events: none"},["{{toast}}"]]]],["sc-if",{"value":"{{inking}}"},[["div",{"style":"position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%); width: min(360px, calc(100% - 32px)); padding: 10px 14px; background: rgba(26,14,22,.9); border-radius: 14px; display: flex; flex-direction: column; gap: 8px; pointer-events: none"},[["span",{"style":"font-family: 'IBM Plex Mono', monospace; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #FFB8D9"},["Chino is inking {{inkName}}"]],["div",{"style":"height: 8px; background: #3A2232; border-radius: 999px; overflow: hidden"},[["div",{"ref":"{{setBar}}","style":"{{barStyle}}"},[]]]]]]]],["div",{"style":"position: absolute; left: 20px; top: 18px; display: flex; align-items: baseline; gap: 10px; padding: 8px 16px; background: rgba(26,14,22,.78); border-radius: 999px; pointer-events: none"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 24px; line-height: 1; color: #FF5DB1"},["Chino's"]],["span",{"style":"font-family: Rye, serif; font-size: 18px; line-height: 1; color: #FFF5F8"},["Tattoo Studio"]]]],["sc-if",{"value":"{{showKeys}}"},[["div",{"aria-label":"Keyboard controls","style":"position: absolute; left: 20px; top: 66px; display: flex; flex-direction: column; gap: 7px; padding: 12px 14px 12px 14px; background: rgba(26,14,22,.82); border-radius: 14px; font-size: 12px; color: #FFE4F0"},[["button",{"type":"button","onClick":"{{hideKeys}}","aria-label":"Hide keyboard controls","title":"Hide","style":"position: absolute; right: 2px; top: 2px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; padding: 0; background: transparent; border: 0; color: #C9A3B8; cursor: pointer"},[["svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]],["sc-for",{"list":"{{keyRows}}","as":"kr"},[["div",{"style":"display: flex; align-items: center; gap: 4px; padding-right: 22px"},[["sc-for",{"list":"{{kr.keys}}","as":"k"},[["span",{"style":"display: inline-flex; align-items: center; justify-content: center; min-width: 22px; height: 22px; padding: 0 5px; box-sizing: border-box; border: 1.5px solid #FFE4F0; border-bottom-width: 3px; border-radius: 5px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 500; color: #FFF5F8"},["{{k}}"]]]],["span",{"style":"margin-left: 6px; color: #E8CADA"},["{{kr.label}}"]]]]]]]]]],["sc-if",{"value":"{{keysHidden}}"},[["button",{"type":"button","onClick":"{{showKeysFn}}","aria-label":"Show keyboard controls","title":"Keyboard controls","style":"position: absolute; left: 20px; top: 66px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; padding: 0; background: rgba(26,14,22,.82); border: 0; border-radius: 12px; color: #FFE4F0; cursor: pointer"},[["svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8"},[]]]]]]]],["div",{"aria-hidden":"true","style":"position: absolute; right: 18px; top: 18px; width: 150px; height: 150px; box-sizing: border-box; padding: 8px; background: rgba(26,14,22,.78); border-radius: 12px; pointer-events: none"},[["div",{"style":"position: relative; width: 134px; height: 134px; background: #55555A; border-radius: 6px; overflow: hidden"},[["span",{"style":"position: absolute; left: 0; right: 0; top: 58px; height: 26px; background: #C9C2B6"},[]],["span",{"style":"position: absolute; left: 3px; top: 23px; width: 37px; height: 35px; background: #D8CBB2"},[]],["span",{"style":"position: absolute; left: 94px; top: 23px; width: 37px; height: 35px; background: #ECE7E3"},[]],["span",{"style":"position: absolute; left: 40px; top: 3px; width: 54px; height: 55px; background: #FFB8D9; box-shadow: inset 0 0 0 2px #E0308A"},[]],["span",{"style":"position: absolute; left: 77px; top: 56px; width: 10px; height: 4px; background: {{doorMapColor}}"},[]],["span",{"ref":"{{setMap}}","style":"{{mapDot}}"},[["span",{"style":"position: absolute; left: 2px; top: -8px; width: 2px; height: 10px; background: #FFFFFF"},[]]]]]]]],["sc-if",{"value":"{{showToolbar}}"},[["div",{"role":"toolbar","aria-label":"Controls","style":"position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); max-width: calc(100% - 24px); display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px; padding: 0; background: transparent"},[["sc-for",{"list":"{{toolbar}}","as":"b"},[["sc-if",{"value":"{{b.sep}}"},[["span",{"aria-hidden":"true","style":"width: 8px; height: 1px"},[]]]],["sc-if",{"value":"{{b.btn}}"},[["button",{"type":"button","class":"tb","title":"{{b.label}}","onClick":"{{b.click}}","onPointerDown":"{{b.down}}","onPointerUp":"{{b.up}}","onPointerLeave":"{{b.up}}","onPointerCancel":"{{b.up}}","aria-label":"{{b.label}}","aria-pressed":"{{b.pressed}}","style":"{{b.style}}"},[["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"{{b.icon}}"},[]]]]]]]]]]]]]],["sc-if",{"value":"{{showInspect}}"},[["div",{"style":"position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(20,6,14,.55)"},[["div",{"role":"dialog","aria-label":"{{sel.name}}","style":"position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 24px; width: 760px; max-width: calc(100% - 32px); max-height: calc(100% - 48px); overflow: auto; padding: 26px; box-sizing: border-box; background: #FFF5F8; border: 10px solid #141414; color: #141414; box-shadow: 0 24px 48px rgba(0,0,0,.6)"},[["button",{"type":"button","onClick":"{{closeInspect}}","aria-label":"Close","title":"Close","style":"position: absolute; right: 8px; top: 8px; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; padding: 0; background: transparent; border: 0; color: #141414; cursor: pointer"},[["svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]],["div",{"style":"flex: 1 1 300px; height: 380px; display: flex; align-items: center; justify-content: center; background: #FFFFFF; border: 2px solid #E0308A; padding: 12px; box-sizing: border-box"},[["img",{"src":"{{sel.img}}","alt":"{{sel.name}}","style":"max-width: 100%; max-height: 100%; object-fit: contain"},[]]]],["div",{"style":"flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 12px; padding-right: 20px"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 20px; color: #E0308A"},["from Chino's flash"]],["h2",{"style":"margin: 0; font-family: Rye, serif; font-weight: 400; font-size: 34px; line-height: 1.05; text-transform: uppercase"},["{{sel.name}}"]],["p",{"style":"margin: 0; font-size: 16px; line-height: 1.55"},["{{sel.notes}}"]],["sc-if",{"value":"{{busy}}"},[["p",{"style":"margin: 4px 0 0; font-size: 14px; color: #8E1450"},["Phil is already in Chino’s chair. Wait for this one to finish."]]]],["sc-if",{"value":"{{canInk}}"},[["button",{"type":"button","onClick":"{{inkIt}}","style":"align-self: flex-start; margin-top: 6px; min-height: 48px; padding: 0 22px; display: flex; align-items: center; gap: 10px; background: #141414; color: #FFF5F8; border: 0; border-radius: 999px; font-family: Shrikhand, cursive; font-size: 17px; cursor: pointer; box-shadow: 4px 4px 0 #FF5DB1"},[["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M14 4l6 6M4 20l7-7M10 8l6 6-4 4-6-6z"},[]]]],"Get this inked on Phil"]]]]]]]]]]]],["sc-if",{"value":"{{showLoader}}"},[["div",{"style":"position: absolute; inset: 0; z-index: 5; display: flex; align-items: center; justify-content: center; padding: 24px; box-sizing: border-box; background: #1A0E16"},[["div",{"style":"display: flex; flex-direction: column; align-items: center; gap: 22px; width: min(560px, 100%); text-align: center"},[["div",{"style":"display: flex; flex-direction: column; align-items: center; gap: 4px"},[["span",{"class":"flicker","style":"font-family: Shrikhand, cursive; font-size: clamp(56px, 10vw, 92px); line-height: 1; color: #FFE8F2; text-shadow: 0 0 4px #FFFFFF, 0 0 14px #FF3BA0, 0 0 32px #FF3BA0, 0 0 60px #FF3BA0"},["Chino's"]]]],["div",{"style":"width: 100%; max-width: 380px; display: flex; flex-direction: column; gap: 10px"},[["div",{"role":"progressbar","aria-label":"Loading the studio","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":"{{loadPct}}","style":"height: 12px; background: #3A2232; border-radius: 999px; overflow: hidden; box-shadow: inset 0 0 0 1px rgba(255,228,240,.15)"},[["div",{"style":"{{loadBarStyle}}"},[]]]]]],["button",{"type":"button","onClick":"{{enterStudio}}","disabled":"{{notLoaded}}","style":"{{enterStyle}}"},["{{enterLabel}}"]]]]]]]],["sc-if",{"value":"{{showDone}}"},[["div",{"style":"position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(20,6,14,.45)"},[["div",{"role":"dialog","aria-label":"Fresh ink","style":"position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 24px; width: 700px; max-width: calc(100% - 32px); max-height: calc(100% - 48px); overflow: auto; padding: 26px; box-sizing: border-box; background: #FFF5F8; border: 10px solid #141414; color: #141414; box-shadow: 0 24px 48px rgba(0,0,0,.6)"},[["div",{"style":"flex: 1 1 280px; height: 340px; display: flex; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 40%, #E8B28E, #D9A57E 70%); border-radius: 160px 160px 120px 120px; padding: 40px; box-sizing: border-box"},[["img",{"src":"{{doneImg}}","alt":"{{doneName}} inked on Phil's arm","style":"max-width: 100%; max-height: 100%; object-fit: contain; mix-blend-mode: multiply"},[]]]],["div",{"style":"flex: 1 1 240px; min-width: 0; display: flex; flex-direction: column; gap: 12px"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 30px; line-height: 1; color: #E0308A"},["Fresh ink!"]],["h2",{"style":"margin: 0; font-family: Rye, serif; font-weight: 400; font-size: 30px; line-height: 1.05; text-transform: uppercase"},["{{doneName}}"]],["p",{"style":"margin: 0; font-size: 16px; line-height: 1.55"},["Inked by Chino on Phil’s forearm. He’s wearing it out of the studio."]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; margin-top: 6px"},[["button",{"type":"button","onClick":"{{showOff}}","style":"min-height: 48px; padding: 0 22px; background: #141414; color: #FFF5F8; border: 0; border-radius: 999px; font-family: Shrikhand, cursive; font-size: 17px; cursor: pointer; box-shadow: 4px 4px 0 #FF5DB1"},["Phil, show it off"]],["button",{"type":"button","onClick":"{{snapPhoto}}","style":"min-height: 48px; padding: 0 20px; display: flex; align-items: center; gap: 8px; background: #FF5DB1; color: #141414; border: 0; border-radius: 999px; font-family: Shrikhand, cursive; font-size: 17px; cursor: pointer; box-shadow: 4px 4px 0 #141414"},[["svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linejoin":"round","aria-hidden":"true"},[["path",{"d":"M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"},[]]]],"Snap a photo"]],["button",{"type":"button","onClick":"{{anotherOne}}","style":"min-height: 48px; padding: 0 18px; background: transparent; color: #141414; border: 2px solid #141414; border-radius: 999px; font-family: Inter, sans-serif; font-size: 15px; font-weight: 600; cursor: pointer"},["Back to the flash wall"]]]]]]]]]]]],["sc-if",{"value":"{{snapOpen}}"},[["div",{"style":"position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(20,6,14,.55)"},[["div",{"role":"dialog","aria-label":"Phil’s photo","style":"display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 30px; width: 660px; max-width: calc(100% - 32px); max-height: calc(100% - 48px); overflow: auto; padding: 28px; box-sizing: border-box; background: #FFF5F8; border: 10px solid #141414; color: #141414; box-shadow: 0 24px 48px rgba(0,0,0,.6)"},[["div",{"style":"{{snapFrameStyle}}"},[["div",{"style":"width: 150px; height: 182px; transform: scale(1.7); transform-origin: 0 0"},[["div",{"style":"width: 150px; height: 182px; box-sizing: border-box; padding: 10px 10px 0 10px; background: #FFFDF8; box-shadow: 0 2px 0 rgba(0,0,0,.08)"},[["svg",{"viewBox":"0 0 130 130","width":"130","height":"130","aria-hidden":"true","style":"display: block"},[["rect",{"width":"130","height":"130","fill":"{{snapBg}}"},[]],["circle",{"cx":"30","cy":"26","r":"34","fill":"#FFFFFF","opacity":".22"},[]],["path",{"d":"M0 114 H130 V130 H0 Z","fill":"#141414","opacity":".18"},[]],["path",{"d":"M44 74 Q65 66 86 74 L90 122 H40 Z","fill":"#F5F5F0"},[]],["rect",{"x":"41","y":"118","width":"48","height":"12","fill":"#3A5A8C"},[]],["rect",{"x":"34","y":"74","width":"15","height":"17","rx":"6","fill":"#F5F5F0"},[]],["rect",{"x":"36","y":"88","width":"10","height":"30","rx":"5","fill":"#D9A57E"},[]],["rect",{"x":"82","y":"71","width":"16","height":"15","rx":"6","fill":"#F5F5F0"},[]],["rect",{"x":"94","y":"72","width":"22","height":"11","rx":"5.5","fill":"#D9A57E"},[]],["rect",{"x":"102","y":"31","width":"17","height":"50","rx":"8","fill":"#D9A57E"},[]],["circle",{"cx":"110.5","cy":"29","r":"9","fill":"#D9A57E"},[]],["image",{"href":"{{snapImg}}","x":"103","y":"36","width":"15","height":"42","preserveAspectRatio":"xMidYMid meet","style":"mix-blend-mode: multiply"},[]],["rect",{"x":"59","y":"60","width":"12","height":"10","fill":"#C99470"},[]],["rect",{"x":"48","y":"30","width":"34","height":"36","rx":"15","fill":"#D9A57E"},[]],["circle",{"cx":"48","cy":"49","r":"4","fill":"#D9A57E"},[]],["circle",{"cx":"82","cy":"49","r":"4","fill":"#D9A57E"},[]],["path",{"d":"M47 44 Q45 24 64 23 Q85 22 83 42 Q79 33 70 34 Q60 30 52 37 Z","fill":"#2A1C14"},[]],["path",{"d":"M58 27 Q70 12 84 25 Q75 22 66 30 Z","fill":"#2A1C14"},[]],["path",{"d":"M54 42 Q58 40 61 42 M69 42 Q72 40 76 42","stroke":"#2A1C14","stroke-width":"1.6","fill":"none","stroke-linecap":"round"},[]],["circle",{"cx":"58","cy":"47","r":"2","fill":"#141414"},[]],["path",{"d":"M69 47 Q72 45 75 47","stroke":"#141414","stroke-width":"1.8","fill":"none","stroke-linecap":"round"},[]],["path",{"d":"M57 55 Q65 62 73 55","stroke":"#6A2A1A","stroke-width":"2","fill":"none","stroke-linecap":"round"},[]],["ellipse",{"cx":"54","cy":"53","rx":"3","ry":"1.6","fill":"#E0907A","opacity":".6"},[]],["ellipse",{"cx":"77","cy":"53","rx":"3","ry":"1.6","fill":"#E0907A","opacity":".6"},[]],["path",{"d":"M95 14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z","fill":"#FFFFFF"},[]],["path",{"d":"M122 52 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4z","fill":"#FFFFFF"},[]],["text",{"x":"124","y":"125","text-anchor":"end","font-family":"IBM Plex Mono, monospace","font-size":"7","fill":"#FF8A2A"},["{{snapDate}}"]]]],["div",{"style":"height: 42px; display: flex; flex-direction: column; justify-content: center; gap: 1px; padding: 0 2px"},[["span",{"style":"font-family: 'Permanent Marker', cursive; font-size: 13px; line-height: 1.1; color: #141414; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"},["Phil × {{snapName}}"]],["span",{"style":"font-family: 'IBM Plex Mono', monospace; font-size: 8px; letter-spacing: .06em; color: #8A6A7A"},["INKED AT CHINO’S"]]]]]]]]]],["div",{"style":"flex: 1 1 220px; min-width: 0; display: flex; flex-direction: column; gap: 12px"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 30px; line-height: 1; color: #E0308A"},["{{snapTitle}}"]],["p",{"style":"margin: 0; font-size: 16px; line-height: 1.55"},["{{snapCopy}}"]],["div",{"style":"display: flex; flex-wrap: wrap; gap: 10px; margin-top: 6px"},[["sc-if",{"value":"{{snapNew}}"},[["button",{"type":"button","onClick":"{{pinSnap}}","style":"min-height: 48px; padding: 0 22px; background: #141414; color: #FFF5F8; border: 0; border-radius: 999px; font-family: Shrikhand, cursive; font-size: 17px; cursor: pointer; box-shadow: 4px 4px 0 #FF5DB1"},["Pin it to the wall"]]]],["sc-if",{"value":"{{snapView}}"},[["button",{"type":"button","onClick":"{{unpinSnap}}","style":"min-height: 48px; padding: 0 18px; background: transparent; color: #141414; border: 2px solid #141414; border-radius: 999px; font-family: Inter, sans-serif; font-size: 15px; font-weight: 600; cursor: pointer"},["Take it down"]]]],["button",{"type":"button","onClick":"{{closeSnap}}","style":"min-height: 48px; padding: 0 18px; background: transparent; color: #141414; border: 2px solid #141414; border-radius: 999px; font-family: Inter, sans-serif; font-size: 15px; font-weight: 600; cursor: pointer"},["{{snapCloseLabel}}"]]]]]]]]]]]],["sc-if",{"value":"{{flash}}"},[["div",{"aria-hidden":"true","style":"position: absolute; inset: 0; z-index: 8; background: #FFFFFF; pointer-events: none; animation: camflash .75s ease-out forwards"},[]]]],["sc-if",{"value":"{{showDaily}}"},[["div",{"style":"position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(20,6,14,.55)"},[["div",{"role":"dialog","aria-label":"Flash of the day","style":"position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 22px; width: 680px; max-width: calc(100% - 32px); max-height: calc(100% - 48px); overflow: auto; padding: 24px; box-sizing: border-box; background: #1F1A1E; border: 12px solid #FF85BE; color: #FFF5F8; box-shadow: 0 24px 48px rgba(0,0,0,.6)"},[["button",{"type":"button","onClick":"{{closeDaily}}","aria-label":"Close","title":"Close","style":"position: absolute; right: 6px; top: 6px; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; padding: 0; background: transparent; border: 0; color: #FFF5F8; cursor: pointer"},[["svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","stroke-linecap":"round","aria-hidden":"true"},[["path",{"d":"M6 6l12 12M18 6L6 18"},[]]]]]],["div",{"style":"flex: 1 1 260px; height: 320px; display: flex; align-items: center; justify-content: center; background: #FFFFFF; padding: 10px; box-sizing: border-box"},[["img",{"src":"{{daily.img}}","alt":"{{daily.name}}","style":"max-width: 100%; max-height: 100%; object-fit: contain"},[]]]],["div",{"style":"flex: 1 1 220px; min-width: 0; display: flex; flex-direction: column; gap: 10px; padding-right: 20px"},[["span",{"style":"font-family: Shrikhand, cursive; font-size: 22px; color: #FFB8D9"},["flash of the day"]],["h2",{"style":"margin: 0; font-family: Rye, serif; font-weight: 400; font-size: 32px; line-height: 1.05; text-transform: uppercase"},["{{daily.name}}"]],["p",{"style":"margin: 0; font-size: 16px; line-height: 1.55"},["{{daily.notes}}"]]]]]]]]]]]]];
  var HOLE = /\{\{\s*([\w.$]+)\s*\}\}/g;
  function get(scope, path) {
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function val(str, scope) {
    var m = /^\{\{\s*([\w.$]+)\s*\}\}$/.exec(str);
    if (m) return get(scope, m[1]);
    if (str.indexOf('{{') < 0) return str;
    return str.replace(HOLE, function (_, p) { var x = get(scope, p); return x == null ? '' : String(x); });
  }
  function kids(list, scope) {
    var out = [];
    for (var i = 0; i < list.length; i++) { var r = node(list[i], scope); if (Array.isArray(r)) out.push.apply(out, r); else if (r != null) out.push(r); }
    return out;
  }
  function node(n, scope) {
    if (typeof n === 'string') return val(n, scope);
    var tag = n[0], a = n[1], c = n[2];
    if (tag === 'sc-if') return h(preact.Fragment, null, val(a.value, scope) ? kids(c, scope) : null);
    if (tag === 'sc-for') {
      var list = val(a.list, scope) || [], as = a.as || 'item', res = [];
      for (var i = 0; i < list.length; i++) {
        var sc = Object.create(scope); sc[as] = list[i];
        var k = kids(c, sc);
        for (var j = 0; j < k.length; j++) if (k[j] && typeof k[j] === 'object' && k[j].key == null) k[j].key = i + ':' + j;
        res.push.apply(res, k);
      }
      return h(preact.Fragment, null, res);
    }
    var props = {};
    for (var key in a) {
      var v = val(a[key], scope);
      if ((key === 'disabled' || key === 'checked') && typeof v !== 'boolean') v = v !== 'false' && v != null;
      props[key] = v;
    }
    return h.apply(null, [tag, props].concat(kids(c, scope)));
  }
  function DCLogic(props) { preact.Component.call(this, props); }
  DCLogic.prototype = Object.create(preact.Component.prototype);
  DCLogic.prototype.constructor = DCLogic;
  DCLogic.prototype.render = function () { var r = kids(TREE, this.renderVals()); return r.length === 1 ? r[0] : h(preact.Fragment, null, r); };
  
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.cam = { x: 0, z: 1000, yaw: 0, pitch: -2, eye: 290, bob: 0, phase: 0 };
    this.persp = 700;
    this.keys = {};
    this.drag = null;
    this.worldEl = null;
    this.loopId = 0;
    this.lastHud = 0;
    this.dirty = false;
    this.state = {
      doorOpen: false, night: null, showDaily: false, inspectId: null, lightId: 1, mode: 'ink', dragging: false, hud: 0, persp: 700, woof: false,
      lamps: { p1: true, p2: true, p3: true, f2: true, t1: true, fairy: true },
      loadPct: 0, loaded: false, entered: false, showKeys: true,
      phase: 'follow', inkId: null, inked: null, toast: null,
      photos: this.loadPhotos(), snap: null, flash: false
    };
    this.setWorld = (el) => { this.worldEl = el; };
    this.setMap = (el) => { this.mapEl = el; };
    this.guy = { x: -80, z: 860, h: 180, step: 0, path: [], throughDoor: false };
    this.inkT = 0;
    this.setGuy = (el) => { this.guyEl = el; };
    this.setStage = (el) => { this.stageEl = el; };
    this.setDecal = (el) => { this.decalEl = el; };
    this.setBar = (el) => { this.barEl = el; };
  }

  designs() {
    return [
      { id: 1, name: 'Spider Lily', img: 'img/spider-lily.webp', notes: 'Originally sketched randomly on Sarla’s hands. I love seeing lilies everywhere, so why not spider ones.' },
      { id: 2, name: '3D Butterfly', img: 'img/3d-butterfly.webp', notes: 'Also done as a technique exploration on my sister’s hands. Didn’t quite achieve what it set out to, but it will surely look dope on a back.' },
      { id: 3, name: 'Face of Fear', img: 'img/face-of-fear.webp', notes: 'Randomly sketched on my own hands while figuring out how to deal with a horrendous heartbreak.' },
      { id: 4, name: 'Cybersigil Heart', img: 'img/cybersigil-heart.webp', notes: 'Sketched between lectures. I wanted to explore the very design and concept of cybersigilism.' },
      { id: 5, name: 'Above All', img: 'img/above-all.webp', notes: 'Exactly what it is.' },
      { id: 6, name: 'Sysyphus Who', img: 'img/sysyphus-who.webp', notes: '' },
      { id: 7, name: 'Scared to Admit', img: 'img/scared-to-admit.webp', notes: 'Among all things beautiful, it is one of my favourites — depicting how to deal with grief.' },
      { id: 8, name: 'Bond Girl', img: 'img/bond-girl.webp', notes: 'Sketched between lectures.' },
      { id: 9, name: 'Random Explorations', img: 'img/random-explorations.webp', notes: 'Those are three different tattoos, though. Adding a bit of colour would be the cherry on top.' },
      { id: 10, name: 'Born out of Smoke', img: 'img/born-out-of-smoke.webp', notes: '' },
      { id: 11, name: 'Dragon Warrior', img: 'img/dragon-warrior.webp', notes: '' }
    ];
  }

  camTransform() {
    const c = this.cam;
    return 'translateZ(' + (this.persp - 10) + 'px) rotateX(' + c.pitch.toFixed(2) + 'deg) rotateY(' + c.yaw.toFixed(2) + 'deg) translate3d(' + (-c.x).toFixed(1) + 'px,' + (c.eye + c.bob).toFixed(1) + 'px,' + (-c.z).toFixed(1) + 'px)';
  }

  canWalk(x, z) {
    const door = this.state.doorOpen;
    const near = (px, pz, r) => Math.abs(x - px) < r && Math.abs(z - pz) < r;
    if (z >= 30) {
      if (x < -1080 || x > 1080 || z > 1250) return false;
      if (x > -320 && x < 20 && z < 140) return false;
      if (x > 340 && x < 440 && z < 90) return false;
      if (x > -650 && x < -470 && z > 200 && z < 330) return false;
      if (x > -670 && x < -610 && z > 360 && z < 420) return false;
      if (x > -480 && x < -440 && z < 60) return false;
      if (near(60, 50, 50) || near(-420, 45, 45)) return false;
      return true;
    }
    if (z > -50) return door && x > 180 && x < 310;
    if (x < -410 || x > 410 || z < -870) return false;
    if (x > -330 && x < -190 && z < -185 && z > -375) return false;
    if (near(-392, -530, 45)) return false;
    if (x > 300 && z < -220 && z > -580) return false;
    if (x > 335 && z < -590 && z > -690) return false;
    if (x > 335 && z < -810) return false;
    if (x < -350 && z > -110) return false;
    if (near(-330, -650, 45)) return false;
    if (near(-45, -645, 50)) return false;
    if (x > -215 && x < -85 && z < -580 && z > -840) return false;
    if (x > -70 && x < 10 && z < -680 && z > -760) return false;
    if (x < -250 && z < -820) return false;
    if (door && x > 110 && x < 180 && z > -230) return false;
    return true;
  }

  componentDidMount() {
    const srcs = this.designs().map((d) => d.img);
    const total = srcs.length + 1;
    let done = 0;
    const tick = () => {
      done += 1;
      const pct = Math.round(done / total * 100);
      this.setState({ loadPct: pct, loaded: done >= total });
    };
    srcs.forEach((src) => {
      const im = new Image();
      im.onload = tick;
      im.onerror = tick;
      im.src = src;
    });
    const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 4000))]).then(tick, tick);
    this.loadGuard = setTimeout(() => { if (!this.state.loaded) this.setState({ loadPct: 100, loaded: true }); }, 12000);
    let last = performance.now();
    const loop = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const k = this.keys;
      const c = this.cam;
      let changed = false;
      if (this.glide) {
        const g = this.glide;
        g.t = Math.min(1, g.t + dt / 1.6);
        const e = g.t < 0.5 ? 2 * g.t * g.t : 1 - Math.pow(-2 * g.t + 2, 2) / 2;
        ['x', 'z', 'yaw', 'pitch', 'eye'].forEach((key) => { c[key] = g.from[key] + (g.to[key] - g.from[key]) * e; });
        c.bob = 0;
        changed = true;
        if (g.t >= 1) this.glide = null;
        if (this.worldEl) this.worldEl.style.transform = this.camTransform();
      } else if (this.state.entered && !this.state.inspectId && !this.state.showDaily && !this.state.snap && this.state.phase !== 'done') {
        const turn = ((k.arrowright || k.e) ? 1 : 0) - ((k.arrowleft || k.q) ? 1 : 0);
        if (turn) { c.yaw += turn * 95 * dt; changed = true; }
        const look = (k.lookdown ? 1 : 0) - (k.lookup ? 1 : 0);
        if (look) { c.pitch = Math.max(-45, Math.min(45, c.pitch + look * 45 * dt)); changed = true; }
        const lift = ((k.rise || k.r) ? 1 : 0) - ((k.lower || k.f) ? 1 : 0);
        if (lift) {
          const maxEye = c.z < 0 ? 420 : 900;
          c.eye = Math.max(120, Math.min(maxEye, c.eye + lift * 220 * dt));
          changed = true;
        }
        const f = ((k.w || k.arrowup) ? 1 : 0) - ((k.s || k.arrowdown) ? 1 : 0);
        const st = (k.d ? 1 : 0) - (k.a ? 1 : 0);
        if (f || st) {
          const sp = (k.shift ? 720 : 400) * dt;
          const r = c.yaw * Math.PI / 180;
          const dx = (Math.sin(r) * f + Math.cos(r) * st) * sp;
          const dz = (-Math.cos(r) * f + Math.sin(r) * st) * sp;
          if (this.canWalk(c.x + dx, c.z)) c.x += dx;
          if (this.canWalk(c.x, c.z + dz)) c.z += dz;
          if (c.z < 0 && c.eye > 420) c.eye = 420;
          c.phase += dt * 11;
          c.bob = Math.sin(c.phase) * 5;
          changed = true;
        } else if (c.bob !== 0) {
          c.bob = 0; changed = true;
        }
        if (!this.state.doorOpen && Math.abs(c.x - 245) < 150 && c.z < 280 && c.z > -320) {
          this.setState({ doorOpen: true });
        }
        if (changed && this.worldEl) this.worldEl.style.transform = this.camTransform();
      }
      if (changed) this.updateMap();
      this.updateGuy(dt);
      this.loopId = requestAnimationFrame(loop);
    };
    this.loopId = requestAnimationFrame(loop);
  }

  mapDotStyle() {
    const mx = (this.cam.x + 1100) * 0.061, mz = (this.cam.z + 950) * 0.061;
    return { left: Math.max(1, Math.min(127, mx - 3)).toFixed(1) + 'px', top: Math.max(1, Math.min(127, mz - 3)).toFixed(1) + 'px', transform: 'rotate(' + this.cam.yaw.toFixed(0) + 'deg)' };
  }

  updateMap() {
    if (!this.mapEl) return;
    const m = this.mapDotStyle();
    this.mapEl.style.left = m.left;
    this.mapEl.style.top = m.top;
    this.mapEl.style.transform = m.transform;
  }

  guyTransform() {
    const g = this.guy;
    return 'translate3d(' + g.x.toFixed(1) + 'px,' + (-Math.abs(Math.sin(g.step)) * 4).toFixed(1) + 'px,' + g.z.toFixed(1) + 'px) rotateY(' + g.h.toFixed(1) + 'deg)';
  }

  focusStage() {
    setTimeout(() => { try { if (this.stageEl) this.stageEl.focus({ preventScroll: true }); } catch (err) {} }, 30);
  }

  loadPhotos() {
    try { const v = JSON.parse(window.localStorage.getItem('chino-phil-photos') || '[]'); return Array.isArray(v) ? v.slice(0, 8) : []; } catch (err) { return []; }
  }

  savePhotos(list) {
    try { window.localStorage.setItem('chino-phil-photos', JSON.stringify(list)); } catch (err) {}
  }

  takePhoto() {
    const s = this.state;
    const id = s.phase === 'done' ? s.inkId : s.inked;
    if (!id) return;
    if (s.phase === 'done') {
      Object.assign(this.guy, { x: 20, z: -540, h: 180, step: 0, path: [] });
      this.setState({ phase: 'follow', inkId: null });
    }
    const d = new Date();
    const mon = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][d.getMonth()];
    const date = d.getDate() + ' ' + mon + ' \u2019' + String(d.getFullYear()).slice(2);
    this.setState({ flash: true, snap: { id: Date.now(), designId: id, date, bg: Math.floor(Math.random() * 6), tilt: Math.round(Math.random() * 10 - 5), view: false } });
    this.say('Phil: Say \u201Cink!\u201D', 2600);
    if (this.flashTimer) clearTimeout(this.flashTimer);
    this.flashTimer = setTimeout(() => this.setState({ flash: false }), 750);
  }

  pinPhoto() {
    const snap = this.state.snap;
    if (!snap) return;
    const rec = { id: snap.id, designId: snap.designId, date: snap.date, bg: snap.bg, tilt: snap.tilt };
    const photos = [rec].concat(this.state.photos.filter((p) => p.id !== rec.id)).slice(0, 8);
    this.savePhotos(photos);
    this.setState({ photos, snap: null });
    const c = this.cam;
    this.glide = { t: 0, from: { x: c.x, z: c.z, yaw: c.yaw, pitch: c.pitch, eye: c.eye }, to: { x: 215, z: -134, yaw: c.yaw + ((((90 - c.yaw) % 360) + 540) % 360 - 180), pitch: 0, eye: 278 } };
    this.say('Phil: Up on the Wall of Ink, right by the door. Iconic.', 5000);
    this.focusStage();
  }

  unpinPhoto() {
    const snap = this.state.snap;
    if (!snap) return;
    const photos = this.state.photos.filter((p) => p.id !== snap.id);
    this.savePhotos(photos);
    this.setState({ photos, snap: null });
    this.focusStage();
  }

  startShowoff() {
    const g = this.guy, c = this.cam;
    if (this.state.phase === 'done') Object.assign(g, { x: 20, z: -540, h: 0, step: 0, path: [] });
    let vx = c.x - g.x, vz = c.z - g.z;
    let d = Math.hypot(vx, vz);
    if (d < 1) { vx = 0; vz = 1; d = 1; }
    let nx = g.x + vx / d * 200, nz = g.z + vz / d * 200;
    if (!this.canWalk(nx, nz)) { nx = c.x; nz = c.z; }
    const fx = g.x - nx, fz = g.z - nz;
    const yaw = Math.atan2(fx, -fz) * 180 / Math.PI;
    g.h = Math.atan2(nx - g.x, nz - g.z) * 180 / Math.PI;
    this.glide = { t: 0, from: { x: c.x, z: c.z, yaw: c.yaw, pitch: c.pitch, eye: c.eye }, to: { x: nx, z: nz, yaw: c.yaw + ((((yaw - c.yaw) % 360) + 540) % 360 - 180), pitch: 4, eye: nz < 0 ? 250 : 260 } };
    this.setState({ phase: 'showoff' });
    this.say('Phil: Fresh from Chino’s chair. Not bad, huh?', 5600);
    if (this.showTimer) clearTimeout(this.showTimer);
    this.showTimer = setTimeout(() => this.setState({ phase: 'follow' }), 6500);
  }

  say(text, ms) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.setState({ toast: text });
    this.toastTimer = setTimeout(() => this.setState({ toast: null }), ms || 4800);
  }

  moveGuyToward(tx, tz, dt, speed, free) {
    const g = this.guy;
    const dx = tx - g.x, dz = tz - g.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 4) return dist;
    const stp = Math.min(dist, speed * dt);
    const nx = g.x + dx / dist * stp, nz = g.z + dz / dist * stp;
    if (free || this.canWalk(nx, g.z)) g.x = nx;
    if (free || this.canWalk(g.x, nz)) g.z = nz;
    let want = Math.atan2(dx, dz) * 180 / Math.PI;
    let diff = ((want - g.h + 540) % 360) - 180;
    g.h += diff * Math.min(1, dt * 8);
    g.step += dt * 9;
    return dist;
  }

  updateGuy(dt) {
    const g = this.guy, c = this.cam, s = this.state;
    if (s.phase === 'inking') {
      this.inkT = Math.min(1, this.inkT + dt / 9);
      const pct = (this.inkT * 100).toFixed(1);
      if (this.decalEl) this.decalEl.style.clipPath = 'inset(0 0 ' + (100 - pct) + '% 0)';
      if (this.barEl) this.barEl.style.width = pct + '%';
      if (this.inkT >= 1) {
        const d = this.designs().find((x) => x.id === s.inkId);
        this.setState({ phase: 'done', inked: s.inkId });
        this.say('Phil: No way. It’s perfect. Thank you, Chino!', 5200);
      }
      return;
    }
    if (s.phase === 'done') return;
    if (s.phase === 'showoff') {
      const want = Math.atan2(c.x - g.x, c.z - g.z) * 180 / Math.PI;
      const diff = ((want - g.h + 540) % 360) - 180;
      g.h += diff * Math.min(1, dt * 6);
      g.step = 0;
      if (this.guyEl) this.guyEl.style.transform = this.guyTransform();
      return;
    }
    let moving = false;
    if (s.phase === 'toChair') {
      const wp = g.path[0];
      if (wp) {
        const dist = this.moveGuyToward(wp[0], wp[1], dt, 360, true);
        moving = true;
        if (dist < 8) g.path.shift();
        if (g.z < 120 && g.z > -120 && !s.doorOpen) this.setState({ doorOpen: true });
      } else {
        this.inkT = 0;
        this.setState({ phase: 'inking' });
        this.glide = { t: 0, from: { x: c.x, z: c.z, yaw: c.yaw, pitch: c.pitch, eye: c.eye }, to: { x: -300, z: -480, yaw: c.yaw + ((((41 - c.yaw) % 360) + 540) % 360 - 180), pitch: 22, eye: 340 } };
        this.say('Chino: Hold still, this won’t take long. Bzzzz…', 5200);
        return;
      }
    } else {
      const r = c.yaw * Math.PI / 180;
      let tx = c.x + Math.sin(r) * 170 - Math.cos(r) * 75;
      let tz = c.z - Math.cos(r) * 170 - Math.sin(r) * 75;
      if (!this.canWalk(tx, tz)) { tx = c.x - Math.cos(r) * 70; tz = c.z - Math.sin(r) * 70; }
      const outsideG = g.z > 0, outsideT = tz > -40;
      if (outsideG !== outsideT) {
        const door = outsideG ? [245, 90] : [245, -150];
        const other = outsideG ? [245, -150] : [245, 90];
        if (!s.doorOpen) this.setState({ doorOpen: true });
        if (Math.hypot(g.x - door[0], g.z - door[1]) > 20 && !g.throughDoor) { tx = door[0]; tz = door[1]; }
        else { g.throughDoor = true; tx = other[0]; tz = other[1]; }
        const dist = this.moveGuyToward(tx, tz, dt, 420, g.throughDoor);
        if (g.throughDoor && dist < 12) g.throughDoor = false;
        moving = true;
      } else {
        g.throughDoor = false;
        const dist = Math.hypot(tx - g.x, tz - g.z);
        if (dist > 40) { this.moveGuyToward(tx, tz, dt, Math.min(560, 180 + dist), false); moving = true; }
        else {
          const want = Math.atan2(c.x - g.x, c.z - g.z) * 180 / Math.PI;
          const diff = ((want - g.h + 540) % 360) - 180;
          g.h += diff * Math.min(1, dt * 4);
        }
      }
    }
    if (!moving) g.step = 0;
    if (this.guyEl) this.guyEl.style.transform = this.guyTransform();
  }

  componentWillUnmount() {
    if (this.loopId) cancelAnimationFrame(this.loopId);
    if (this.woofTimer) clearTimeout(this.woofTimer);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    if (this.introTimer) clearTimeout(this.introTimer);
    if (this.showTimer) clearTimeout(this.showTimer);
    if (this.loadGuard) clearTimeout(this.loadGuard);
    if (this.flashTimer) clearTimeout(this.flashTimer);
  }

  renderVals() {
    const s = this.state;
    const night = s.night === null ? (this.props.night ?? false) : s.night;

    const lampKeys = ['p1', 'p2', 'p3', 'f2', 't1', 'fairy'];
    const litCount = lampKeys.filter((k) => s.lamps[k]).length;
    const frac = litCount / lampKeys.length;

    const inside = night
      ? (frac === 0 ? { interior: '#4A2A3E', ceiling: '#2E1A28', floorA: '#5A3448', floorB: '#6A4458' }
        : frac < 0.5 ? { interior: '#B0668E', ceiling: '#7A4664', floorA: '#C27A9E', floorB: '#D8A8BE' }
        : { interior: '#FFA9CF', ceiling: '#E8A0C2', floorA: '#FFB8D9', floorB: '#FFF0F6' })
      : { interior: '#F59AC6', ceiling: '#F8C9DD', floorA: '#FFB8D9', floorB: '#FFF0F6' };

    const c = Object.assign(night ? {
      sky: '#14102A', walk: '#4A4650', curb: '#3A3640', street: '#222028', facade: '#9A2468', facadeDark: '#6A1446',
      nA: '#6A6052', nB: '#6E6A70', roof: '#24202A', darkGlass: '#0E0E1E',
      glass: 'rgba(255,200,120,.12)', doorGlass: '#1A0E16', led: '#FF6FC0', ledGlow: 'rgba(255,80,180,.95)', neon: '#FF2E9A',
      sconce: '#FFE7A8', sconceGlow: 'rgba(255,200,110,.85)', lantern: '#FFE08A', lanternGlow: 'rgba(255,214,120,.8)'
    } : {
      sky: '#A9D2F0', walk: '#C9C2B6', curb: '#9A9286', street: '#55555A', facade: '#E0308A', facadeDark: '#B5196A',
      nA: '#D8CBB2', nB: '#ECE7E3', roof: '#6A4A5A', darkGlass: '#3A4654',
      glass: 'rgba(40,40,70,.18)', doorGlass: '#24141E', led: '#FF5DB1', ledGlow: 'rgba(255,93,177,.45)', neon: '#FF3BA0',
      sconce: '#FFE4F0', sconceGlow: 'rgba(255,150,210,.2)', lantern: '#F1ECDD', lanternGlow: 'rgba(255,230,170,0)'
    }, inside, {
      fairy: s.lamps.fairy ? '#FFD84A' : '#7A6A50',
      fairyGlow: s.lamps.fairy ? (night ? 'rgba(255,210,80,.95)' : 'rgba(255,210,80,.35)') : 'transparent'
    });

    // ---------- 3D primitives ----------
    const shade = (hex, amt) => {
      if (hex.charAt(0) !== '#' || hex.length !== 7) return hex;
      const n = parseInt(hex.slice(1), 16);
      const f = (v) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
      return '#' + ((1 << 24) + (f((n >> 16) & 255) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1);
    };
    const face = (w, h, tr, bg, extra) => ({ s: 'width: ' + w + 'px; height: ' + h + 'px; transform: translate(-50%,-50%) ' + tr + '; background: ' + bg + '; ' + (extra || '') });
    const boxT = (tr, w, h, d, col, o) => {
      o = o || {};
      const rad = o.r ? 'border-radius: ' + o.r + 'px;' : '';
      const fs = [face(w, h, 'translateZ(' + d / 2 + 'px)', o.front || col, (o.fr ? 'border-radius: ' + o.fr + ';' : rad) + (o.extra || ''))];
      if (!o.noBack) fs.push(face(w, h, 'rotateY(180deg) translateZ(' + d / 2 + 'px)', o.back || shade(col, -0.16), rad));
      fs.push(face(d, h, 'rotateY(90deg) translateZ(' + w / 2 + 'px)', o.side || shade(col, -0.1), rad));
      fs.push(face(d, h, 'rotateY(-90deg) translateZ(' + w / 2 + 'px)', o.side || shade(col, -0.1), rad));
      fs.push(face(w, d, 'rotateX(90deg) translateZ(' + h / 2 + 'px)', o.top || shade(col, 0.08), rad));
      if (o.bottom) fs.push(face(w, d, 'rotateX(-90deg) translateZ(' + h / 2 + 'px)', shade(col, -0.24), rad));
      return { g: 'transform: ' + tr, faces: fs };
    };
    const box = (cx, cy, cz, w, h, d, col, o) => {
      o = o || {};
      return boxT('translate3d(' + cx + 'px,' + cy + 'px,' + cz + 'px) rotateY(' + (o.ry || 0) + 'deg) rotateX(' + (o.rx || 0) + 'deg) rotateZ(' + (o.rz || 0) + 'deg)', w, h, d, col, o);
    };
    const cyl = (cx, cy, cz, r, h, col, o) => {
      o = o || {};
      const n = Math.min(o.n || 6, 8);
      const sw = 2 * r * Math.tan(Math.PI / n) + 0.8;
      const apo = r * Math.cos(Math.PI / n);
      const fs = [];
      for (let k = 0; k < n; k++) fs.push(face(sw.toFixed(1), h, 'rotateY(' + (k * 360 / n) + 'deg) translateZ(' + apo.toFixed(1) + 'px)', shade(col, (k % 2 ? -0.08 : -0.02) + (k < n / 2 ? 0 : -0.04)), o.extra || ''));
      fs.push(face(2 * r, 2 * r, 'rotateX(90deg) translateZ(' + h / 2 + 'px)', o.top || shade(col, 0.08), 'border-radius: 50%;' + (o.extra || '')));
      if (o.bottom) fs.push(face(2 * r, 2 * r, 'rotateX(-90deg) translateZ(' + h / 2 + 'px)', shade(col, -0.2), 'border-radius: 50%;'));
      return { g: 'transform: translate3d(' + cx + 'px,' + cy + 'px,' + cz + 'px)' + (o.tr || ''), faces: fs };
    };
    const cone = (cx, cy, cz, rT, rB, h, col, o) => {
      o = o || {};
      const n = Math.min(o.n || 6, 6);
      const t = Math.atan2(rB - rT, h);
      const slant = h / Math.cos(t);
      const wT = 2 * rT * Math.tan(Math.PI / n), wB = 2 * rB * Math.tan(Math.PI / n);
      const wM = Math.max(wT, wB) + 0.8;
      const ins = (Math.abs(wB - wT) / 2) / wM * 100;
      const clip = rT < rB ? 'polygon(' + ins + '% 0, ' + (100 - ins) + '% 0, 100% 100%, 0 100%)' : 'polygon(0 0, 100% 0, ' + (100 - ins) + '% 100%, ' + ins + '% 100%)';
      const apo = ((rT + rB) / 2) * Math.cos(Math.PI / n);
      const fs = [];
      for (let k = 0; k < n; k++) fs.push(face(wM.toFixed(1), slant.toFixed(1), 'rotateY(' + (k * 360 / n) + 'deg) translateZ(' + apo.toFixed(1) + 'px) rotateX(' + (t * 180 / Math.PI).toFixed(1) + 'deg)', shade(col, (k % 2 ? -0.08 : 0) + (k < n / 2 ? 0 : -0.05)), 'clip-path: ' + clip + ';' + (o.extra || '')));
      if (o.cap) fs.push(face(2 * rT, 2 * rT, 'rotateX(90deg) translateZ(' + h / 2 + 'px)', o.cap, 'border-radius: 50%;'));
      return { g: 'transform: translate3d(' + cx + 'px,' + cy + 'px,' + cz + 'px)', faces: fs };
    };
    const ball = (cx, cy, cz, r, col, extra) => ({
      g: 'transform: translate3d(' + cx + 'px,' + cy + 'px,' + cz + 'px)',
      faces: (r < 8 ? [0, 90] : [0, 60, 120]).map((a, i) => face(2 * r, 2 * r, 'rotateY(' + a + 'deg)', shade(col, i === 1 ? -0.05 : 0), 'border-radius: 50%;' + (i === 0 ? (extra || '') : '')))
        .concat(r < 8 ? [] : [face(2 * r, 2 * r, 'rotateX(90deg)', shade(col, 0.05), 'border-radius: 50%;')])
    });
    const disc = (cx, cy, cz, r, t, front, rim, tr) => {
      const fs = [face(2 * r, 2 * r, 'translateZ(' + t / 2 + 'px)', front, 'border-radius: 50%;'), face(2 * r, 2 * r, 'rotateY(180deg) translateZ(' + t / 2 + 'px)', rim, 'border-radius: 50%;')];
      const n = 8, w = (2 * Math.PI * r / n + 2).toFixed(1);
      for (let k = 0; k < n; k++) fs.push(face(w, t, 'rotateZ(' + (k * 360 / n) + 'deg) translateY(' + (-r) + 'px) rotateX(90deg)', rim));
      return { g: 'transform: translate3d(' + cx + 'px,' + cy + 'px,' + cz + 'px)' + (tr || ''), faces: fs };
    };
    const shadowAt = (x, y, z, w, d, a) => ({ g: 'transform: translate3d(' + x + 'px,' + y + 'px,' + z + 'px)', faces: [face(w, d, 'rotateX(90deg)', 'radial-gradient(closest-side, rgba(40,0,20,' + (a || 0.32) + '), rgba(40,0,20,0))')] });
    const onL = (lx, ly, w, h, d, col, o) => box(-440 + d / 2, -460 + ly + h / 2, -(lx + w / 2), w, h, d, col, Object.assign({ ry: 90, noBack: true }, o || {}));
    const onR = (lx, ly, w, h, d, col, o) => box(440 - d / 2, -460 + ly + h / 2, -900 + lx + w / 2, w, h, d, col, Object.assign({ ry: -90, noBack: true }, o || {}));
    const onB = (lx, ly, w, h, d, col, o) => box(-440 + lx + w / 2, -460 + ly + h / 2, -900 + d / 2, w, h, d, col, Object.assign({ noBack: true }, o || {}));
    const REC = (label, lr) => 'radial-gradient(circle, ' + label + ' 0 ' + lr + 'px, #141414 ' + (lr + 1) + 'px), repeating-radial-gradient(circle, #141414 0 3px, #2A2A2A 3px 4px)';
    const PSYCH = 'repeating-radial-gradient(circle at 40% 30%, #FFB8D9 0 9px, #E0308A 9px 16px, #FF85BE 16px 22px)';
    const WAVY = 'repeating-radial-gradient(ellipse at 60% 50%, #A6E22E 0 7px, #C2185B 7px 12px)';
    const CHECK = 'repeating-conic-gradient(#141414 0 25%, #FFFFFF 0 50%) 0 0 / 24px 24px';
    const DOTS = 'radial-gradient(circle, #E8344E 0 6px, transparent 7px) 0 0 / 24px 24px, #FFB8D9';
    const BRICK = (col) => 'linear-gradient(rgba(0,0,0,.13) 2px, transparent 2px) 0 0 / 100% 22px, linear-gradient(90deg, rgba(0,0,0,.10) 2px, transparent 2px) 0 0 / 52px 44px, ' + col;

    // ---------- plants ----------
    const greens = ['#3E8A4E', '#4C9A5A', '#57A866', '#36804A'];
    const plantFigs = (p) => {
      const out = [];
      const top = p.base - p.ph;
      out.push(cone(p.x, p.base - p.ph / 2, p.z, p.pr, p.pr * 0.72, p.ph, p.pot, { cap: '#3A2A1E' }));
      if (p.pr > 12) out.push(cyl(p.x, top + 3, p.z, p.pr + 2, 6, p.rim || shade(p.pot, -0.1), { n: 6 }));
      if (!p.hang) out.push(shadowAt(p.x, p.base - 1, p.z, p.pr * 3, p.pr * 3, 0.28));
      if (p.hang) {
        for (let k = 0; k < 3; k++) {
          const a = k * 120 * Math.PI / 180;
          out.push(box(p.x + Math.cos(a) * p.pr * 0.5, top - p.cord / 2, p.z + Math.sin(a) * p.pr * 0.5, 2, p.cord, 2, '#2A2A2A', { rz: Math.cos(a) * 10, rx: -Math.sin(a) * 10 }));
        }
      }
      if (p.kind === 'leafy') {
        const n = 5, sz = p.leaf || 1;
        out.push(box(p.x, top - 20 * sz, p.z, 3, 40 * sz, 3, '#2E6B3C'));
        for (let k = 0; k < n; k++) {
          const a = k * (360 / n) + 15;
          const ar = a * Math.PI / 180;
          const dist = p.pr * 0.8 + 10 * sz;
          out.push(box(p.x + Math.cos(ar) * dist, top - (12 + (k % 2) * 16) * sz, p.z + Math.sin(ar) * dist, 24 * sz, 4, 46 * sz, greens[k % 4], { ry: 90 - a, rx: 28 + (k % 2) * 14, r: 20 * sz }));
        }
        for (let k = 0; k < 2; k++) {
          out.push(box(p.x, top - 48 * sz, p.z, 22 * sz, 4, 52 * sz, greens[(k + 1) % 4], { ry: k * 90 + 10, rx: 68, r: 18 * sz }));
        }
        if (p.flowers) {
          [[-14, -40, 6], [16, -34, -8], [2, -58, 4]].forEach((f) => { out.push(ball(p.x + f[0], top + f[1], p.z + f[2], 9, '#FFD23F')); out.push(ball(p.x + f[0], top + f[1], p.z + f[2] + 6, 4, '#FF8C42')); });
        }
      } else if (p.kind === 'snake') {
        const hs = [p.ph * 3.2, p.ph * 4, p.ph * 3.6, p.ph * 2.8];
        hs.forEach((h, k) => {
          const a = k * 90 * Math.PI / 180;
          out.push(box(p.x + Math.cos(a) * 7, top - h / 2, p.z + Math.sin(a) * 7, 13, h, 3, k % 2 ? '#2F7A45' : '#3A8A50', { ry: k * 90, rz: Math.cos(a) * 7, rx: -Math.sin(a) * 7, r: 7, front: 'linear-gradient(90deg, #C9D45A 0 2px, transparent 2px calc(100% - 2px), #C9D45A 0) ' + (k % 2 ? '#2F7A45' : '#3A8A50') }));
        });
      } else if (p.kind === 'trail') {
        for (let k = 0; k < 3; k++) {
          const a = (k * 120 + 30) * Math.PI / 180;
          const vx = p.x + Math.cos(a) * p.pr * 0.9, vz = p.z + Math.sin(a) * p.pr * 0.9;
          const L = 70 + (k % 2) * 40;
          out.push(box(vx, top + L / 2, vz, 3, L, 3, '#3E7A4A'));
          for (let j = 0; j < 2; j++) out.push(ball(vx + (j % 2 ? 5 : -5), top + 26 + j * (L / 2), vz, 9, greens[(k + j) % 4]));
        }
        out.push(ball(p.x, top - 6, p.z, p.pr * 0.8, '#4C9A5A'));
      } else if (p.kind === 'succ') {
        for (let k = 0; k < 4; k++) {
          const a = k * 90 + 20;
          const ar = a * Math.PI / 180;
          out.push(box(p.x + Math.cos(ar) * 6, top - 4, p.z + Math.sin(ar) * 6, 10, 3, 16, '#7DBE8A', { ry: 90 - a, rx: 35, r: 7 }));
        }
        out.push(ball(p.x, top - 8, p.z, 6, '#9AD4A4'));
        out.push(ball(p.x, top - 16, p.z, 3.5, '#FF85BE'));
      }
      return out;
    };
    const plantDefs = [
      { kind: 'leafy', x: 60, z: 50, base: 0, pr: 26, ph: 46, pot: '#FFB8D9', rim: '#E0308A' },
      { kind: 'snake', x: -420, z: 45, base: 0, pr: 20, ph: 40, pot: '#141414', rim: '#FF5DB1' },
      { kind: 'leafy', x: 390, z: 46, base: 0, pr: 30, ph: 52, pot: '#FFB8D9', rim: '#E0308A', flowers: true },
      { kind: 'snake', x: -392, z: -60, base: 0, pr: 22, ph: 44, pot: '#E0308A', rim: '#FFF5F8' },
      { kind: 'leafy', x: -392, z: -530, base: 0, pr: 26, ph: 46, pot: '#141414', rim: '#FF5DB1' },
      { kind: 'leafy', x: 392, z: -640, base: 0, pr: 28, ph: 50, pot: '#FFF5F8', rim: '#E0308A', leaf: 1.1 },
      { kind: 'snake', x: 388, z: -858, base: 0, pr: 22, ph: 46, pot: '#A6E22E', rim: '#141414' },
      { kind: 'succ', x: 405, z: -255, base: -128, pr: 10, ph: 14, pot: '#FF85BE' }
    ];

    // ---------- lamps ----------
    const toggleLamp = (id) => () => {
      if (this.dragMoved) return;
      this.setState({ lamps: Object.assign({}, this.state.lamps, { [id]: !this.state.lamps[id] }) });
    };
    const shadeOn = night ? '#FFE08A' : '#FFE9A8';
    const glowOn = night ? 'rgba(255,196,70,.9)' : 'rgba(255,210,110,.35)';
    const lampDefs = [
      { id: 'p1', type: 'pendant', x: 20, z: -260, name: 'pendant lamp by the door' },
      { id: 'p2', type: 'pendant', x: -150, z: -690, name: 'pendant lamp over the chair' },
      { id: 'p3', type: 'pendant', x: 250, z: -420, name: 'pendant lamp over the counter' },
      { id: 'f2', type: 'floor', x: -330, z: -650, name: 'floor lamp at the station' },
      { id: 't1', type: 'table', x: 405, z: -520, name: 'lamp on the counter' }
    ];
    const lampFigs = [];
    const clickables = [];
    lampDefs.forEach((L) => {
      const on = !!s.lamps[L.id];
      const sh = on ? shadeOn : (night ? '#4A3A30' : '#E8D8C0');
      const bulb = on ? '#FFF6C8' : '#6A6050';
      const glow = on ? 'box-shadow: 0 0 22px ' + glowOn + ', 0 0 60px ' + glowOn + ';' : '';
      let cn;
      if (L.type === 'pendant') {
        lampFigs.push(box(L.x, -425, L.z, 2, 70, 2, '#2A2A2A'));
        lampFigs.push(ball(L.x, -356, L.z, 7, bulb, glow));
        cn = cone(L.x, -374, L.z, 9, 32, 30, sh, { cap: shade(sh, -0.1) });
      } else if (L.type === 'floor') {
        lampFigs.push(cyl(L.x, -3, L.z, 26, 6, '#141414', { n: 10 }));
        lampFigs.push(cyl(L.x, -150, L.z, 3, 290, '#2A2A2A', { n: 6 }));
        lampFigs.push(ball(L.x, -300, L.z, 7, bulb, glow));
        lampFigs.push(shadowAt(L.x, -2, L.z, 70, 70, 0.3));
        cn = cone(L.x, -318, L.z, 20, 36, 50, sh);
      } else {
        lampFigs.push(cyl(L.x, -144, L.z, 9, 32, '#FF85BE', { n: 8 }));
        lampFigs.push(ball(L.x, -166, L.z, 5, bulb, glow));
        cn = cone(L.x, -174, L.z, 13, 25, 32, sh);
      }
      if (on && night && L.type !== 'table') lampFigs.push({ g: 'transform: translate3d(' + L.x + 'px,-3px,' + L.z + 'px)', faces: [face(320, 320, 'rotateX(90deg)', 'radial-gradient(circle, rgba(255,214,110,.42) 0%, rgba(255,214,110,0) 70%)', 'pointer-events: none;')] });
      clickables.push({
        g: cn.g,
        label: (on ? 'Switch off the ' : 'Switch on the ') + L.name,
        on, click: toggleLamp(L.id),
        faces: cn.faces.map((f, i) => ({ s: f.s + ' padding: 0; border: 0; cursor: pointer;', tab: i === 0 ? 0 : -1, hidden: i !== 0 }))
      });
    });

    // ---------- scene objects ----------
    const PK = '#E0308A', PKD = '#B5196A', BLK = '#1C1A1C', TIGHT = '#2C2A2E', BOOT = '#3A2218', SKIN = '#F6DCCD', BLOND = '#F2D16B', CREAM = '#F4EEE4', TAN = '#B8875A';
    const BOOK = 'translate3d(-190px,-130px,130px) rotateX(-32deg)';
    const PAGE = 'repeating-linear-gradient(0deg, transparent 0 5px, #E2CFD8 5px 6px) 4px 6px / calc(100% - 8px) calc(100% - 12px) no-repeat #FFFDF6';
    const latticeBg = 'transparent; background-image: repeating-linear-gradient(45deg, #E0308A 0 5px, transparent 5px 20px), repeating-linear-gradient(-45deg, #E0308A 0 5px, transparent 5px 20px)';
    const glowLantern = 'box-shadow: 0 0 40px ' + c.lanternGlow + ', 0 0 90px ' + c.lanternGlow + ';';

    const exterior = [
      box(0, 9, 442, 2600, 18, 24, c.curb),
      box(-430, -235, 12, 40, 470, 24, c.facade, { front: BRICK(c.facade) }),
      box(135, -235, 12, 50, 470, 24, c.facade, { front: BRICK(c.facade) }),
      box(390, -235, 12, 120, 470, 24, c.facade, { front: BRICK(c.facade) }),
      box(-150, -35, 8, 520, 70, 16, c.facade, { front: BRICK(c.facade) }),
      box(245, -435, 8, 170, 70, 16, c.facadeDark),
      box(-150, -462, 8, 520, 16, 16, c.facadeDark, { extra: 'box-shadow: inset 0 -3px 0 #FFF5F8;' }),
      box(-150, -78, 8, 520, 16, 16, c.facadeDark, { extra: 'box-shadow: inset 0 3px 0 #FFF5F8;' }),
      box(-402, -270, 8, 16, 400, 16, c.facadeDark, { extra: 'box-shadow: inset -3px 0 0 #FFF5F8;' }),
      box(102, -270, 8, 16, 400, 16, c.facadeDark, { extra: 'box-shadow: inset 3px 0 0 #FFF5F8;' }),
      box(-150, -66, 24, 548, 10, 48, c.facadeDark, { front: '#FFF5F8', bottom: true }),
      box(0, -555, 8, 900, 170, 16, c.facade, { extra: 'border-bottom: 6px solid ' + c.facadeDark + ';' }),
      box(0, -646, 16, 930, 12, 44, '#FFF5F8', { bottom: true }),
      box(0, -490, 22, 240, 34, 10, '#141414', { r: 17 }),
      box(-55, -462, 32, 790, 14, 64, c.facadeDark, { bottom: true }),
      box(-55, -450, 63, 790, 22, 4, c.facade, { bottom: true }),
      box(-55, -454, 20, 740, 8, 8, '#FFFFFF', { bottom: true, extra: 'box-shadow: 0 6px 20px rgba(255,255,255,.55);' }),
      box(135, -330, 26, 22, 44, 4, '#141414'),
      box(135, -322, 38, 24, 34, 20, c.sconce, { r: 10, extra: 'box-shadow: 0 0 30px ' + c.sconceGlow + ', 0 0 70px ' + c.sconceGlow + ';' }),
      box(-750, -516, -2, 600, 10, 16, '#BCAE94'),
      box(600, -288, -4, 176, 8, 16, '#FFFFFF'), box(920, -288, -4, 176, 8, 16, '#FFFFFF'),
      cyl(-462, -320, 14, 8, 640, '#B8B4B8', { n: 8 }),
      cyl(-640, -15, 390, 16, 30, '#2A1A24', { n: 8 }),
      cyl(-640, -300, 390, 5, 540, '#2A1A24', { n: 6 }),
      box(-640, -556, 390, 50, 6, 50, '#2A1A24', { bottom: true }),
      box(-640, -592, 390, 44, 66, 44, c.lantern, { front: c.lantern, back: c.lantern, side: c.lantern, top: c.lantern, extra: glowLantern }),
      cone(-640, -636, 390, 4, 34, 22, '#2A1A24', { n: 8 }),
      shadowAt(-640, -1, 390, 80, 80, 0.3),
      box(-560, -95, 235, 130, 192, 6, PK, { rx: -12 }),
      box(-560, -95, 275, 130, 192, 6, '#FF85BE', { rx: 12, front: '#FF85BE' }),
      box(-560, -190, 255, 136, 8, 14, PKD),
      shadowAt(-560, -1, 255, 180, 120, 0.3),
      box(-794, -356, -7, 72, 260, 6, PK, { front: PSYCH, r: 36 }),
      box(-708, -356, -7, 72, 260, 6, '#C2185B', { front: WAVY, r: 36 }),
      box(-622, -356, -7, 72, 260, 6, '#141414', { front: CHECK, r: 36 }),
      box(-536, -356, -7, 72, 260, 6, '#FFB8D9', { r: 36 }),
      disc(-938, -278, -8, 52, 4, REC('#A6E22E', 22), '#0E0E0E'),
      disc(-958, -160, -8, 48, 4, REC('#FF85BE', 20), '#0E0E0E')
    ];

    const bench = []
      .concat([66, 77, 88, 99, 110].map((z) => box(-150, -72, z, 300, 5, 9, PK)))
      .concat([
        shadowAt(-150, -1, 92, 360, 120, 0.3),
        box(-150, -66, 116, 300, 8, 4, PKD),
        box(-296, -136, 60, 9, 128, 9, PK), box(-4, -136, 60, 9, 128, 9, PK),
        box(-150, -200, 60, 300, 10, 9, PK), box(-150, -80, 60, 300, 6, 6, PK),
        { g: 'transform: translate3d(-150px,-140px,60px)', faces: [face(284, 114, 'translateZ(0px)', latticeBg)] },
        box(-296, -112, 90, 11, 8, 60, PK, { r: 3 }), box(-4, -112, 90, 11, 8, 60, PK, { r: 3 }),
        box(-296, -92, 116, 8, 40, 8, PK), box(-4, -92, 116, 8, 40, 8, PK),
        box(-292, -34, 112, 10, 68, 10, PKD), box(-8, -34, 112, 10, 68, 10, PKD),
        box(-292, -34, 64, 10, 68, 10, PKD), box(-8, -34, 64, 10, 68, 10, PKD),
        box(-292, -18, 88, 6, 6, 48, PKD), box(-8, -18, 88, 6, 6, 48, PKD),
        box(-268, -79, 90, 46, 10, 32, '#2B3FD6'), box(-266, -88, 90, 42, 8, 30, '#141414', { ry: 8 }), box(-268, -96, 92, 44, 8, 30, '#A6E22E', { ry: -6 })
      ]);

    const girl = [
      box(-190, -84, 96, 70, 22, 56, BLK, { r: 6 }),
      box(-205, -70, 122, 20, 30, 20, TIGHT), box(-175, -70, 122, 20, 30, 20, TIGHT),
      box(-205, -35, 123, 24, 42, 24, BOOT, { r: 3 }), box(-175, -35, 123, 24, 42, 24, BOOT, { r: 3 }),
      box(-205, -50, 123, 26, 3, 26, '#C8C8D0'), box(-175, -50, 123, 26, 3, 26, '#C8C8D0'),
      box(-205, -8, 130, 24, 14, 38, BOOT, { r: 4 }), box(-175, -8, 130, 24, 14, 38, BOOT, { r: 4 }),
      box(-205, -1, 131, 27, 4, 42, '#0A0A0A', { r: 2 }), box(-175, -1, 131, 27, 4, 42, '#0A0A0A', { r: 2 }),
      box(-190, -150, 62, 58, 90, 12, BLOND, { r: 8 }),
      box(-190, -128, 82, 56, 80, 32, BLK, { r: 6 }),
      box(-224, -140, 84, 14, 48, 16, BLK, { rz: 8, r: 5 }), box(-156, -140, 84, 14, 48, 16, BLK, { rz: -8, r: 5 }),
      box(-212, -116, 104, 14, 14, 44, BLK, { ry: -18, r: 5 }), box(-168, -116, 104, 14, 14, 44, BLK, { ry: 18, r: 5 }),
      boxT(BOOK + ' rotateY(-22deg) translate3d(-17px,0px,2px)', 34, 46, 2, '#FF5DB1', { r: 2, extra: 'box-shadow: inset 0 0 0 3px #E0308A;' }),
      boxT(BOOK + ' rotateY(22deg) translate3d(17px,0px,2px)', 34, 46, 2, '#FF5DB1', { r: 2, extra: 'box-shadow: inset 0 0 0 3px #E0308A;' }),
      boxT(BOOK + ' rotateY(-22deg) translate3d(-16px,0px,-2px)', 31, 42, 5, '#FFFDF6', { back: PAGE }),
      boxT(BOOK + ' rotateY(22deg) translate3d(16px,0px,-2px)', 31, 42, 5, '#FFFDF6', { back: PAGE }),
      boxT(BOOK + ' translate3d(0px,0px,3px)', 5, 46, 5, '#B5196A', { r: 2 }),
      boxT(BOOK + ' rotateY(-22deg) translate3d(-31px,8px,-6px)', 11, 18, 10, SKIN, { r: 5 }),
      boxT(BOOK + ' rotateY(22deg) translate3d(31px,8px,-6px)', 11, 18, 10, SKIN, { r: 5 }),
      box(-190, -173, 82, 14, 12, 14, SKIN),
      box(-190, -170, 82, 17, 4, 17, '#0A0A0A'),
      box(-190, -198, 66, 54, 64, 18, BLOND, { r: 20 }),
      box(-190, -196, 86, 44, 50, 40, SKIN, { r: 16 }),
      box(-190, -224, 86, 50, 12, 46, BLOND, { r: 8 }),
      box(-190, -214, 107, 44, 12, 6, BLOND, { r: 5 }),
      box(-213, -168, 92, 9, 82, 12, BLOND, { r: 4 }), box(-167, -168, 92, 9, 82, 12, BLOND, { r: 4 })
    ];

    const puppy = [
      ball(-60, -104, 70, 10, CREAM),
      ball(-60, -98, 92, 26, CREAM),
      ball(-60, -104, 108, 17, '#EDE4D6'),
      ball(-71, -77, 116, 7, CREAM), ball(-49, -77, 116, 7, CREAM),
      box(-60, -122, 102, 30, 4, 26, PK, { r: 3 }),
      ball(-60, -140, 102, 20, CREAM),
      ball(-60, -135, 119, 9, '#E8D8C2'),
      box(-80, -134, 100, 8, 32, 18, TAN, { r: 6, rz: 8 }), box(-40, -134, 100, 8, 32, 18, TAN, { r: 6, rz: -8 }),
      ball(-67, -145, 119, 3.2, '#141414'), ball(-53, -145, 119, 3.2, '#141414'),
      ball(-60, -138, 128, 3.6, '#141414'),
      box(-60, -129, 126, 5, 6, 2, '#FF7FA8', { r: 2 }),
      ball(-60, -162, 102, 6, CREAM),
      box(-60, -165, 102, 22, 8, 5, '#FF5DB1', { r: 3 }),
      ball(-60, -165, 105, 3, PK)
    ];

    const interior = [
      box(-437, -152, -450, 900, 8, 6, '#FFF5F8', { ry: 90, noBack: true }),
      box(437, -152, -450, 900, 8, 6, '#FFF5F8', { ry: -90, noBack: true }),
      box(0, -152, -897, 880, 8, 6, '#FFF5F8', { noBack: true }),
      box(-437, -6, -450, 900, 12, 6, '#141414', { ry: 90, noBack: true }),
      box(437, -6, -450, 900, 12, 6, '#141414', { ry: -90, noBack: true }),
      box(0, -6, -897, 880, 12, 6, '#141414', { noBack: true }),
      onL(690, 56, 130, 230, 10, '#FF85BE', { front: '#DCE6EE', fr: '65px 65px 8px 8px', extra: 'border: 10px solid #FF85BE;' }),
      onR(648, 76, 236, 206, 4, '#141414', { r: 6 }),
      onR(656, 84, 220, 190, 6, '#C49A6C', { front: 'radial-gradient(circle at 30% 40%, rgba(90,50,20,.25) 0 1px, transparent 1.5px) 0 0 / 7px 7px, radial-gradient(circle at 70% 70%, rgba(255,240,210,.3) 0 1px, transparent 1.5px) 0 0 / 9px 9px, #C49A6C' }),
      onR(392, 136, 48, 170, 6, PK, { front: PSYCH, r: 24 }),
      onR(456, 136, 48, 170, 6, '#C2185B', { front: WAVY, r: 24 }),
      onR(520, 136, 48, 170, 6, '#141414', { front: CHECK, r: 24 }),
      onR(584, 136, 48, 170, 6, '#FFB8D9', { front: DOTS, r: 24 }),
      disc(436, -344, -608, 40, 4, REC('#A6E22E', 15), '#0E0E0E', ' rotateY(-90deg)'),
      disc(436, -244, -608, 40, 4, REC('#FF85BE', 15), '#0E0E0E', ' rotateY(-90deg)'),
      disc(72, -258, -896, 42, 4, REC('#FFD23F', 16), '#0E0E0E'),
      disc(172, -228, -896, 42, 4, REC('#2B3FD6', 16), '#0E0E0E'),
      onB(290, 40, 300, 92, 14, '#141414', { r: 18 }),
      onB(205, 144, 170, 166, 18, '#141414', { r: 10 }),
      box(248, -150, -895, 8, 306, 10, '#FF85BE'), box(382, -150, -895, 8, 306, 10, '#FF85BE'), box(315, -305, -895, 142, 8, 10, '#FF85BE'),
      box(368, -148, -892, 6, 26, 6, '#D8D8DC', { r: 3 }),

      shadowAt(-260, -2, -280, 140, 190, 0.28),
      box(-260, -62, -280, 100, 8, 150, '#141414', { r: 10, bottom: true }),
      cyl(-260, -30, -280, 10, 56, '#2A2A2A', { n: 8 }),
      cyl(-260, -3, -280, 36, 6, '#2A2A2A', { n: 10 }),
      box(-262, -70, -262, 44, 6, 56, '#2B3FD6', { ry: 12 }), box(-258, -76, -300, 40, 5, 52, '#FF85BE', { ry: -8 }),

      shadowAt(385, -2, -400, 160, 400, 0.3),
      box(385, -60, -400, 110, 120, 340, '#141414'),
      box(380, -124, -400, 124, 8, 352, '#FFF5F8', { bottom: true }),
      box(396, -160, -300, 50, 62, 12, '#2B3FD6', { r: 2 }), box(396, -160, -313, 50, 62, 12, '#A6E22E', { r: 2 }), box(396, -160, -326, 50, 62, 12, PK, { r: 2 }), box(396, -160, -339, 50, 62, 12, '#FFD23F', { r: 2, rz: -10 }),
      box(400, -143, -430, 40, 30, 46, '#FF85BE', { r: 6 }),
      box(394, -162, -430, 6, 10, 40, '#141414', { rz: -20 })
    ];
    [-330, -470].forEach((z, i) => {
      interior.push(shadowAt(282, -2, z, 80, 80, 0.3));
      interior.push(cyl(282, -112, z, 26, 8, '#141414', { n: 10, top: i ? '#A6E22E' : '#FF5DB1' }));
      [[-16, -16], [16, -16], [-16, 16], [16, 16]].forEach((o) => interior.push(box(282 + o[0], -55, z + o[1], 5, 108, 5, '#141414', { rz: o[0] > 0 ? -5 : 5, rx: o[1] > 0 ? 5 : -5 })));
      interior.push(box(282, -40, z, 38, 4, 4, '#141414'));
      interior.push(box(282, -40, z, 4, 4, 38, '#141414'));
    });
    interior.push(
      shadowAt(-150, -2, -710, 160, 240, 0.32),
      cyl(-150, -4, -710, 58, 8, '#8E8E92', { n: 12 }),
      cyl(-150, -55, -710, 11, 96, '#B8B8BC', { n: 8 }),
      box(-150, -115, -715, 96, 18, 130, '#141414', { r: 10, bottom: true }),
      box(-150, -195, -795, 96, 170, 16, '#141414', { rx: 25, r: 16, extra: 'box-shadow: inset 0 0 0 3px #FF5DB1;' }),
      box(-150, -290, -838, 70, 36, 18, '#141414', { rx: 25, r: 10, extra: 'box-shadow: inset 0 0 0 3px #FF5DB1;' }),
      box(-150, -96, -606, 90, 16, 110, '#141414', { rx: -30, r: 8, bottom: true }),
      box(-208, -145, -715, 12, 10, 100, '#2A2A2A', { r: 5, bottom: true }), box(-92, -145, -715, 12, 10, 100, '#2A2A2A', { r: 5, bottom: true }),
      box(-208, -130, -715, 6, 22, 6, '#2A2A2A'), box(-92, -130, -715, 6, 22, 6, '#2A2A2A'),

      shadowAt(-30, -2, -720, 100, 80, 0.28),
      box(-30, -112, -720, 70, 4, 50, '#D8D8DC', { bottom: true }),
      box(-30, -40, -720, 70, 4, 50, '#C8C8CC'),
      box(-63, -58, -745, 4, 112, 4, '#B8B8BC'), box(3, -58, -745, 4, 112, 4, '#B8B8BC'), box(-63, -58, -695, 4, 112, 4, '#B8B8BC'), box(3, -58, -695, 4, 112, 4, '#B8B8BC'),
      cyl(-52, -119, -708, 4, 10, '#D2402E', { n: 6 }), cyl(-42, -119, -708, 4, 10, '#FFD23F', { n: 6 }), cyl(-32, -119, -708, 4, 10, '#2E8A63', { n: 6 }),
      cyl(-22, -119, -708, 4, 10, '#2B3FD6', { n: 6 }), cyl(-12, -119, -708, 4, 10, '#8E5BC8', { n: 6 }), cyl(-2, -119, -708, 4, 10, '#141414', { n: 6 }),

      shadowAt(-45, -2, -645, 70, 70, 0.28),
      cyl(-45, -70, -645, 23, 8, '#141414', { n: 10 }),
      cyl(-45, -36, -645, 5, 60, '#2A2A2A', { n: 6 }),
      cyl(-45, -3, -645, 20, 5, '#2A2A2A', { n: 8 }),

      shadowAt(-340, -2, -862, 160, 90, 0.3),
      box(-340, -55, -865, 130, 110, 60, '#141414'),
      box(-340, -88, -834, 114, 28, 4, '#1E1E1E'), box(-340, -56, -834, 114, 28, 4, '#1E1E1E'), box(-340, -24, -834, 114, 28, 4, '#1E1E1E'),
      box(-340, -88, -831, 30, 4, 4, '#B8B8BC'), box(-340, -56, -831, 30, 4, 4, '#B8B8BC'), box(-340, -24, -831, 30, 4, 4, '#B8B8BC'),
    );

    // ---------- Phil (visitor) & Chino (artist) ----------
    const GSKIN = '#D9A57E', TEE = '#F5F5F0', JEANS = '#3A5A8C', GHAIR = '#2A1C14', SHOE = '#F2F2F2';
    const seated = s.phase === 'inking' || s.phase === 'done';
    const TEEF = 'linear-gradient(180deg, #FBFBF7 0%, #EDEDE6 100%)';
    const JEANF = 'linear-gradient(90deg, transparent 45%, rgba(255,255,255,.18) 45% 50%, transparent 50%), ' + JEANS;
    const guyBase = [
      box(-12, -2, 5, 20, 4, 32, '#1A1A1A', { r: 3 }), box(12, -2, 5, 20, 4, 32, '#1A1A1A', { r: 3 }),
      box(-12, -10, 4, 19, 12, 30, SHOE, { r: 7, extra: 'box-shadow: inset 0 -3px 0 #D8D8D8;' }), box(12, -10, 4, 19, 12, 30, SHOE, { r: 7, extra: 'box-shadow: inset 0 -3px 0 #D8D8D8;' }),
      box(-12, -21, 0, 20, 8, 22, '#5274A8', { r: 3 }), box(12, -21, 0, 20, 8, 22, '#5274A8', { r: 3 }),
      box(-12, -66, 0, 18, 84, 20, JEANS, { r: 7, front: JEANF }), box(12, -66, 0, 18, 84, 20, JEANS, { r: 7, front: JEANF }),
      box(0, -114, 0, 44, 18, 24, JEANS, { r: 9 }),
      box(0, -123, 0, 45, 5, 25, '#3A2418', { r: 3 }), box(0, -123, 12.6, 7, 5, 1, '#C8C8D0'),
      box(0, -162, 0, 48, 74, 26, TEE, { r: 13, front: TEEF }),
      box(0, -198, 0, 18, 4, 18, '#E4E4DC', { r: 7 }),
      box(-31, -186, 0, 15, 22, 19, TEE, { r: 8 }), box(31, -186, 0, 15, 22, 19, TEE, { r: 8 }),
      box(0, -204, 0, 14, 10, 14, GSKIN, { r: 5 }),
      box(0, -227, 0, 36, 42, 34, GSKIN, { r: 16 }),
      box(-19, -225, 0, 5, 10, 7, GSKIN, { r: 3 }), box(19, -225, 0, 5, 10, 7, GSKIN, { r: 3 }),
      box(0, -249, -1, 40, 12, 38, GHAIR, { r: 11 }),
      box(4, -254, 11, 28, 10, 15, GHAIR, { r: 8, rz: -6 }),
      box(0, -235, -15, 38, 30, 8, GHAIR, { r: 9 }),
      box(-19, -239, -4, 4, 16, 26, GHAIR, { r: 3 }), box(19, -239, -4, 4, 16, 26, GHAIR, { r: 3 })
    ];
    const guyArmsNormal = [
      box(-31, -151, 0, 12, 48, 14, GSKIN, { r: 6 }), box(31, -151, 0, 12, 48, 14, GSKIN, { r: 6 }),
      box(-31, -122, 0, 12, 13, 12, GSKIN, { r: 6 }), box(31, -122, 0, 12, 13, 12, GSKIN, { r: 6 })
    ];
    const guyArmsFlex = [
      box(-31, -151, 0, 12, 48, 14, GSKIN, { r: 6 }), box(-31, -122, 0, 12, 13, 12, GSKIN, { r: 6 }),
      box(46, -186, 0, 30, 13, 15, GSKIN, { r: 7 }),
      box(60, -216, 0, 16, 48, 16, GSKIN, { r: 7 }),
      box(60, -246, 0, 15, 15, 15, GSKIN, { r: 7 })
    ];
    const guyStanding = guyBase.concat(s.phase === 'showoff' ? guyArmsFlex : guyArmsNormal);
    const guySeated = [
      box(-150, -134, -740, 44, 18, 44, JEANS, { r: 9 }),
      box(-150, -142, -760, 45, 5, 8, '#3A2418', { r: 2 }),
      box(-162, -134, -690, 18, 18, 64, JEANS, { r: 7 }), box(-138, -134, -690, 18, 18, 64, JEANS, { r: 7 }),
      box(-162, -110, -614, 18, 18, 82, JEANS, { rx: -30, r: 7 }), box(-138, -110, -614, 18, 18, 82, JEANS, { rx: -30, r: 7 }),
      box(-162, -88, -572, 19, 26, 13, SHOE, { rx: -30, r: 7 }), box(-138, -88, -572, 19, 26, 13, SHOE, { rx: -30, r: 7 }),
      box(-162, -82, -564, 21, 28, 4, '#1A1A1A', { rx: -30, r: 3 }), box(-138, -82, -564, 21, 28, 4, '#1A1A1A', { rx: -30, r: 3 }),
      box(-150, -186, -770, 48, 76, 26, TEE, { rx: 25, r: 13, front: TEEF }),
      box(-150, -221, -787, 18, 4, 18, '#E4E4DC', { rx: 25, r: 7 }),
      box(-181, -204, -780, 15, 22, 19, TEE, { rx: 25, r: 8 }), box(-119, -204, -780, 15, 22, 19, TEE, { rx: 25, r: 8 }),
      box(-196, -178, -756, 12, 36, 14, GSKIN, { rx: 40, rz: 10, r: 6 }), box(-106, -178, -756, 12, 36, 14, GSKIN, { rx: 40, rz: -10, r: 6 }),
      box(-205, -156, -718, 14, 12, 66, GSKIN, { r: 6 }), box(-95, -156, -718, 18, 12, 70, GSKIN, { r: 6 }),
      box(-205, -156, -680, 12, 11, 14, GSKIN, { r: 6 }), box(-95, -156, -678, 14, 11, 14, GSKIN, { r: 6 }),
      box(-150, -226, -790, 14, 12, 14, GSKIN, { rx: 25, r: 5 }),
      box(-150, -247, -800, 36, 42, 34, GSKIN, { rx: 25, r: 16 }),
      box(-169, -246, -800, 5, 10, 7, GSKIN, { rx: 25, r: 3 }), box(-131, -246, -800, 5, 10, 7, GSKIN, { rx: 25, r: 3 }),
      box(-150, -268, -810, 40, 12, 38, GHAIR, { rx: 25, r: 11 }),
      box(-146, -273, -795, 28, 10, 15, GHAIR, { rx: 25, r: 8 }),
      box(-150, -252, -817, 38, 30, 8, GHAIR, { rx: 25, r: 9 })
    ];
    const CSKIN = '#F3D2C2', CBLK = '#141414', CPANT = '#222024';
    const INKED = (deg) => 'repeating-linear-gradient(' + deg + 'deg, transparent 0 6px, rgba(60,40,55,.55) 6px 7px), ' + CSKIN;
    const chinoParts = [
      box(-10, -2, 48, 20, 4, 30, '#FFFFFF', { r: 3 }), box(10, -2, 48, 20, 4, 30, '#FFFFFF', { r: 3 }),
      box(-10, -9, 46, 18, 12, 28, '#FF5DB1', { r: 7 }), box(10, -9, 46, 18, 12, 28, '#FF5DB1', { r: 7 }),
      box(-10, -46, 40, 16, 72, 16, CPANT, { r: 7 }), box(10, -46, 40, 16, 72, 16, CPANT, { r: 7 }),
      box(-10, -86, 18, 16, 16, 44, CPANT, { r: 7 }), box(10, -86, 18, 16, 16, 44, CPANT, { r: 7 }),
      box(0, -84, -4, 40, 18, 36, CPANT, { r: 9 }),
      box(0, -95, -4, 41, 4, 37, '#C8C8D0', { r: 3 }),
      box(0, -128, -6, 42, 70, 24, CBLK, { r: 13, front: 'radial-gradient(circle at 50% 32%, #FF5DB1 0 7px, transparent 8px), #141414' }),
      box(-16, -158, -6, 8, 10, 25, CBLK, { r: 3 }), box(16, -158, -6, 8, 10, 25, CBLK, { r: 3 }),
      box(-28, -140, 2, 12, 40, 14, CSKIN, { rx: -20, r: 6, front: INKED(160) }),
      box(28, -140, 2, 12, 40, 14, CSKIN, { rx: -20, r: 6, front: INKED(20) }),
      box(-24, -136, 26, 12, 12, 42, CSKIN, { rx: 40, r: 6, front: INKED(70) }), box(-22, -150, 46, 12, 12, 12, CBLK, { r: 6 }),
      box(0, -170, -6, 14, 10, 14, CSKIN, { r: 5 }),
      box(0, -169, -6, 16, 4, 16, '#0A0A0A', { r: 5 }),
      box(0, -196, -24, 40, 60, 10, CBLK, { r: 16 }),
      box(0, -192, -6, 34, 40, 32, CSKIN, { rx: -20, r: 16 }),
      box(-18, -190, -6, 5, 10, 7, CSKIN, { r: 3 }), box(18, -190, -6, 5, 10, 7, CSKIN, { r: 3 }),
      box(0, -213, -8, 40, 12, 38, CBLK, { rx: -20, r: 10 }),
      box(0, -207, 10, 34, 9, 6, CBLK, { rx: -20, r: 4 }),
      box(-19, -182, 2, 7, 46, 10, CBLK, { r: 4 }), box(19, -182, 2, 7, 46, 10, CBLK, { r: 4 }),
      ball(0, -232, -20, 13, CBLK),
      box(-11, -207, 11, 9, 9, 4, '#FF5DB1', { rx: -20, r: 3 }), box(-19, -176, 6, 5, 30, 4, '#FF5DB1', { r: 2 }),
      box(-19, -175, 1, 3, 5, 3, '#E8E8EE', { r: 2 }), box(19, -175, 1, 3, 5, 3, '#E8E8EE', { r: 2 })
    ];
    const chinoArm = [
      box(24, -138, 26, 12, 12, 44, CSKIN, { rx: 40, r: 6, front: INKED(110) }),
      box(22, -154, 48, 12, 12, 12, CBLK, { r: 6 }),
      box(20, -160, 62, 10, 12, 26, '#8E8E92', { rx: 40, r: 4 }),
      box(20, -150, 54, 8, 8, 10, '#FF5DB1', { rx: 40, r: 3 }),
      box(20, -167, 78, 2, 2, 12, '#D8D8DC', { rx: 40 })
    ];
    const inkDesign = s.inkId ? this.designs().find((d) => d.id === s.inkId) : null;
    const wornDesign = s.inked ? this.designs().find((d) => d.id === s.inked) : null;
    const decalD = seated ? inkDesign : wornDesign;
    const pct = s.phase === 'inking' ? this.inkT * 100 : 100;
    const showoff = s.phase === 'showoff';
    const decalStyle = 'background: ' + GSKIN + '; isolation: isolate; border-radius: 3px; overflow: hidden; ' + (seated
      ? 'width: 18px; height: 66px; transform: translate(-50%,-50%) translate3d(-95px,-162.6px,-718px) rotateX(90deg);'
      : showoff
        ? 'width: 16px; height: 44px; transform: translate(-50%,-50%) translate3d(60px,-216px,8.4px);'
        : 'width: 12px; height: 44px; transform: translate(-50%,-50%) translate3d(31px,-150px,7.4px);');
    const decalImgStyle = 'display: block; width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; clip-path: inset(0 0 ' + (seated ? (100 - pct).toFixed(1) : '0') + '% 0);';
    const guyFaceStyle = seated
      ? 'width: 30px; height: 32px; transform: translate(-50%,-50%) translate3d(-150px,-253px,-783.5px) rotateX(25deg);'
      : 'width: 30px; height: 32px; transform: translate(-50%,-50%) translate3d(0px,-225px,17.5px);';

    const soften = (arr) => arr.map((f) => (f.g.indexOf('rotateX(-32deg)') > -1 ? f : { g: f.g, faces: f.faces.map((fc) => {
      const m = /width: ([\d.]+)px; height: ([\d.]+)px/.exec(fc.s);
      if (!m) return fc;
      const half = Math.min(+m[1], +m[2]) / 2;
      if (half < 2) return fc;
      const r = /border-radius: ([\d.]+)px;/.exec(fc.s);
      const want = Math.min(half * 0.92, r ? Math.max(+r[1] * 1.6, half * 0.55) : half * 0.45).toFixed(1);
      return { s: r ? fc.s.replace(r[0], 'border-radius: ' + want + 'px;') : fc.s + ' border-radius: ' + want + 'px;' };
    }) }));
    const figures = [].concat(exterior, bench, soften(girl), puppy, interior, lampFigs);
    plantDefs.forEach((p) => { plantFigs(p).forEach((f) => figures.push(f)); });

    // ---------- clickable flash tiles ----------
    const designs = this.designs().map((d) => Object.assign({}, d, {
      ariaLabel: 'Flash: ' + d.name + '. Look closer.',
      inspect: () => { if (!this.dragMoved) this.setState({ inspectId: d.id, lightId: d.id }); }
    }));
    const tiles = [];
    designs.forEach((d, i) => {
      const row = i < 6 ? 0 : 1, col = i < 6 ? i : i - 6;
      const lx = (row ? 165 : 120) + col * 90, ly = 72 + row * 112;
      const sel = s.lightId === d.id;
      const bx = boxT('translate3d(-436px,' + (-460 + ly + 50) + 'px,' + (-(lx + 39)) + 'px) rotateY(90deg)', 78, 100, 8, '#141414', { noBack: true });
      tiles.push({
        g: bx.g, sides: bx.faces.slice(1), img: d.img, inspect: d.inspect, ariaLabel: d.ariaLabel,
        frontStyle: 'width: 78px; height: 100px; transform: translate(-50%,-50%) translateZ(4.3px); padding: 4px; display: flex; background: #FFFFFF; border: 5px solid #141414; cursor: pointer;' + (sel ? ' outline: 3px solid #FFD23F; outline-offset: 2px;' : '')
      });
    });
    designs.forEach((d, i) => {
      const col = i % 6, row = Math.floor(i / 6);
      const z = -570 + 10 + col * 54 + 24, y = -120 + 10 + row * 53 + 23.5;
      const bx = boxT('translate3d(327px,' + y + 'px,' + z + 'px) rotateY(-90deg)', 48, 47, 6, '#E0308A', { noBack: true });
      tiles.push({
        g: bx.g, sides: bx.faces.slice(1), img: d.img, inspect: d.inspect, ariaLabel: d.ariaLabel,
        frontStyle: 'width: 48px; height: 47px; transform: translate(-50%,-50%) translateZ(3.3px); padding: 4px; display: flex; background: #FFF5F8; border: 2px solid #E0308A; cursor: pointer;'
      });
    });

    const signLayers = [17, 19, 21, 23, 25, 27].map((z, i, arr) => ({
      s: 'width: 900px; height: 120px; display: flex; align-items: center; justify-content: center; pointer-events: none; transform: translate(-50%,-50%) translate3d(0px,-556px,' + z + 'px);',
      t: 'font-family: Rye, serif; font-size: 62px; white-space: nowrap; color: ' + (i === arr.length - 1 ? '#FFF5F8' : shade('#8E1450', i * 0.03)) + ';'
    }));

    const PBG = ['#FFB8D9', '#A6E22E', '#FFD23F', '#8FD3FF', '#FF85BE', '#C9B6FF'];
    const snapD = s.snap ? this.designs().find((d) => d.id === s.snap.designId) : null;
    const wallPhotos = s.photos.map((p, i) => {
      const d = this.designs().find((x) => x.id === p.designId);
      if (!d) return null;
      const col = i % 4, row = Math.floor(i / 4);
      const z = -900 + 666 + col * 54 + 23, y = -460 + 102 + row * 92 + 28;
      return {
        bg: PBG[p.bg % PBG.length], img: d.img, name: d.name, date: p.date,
        label: 'Photo of Phil with ' + d.name + ', ' + p.date + '. Open it.',
        style: 'width: 46.5px; height: 56.4px; padding: 0; border: 0; background: transparent; overflow: visible; cursor: pointer; transform: translate(-50%,-50%) translate3d(433.2px,' + y + 'px,' + z + 'px) rotateY(-90deg) rotateZ(' + (p.tilt || 0) + 'deg);',
        view: () => { if (!this.dragMoved) this.setState({ snap: Object.assign({}, p, { view: true }) }); }
      };
    }).filter(Boolean);
    const byId = (id) => designs.find((d) => d.id === id) || designs[0];
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const daily = designs[dayOfYear % designs.length];

    const modes = [{ id: 'ink', label: 'Ink' }, { id: 'stencil', label: 'Stencil' }].map((m) => ({
      label: m.label,
      on: s.mode === m.id,
      pick: () => this.setState({ mode: m.id }),
      style: 'flex: 1; min-height: 28px; border: 0; border-radius: 999px; cursor: pointer; font-family: "IBM Plex Mono", monospace; font-size: 11px; text-transform: uppercase; ' +
        (s.mode === m.id ? 'background: #FF5DB1; color: #141414;' : 'background: #2A2A2A; color: #FFE4F0;')
    }));

    const noop = () => {};
    const btnStyle = (on) => 'display: flex; align-items: center; justify-content: center; width: 46px; height: 46px; padding: 0; border-radius: 999px; cursor: pointer; touch-action: none; box-shadow: 0 4px 10px rgba(0,0,0,.3); ' +
      (on ? 'background: #FF5DB1; color: #1A0E16; border: 1px solid #FF8FC4;' : 'background: rgba(26,14,22,.9); color: #FFE4F0; border: 1px solid rgba(255,228,240,.18);');
    const hold = (key, label, icon) => ({
      btn: true, sep: false, label, icon, pressed: null, style: btnStyle(false),
      click: noop,
      down: (e) => { this.keys[key] = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {} },
      up: () => { this.keys[key] = false; }
    });
    const tap = (label, icon, fn, on) => ({ btn: true, sep: false, label, icon, pressed: on === undefined ? null : !!on, style: btnStyle(!!on), click: fn, down: noop, up: noop });
    const sep = { btn: false, sep: true };
    const setPersp = (v) => { this.persp = Math.max(420, Math.min(1400, v)); this.setState({ persp: this.persp }); };
    const anyOn = litCount > 0;

    const toolbar = [
      hold('arrowleft', 'Turn left', 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-2'),
      hold('w', 'Walk forward', 'M12 19V5M5 12l7-7 7 7'),
      hold('s', 'Walk back', 'M12 5v14M19 12l-7 7-7-7'),
      hold('arrowright', 'Turn right', 'M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h2'),
      sep,
      hold('lookup', 'Look up', 'M2 12s4-7 10-7 10 7 10 7M12 9V3M9 6l3-3 3 3'),
      hold('lookdown', 'Look down', 'M2 12s4 7 10 7 10-7 10-7M12 15v6M9 18l3 3 3-3'),
      sep,
      hold('rise', 'Move up', 'M12 20V8M6 14l6-6 6 6M4 4h16'),
      hold('lower', 'Move down', 'M12 4v12M6 10l6 6 6-6M4 20h16'),
      sep,
      tap('Zoom in', 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5M11 8v6M8 11h6', () => setPersp(this.persp + 140)),
      tap('Zoom out', 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5M8 11h6', () => setPersp(this.persp - 140)),
      sep,
      tap(night ? 'Switch to day' : 'Switch to night', night ? 'M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z' : 'M12 4V2M12 22v-2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', () => this.setState({ night: !night }), night),
      tap(anyOn ? 'Switch all studio lights off' : 'Switch all studio lights on', 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z', () => {
        const v = !anyOn; const next = {}; lampKeys.forEach((k) => { next[k] = v; }); this.setState({ lamps: next });
      }, anyOn),
      ...(s.inked && s.phase === 'follow' ? [tap('Phil, show off your tattoo', 'M12 3l2.2 5.6L20 9.3l-4.4 3.8 1.4 5.9L12 16l-5 3 1.4-5.9L4 9.3l5.8-.7z', () => this.startShowoff(), false), tap('Take Phil’s photo', 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', () => this.takePhoto(), false)] : []),
      tap(s.doorOpen ? 'Close the door' : 'Open the door', 'M4 21h16M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M14 12h.01', () => this.setState({ doorOpen: !this.state.doorOpen }), s.doorOpen)
    ];

    const md = this.mapDotStyle();
    const mapDot = 'position: absolute; left: ' + md.left + '; top: ' + md.top + '; width: 7px; height: 7px; border-radius: 50%; background: #FF5DB1; box-shadow: 0 0 0 2px #FFFFFF; transform: ' + md.transform;

    const keyName = (e) => (e.key || '').toLowerCase();
    const handled = ['w', 'a', 's', 'd', 'q', 'e', 'r', 'f', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'];

    return {
      c,
      night,
      persp: s.persp,
      daily,
      light: byId(s.lightId),
      sel: byId(s.inspectId || 1),
      figures,
      tiles,
      clickables,
      signLayers,
      toolbar,
      fairyOn: !!s.lamps.fairy,
      fairyLabel: s.lamps.fairy ? 'Switch off the fairy lights' : 'Switch on the fairy lights',
      toggleFairy: toggleLamp('fairy'),
      dailyLabel: 'Chalkboard: flash of the day, ' + daily.name + '. Open it.',
      worldTransform: this.camTransform(),
      cursor: s.dragging ? 'grabbing' : 'grab',
      setWorld: this.setWorld,
      doorOpen: s.doorOpen,
      doorAngle: s.doorOpen ? 100 : 0,
      doorLabel: s.doorOpen ? 'Close the door' : 'Open the door',
      doorMapColor: s.doorOpen ? '#A6E22E' : '#141414',
      toggleDoor: () => { if (!this.dragMoved) this.setState({ doorOpen: !this.state.doorOpen }); },
      woof: s.woof,
      patPuppy: () => {
        if (this.dragMoved) return;
        this.setState({ woof: true });
        if (this.woofTimer) clearTimeout(this.woofTimer);
        this.woofTimer = setTimeout(() => this.setState({ woof: false }), 1600);
      },
      showDaily: s.showDaily,
      openDaily: () => { if (!this.dragMoved) this.setState({ showDaily: true }); },
      closeDaily: () => { this.setState({ showDaily: false }); this.focusStage(); },
      guyG: seated ? 'transform: translate3d(0px,0px,0px)' : 'transform: ' + this.guyTransform(),
      guyParts: soften(seated ? guySeated : guyStanding),
      guyFaceStyle,
      guySeatedFace: seated,
      setGuy: this.setGuy,
      setDecal: this.setDecal,
      setBar: this.setBar,
      showDecal: !!decalD,
      decalImg: decalD ? decalD.img : '',
      decalStyle,
      decalImgStyle,
      chinoParts: soften(chinoParts),
      chinoArm: soften(chinoArm),
      chinoArmStyle: s.phase === 'inking' ? 'animation: buzz .09s linear infinite;' : '',
      inking: s.phase === 'inking',
      inkName: inkDesign ? inkDesign.name : '',
      barStyle: 'width: ' + pct.toFixed(1) + '%; height: 100%; background: #FF5DB1; border-radius: 999px;',
      showDone: s.phase === 'done',
      doneImg: inkDesign ? inkDesign.img : '',
      doneName: inkDesign ? inkDesign.name : '',
      toast: s.toast,
      hasToast: !!s.toast && s.phase !== 'done',
      busy: s.phase !== 'follow',
      canInk: s.phase === 'follow',
      inkIt: () => {
        const id = this.state.inspectId;
        const d = this.designs().find((x) => x.id === id);
        const g = this.guy;
        const path = [];
        if (g.z > -40) { path.push([245, 90]); path.push([245, -150]); }
        path.push([20, -520]); path.push([-110, -585]);
        g.path = path;
        this.setState({ inspectId: null, phase: 'toChair', inkId: id, lightId: id, doorOpen: true });
        this.say('Phil: ' + d.name + '? Oh, that’s the one. Chino, let’s do this!', 5000);
        this.focusStage();
      },
      showOff: () => { this.startShowoff(); this.focusStage(); },
      snapPhoto: () => this.takePhoto(),
      flash: s.flash,
      snapOpen: !!s.snap,
      snapNew: !!s.snap && !s.snap.view,
      snapView: !!s.snap && !!s.snap.view,
      snapBg: snapD ? PBG[s.snap.bg % PBG.length] : '#FFB8D9',
      snapImg: snapD ? snapD.img : '',
      snapName: snapD ? snapD.name : '',
      snapDate: s.snap ? s.snap.date : '',
      snapTitle: s.snap && s.snap.view ? 'From the Wall of Ink' : 'Snap!',
      snapCopy: !s.snap ? '' : s.snap.view ? 'Phil with his ' + (snapD ? snapD.name : '') + ', taken ' + s.snap.date + '.' : 'A keepsake of Phil and his fresh ' + (snapD ? snapD.name : '') + '. Pin it to the Wall of Ink by the door so it stays in the studio.',
      snapCloseLabel: s.snap && s.snap.view ? 'Close' : 'Not now',
      snapFrameStyle: 'flex: 0 0 auto; width: 255px; height: 310px; transform: rotate(' + (s.snap ? s.snap.tilt : 0) + 'deg); box-shadow: 0 14px 30px rgba(0,0,0,.35)',
      pinSnap: () => this.pinPhoto(),
      unpinSnap: () => this.unpinPhoto(),
      closeSnap: () => { this.setState({ snap: null }); this.focusStage(); },
      wallPhotos,
      noPhotos: wallPhotos.length === 0,
      showToolbar: s.phase !== 'inking' && s.phase !== 'done',
      anotherOne: () => {
        Object.assign(this.guy, { x: 20, z: -540, h: 180, step: 0, path: [] });
        this.setState({ phase: 'follow', inkId: null });
        this.say('Phil: Okay… maybe just one more. Back to the flash wall?', 4800);
        this.focusStage();
      },
      showInspect: !!s.inspectId,
      closeInspect: () => { this.setState({ inspectId: null }); this.focusStage(); },
      lightFilter: s.mode === 'stencil' ? 'filter: grayscale(1) sepia(1) hue-rotate(210deg) saturate(4) contrast(1.1);' : '',
      mapDot,
      setMap: this.setMap,
      setStage: this.setStage,
      keyRows: [
        { keys: ['W', 'A', 'S', 'D'], label: 'walk' },
        { keys: ['←', '→'], label: 'turn' },
        { keys: ['R', 'F'], label: 'up / down' },
        { keys: ['+', '−'], label: 'zoom' },
        { keys: ['Shift'], label: 'hurry' },
        { keys: ['Drag'], label: 'look around' }
      ],
      showKeys: s.entered && s.showKeys,
      keysHidden: s.entered && !s.showKeys,
      hideKeys: () => { this.setState({ showKeys: false }); this.focusStage(); },
      showKeysFn: () => { this.setState({ showKeys: true }); this.focusStage(); },
      showLoader: !s.entered,
      loadPct: s.loadPct,
      notLoaded: !s.loaded,
      loadText: s.loaded ? 'Studio’s open. Needles are ready.' : 'Prepping the needles… ' + s.loadPct + '%',
      loadBarStyle: 'height: 100%; width: ' + s.loadPct + '%; background: repeating-linear-gradient(45deg, #FF5DB1 0 10px, #E0308A 10px 20px); border-radius: 999px; transition: width .3s ease;',
      enterLabel: 'Start',
      enterStyle: 'min-height: 52px; padding: 0 30px; border: 0; border-radius: 999px; font-family: Shrikhand, cursive; font-size: 20px; ' + (s.loaded ? 'background: #FF5DB1; color: #1A0E16; cursor: pointer; box-shadow: 0 0 0 3px #1A0E16, 0 0 0 5px #FF5DB1, 0 0 30px rgba(255,93,177,.6);' : 'background: #3A2232; color: #A88A9A; cursor: default;'),
      enterStudio: () => {
        if (!this.state.loaded) return;
        this.setState({ entered: true });
        this.focusStage();
        this.introTimer = setTimeout(() => this.say('Phil: Hey! I’m here to get inked. Walk me in and help me pick something off Chino’s flash wall.', 6500), 700);
      },
      onKeyDown: (e) => {
        const k = keyName(e);
        if (k === 'escape') { this.setState({ inspectId: null, showDaily: false }); return; }
        if (k === '=' || k === '+') { setPersp(this.persp + 140); return; }
        if (k === '-') { setPersp(this.persp - 140); return; }
        if (handled.indexOf(k) >= 0) { this.keys[k] = true; e.preventDefault(); }
      },
      onKeyUp: (e) => { this.keys[keyName(e)] = false; },
      onBlur: () => { this.keys = {}; },
      onDown: (e) => {
        try { e.currentTarget.focus({ preventScroll: true }); } catch (err) {}
        this.dragMoved = false;
        this.drag = { x: e.clientX, y: e.clientY, yaw: this.cam.yaw, pitch: this.cam.pitch, moved: false, id: e.pointerId, el: e.currentTarget };
      },
      onMove: (e) => {
        const d = this.drag;
        if (!d) return;
        const dx = e.clientX - d.x, dy = e.clientY - d.y;
        if (!d.moved) {
          if (Math.abs(dx) + Math.abs(dy) < 6) return;
          d.moved = true;
          this.dragMoved = true;
          try { d.el.setPointerCapture(d.id); } catch (err) {}
          this.setState({ dragging: true });
        }
        this.cam.yaw = d.yaw + dx * 0.25;
        this.cam.pitch = Math.max(-45, Math.min(45, d.pitch + dy * 0.2));
        if (this.worldEl) this.worldEl.style.transform = this.camTransform();
        this.updateMap();
      },
      onUp: () => {
        const d = this.drag;
        this.drag = null;
        if (d && d.moved) { this.setState({ dragging: false }); setTimeout(() => { this.dragMoved = false; }, 0); }
      }
    };
  }
}

  preact.render(h(Component, { night: false }), document.getElementById('app'));
})();
