// ==UserScript==
// @name         MineFun hologram tool
// @namespace    minefun-viewmodel
// @version      7.0
// @description  tool made by umaimann
// @match        https://minefun.io/*
// @match        https://*.minefun.io/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(function(){'use strict';const _0x0000=function(){const _0x0001={enabled:true,parts:{arm:true,gun:true,body:false},show:{arm:true,gun:true},offset:{x:0,y:0,z:0},speed:0.05,width:1.5,lang:"\x65\x6e",};const _0x0002="\x6d\x66\x5f\x76\x6d\x5f\x63\x66\x67\x36";try{const _0x0003=JSON.parse(localStorage.getItem(_0x0002)||"\x7b\x7d");for(const _0x0004 of["\x70\x61\x72\x74\x73","\x73\x68\x6f\x77","\x6f\x66\x66\x73\x65\x74"]){if(_0x0003[_0x0004]&&typeof _0x0003[_0x0004]==="\x6f\x62\x6a\x65\x63\x74")Object.assign(_0x0001[_0x0004],_0x0003[_0x0004]);}
for(const _0x0005 of["\x65\x6e\x61\x62\x6c\x65\x64","\x73\x70\x65\x65\x64","\x77\x69\x64\x74\x68","\x6c\x61\x6e\x67"]){if(_0x0005 in _0x0003)_0x0001[_0x0005]=_0x0003[_0x0005];}}catch(_0x0006){}
for(const _0x0007 of["\x78","\x79","\x7a"]){if(typeof _0x0001.offset[_0x0007]!=="\x6e\x75\x6d\x62\x65\x72"||!isFinite(_0x0001.offset[_0x0007]))_0x0001.offset[_0x0007]=0;}
const _0x0008=()=>{try{localStorage.setItem(_0x0002,JSON.stringify(_0x0001));}catch(_0x0009){}};const _0x000a=1.5;const _0x000b=1.0;const _0x000c=400;const _0x000d=120000;const _0x000e=120;const _0x000f={three:false,renderers:0,renders:0,hits:{},fps:{}};const _0x0010=new WeakSet();const _0x0011=new WeakMap();const _0x0012=new WeakMap();const _0x0013=new WeakMap();const _0x0014=new WeakMap();const _0x0015=new WeakSet();const _0x0016={uPhase:{value:0},uWidth:{value:_0x0001.width},};const _0x0017=[0,0,0];let _0x0018=false;let _0x0019=0;let _0x001a=0;const _0x001b=["\x61\x74\x74\x72\x69\x62\x75\x74\x65\x20\x76\x65\x63\x33\x20\x6d\x66\x42\x61\x72\x79\x3b","\x75\x6e\x69\x66\x6f\x72\x6d\x20\x76\x65\x63\x33\x20\x75\x4f\x66\x66\x3b","\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x4c\x6f\x63\x61\x6c\x3b","\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x56\x69\x65\x77\x3b","\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x42\x61\x72\x79\x3b","\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x73\x6b\x69\x6e\x6e\x69\x6e\x67\x5f\x70\x61\x72\x73\x5f\x76\x65\x72\x74\x65\x78\x3e","\x76\x6f\x69\x64\x20\x6d\x61\x69\x6e\x28\x29\x20\x7b","\x20\x20\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x73\x6b\x69\x6e\x62\x61\x73\x65\x5f\x76\x65\x72\x74\x65\x78\x3e","\x20\x20\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x62\x65\x67\x69\x6e\x5f\x76\x65\x72\x74\x65\x78\x3e","\x20\x20\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x73\x6b\x69\x6e\x6e\x69\x6e\x67\x5f\x76\x65\x72\x74\x65\x78\x3e","\x20\x20\x76\x4c\x6f\x63\x61\x6c\x20\x3d\x20\x74\x72\x61\x6e\x73\x66\x6f\x72\x6d\x65\x64\x3b","\x20\x20\x76\x42\x61\x72\x79\x20\x3d\x20\x6d\x66\x42\x61\x72\x79\x3b","\x20\x20\x76\x65\x63\x34\x20\x6d\x76\x20\x3d\x20\x6d\x6f\x64\x65\x6c\x56\x69\x65\x77\x4d\x61\x74\x72\x69\x78\x20\x2a\x20\x76\x65\x63\x34\x28\x74\x72\x61\x6e\x73\x66\x6f\x72\x6d\x65\x64\x2c\x20\x31\x2e\x30\x29\x3b","\x20\x20\x6d\x76\x2e\x78\x79\x7a\x20\x2b\x3d\x20\x75\x4f\x66\x66\x3b","\x20\x20\x76\x56\x69\x65\x77\x20\x3d\x20\x6d\x76\x2e\x78\x79\x7a\x3b","\x20\x20\x67\x6c\x5f\x50\x6f\x73\x69\x74\x69\x6f\x6e\x20\x3d\x20\x70\x72\x6f\x6a\x65\x63\x74\x69\x6f\x6e\x4d\x61\x74\x72\x69\x78\x20\x2a\x20\x6d\x76\x3b","\x7d","",].join("\x0a");const _0x001c=["\x75\x6e\x69\x66\x6f\x72\x6d\x20\x66\x6c\x6f\x61\x74\x20\x75\x50\x68\x61\x73\x65\x3b","\x75\x6e\x69\x66\x6f\x72\x6d\x20\x66\x6c\x6f\x61\x74\x20\x75\x57\x69\x64\x74\x68\x3b","\x75\x6e\x69\x66\x6f\x72\x6d\x20\x66\x6c\x6f\x61\x74\x20\x75\x53\x63\x61\x6c\x65\x3b","\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x4c\x6f\x63\x61\x6c\x3b","\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x56\x69\x65\x77\x3b","\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x42\x61\x72\x79\x3b","\x76\x65\x63\x33\x20\x68\x73\x76\x32\x72\x67\x62\x28\x76\x65\x63\x33\x20\x63\x29\x20\x7b","\x20\x20\x76\x65\x63\x33\x20\x70\x20\x3d\x20\x61\x62\x73\x28\x66\x72\x61\x63\x74\x28\x63\x2e\x78\x78\x78\x20\x2b\x20\x76\x65\x63\x33\x28\x30\x2e\x30\x2c\x20\x32\x2e\x30\x2f\x33\x2e\x30\x2c\x20\x31\x2e\x30\x2f\x33\x2e\x30\x29\x29\x20\x2a\x20\x36\x2e\x30\x20\x2d\x20\x33\x2e\x30\x29\x3b","\x20\x20\x72\x65\x74\x75\x72\x6e\x20\x63\x2e\x7a\x20\x2a\x20\x6d\x69\x78\x28\x76\x65\x63\x33\x28\x31\x2e\x30\x29\x2c\x20\x63\x6c\x61\x6d\x70\x28\x70\x20\x2d\x20\x31\x2e\x30\x2c\x20\x30\x2e\x30\x2c\x20\x31\x2e\x30\x29\x2c\x20\x63\x2e\x79\x29\x3b","\x7d","\x76\x6f\x69\x64\x20\x6d\x61\x69\x6e\x28\x29\x20\x7b","\x20\x20\x76\x65\x63\x33\x20\x70\x6c\x20\x3d\x20\x76\x4c\x6f\x63\x61\x6c\x20\x2a\x20\x75\x53\x63\x61\x6c\x65\x3b","\x20\x20\x76\x65\x63\x33\x20\x64\x20\x3d\x20\x6d\x61\x78\x28\x66\x77\x69\x64\x74\x68\x28\x76\x42\x61\x72\x79\x29\x2c\x20\x76\x65\x63\x33\x28\x31\x65\x2d\x35\x29\x29\x3b","\x20\x20\x76\x65\x63\x33\x20\x6b\x20\x3d\x20\x76\x42\x61\x72\x79\x20\x2f\x20\x64\x3b","\x20\x20\x66\x6c\x6f\x61\x74\x20\x70\x69\x78\x20\x3d\x20\x6d\x69\x6e\x28\x6b\x2e\x78\x2c\x20\x6d\x69\x6e\x28\x6b\x2e\x79\x2c\x20\x6b\x2e\x7a\x29\x29\x3b","\x20\x20\x66\x6c\x6f\x61\x74\x20\x6c\x69\x6e\x65\x20\x3d\x20\x31\x2e\x30\x20\x2d\x20\x73\x6d\x6f\x6f\x74\x68\x73\x74\x65\x70\x28\x30\x2e\x30\x2c\x20\x6d\x61\x78\x28\x75\x57\x69\x64\x74\x68\x2c\x20\x30\x2e\x33\x29\x2c\x20\x70\x69\x78\x29\x3b","\x20\x20\x66\x6c\x6f\x61\x74\x20\x67\x6c\x6f\x77\x20\x3d\x20\x65\x78\x70\x28\x2d\x70\x69\x78\x20\x2a\x20\x30\x2e\x34\x35\x29\x20\x2a\x20\x30\x2e\x33\x3b","\x20\x20\x76\x65\x63\x33\x20\x6e\x76\x20\x3d\x20\x6e\x6f\x72\x6d\x61\x6c\x69\x7a\x65\x28\x63\x72\x6f\x73\x73\x28\x64\x46\x64\x78\x28\x76\x56\x69\x65\x77\x29\x2c\x20\x64\x46\x64\x79\x28\x76\x56\x69\x65\x77\x29\x29\x20\x2b\x20\x76\x65\x63\x33\x28\x31\x65\x2d\x39\x29\x29\x3b","\x20\x20\x66\x6c\x6f\x61\x74\x20\x72\x69\x6d\x20\x3d\x20\x70\x6f\x77\x28\x31\x2e\x30\x20\x2d\x20\x61\x62\x73\x28\x64\x6f\x74\x28\x6e\x76\x2c\x20\x6e\x6f\x72\x6d\x61\x6c\x69\x7a\x65\x28\x2d\x76\x56\x69\x65\x77\x29\x29\x29\x2c\x20\x32\x2e\x35\x29\x3b","\x20\x20\x66\x6c\x6f\x61\x74\x20\x68\x20\x3d\x20\x66\x72\x61\x63\x74\x28\x75\x50\x68\x61\x73\x65\x20\x2b\x20\x28\x70\x6c\x2e\x78\x20\x2b\x20\x70\x6c\x2e\x79\x20\x2b\x20\x70\x6c\x2e\x7a\x29\x20\x2a\x20\x30\x2e\x37\x29\x3b","\x20\x20\x76\x65\x63\x33\x20\x72\x61\x69\x6e\x62\x6f\x77\x20\x3d\x20\x68\x73\x76\x32\x72\x67\x62\x28\x76\x65\x63\x33\x28\x68\x2c\x20\x30\x2e\x37\x35\x2c\x20\x31\x2e\x30\x29\x29\x3b","\x20\x20\x76\x65\x63\x33\x20\x6c\x69\x6e\x65\x43\x6f\x6c\x20\x3d\x20\x6d\x69\x78\x28\x72\x61\x69\x6e\x62\x6f\x77\x2c\x20\x76\x65\x63\x33\x28\x31\x2e\x30\x29\x2c\x20\x30\x2e\x36\x29\x3b","\x20\x20\x76\x65\x63\x33\x20\x63\x6f\x6c\x20\x3d\x20\x6c\x69\x6e\x65\x43\x6f\x6c\x20\x2a\x20\x6c\x69\x6e\x65\x20\x2a\x20\x31\x2e\x32\x20\x2b\x20\x72\x61\x69\x6e\x62\x6f\x77\x20\x2a\x20\x28\x67\x6c\x6f\x77\x20\x2b\x20\x72\x69\x6d\x20\x2a\x20\x30\x2e\x35\x20\x2b\x20\x30\x2e\x30\x35\x29\x3b","\x20\x20\x67\x6c\x5f\x46\x72\x61\x67\x43\x6f\x6c\x6f\x72\x20\x3d\x20\x76\x65\x63\x34\x28\x63\x6f\x6c\x2c\x20\x31\x2e\x30\x29\x3b","\x7d","",].join("\x0a");function _0x001d(_0x001e){const _0x001f=_0x001e.clone();_0x001f.__mfU={scale:{value:1},off:{value:new Float32Array(3)}};_0x001f.visible=true;_0x001f.transparent=true;_0x001f.depthWrite=false;_0x001f.blending=2;_0x001f.side=2;_0x001f.wireframe=false;_0x001f.toneMapped=false;_0x001f.extensions={derivatives:true,fragDepth:false,drawBuffers:false,shaderTextureLOD:false};_0x001f.customProgramCacheKey=function(){return"\x6d\x66\x2d\x68\x6f\x6c\x6f\x2d\x76\x37";};_0x001f.onBeforeCompile=function(_0x0020){try{_0x0020.uniforms.uPhase=_0x0016.uPhase;_0x0020.uniforms.uWidth=_0x0016.uWidth;_0x0020.uniforms.uScale=_0x001f.__mfU.scale;_0x0020.uniforms.uOff=_0x001f.__mfU.off;_0x0020.vertexShader=_0x001b;_0x0020.fragmentShader=_0x001c;}catch(_0x0021){}};_0x001f.needsUpdate=true;_0x0015.add(_0x001f);return _0x001f;}
function _0x0022(_0x0023){const _0x0024=_0x0023.clone();_0x0024.__mfU={scale:{value:1},off:{value:new Float32Array(3)}};_0x0024.customProgramCacheKey=function(){return"\x6d\x66\x2d\x6f\x66\x66\x2d\x76\x37";};_0x0024.onBeforeCompile=function(_0x0025){try{_0x0025.uniforms.uOff=_0x0024.__mfU.off;_0x0025.vertexShader="\x75\x6e\x69\x66\x6f\x72\x6d\x20\x76\x65\x63\x33\x20\x75\x4f\x66\x66\x3b\x0a"+_0x0025.vertexShader.replace("\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x70\x72\x6f\x6a\x65\x63\x74\x5f\x76\x65\x72\x74\x65\x78\x3e","\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x70\x72\x6f\x6a\x65\x63\x74\x5f\x76\x65\x72\x74\x65\x78\x3e\x0a\x20\x20\x6d\x76\x50\x6f\x73\x69\x74\x69\x6f\x6e\x2e\x78\x79\x7a\x20\x2b\x3d\x20\x75\x4f\x66\x66\x3b\x0a\x20\x20\x67\x6c\x5f\x50\x6f\x73\x69\x74\x69\x6f\x6e\x20\x3d\x20\x70\x72\x6f\x6a\x65\x63\x74\x69\x6f\x6e\x4d\x61\x74\x72\x69\x78\x20\x2a\x20\x6d\x76\x50\x6f\x73\x69\x74\x69\x6f\x6e\x3b");}catch(_0x0026){}};_0x0024.needsUpdate=true;_0x0015.add(_0x0024);return _0x0024;}
function _0x0027(_0x0028){const _0x0029=_0x0028.clone();_0x0029.visible=false;_0x0015.add(_0x0029);return _0x0029;}
function _0x002a(_0x002b,_0x002c,_0x002d){try{const _0x002e=_0x002b.cache[_0x002c];let _0x002f=_0x002e.get(_0x002d);if(!_0x002f){_0x002f=_0x002c==="\x68\x6f\x6c\x6f"?_0x001d(_0x002d):_0x002c==="\x6f\x66\x66"?_0x0022(_0x002d):_0x0027(_0x002d);_0x002e.set(_0x002d,_0x002f);}
return _0x002f;}catch(_0x0030){return null;}}
function _0x0031(_0x0032){try{const _0x0033=_0x0032.index?_0x0032.toNonIndexed():_0x0032.clone();const _0x0034=_0x0033.attributes.position;if(!_0x0034||_0x0034.isInterleavedBufferAttribute){_0x0033.dispose();return null;}
const _0x0035=_0x0034.count;const _0x0036=new Float32Array(_0x0035*3);for(let _0x0037=0;_0x0037<_0x0035;_0x0037++)_0x0036[_0x0037*3+(_0x0037%3)]=1;_0x0033.setAttribute("\x6d\x66\x42\x61\x72\x79",new _0x0034.constructor(_0x0036,3));return _0x0033;}catch(_0x0038){return null;}}
function _0x0039(_0x003a){if(_0x0014.has(_0x003a))return _0x0014.get(_0x003a);const _0x003b=_0x0031(_0x003a);if(_0x003b)_0x0015.add(_0x003b);_0x0014.set(_0x003a,_0x003b);return _0x003b;}
function _0x003c(_0x003d){if(Array.isArray(_0x003d))return _0x003d.length>0&&_0x003d.every((_0x003e)=>_0x0015.has(_0x003e));return _0x0015.has(_0x003d);}
function _0x003f(_0x0040){_0x0040=String(_0x0040||"").toLowerCase();if(/weapon|gun|rifle|pistol/.test(_0x0040))return"\x67\x75\x6e";if(/arm(?!ature)|hand/.test(_0x0040))return"\x61\x72\x6d";if(/body|torso|chest|leg|foot|feet|head|spine|pelvis/.test(_0x0040))return"\x62\x6f\x64\x79";return"";}
function _0x0041(_0x0042){let _0x0043=_0x0013.get(_0x0042);if(!_0x0043||_0x0043.n!==_0x0042.name||_0x0043.p!==_0x0042.parent){let _0x0044="\x6f\x74\x68\x65\x72";let _0x0045=_0x0042;for(let _0x0046=0;_0x0046<4&&_0x0045;_0x0046++){const _0x0047=_0x003f(_0x0045.name);if(_0x0047){_0x0044=_0x0047;break;}
_0x0045=_0x0045.parent;}
_0x0043={n:_0x0042.name,p:_0x0042.parent,k:_0x0044};_0x0013.set(_0x0042,_0x0043);}
return _0x0043.k;}
function _0x0048(_0x0049,_0x004a){for(let _0x004b=_0x0049;_0x004b;_0x004b=_0x004b.parent)if(_0x004b===_0x004a)return true;return false;}
function _0x004c(_0x004d,_0x004e,_0x004f){let _0x0050=true;let _0x0051=_0x004d;for(let _0x0052=_0x004d;_0x0052;_0x0052=_0x0052.parent){if(_0x0052.visible===false)_0x0050=false;_0x0051=_0x0052;}
return{visible:_0x0050,attached:_0x0051===_0x004e||_0x0051===_0x004f};}
function _0x0053(_0x0054){const _0x0055=_0x0054.kind;if(_0x0054.vm&&_0x0055!=="\x62\x6f\x64\x79"){const _0x0056=_0x0001.show.arm;const _0x0057=_0x0001.show.gun;const _0x0058=_0x0055==="\x61\x72\x6d"?_0x0056:_0x0055==="\x67\x75\x6e"?_0x0057:(_0x0056||_0x0057);if(!_0x0058)return"\x68\x69\x64\x65";const _0x0059=_0x0055==="\x61\x72\x6d"?_0x0001.parts.arm:_0x0055==="\x67\x75\x6e"?_0x0001.parts.gun:(_0x0001.parts.arm&&_0x0001.parts.gun);if(_0x0059)return"\x68\x6f\x6c\x6f";return _0x0018?"\x6f\x66\x66":null;}
if(_0x0055==="\x6f\x74\x68\x65\x72")return null;return _0x0001.parts[_0x0055]?"\x68\x6f\x6c\x6f":null;}
function _0x005a(_0x005b){const _0x005c=_0x0012.get(_0x005b);if(!_0x005c)return;if(_0x005c.origGeo&&_0x0015.has(_0x005b.geometry))_0x005b.geometry=_0x005c.origGeo;if(_0x005c.orig&&_0x003c(_0x005b.material))_0x005b.material=_0x005c.orig;_0x005c.mode=null;}
function _0x005d(_0x005e,_0x005f){if(!_0x005e.isMesh||!_0x005e.material||!_0x005e.geometry)return;let _0x0060=_0x0012.get(_0x005e);if(!_0x0060){_0x0060={orig:null,origGeo:null,mode:null,cache:{holo:new WeakMap(),off:new WeakMap(),hide:new WeakMap()},};_0x0012.set(_0x005e,_0x0060);}
const _0x0061=_0x0053(_0x005f);if(!_0x0061){_0x005a(_0x005e);return;}
if(!_0x003c(_0x005e.material))_0x0060.orig=_0x005e.material;if(!_0x0060.orig)return;if(_0x0061==="\x68\x6f\x6c\x6f"){if(!_0x0015.has(_0x005e.geometry)){const _0x0062=_0x0039(_0x005e.geometry);if(!_0x0062){_0x005a(_0x005e);return;}
_0x0060.origGeo=_0x005e.geometry;_0x005e.geometry=_0x0062;}}else if(_0x0060.origGeo&&_0x0015.has(_0x005e.geometry)){_0x005e.geometry=_0x0060.origGeo;}
if(_0x0060.mode!==_0x0061||!_0x003c(_0x005e.material)){const _0x0063=Array.isArray(_0x0060.orig)?_0x0060.orig.map((_0x0064)=>_0x002a(_0x0060,_0x0061,_0x0064)):_0x002a(_0x0060,_0x0061,_0x0060.orig);if(!_0x0063||(Array.isArray(_0x0063)&&_0x0063.some((_0x0065)=>!_0x0065))){_0x005a(_0x005e);return;}
_0x005e.material=_0x0063;_0x0060.mode=_0x0061;}
const _0x0066=Array.isArray(_0x005e.material)?_0x005e.material:[_0x005e.material];const _0x0067=_0x005e.matrixWorld.getMaxScaleOnAxis();const _0x0068=_0x005f.vm&&_0x005f.kind!=="\x62\x6f\x64\x79";for(const _0x0069 of _0x0066){const _0x006a=_0x0069.__mfU;if(!_0x006a)continue;_0x006a.scale.value=_0x0067;const _0x006b=_0x006a.off.value;if(_0x0068){_0x006b[0]=_0x0017[0];_0x006b[1]=_0x0017[1];_0x006b[2]=_0x0017[2];}else{_0x006b[0]=0;_0x006b[1]=0;_0x006b[2]=0;}}}
function _0x006c(_0x006d,_0x006e,_0x006f,_0x0070){const _0x0071=_0x006d.matrixWorld.elements;let _0x0072=Math.hypot(_0x0071[12]-_0x006e,_0x0071[13]-_0x006f,_0x0071[14]-_0x0070);let _0x0073=0;const _0x0074=_0x006d.geometry;if(_0x0074){if(!_0x0074.boundingSphere&&_0x0074.attributes&&_0x0074.attributes.position&&_0x0074.attributes.position.count<=5000){try{_0x0074.computeBoundingSphere();}catch(_0x0075){}}
const _0x0076=_0x0074.boundingSphere;if(_0x0076){const _0x0077=_0x0076.center;const _0x0078=_0x0071[0]*_0x0077.x+_0x0071[4]*_0x0077.y+_0x0071[8]*_0x0077.z+_0x0071[12];const _0x0079=_0x0071[1]*_0x0077.x+_0x0071[5]*_0x0077.y+_0x0071[9]*_0x0077.z+_0x0071[13];const _0x007a=_0x0071[2]*_0x0077.x+_0x0071[6]*_0x0077.y+_0x0071[10]*_0x0077.z+_0x0071[14];const _0x007b=Math.hypot(_0x0078-_0x006e,_0x0079-_0x006f,_0x007a-_0x0070);_0x0073=_0x0076.radius*_0x006d.matrixWorld.getMaxScaleOnAxis();if(_0x007b<_0x0072)_0x0072=_0x007b;}}
return{d:_0x0072,rad:_0x0073};}
function _0x007c(_0x007d,_0x007e,_0x007f,_0x0080){const _0x0081=_0x007e.matrixWorld.elements;const _0x0082=_0x0081[12],_0x0083=_0x0081[13],_0x0084=_0x0081[14];const _0x0085=new Map();let _0x0086=0;let _0x0087=false;const _0x0088=(_0x0089,_0x008a)=>{if(!_0x0089.isMesh||_0x0089.isInstancedMesh||_0x0085.has(_0x0089))return;if(_0x0089.geometry&&_0x0089.geometry.type==="\x50\x6c\x61\x6e\x65\x47\x65\x6f\x6d\x65\x74\x72\x79")return;const _0x008b=_0x0041(_0x0089);if((_0x008b==="\x61\x72\x6d"||_0x008b==="\x67\x75\x6e")&&!_0x007f.set.has(_0x0089)){try{_0x0089.updateWorldMatrix(true,false);}catch(_0x008c){}}
const _0x008d=_0x006c(_0x0089,_0x0082,_0x0083,_0x0084);const _0x008e=_0x008a||_0x0048(_0x0089,_0x007e);const _0x008f=_0x008e?_0x008d.rad<Math.max(_0x000a*3,3):(_0x008d.d<_0x000a&&_0x008d.rad<_0x000a*3);if(!_0x008f)return;const _0x0090=_0x008e||_0x008d.d<_0x000b;if(_0x008b==="\x61\x72\x6d"&&_0x0090)_0x0087=true;_0x0085.set(_0x0089,{kind:_0x008b,vm0:_0x0090});};_0x007d.traverse((_0x0091)=>{_0x0086++;_0x0088(_0x0091,false);});if(_0x007e.children){for(const _0x0092 of _0x007e.children){if(_0x0092.traverse)_0x0092.traverse((_0x0093)=>_0x0088(_0x0093,true));}}
if(_0x0087)_0x007f.vmT=_0x0080;const _0x0094=_0x0080-_0x007f.vmT<5000&&_0x0086<=_0x000e;const _0x0095=new Set();for(const[_0x0096,_0x0097]of _0x0085){const _0x0098=_0x0097.vm0||(_0x0094&&_0x0097.kind!=="\x62\x6f\x64\x79");if((_0x0097.kind==="\x61\x72\x6d"||_0x0097.kind==="\x6f\x74\x68\x65\x72")&&!_0x0098)continue;_0x0095.add(_0x0096);let _0x0099=_0x007f.set.get(_0x0096);if(!_0x0099){_0x0099={kind:_0x0097.kind,vm:false,vmT:-1e9,t:_0x0080};_0x007f.set.set(_0x0096,_0x0099);}
_0x0099.kind=_0x0097.kind;_0x0099.t=_0x0080;if(_0x0098){_0x0099.vm=true;_0x0099.vmT=_0x0080;}else if(_0x0099.vm&&_0x0080-_0x0099.vmT>2000){_0x0099.vm=false;}}
for(const[_0x009a,_0x009b]of _0x007f.set){if(_0x0095.has(_0x009a))continue;const _0x009c=_0x004c(_0x009a,_0x007d,_0x007e);const _0x009d=_0x0080-_0x009b.t;if(!_0x009c.attached||_0x009d>(_0x009c.visible?_0x000c:_0x000d)){_0x005a(_0x009a);_0x007f.set.delete(_0x009a);}}
const _0x009e=String(_0x007d.uuid||"").slice(0,4);_0x000f.hits[_0x009e]=_0x007f.set.size;let _0x009f=false;for(const[_0x00a0,_0x00a1]of _0x007f.set){if(_0x00a1.vm&&_0x00a1.kind!=="\x62\x6f\x64\x79"&&_0x004c(_0x00a0,_0x007d,_0x007e).visible){_0x009f=true;break;}}
_0x000f.fps[_0x009e]=_0x009f;}
function _0x00a2(_0x00a3,_0x00a4){_0x000f.renders++;const _0x00a5=performance.now();if(_0x001a){const _0x00a6=(_0x00a5-_0x001a)/1000;if(_0x00a6<0.5)_0x0019=(_0x0019+_0x0001.speed*_0x00a6)%1;}
_0x001a=_0x00a5;_0x0016.uPhase.value=_0x0019;_0x0016.uWidth.value=_0x0001.width;_0x0017[0]=_0x0001.offset.x;_0x0017[1]=_0x0001.offset.y;_0x0017[2]=-_0x0001.offset.z;_0x0018=_0x0001.offset.x!==0||_0x0001.offset.y!==0||_0x0001.offset.z!==0;if(!_0x00a3||!_0x00a4||!_0x00a3.traverse)return;let _0x00a7=_0x0011.get(_0x00a3);if(!_0x00a7){_0x00a7={set:new Map(),nextScan:0,vmT:-1e9};_0x0011.set(_0x00a3,_0x00a7);}
if(!_0x0001.enabled){if(_0x00a7.set.size){for(const _0x00a8 of _0x00a7.set.keys())_0x005a(_0x00a8);_0x00a7.set.clear();}
_0x00a7.nextScan=0;return;}
if(_0x00a5>=_0x00a7.nextScan){const _0x00a9=performance.now();_0x007c(_0x00a3,_0x00a4,_0x00a7,_0x00a5);const _0x00aa=performance.now()-_0x00a9;_0x00a7.nextScan=_0x00a5+(_0x00aa>1.5?100:0);}
for(const[_0x00ab,_0x00ac]of _0x00a7.set)_0x005d(_0x00ab,_0x00ac);}
function _0x00ad(_0x00ae){if(!_0x00ae||_0x0010.has(_0x00ae)||typeof _0x00ae.render!=="\x66\x75\x6e\x63\x74\x69\x6f\x6e")return;_0x0010.add(_0x00ae);_0x000f.renderers++;const _0x00af=_0x00ae.render;_0x00ae.render=function(_0x00b0,_0x00b1){try{_0x00a2(_0x00b0,_0x00b1);}catch(_0x00b2){}
return _0x00af.apply(this,arguments);};}
if(!window.__THREE_DEVTOOLS__){window.__THREE_DEVTOOLS__=new EventTarget();}
window.__THREE_DEVTOOLS__.addEventListener("\x6f\x62\x73\x65\x72\x76\x65",(_0x00b3)=>{_0x000f.three=true;const _0x00b4=_0x00b3.detail;if(_0x00b4&&(_0x00b4.isWebGLRenderer||(_0x00b4.domElement&&typeof _0x00b4.render==="\x66\x75\x6e\x63\x74\x69\x6f\x6e"))){_0x00ad(_0x00b4);}});window.__THREE_DEVTOOLS__.addEventListener("\x72\x65\x67\x69\x73\x74\x65\x72",()=>{_0x000f.three=true;});const _0x00b5={en:{title:"\x48\x4f\x4c\x4f\x20\x56\x49\x45\x57",targets:"\x54\x41\x52\x47\x45\x54\x53",arm:"\x41\x72\x6d",gun:"\x47\x75\x6e",body:"\x42\x6f\x64\x79",show:"\x53\x48\x4f\x57\x20\x28\x31\x53\x54\x20\x50\x45\x52\x53\x4f\x4e\x29",speed:"\x52\x61\x69\x6e\x62\x6f\x77\x20\x73\x70\x65\x65\x64",stopped:"\x53\x74\x6f\x70\x70\x65\x64",width:"\x4c\x69\x6e\x65\x20\x74\x68\x69\x63\x6b\x6e\x65\x73\x73",pos:"\x50\x4f\x53\x49\x54\x49\x4f\x4e\x20\x28\x31\x53\x54\x20\x50\x45\x52\x53\x4f\x4e\x29",px:"\x4c\x65\x66\x74\x20\x2f\x20\x52\x69\x67\x68\x74",py:"\x44\x6f\x77\x6e\x20\x2f\x20\x55\x70",pz:"\x42\x61\x63\x6b\x20\x2f\x20\x46\x6f\x72\x77\x61\x72\x64",reset:"\x52\x45\x53\x45\x54",lang:"\x4c\x41\x4e\x47\x55\x41\x47\x45",target:"\x54\x41\x52\x47\x45\x54",view:"\x56\x49\x45\x57",noThree:"\x4e\x4f\x20\x54\x48\x52\x45\x45",},ja:{title:"\x48\x4f\x4c\x4f\x20\x56\x49\x45\x57",targets:"\u5bfe\u8c61",arm:"\u8155",gun:"\u9283",body:"\u4f53",show:"\u8868\u793a\x28\u4e00\u4eba\u79f0\u306e\u307f\x29",speed:"\u8679\u8272\u306e\u901f\u5ea6",stopped:"\u505c\u6b62",width:"\u7dda\u306e\u592a\u3055",pos:"\u4f4d\u7f6e\x28\u4e00\u4eba\u79f0\u306e\u307f\x29",px:"\u5de6\x20\x2f\x20\u53f3",py:"\u4e0b\x20\x2f\x20\u4e0a",pz:"\u624b\u524d\x20\x2f\x20\u5965",reset:"\u30ea\u30bb\u30c3\u30c8",lang:"\u8a00\u8a9e",target:"\x54\x41\x52\x47\x45\x54",view:"\x56\x49\x45\x57",noThree:"\x4e\x4f\x20\x54\x48\x52\x45\x45",},};const _0x00b6=(_0x00b7)=>(_0x00b5[_0x0001.lang]||_0x00b5.en)[_0x00b7];const _0x00b8=`
#mf-vm-ui{position:fixed;left:8px;top:40%;z-index:2147483647;pointer-events:none;
font-family:ui-rounded,"SF Pro Rounded",system-ui,"Hiragino Sans",sans-serif;
-webkit-user-select:none;user-select:none;touch-action:manipulation;transition:top .25s ease;}
#mf-vm-ui *{box-sizing:border-box;}
#mf-vm-ui button{font-family:inherit;cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent;}

#mf-vm-ui .mf-fab{pointer-events:auto;position:relative;width:44px;height:44px;border-radius:14px;
background:rgba(16,24,34,.42);border:1px solid rgba(255,255,255,.24);
-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
box-shadow:0 2px 10px rgba(0,0,0,.25);cursor:pointer;
transition:transform .18s ease,background .2s ease;}
#mf-vm-ui .mf-fab:active{transform:scale(.9);}
#mf-vm-ui .mf-fab.open{background:rgba(16,24,34,.62);}
#mf-vm-ui .mf-fab i{position:absolute;left:50%;top:50%;display:block;}
#mf-vm-ui .mf-fab .a{width:20px;height:20px;margin:-10px 0 0 -10px;border:1.5px solid #4ff;
border-radius:3px;animation:mfrot 8s linear infinite;}
#mf-vm-ui .mf-fab .b{width:20px;height:20px;margin:-10px 0 0 -10px;border:1.5px solid #f6f;
border-radius:3px;animation:mfrot 8s linear infinite reverse;}
#mf-vm-ui .mf-fab .d{width:11px;height:11px;margin:-5.5px 0 0 -5.5px;border:1.5px solid #ff6;
animation:mfbreath 3.2s ease-in-out infinite;}
#mf-vm-ui .mf-fab .c{width:4px;height:4px;margin:-2px 0 0 -2px;border-radius:50%;background:#fff;
box-shadow:0 0 6px #fff;animation:mfpulse 2.4s ease-in-out infinite;}

#mf-vm-ui .mf-panel{position:relative;margin-top:8px;width:248px;padding:12px;border-radius:18px;
background:rgba(10,16,24,.74);border:1px solid rgba(255,255,255,.14);
-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);
box-shadow:0 10px 32px rgba(0,0,0,.45);color:#e8f4ff;font-size:12px;
overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;
transform-origin:0 0;opacity:0;visibility:hidden;pointer-events:none;
transform:scale(.8) translateY(-10px);
transition:opacity .2s ease,transform .3s cubic-bezier(.2,.9,.3,1.15),visibility 0s linear .3s;}
#mf-vm-ui .mf-panel.open{opacity:1;visibility:visible;pointer-events:auto;transform:none;
transition:opacity .2s ease,transform .3s cubic-bezier(.2,.9,.3,1.15),visibility 0s;}
#mf-vm-ui .mf-panel>*{opacity:0;transform:translateY(8px);transition:opacity .2s ease,transform .25s ease;}
#mf-vm-ui .mf-panel.open>*{opacity:1;transform:none;transition-delay:calc(var(--i,0) * .02s);}

#mf-vm-ui .mf-title{display:flex;justify-content:space-between;align-items:center;
font-size:12px;font-weight:700;letter-spacing:.2em;color:#fff;margin-bottom:2px;}
#mf-vm-ui .mf-sw{position:relative;width:40px;height:22px;padding:0;border:0;border-radius:11px;
background:rgba(255,255,255,.16);transition:background .25s ease;}
#mf-vm-ui .mf-sw::after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;
border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.4);
transition:transform .25s cubic-bezier(.3,1.4,.5,1);}
#mf-vm-ui .mf-sw.on{background:linear-gradient(90deg,#d4f,#4ef,#4f9);background-size:200% 100%;
animation:mfslide 4s linear infinite;}
#mf-vm-ui .mf-sw.on::after{transform:translateX(18px);}

#mf-vm-ui .mf-sec{margin:12px 0 6px;font-size:10px;font-weight:600;letter-spacing:.16em;color:#8fd;opacity:.75;}
#mf-vm-ui .mf-sec.row{display:flex;align-items:center;justify-content:space-between;}
#mf-vm-ui .mf-mini{padding:3px 9px;border-radius:8px;border:1px solid rgba(255,255,255,.22);
background:rgba(255,255,255,.07);color:#cde;font-size:10px;letter-spacing:.08em;
transition:transform .12s ease,background .2s ease;}
#mf-vm-ui .mf-mini:active{transform:scale(.92);background:rgba(80,255,255,.2);}

#mf-vm-ui .mf-checks{display:flex;gap:6px;}
#mf-vm-ui .mf-cb{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;
padding:7px 4px;border-radius:11px;background:rgba(255,255,255,.07);
border:1px solid rgba(255,255,255,.15);color:#cde;font-size:12px;
transition:background .2s ease,border-color .2s ease,color .2s ease,transform .12s ease;}
#mf-vm-ui .mf-cb:active{transform:scale(.94);}
#mf-vm-ui .mf-cb.on{background:rgba(70,255,255,.13);border-color:rgba(100,255,255,.65);color:#fff;}
#mf-vm-ui .mf-box{position:relative;width:16px;height:16px;border-radius:5px;
border:1.5px solid rgba(255,255,255,.45);transition:background .2s ease,border-color .2s ease,box-shadow .2s ease;}
#mf-vm-ui .mf-cb.on .mf-box{border-color:transparent;
background:linear-gradient(135deg,#f6f,#4ef,#4f9);background-size:200% 200%;
animation:mfslide 3s linear infinite;box-shadow:0 0 8px rgba(80,255,255,.6);}
#mf-vm-ui .mf-box::after{content:"";position:absolute;left:4.5px;top:1px;width:4px;height:8px;
border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);
transition:transform .22s cubic-bezier(.3,1.6,.5,1);}
#mf-vm-ui .mf-cb.on .mf-box::after{transform:rotate(45deg) scale(1);}

#mf-vm-ui .mf-lab{display:flex;justify-content:space-between;align-items:center;
margin-top:12px;font-size:11px;color:#cfe;}
#mf-vm-ui .mf-lab b{font-weight:600;color:#7ff;font-variant-numeric:tabular-nums;}
#mf-vm-ui .mf-rng{-webkit-appearance:none;appearance:none;display:block;width:100%;height:20px;
margin:2px 0 0;padding:0;background:transparent;outline:none;--p:50%;}
#mf-vm-ui .mf-rng::-webkit-slider-runnable-track{height:6px;border-radius:3px;
background:linear-gradient(90deg,#f6f,#4ef,#4f9) 0 0/var(--p) 100% no-repeat,rgba(255,255,255,.14);}
#mf-vm-ui .mf-rng::-moz-range-track{height:6px;border-radius:3px;
background:linear-gradient(90deg,#f6f,#4ef,#4f9) 0 0/var(--p) 100% no-repeat,rgba(255,255,255,.14);}
#mf-vm-ui .mf-rng::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:16px;height:16px;
margin-top:-5px;border-radius:50%;background:#fff;border:3px solid #4ef;
box-shadow:0 0 0 3px rgba(80,255,255,.18),0 0 10px rgba(80,255,255,.7);}
#mf-vm-ui .mf-rng::-moz-range-thumb{width:10px;height:10px;border-radius:50%;background:#fff;
border:3px solid #4ef;box-shadow:0 0 0 3px rgba(80,255,255,.18),0 0 10px rgba(80,255,255,.7);}

#mf-vm-ui .mf-seg{display:flex;padding:3px;gap:3px;border-radius:11px;background:rgba(255,255,255,.07);}
#mf-vm-ui .mf-seg button{flex:1;padding:6px 0;border:0;border-radius:8px;background:transparent;
color:#bcd;font-size:12px;transition:background .2s ease,color .2s ease;}
#mf-vm-ui .mf-seg button.on{background:rgba(80,255,255,.22);color:#fff;}

#mf-vm-ui .mf-foot{margin-top:12px;font-size:10px;letter-spacing:.14em;color:#7ab;}

@keyframes mfrot{to{transform:rotate(360deg);}}
@keyframes mfpulse{0%,100%{transform:scale(.6);opacity:.6;}50%{transform:scale(1.5);opacity:1;}}
@keyframes mfbreath{0%,100%{transform:rotate(45deg) scale(.55);}50%{transform:rotate(225deg) scale(1.1);}}
@keyframes mfslide{to{background-position:200% 0;}}
`;function _0x00b9(_0x00ba,_0x00bb,_0x00bc){const _0x00bd=document.createElement(_0x00ba);if(_0x00bb)_0x00bd.className=_0x00bb;if(_0x00bc!=null)_0x00bd.textContent=_0x00bc;return _0x00bd;}
function _0x00be(){if(document.getElementById("\x6d\x66\x2d\x76\x6d\x2d\x75\x69"))return;const _0x00bf=document.createElement("\x73\x74\x79\x6c\x65");_0x00bf.textContent=_0x00b8;(document.head||document.documentElement).appendChild(_0x00bf);const _0x00c0=_0x00b9("\x64\x69\x76");_0x00c0.id="\x6d\x66\x2d\x76\x6d\x2d\x75\x69";const _0x00c1=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x66\x61\x62");for(const _0x00c2 of["\x61","\x62","\x64","\x63"])_0x00c1.appendChild(_0x00b9("\x69",_0x00c2));const _0x00c3=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x70\x61\x6e\x65\x6c");const _0x00c4=[];const _0x00c5=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x74\x69\x74\x6c\x65");const _0x00c6=_0x00b9("\x73\x70\x61\x6e");const _0x00c7=_0x00b9("\x62\x75\x74\x74\x6f\x6e","\x6d\x66\x2d\x73\x77");_0x00c5.append(_0x00c6,_0x00c7);_0x00c4.push(_0x00c5);const _0x00c8=[];const _0x00c9=[];const _0x00ca=(_0x00cb,_0x00cc,_0x00cd,_0x00ce)=>{const _0x00cf=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x73\x65\x63");_0x00cf.dataset.k=_0x00cb;const _0x00d0=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x63\x68\x65\x63\x6b\x73");for(const _0x00d1 of _0x00cc){const _0x00d2=_0x00b9("\x62\x75\x74\x74\x6f\x6e","\x6d\x66\x2d\x63\x62");const _0x00d3=_0x00b9("\x73\x70\x61\x6e","\x6d\x66\x2d\x62\x6f\x78");const _0x00d4=_0x00b9("\x73\x70\x61\x6e");_0x00d2.append(_0x00d3,_0x00d4);_0x00d2.onclick=()=>{_0x00ce(_0x00d1);_0x0008();_0x0103();};_0x00c8.push({b:_0x00d2,lbl:_0x00d4,key:_0x00d1,get:()=>_0x00cd(_0x00d1)});_0x00d0.appendChild(_0x00d2);}
_0x00c4.push(_0x00cf,_0x00d0);return _0x00cf;};const _0x00d5=(_0x00d6,_0x00d7,_0x00d8,_0x00d9,_0x00da,_0x00db,_0x00dc)=>{const _0x00dd=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x6c\x61\x62");const _0x00de=_0x00b9("\x73\x70\x61\x6e");const _0x00df=_0x00b9("\x62");_0x00dd.append(_0x00de,_0x00df);const _0x00e0=_0x00b9("\x69\x6e\x70\x75\x74","\x6d\x66\x2d\x72\x6e\x67");_0x00e0.type="\x72\x61\x6e\x67\x65";_0x00e0.min=String(_0x00d7);_0x00e0.max=String(_0x00d8);_0x00e0.step=String(_0x00d9);_0x00e0.oninput=()=>{_0x00db(parseFloat(_0x00e0.value));_0x0008();_0x0103();};_0x00c9.push({name:_0x00de,val:_0x00df,rng:_0x00e0,key:_0x00d6,get:_0x00da,fmt:_0x00dc});_0x00c4.push(_0x00dd,_0x00e0);};const _0x00e1=_0x00ca("\x74\x61\x72\x67\x65\x74\x73",["\x61\x72\x6d","\x67\x75\x6e","\x62\x6f\x64\x79"],(_0x00e2)=>_0x0001.parts[_0x00e2],(_0x00e3)=>{_0x0001.parts[_0x00e3]=!_0x0001.parts[_0x00e3];});const _0x00e4=_0x00ca("\x73\x68\x6f\x77",["\x61\x72\x6d","\x67\x75\x6e"],(_0x00e5)=>_0x0001.show[_0x00e5],(_0x00e6)=>{_0x0001.show[_0x00e6]=!_0x0001.show[_0x00e6];});const _0x00e7=_0x00c8.slice(3);const _0x00e8=_0x00c8.slice(0,3);_0x00d5("\x73\x70\x65\x65\x64",0,0.5,0.01,()=>_0x0001.speed,(_0x00e9)=>{_0x0001.speed=_0x00e9;},(_0x00ea)=>(_0x00ea<=0?_0x00b6("\x73\x74\x6f\x70\x70\x65\x64"):_0x00ea.toFixed(2)));_0x00d5("\x77\x69\x64\x74\x68",0.5,4,0.1,()=>_0x0001.width,(_0x00eb)=>{_0x0001.width=_0x00eb;},(_0x00ec)=>_0x00ec.toFixed(1));const _0x00ed=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x73\x65\x63\x20\x72\x6f\x77");const _0x00ee=_0x00b9("\x73\x70\x61\x6e");const _0x00ef=_0x00b9("\x62\x75\x74\x74\x6f\x6e","\x6d\x66\x2d\x6d\x69\x6e\x69");_0x00ed.append(_0x00ee,_0x00ef);_0x00c4.push(_0x00ed);_0x00ef.onclick=()=>{_0x0001.offset.x=0;_0x0001.offset.y=0;_0x0001.offset.z=0;_0x0008();_0x0103();};const _0x00f0=(_0x00f1)=>(_0x00f1>0?"\x2b":"")+_0x00f1.toFixed(2);_0x00d5("\x70\x78",-1,1,0.01,()=>_0x0001.offset.x,(_0x00f2)=>{_0x0001.offset.x=_0x00f2;},_0x00f0);_0x00d5("\x70\x79",-1,1,0.01,()=>_0x0001.offset.y,(_0x00f3)=>{_0x0001.offset.y=_0x00f3;},_0x00f0);_0x00d5("\x70\x7a",-1,1,0.01,()=>_0x0001.offset.z,(_0x00f4)=>{_0x0001.offset.z=_0x00f4;},_0x00f0);const _0x00f5=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x73\x65\x63");const _0x00f6=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x73\x65\x67");const _0x00f7={};for(const[_0x00f8,_0x00f9]of[["\x65\x6e","\x45\x6e\x67\x6c\x69\x73\x68"],["\x6a\x61","\u65e5\u672c\u8a9e"]]){const _0x00fa=_0x00b9("\x62\x75\x74\x74\x6f\x6e","",_0x00f9);_0x00fa.onclick=()=>{_0x0001.lang=_0x00f8;_0x0008();_0x0103();setTimeout(_0x010c,0);};_0x00f7[_0x00f8]=_0x00fa;_0x00f6.appendChild(_0x00fa);}
_0x00c4.push(_0x00f5,_0x00f6);const _0x00fb=_0x00b9("\x64\x69\x76","\x6d\x66\x2d\x66\x6f\x6f\x74");_0x00c4.push(_0x00fb);_0x00c4.forEach((_0x00fc,_0x00fd)=>_0x00fc.style.setProperty("\x2d\x2d\x69",String(_0x00fd)));_0x00c3.append(..._0x00c4);_0x00c0.append(_0x00c1,_0x00c3);const _0x00fe=(_0x00ff,_0x0100)=>{const _0x0101=parseFloat(_0x00ff.min);const _0x0102=parseFloat(_0x00ff.max);_0x00ff.value=String(_0x0100);_0x00ff.style.setProperty("\x2d\x2d\x70",((_0x0100-_0x0101)/(_0x0102-_0x0101))*100+"\x25");};function _0x0103(){_0x00c6.textContent=_0x00b6("\x74\x69\x74\x6c\x65");_0x00c7.className="\x6d\x66\x2d\x73\x77"+(_0x0001.enabled?"\x20\x6f\x6e":"");_0x00e1.textContent=_0x00b6("\x74\x61\x72\x67\x65\x74\x73");_0x00e4.textContent=_0x00b6("\x73\x68\x6f\x77");_0x00ee.textContent=_0x00b6("\x70\x6f\x73");_0x00ef.textContent=_0x00b6("\x72\x65\x73\x65\x74");_0x00f5.textContent=_0x00b6("\x6c\x61\x6e\x67");for(const _0x0104 of _0x00e8.concat(_0x00e7)){_0x0104.lbl.textContent=_0x00b6(_0x0104.key);_0x0104.b.className="\x6d\x66\x2d\x63\x62"+(_0x0104.get()?"\x20\x6f\x6e":"");}
for(const _0x0105 of _0x00c9){const _0x0106=_0x0105.get();_0x0105.name.textContent=_0x00b6(_0x0105.key);_0x0105.val.textContent=_0x0105.fmt(_0x0106);_0x00fe(_0x0105.rng,_0x0106);}
for(const _0x0107 in _0x00f7){_0x00f7[_0x0107].className=_0x0107===_0x0001.lang?"\x6f\x6e":"";}
let _0x0108=0;for(const _0x0109 in _0x000f.hits)_0x0108+=_0x000f.hits[_0x0109];let _0x010a=false;for(const _0x010b in _0x000f.fps)if(_0x000f.fps[_0x010b])_0x010a=true;_0x00fb.textContent=_0x00b6("\x74\x61\x72\x67\x65\x74")+"\x20"+_0x0108+"\x20\x20"+_0x00b6("\x76\x69\x65\x77")+"\x20"+(_0x010a?"\x31\x50":"\x33\x50")+(_0x000f.three?"":"\x20\x20"+_0x00b6("\x6e\x6f\x54\x68\x72\x65\x65"));}
function _0x010c(){const _0x010d=_0x00c3.classList.contains("\x6f\x70\x65\x6e");if(!_0x010d){_0x00c0.style.top="";_0x00c3.style.maxHeight="";return;}
const _0x010e=window.innerHeight;const _0x010f=44,_0x0110=8,_0x0111=8;const _0x0112=Math.max(160,_0x010e-_0x010f-_0x0110-_0x0111*2);_0x00c3.style.maxHeight=_0x0112+"\x70\x78";const _0x0113=Math.min(_0x00c3.scrollHeight+2,_0x0112);const _0x0114=Math.max(_0x0111,Math.min(_0x010e*0.4,_0x010e-(_0x010f+_0x0110+_0x0113)-_0x0111));_0x00c0.style.top=_0x0114+"\x70\x78";}
_0x00c7.onclick=()=>{_0x0001.enabled=!_0x0001.enabled;_0x0008();_0x0103();};_0x00c1.onclick=()=>{const _0x0115=!_0x00c3.classList.contains("\x6f\x70\x65\x6e");_0x00c3.classList.toggle("\x6f\x70\x65\x6e",_0x0115);_0x00c1.classList.toggle("\x6f\x70\x65\x6e",_0x0115);_0x0103();requestAnimationFrame(_0x010c);};window.addEventListener("\x72\x65\x73\x69\x7a\x65",()=>{if(_0x00c3.classList.contains("\x6f\x70\x65\x6e"))_0x010c();});["\x74\x6f\x75\x63\x68\x73\x74\x61\x72\x74","\x74\x6f\x75\x63\x68\x6d\x6f\x76\x65","\x74\x6f\x75\x63\x68\x65\x6e\x64","\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e","\x70\x6f\x69\x6e\x74\x65\x72\x6d\x6f\x76\x65","\x70\x6f\x69\x6e\x74\x65\x72\x75\x70","\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e","\x63\x6c\x69\x63\x6b"].forEach((_0x0116)=>_0x00c0.addEventListener(_0x0116,(_0x0117)=>_0x0117.stopPropagation(),false));document.body.appendChild(_0x00c0);setInterval(()=>{if(_0x00c3.classList.contains("\x6f\x70\x65\x6e"))_0x0103();},1000);_0x0103();}
if(document.readyState==="\x6c\x6f\x61\x64\x69\x6e\x67"){document.addEventListener("\x44\x4f\x4d\x43\x6f\x6e\x74\x65\x6e\x74\x4c\x6f\x61\x64\x65\x64",_0x00be);}else{_0x00be();}};const _0x0118=document.createElement("\x73\x63\x72\x69\x70\x74");_0x0118.textContent="\x28"+_0x0000.toString()+"\x29\x28\x29\x3b";(document.head||document.documentElement).appendChild(_0x0118);_0x0118.remove();})(); MContentLoaded', buildUI);
    } else {
      buildUI();
    }
  };

  const s = document.createElement('script');
  s.textContent = '(' + main.toString() + ')();';
  (document.head || document.documentElement).appendChild(s);
  s.remove();
})();
