// ==UserScript==
// @name         MineFun hologram tool
// @namespace    minefun-viewmodel
// @version      6.1
// @description  tool made by umaimann
// @match        https://minefun.io/*
// @match        https://*.minefun.io/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(function() {
    'use strict';
    const _0x0000 = function() {
        const _0x0001 = {
            enabled: true,
            parts: {
                arm: true,
                gun: true,
                body: false
            },
            speed: 0.05,
            width: 1.5,
            lang: "\x65\x6e",
        };
        try {
            const _0x0002 = JSON.parse(localStorage.getItem("\x6d\x66\x5f\x76\x6d\x5f\x63\x66\x67\x36") || "\x7b\x7d");
            if (_0x0002.parts) Object.assign(_0x0001.parts, _0x0002.parts);
            for (const _0x0003 of ["\x65\x6e\x61\x62\x6c\x65\x64", "\x73\x70\x65\x65\x64", "\x77\x69\x64\x74\x68", "\x6c\x61\x6e\x67"]) {
                if (_0x0003 in _0x0002) _0x0001[_0x0003] = _0x0002[_0x0003];
            }
        } catch (_0x0004) {}
        const _0x0005 = () => {
            try {
                localStorage.setItem("\x6d\x66\x5f\x76\x6d\x5f\x63\x66\x67\x36", JSON.stringify(_0x0001));
            } catch (_0x0006) {}
        };
        const _0x0007 = 1.5;
        const _0x0008 = 1.0;
        const _0x0009 = {
            three: false,
            renderers: 0,
            renders: 0,
            hits: {},
            fps: {}
        };
        const _0x000a = new WeakSet();
        const _0x000b = new WeakMap();
        let _0x000c = 0;
        const _0x000d = {
            uPhase: {
                value: 0
            },
            uWidth: {
                value: _0x0001.width
            },
        };
        let _0x000e = 0;
        let _0x000f = 0;
        const _0x0010 = "\x61\x74\x74\x72\x69\x62\x75\x74\x65\x20\x76\x65\x63\x33\x20\x6d\x66\x42\x61\x72\x79\x3b\x0a" + "\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x4c\x6f\x63\x61\x6c\x3b\x0a" + "\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x56\x69\x65\x77\x3b\x0a" + "\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x42\x61\x72\x79\x3b\x0a" + "\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x73\x6b\x69\x6e\x6e\x69\x6e\x67\x5f\x70\x61\x72\x73\x5f\x76\x65\x72\x74\x65\x78\x3e\x0a" + "\x76\x6f\x69\x64\x20\x6d\x61\x69\x6e\x28\x29\x20\x7b\x0a" + "\x20\x20\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x73\x6b\x69\x6e\x62\x61\x73\x65\x5f\x76\x65\x72\x74\x65\x78\x3e\x0a" + "\x20\x20\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x62\x65\x67\x69\x6e\x5f\x76\x65\x72\x74\x65\x78\x3e\x0a" + "\x20\x20\x23\x69\x6e\x63\x6c\x75\x64\x65\x20\x3c\x73\x6b\x69\x6e\x6e\x69\x6e\x67\x5f\x76\x65\x72\x74\x65\x78\x3e\x0a" + "\x20\x20\x76\x4c\x6f\x63\x61\x6c\x20\x3d\x20\x74\x72\x61\x6e\x73\x66\x6f\x72\x6d\x65\x64\x3b\x0a" + "\x20\x20\x76\x42\x61\x72\x79\x20\x3d\x20\x6d\x66\x42\x61\x72\x79\x3b\x0a" + "\x20\x20\x76\x65\x63\x34\x20\x6d\x76\x20\x3d\x20\x6d\x6f\x64\x65\x6c\x56\x69\x65\x77\x4d\x61\x74\x72\x69\x78\x20\x2a\x20\x76\x65\x63\x34\x28\x74\x72\x61\x6e\x73\x66\x6f\x72\x6d\x65\x64\x2c\x20\x31\x2e\x30\x29\x3b\x0a" + "\x20\x20\x76\x56\x69\x65\x77\x20\x3d\x20\x6d\x76\x2e\x78\x79\x7a\x3b\x0a" + "\x20\x20\x67\x6c\x5f\x50\x6f\x73\x69\x74\x69\x6f\x6e\x20\x3d\x20\x70\x72\x6f\x6a\x65\x63\x74\x69\x6f\x6e\x4d\x61\x74\x72\x69\x78\x20\x2a\x20\x6d\x76\x3b\x0a" + "\x7d\x0a";
        const _0x0011 = "\x75\x6e\x69\x66\x6f\x72\x6d\x20\x66\x6c\x6f\x61\x74\x20\x75\x50\x68\x61\x73\x65\x3b\x0a" + "\x75\x6e\x69\x66\x6f\x72\x6d\x20\x66\x6c\x6f\x61\x74\x20\x75\x57\x69\x64\x74\x68\x3b\x0a" + "\x75\x6e\x69\x66\x6f\x72\x6d\x20\x66\x6c\x6f\x61\x74\x20\x75\x53\x63\x61\x6c\x65\x3b\x0a" + "\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x4c\x6f\x63\x61\x6c\x3b\x0a" + "\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x56\x69\x65\x77\x3b\x0a" + "\x76\x61\x72\x79\x69\x6e\x67\x20\x76\x65\x63\x33\x20\x76\x42\x61\x72\x79\x3b\x0a" + "\x76\x65\x63\x33\x20\x68\x73\x76\x32\x72\x67\x62\x28\x76\x65\x63\x33\x20\x63\x29\x20\x7b\x0a" + "\x20\x20\x76\x65\x63\x33\x20\x70\x20\x3d\x20\x61\x62\x73\x28\x66\x72\x61\x63\x74\x28\x63\x2e\x78\x78\x78\x20\x2b\x20\x76\x65\x63\x33\x28\x30\x2e\x30\x2c\x20\x32\x2e\x30\x2f\x33\x2e\x30\x2c\x20\x31\x2e\x30\x2f\x33\x2e\x30\x29\x29\x20\x2a\x20\x36\x2e\x30\x20\x2d\x20\x33\x2e\x30\x29\x3b\x0a" + "\x20\x20\x72\x65\x74\x75\x72\x6e\x20\x63\x2e\x7a\x20\x2a\x20\x6d\x69\x78\x28\x76\x65\x63\x33\x28\x31\x2e\x30\x29\x2c\x20\x63\x6c\x61\x6d\x70\x28\x70\x20\x2d\x20\x31\x2e\x30\x2c\x20\x30\x2e\x30\x2c\x20\x31\x2e\x30\x29\x2c\x20\x63\x2e\x79\x29\x3b\x0a" + "\x7d\x0a" + "\x76\x6f\x69\x64\x20\x6d\x61\x69\x6e\x28\x29\x20\x7b\x0a" + "\x20\x20\x76\x65\x63\x33\x20\x70\x6c\x20\x3d\x20\x76\x4c\x6f\x63\x61\x6c\x20\x2a\x20\x75\x53\x63\x61\x6c\x65\x3b\x0a" + "\x20\x20\x76\x65\x63\x33\x20\x64\x20\x3d\x20\x6d\x61\x78\x28\x66\x77\x69\x64\x74\x68\x28\x76\x42\x61\x72\x79\x29\x2c\x20\x76\x65\x63\x33\x28\x31\x65\x2d\x35\x29\x29\x3b\x0a" + "\x20\x20\x76\x65\x63\x33\x20\x6b\x20\x3d\x20\x76\x42\x61\x72\x79\x20\x2f\x20\x64\x3b\x0a" + "\x20\x20\x66\x6c\x6f\x61\x74\x20\x70\x69\x78\x20\x3d\x20\x6d\x69\x6e\x28\x6b\x2e\x78\x2c\x20\x6d\x69\x6e\x28\x6b\x2e\x79\x2c\x20\x6b\x2e\x7a\x29\x29\x3b\x0a" + "\x20\x20\x66\x6c\x6f\x61\x74\x20\x6c\x69\x6e\x65\x20\x3d\x20\x31\x2e\x30\x20\x2d\x20\x73\x6d\x6f\x6f\x74\x68\x73\x74\x65\x70\x28\x30\x2e\x30\x2c\x20\x6d\x61\x78\x28\x75\x57\x69\x64\x74\x68\x2c\x20\x30\x2e\x33\x29\x2c\x20\x70\x69\x78\x29\x3b\x0a" + "\x20\x20\x66\x6c\x6f\x61\x74\x20\x67\x6c\x6f\x77\x20\x3d\x20\x65\x78\x70\x28\x2d\x70\x69\x78\x20\x2a\x20\x30\x2e\x34\x35\x29\x20\x2a\x20\x30\x2e\x33\x3b\x0a" + "\x20\x20\x76\x65\x63\x33\x20\x6e\x76\x20\x3d\x20\x6e\x6f\x72\x6d\x61\x6c\x69\x7a\x65\x28\x63\x72\x6f\x73\x73\x28\x64\x46\x64\x78\x28\x76\x56\x69\x65\x77\x29\x2c\x20\x64\x46\x64\x79\x28\x76\x56\x69\x65\x77\x29\x29\x20\x2b\x20\x76\x65\x63\x33\x28\x31\x65\x2d\x39\x29\x29\x3b\x0a" + "\x20\x20\x66\x6c\x6f\x61\x74\x20\x72\x69\x6d\x20\x3d\x20\x70\x6f\x77\x28\x31\x2e\x30\x20\x2d\x20\x61\x62\x73\x28\x64\x6f\x74\x28\x6e\x76\x2c\x20\x6e\x6f\x72\x6d\x61\x6c\x69\x7a\x65\x28\x2d\x76\x56\x69\x65\x77\x29\x29\x29\x2c\x20\x32\x2e\x35\x29\x3b\x0a" + "\x20\x20\x66\x6c\x6f\x61\x74\x20\x68\x20\x3d\x20\x66\x72\x61\x63\x74\x28\x75\x50\x68\x61\x73\x65\x20\x2b\x20\x28\x70\x6c\x2e\x78\x20\x2b\x20\x70\x6c\x2e\x79\x20\x2b\x20\x70\x6c\x2e\x7a\x29\x20\x2a\x20\x30\x2e\x37\x29\x3b\x0a" + "\x20\x20\x76\x65\x63\x33\x20\x72\x61\x69\x6e\x62\x6f\x77\x20\x3d\x20\x68\x73\x76\x32\x72\x67\x62\x28\x76\x65\x63\x33\x28\x68\x2c\x20\x30\x2e\x37\x35\x2c\x20\x31\x2e\x30\x29\x29\x3b\x0a" + "\x20\x20\x76\x65\x63\x33\x20\x6c\x69\x6e\x65\x43\x6f\x6c\x20\x3d\x20\x6d\x69\x78\x28\x72\x61\x69\x6e\x62\x6f\x77\x2c\x20\x76\x65\x63\x33\x28\x31\x2e\x30\x29\x2c\x20\x30\x2e\x36\x29\x3b\x0a" + "\x20\x20\x76\x65\x63\x33\x20\x63\x6f\x6c\x20\x3d\x20\x6c\x69\x6e\x65\x43\x6f\x6c\x20\x2a\x20\x6c\x69\x6e\x65\x20\x2a\x20\x31\x2e\x32\x20\x2b\x20\x72\x61\x69\x6e\x62\x6f\x77\x20\x2a\x20\x28\x67\x6c\x6f\x77\x20\x2b\x20\x72\x69\x6d\x20\x2a\x20\x30\x2e\x35\x20\x2b\x20\x30\x2e\x30\x35\x29\x3b\x0a" + "\x20\x20\x67\x6c\x5f\x46\x72\x61\x67\x43\x6f\x6c\x6f\x72\x20\x3d\x20\x76\x65\x63\x34\x28\x63\x6f\x6c\x2c\x20\x31\x2e\x30\x29\x3b\x0a" + "\x7d\x0a";
        function _0x0012(_0x0013) {
            const _0x0014 = _0x0013.clone();
            _0x0014.userData = _0x0014.userData || {};
            _0x0014.userData.mfScale = {
                value: 1
            };
            _0x0014.transparent = true;
            _0x0014.depthWrite = false;
            _0x0014.blending = 2;
            _0x0014.side = 2;
            _0x0014.wireframe = false;
            _0x0014.toneMapped = false;
            _0x0014.extensions = {
                derivatives: true,
                fragDepth: false,
                drawBuffers: false,
                shaderTextureLOD: false
            };
            _0x0014.customProgramCacheKey = function() {
                return "\x6d\x66\x2d\x68\x6f\x6c\x6f\x2d\x76\x36";
            };
            _0x0014.onBeforeCompile = function(_0x0015) {
                try {
                    _0x0015.uniforms.uPhase = _0x000d.uPhase;
                    _0x0015.uniforms.uWidth = _0x000d.uWidth;
                    _0x0015.uniforms.uScale = _0x0014.userData.mfScale;
                    _0x0015.vertexShader = _0x0010;
                    _0x0015.fragmentShader = _0x0011;
                } catch (_0x0016) {}
            };
            _0x0014.needsUpdate = true;
            return _0x0014;
        }
        function _0x0017(_0x0018) {
            try {
                const _0x0019 = _0x0018.index ? _0x0018.toNonIndexed() : _0x0018.clone();
                const _0x001a = _0x0019.attributes.position;
                if (!_0x001a || _0x001a.isInterleavedBufferAttribute) {
                    _0x0019.dispose();
                    return null;
                }
                const _0x001b = _0x001a.count;
                const _0x001c = new Float32Array(_0x001b * 3);
                for (let _0x001d = 0; _0x001d < _0x001b; _0x001d++) _0x001c[_0x001d * 3 + (_0x001d % 3)] = 1;
                _0x0019.setAttribute("\x6d\x66\x42\x61\x72\x79", new _0x001a.constructor(_0x001c, 3));
                return _0x0019;
            } catch (_0x001e) {
                return null;
            }
        }
        function _0x001f(_0x0020) {
            _0x0020 = String(_0x0020 || "").toLowerCase();
            if (/weapon|gun|rifle|pistol/.test(_0x0020)) return "\x67\x75\x6e";
            if (/arm(?!ature)|hand/.test(_0x0020)) return "\x61\x72\x6d";
            if (/body|torso|chest|leg|foot|feet|head|spine|pelvis/.test(_0x0020)) return "\x62\x6f\x64\x79";
            return "";
        }
        function _0x0021(_0x0022) {
            let _0x0023 = _0x0022;
            for (let _0x0024 = 0; _0x0024 < 4 && _0x0023; _0x0024++) {
                const _0x0025 = _0x001f(_0x0023.name);
                if (_0x0025) return _0x0025;
                _0x0023 = _0x0023.parent;
            }
            return "\x6f\x74\x68\x65\x72";
        }
        function _0x0026(_0x0027) {
            if (_0x0027 === "\x6f\x74\x68\x65\x72") return _0x0001.parts.arm && _0x0001.parts.gun;
            return !!_0x0001.parts[_0x0027];
        }
        function _0x0028(_0x0029, _0x002a) {
            for (let _0x002b = _0x0029; _0x002b; _0x002b = _0x002b.parent)
                if (_0x002b === _0x002a) return true;
            return false;
        }
        function _0x002c(_0x002d) {
            for (let _0x002e = _0x002d; _0x002e; _0x002e = _0x002e.parent)
                if (_0x002e.visible === false) return false;
            return true;
        }
        function _0x002f(_0x0030) {
            const _0x0031 = _0x0030.userData && _0x0030.userData.__vm;
            if (!_0x0031) return;
            if (_0x0031.mine) {
                if (_0x0030.material === _0x0031.mine) _0x0030.material = _0x0031.orig;
                const _0x0032 = Array.isArray(_0x0031.mine) ? _0x0031.mine : [_0x0031.mine];
                for (const _0x0033 of _0x0032) {
                    try {
                        _0x0033.dispose();
                    } catch (_0x0034) {}
                }
                _0x0031.mine = null;
            }
            if (_0x0031.geo) {
                if (_0x0030.geometry === _0x0031.geo) _0x0030.geometry = _0x0031.origGeo;
                try {
                    _0x0031.geo.dispose();
                } catch (_0x0035) {}
                _0x0031.geo = null;
            }
        }
        function _0x0036(_0x0037) {
            if (!_0x0037.isMesh || !_0x0037.material || !_0x0037.geometry) return;
            if (!_0x0037.userData) _0x0037.userData = {};
            let _0x0038 = _0x0037.userData.__vm;
            if (!_0x0038) _0x0038 = _0x0037.userData.__vm = {
                orig: _0x0037.material,
                mine: null,
                origGeo: _0x0037.geometry,
                geo: null,
                failGeo: null
            };
            if (!_0x0001.enabled) {
                _0x002f(_0x0037);
                return;
            }
            if (_0x0037.geometry !== _0x0038.geo) {
                if (_0x0037.geometry === _0x0038.failGeo) return;
                if (_0x0038.geo) {
                    try {
                        _0x0038.geo.dispose();
                    } catch (_0x0039) {}
                }
                _0x0038.origGeo = _0x0037.geometry;
                const _0x003a = _0x0017(_0x0037.geometry);
                if (!_0x003a) {
                    _0x0038.failGeo = _0x0037.geometry;
                    _0x0038.geo = null;
                    return;
                }
                _0x0038.geo = _0x003a;
                _0x0037.geometry = _0x003a;
            }
            if (_0x0037.material !== _0x0038.mine) {
                _0x0038.orig = _0x0037.material;
                _0x0038.mine = Array.isArray(_0x0038.orig) ? _0x0038.orig.map(_0x0012) : _0x0012(_0x0038.orig);
                _0x0037.material = _0x0038.mine;
            }
            const _0x003b = _0x0037.matrixWorld.getMaxScaleOnAxis();
            const _0x003c = Array.isArray(_0x0038.mine) ? _0x0038.mine : [_0x0038.mine];
            for (const _0x003d of _0x003c) {
                if (_0x003d.userData && _0x003d.userData.mfScale) _0x003d.userData.mfScale.value = _0x003b;
            }
        }
        function _0x003e(_0x003f, _0x0040, _0x0041, _0x0042) {
            const _0x0043 = _0x003f.matrixWorld.elements;
            let _0x0044 = Math.hypot(_0x0043[12] - _0x0040, _0x0043[13] - _0x0041, _0x0043[14] - _0x0042);
            let _0x0045 = 0;
            const _0x0046 = _0x003f.geometry;
            if (_0x0046) {
                if (!_0x0046.boundingSphere && _0x0046.attributes && _0x0046.attributes.position && _0x0046.attributes.position.count <= 5000) {
                    try {
                        _0x0046.computeBoundingSphere();
                    } catch (_0x0047) {}
                }
                const _0x0048 = _0x0046.boundingSphere;
                if (_0x0048) {
                    const _0x0049 = _0x0048.center;
                    const _0x004a = _0x0043[0] * _0x0049.x + _0x0043[4] * _0x0049.y + _0x0043[8] * _0x0049.z + _0x0043[12];
                    const _0x004b = _0x0043[1] * _0x0049.x + _0x0043[5] * _0x0049.y + _0x0043[9] * _0x0049.z + _0x0043[13];
                    const _0x004c = _0x0043[2] * _0x0049.x + _0x0043[6] * _0x0049.y + _0x0043[10] * _0x0049.z + _0x0043[14];
                    const _0x004d = Math.hypot(_0x004a - _0x0040, _0x004b - _0x0041, _0x004c - _0x0042);
                    _0x0045 = _0x0048.radius * _0x003f.matrixWorld.getMaxScaleOnAxis();
                    if (_0x004d < _0x0044) _0x0044 = _0x004d;
                }
            }
            return {
                d: _0x0044,
                rad: _0x0045
            };
        }
        function _0x004e(_0x004f) {
            if (!_0x004f.isMesh || _0x004f.isInstancedMesh) return false;
            if (_0x004f.geometry && _0x004f.geometry.type === "\x50\x6c\x61\x6e\x65\x47\x65\x6f\x6d\x65\x74\x72\x79") return false;
            return true;
        }
        function _0x0050(_0x0051, _0x0052, _0x0053) {
            const _0x0054 = _0x0052.matrixWorld.elements;
            const _0x0055 = _0x0054[12],
                _0x0056 = _0x0054[13],
                _0x0057 = _0x0054[14];
            const _0x0058 = new Set();
            let _0x0059 = false;
            const _0x005a = (_0x005b, _0x005c) => {
                if (!_0x004e(_0x005b)) return;
                const _0x005d = _0x0021(_0x005b);
                if (!_0x0026(_0x005d)) return;
                if (!_0x002c(_0x005b)) return;
                const _0x005e = _0x003e(_0x005b, _0x0055, _0x0056, _0x0057);
                const _0x005f = _0x005c || _0x0028(_0x005b, _0x0052);
                const _0x0060 = _0x005f ? _0x005e.rad < Math.max(_0x0007 * 3, 3) : _0x005e.d < _0x0007 && _0x005e.rad < _0x0007 * 3;
                if (!_0x0060) return;
                const _0x0061 = _0x005f || _0x005e.d < _0x0008;
                if (_0x005d === "\x61\x72\x6d" || _0x005d === "\x6f\x74\x68\x65\x72") {
                    if (!_0x0061) return;
                }
                if (_0x005d !== "\x62\x6f\x64\x79" && _0x0061) _0x0059 = true;
                _0x0058.add(_0x005b);
            };
            _0x0051.traverse((_0x0062) => _0x005a(_0x0062, false));
            if (_0x0052.children) {
                for (const _0x0063 of _0x0052.children) {
                    if (_0x0063.traverse) _0x0063.traverse((_0x0064) => _0x005a(_0x0064, true));
                }
            }
            for (const _0x0065 of _0x0053.set)
                if (!_0x0058.has(_0x0065)) _0x002f(_0x0065);
            _0x0053.set = _0x0058;
            const _0x0066 = String(_0x0051.uuid || "").slice(0, 4);
            _0x0009.hits[_0x0066] = _0x0058.size;
            _0x0009.fps[_0x0066] = _0x0059;
        }
        function _0x0067(_0x0068, _0x0069) {
            _0x0009.renders++;
            const _0x006a = performance.now();
            if (_0x000f) {
                const _0x006b = (_0x006a - _0x000f) / 1000;
                if (_0x006b < 0.5) _0x000e = (_0x000e + _0x0001.speed * _0x006b) % 1;
            }
            _0x000f = _0x006a;
            _0x000d.uPhase.value = _0x000e;
            _0x000d.uWidth.value = _0x0001.width;
            if (!_0x0068 || !_0x0069 || !_0x0068.traverse) return;
            let _0x006c = _0x000b.get(_0x0068);
            if (!_0x006c) {
                _0x006c = {
                    last: -1e9,
                    set: new Set(),
                    gen: _0x000c
                };
                _0x000b.set(_0x0068, _0x006c);
            }
            if (!_0x0001.enabled) {
                if (_0x006c.set.size) {
                    for (const _0x006d of _0x006c.set) _0x002f(_0x006d);
                    _0x006c.set.clear();
                }
                _0x006c.last = -1e9;
                return;
            }
            if (_0x006c.gen !== _0x000c) {
                _0x006c.gen = _0x000c;
                _0x006c.last = -1e9;
            }
            if (_0x006a - _0x006c.last > 250) {
                _0x006c.last = _0x006a;
                _0x0050(_0x0068, _0x0069, _0x006c);
            }
            for (const _0x006e of _0x006c.set) _0x0036(_0x006e);
        }
        function _0x006f(_0x0070) {
            if (!_0x0070 || _0x000a.has(_0x0070) || typeof _0x0070.render !== "\x66\x75\x6e\x63\x74\x69\x6f\x6e") return;
            _0x000a.add(_0x0070);
            _0x0009.renderers++;
            const _0x0071 = _0x0070.render;
            _0x0070.render = function(_0x0072, _0x0073) {
                try {
                    _0x0067(_0x0072, _0x0073);
                } catch (_0x0074) {}
                return _0x0071.apply(this, arguments);
            };
        }
        if (!window.__THREE_DEVTOOLS__) {
            window.__THREE_DEVTOOLS__ = new EventTarget();
        }
        window.__THREE_DEVTOOLS__.addEventListener("\x6f\x62\x73\x65\x72\x76\x65", (_0x0075) => {
            _0x0009.three = true;
            const _0x0076 = _0x0075.detail;
            if (_0x0076 && (_0x0076.isWebGLRenderer || (_0x0076.domElement && typeof _0x0076.render === "\x66\x75\x6e\x63\x74\x69\x6f\x6e"))) {
                _0x006f(_0x0076);
            }
        });
        window.__THREE_DEVTOOLS__.addEventListener("\x72\x65\x67\x69\x73\x74\x65\x72", () => {
            _0x0009.three = true;
        });
        const _0x0077 = {
            en: {
                title: "\x48\x4f\x4c\x4f\x20\x56\x49\x45\x57",
                targets: "\x54\x41\x52\x47\x45\x54\x53",
                arm: "\x41\x72\x6d",
                gun: "\x47\x75\x6e",
                body: "\x42\x6f\x64\x79",
                speed: "\x52\x61\x69\x6e\x62\x6f\x77\x20\x73\x70\x65\x65\x64",
                stopped: "\x53\x74\x6f\x70\x70\x65\x64",
                width: "\x4c\x69\x6e\x65\x20\x74\x68\x69\x63\x6b\x6e\x65\x73\x73",
                lang: "\x4c\x41\x4e\x47\x55\x41\x47\x45",
                target: "\x54\x41\x52\x47\x45\x54",
                view: "\x56\x49\x45\x57",
                noThree: "\x4e\x4f\x20\x54\x48\x52\x45\x45",
            },
            ja: {
                title: "\x48\x4f\x4c\x4f\x20\x56\x49\x45\x57",
                targets: "\u5bfe\u8c61",
                arm: "\u8155",
                gun: "\u9283",
                body: "\u4f53",
                speed: "\u8679\u8272\u306e\u901f\u5ea6",
                stopped: "\u505c\u6b62",
                width: "\u7dda\u306e\u592a\u3055",
                lang: "\u8a00\u8a9e",
                target: "\x54\x41\x52\x47\x45\x54",
                view: "\x56\x49\x45\x57",
                noThree: "\x4e\x4f\x20\x54\x48\x52\x45\x45",
            },
        };
        const _0x0078 = (_0x0079) => (_0x0077[_0x0001.lang] || _0x0077.en)[_0x0079];
        const _0x007a = `
#mf-vm-ui{position:fixed;left:8px;top:40%;z-index:2147483647;pointer-events:none;
font-family:ui-rounded,"SF Pro Rounded",system-ui,"Hiragino Sans",sans-serif;
-webkit-user-select:none;user-select:none;touch-action:manipulation;}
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
transform-origin:0 0;opacity:0;visibility:hidden;pointer-events:none;
transform:scale(.8) translateY(-10px);
transition:opacity .2s ease,transform .3s cubic-bezier(.2,.9,.3,1.15),visibility 0s linear .3s;}
#mf-vm-ui .mf-panel.open{opacity:1;visibility:visible;pointer-events:auto;transform:none;
transition:opacity .2s ease,transform .3s cubic-bezier(.2,.9,.3,1.15),visibility 0s;}
#mf-vm-ui .mf-panel>*{opacity:0;transform:translateY(8px);transition:opacity .2s ease,transform .25s ease;}
#mf-vm-ui .mf-panel.open>*{opacity:1;transform:none;}
#mf-vm-ui .mf-panel.open>*:nth-child(1){transition-delay:.04s;}
#mf-vm-ui .mf-panel.open>*:nth-child(2){transition-delay:.08s;}
#mf-vm-ui .mf-panel.open>*:nth-child(3){transition-delay:.12s;}
#mf-vm-ui .mf-panel.open>*:nth-child(4){transition-delay:.16s;}
#mf-vm-ui .mf-panel.open>*:nth-child(5){transition-delay:.2s;}
#mf-vm-ui .mf-panel.open>*:nth-child(6){transition-delay:.24s;}
#mf-vm-ui .mf-panel.open>*:nth-child(7){transition-delay:.28s;}
#mf-vm-ui .mf-panel.open>*:nth-child(8){transition-delay:.32s;}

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
`;
        function _0x007b(_0x007c, _0x007d, _0x007e) {
            const _0x007f = document.createElement(_0x007c);
            if (_0x007d) _0x007f.className = _0x007d;
            if (_0x007e != null) _0x007f.textContent = _0x007e;
            return _0x007f;
        }
        function _0x0080() {
            if (document.getElementById("\x6d\x66\x2d\x76\x6d\x2d\x75\x69")) return;
            const _0x0081 = document.createElement("\x73\x74\x79\x6c\x65");
            _0x0081.textContent = _0x007a;
            (document.head || document.documentElement).appendChild(_0x0081);
            const _0x0082 = _0x007b("\x64\x69\x76");
            _0x0082.id = "\x6d\x66\x2d\x76\x6d\x2d\x75\x69";
            const _0x0083 = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x66\x61\x62");
            for (const _0x0084 of ["\x61", "\x62", "\x64", "\x63"]) _0x0083.appendChild(_0x007b("\x69", _0x0084));
            const _0x0085 = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x70\x61\x6e\x65\x6c");
            const _0x0086 = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x74\x69\x74\x6c\x65");
            const _0x0087 = _0x007b("\x73\x70\x61\x6e");
            const _0x0088 = _0x007b("\x62\x75\x74\x74\x6f\x6e", "\x6d\x66\x2d\x73\x77");
            _0x0086.append(_0x0087, _0x0088);
            const _0x0089 = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x73\x65\x63");
            const _0x008a = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x63\x68\x65\x63\x6b\x73");
            const _0x008b = {};
            for (const _0x008c of ["\x61\x72\x6d", "\x67\x75\x6e", "\x62\x6f\x64\x79"]) {
                const _0x008d = _0x007b("\x62\x75\x74\x74\x6f\x6e", "\x6d\x66\x2d\x63\x62");
                const _0x008e = _0x007b("\x73\x70\x61\x6e", "\x6d\x66\x2d\x62\x6f\x78");
                const _0x008f = _0x007b("\x73\x70\x61\x6e");
                _0x008d.append(_0x008e, _0x008f);
                _0x008d.onclick = () => {
                    _0x0001.parts[_0x008c] = !_0x0001.parts[_0x008c];
                    _0x000c++;
                    _0x0005();
                    _0x00a4();
                };
                _0x008b[_0x008c] = {
                    b: _0x008d,
                    lbl: _0x008f
                };
                _0x008a.appendChild(_0x008d);
            }
            const _0x0090 = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x6c\x61\x62");
            const _0x0091 = _0x007b("\x73\x70\x61\x6e");
            const _0x0092 = _0x007b("\x62");
            _0x0090.append(_0x0091, _0x0092);
            const _0x0093 = _0x007b("\x69\x6e\x70\x75\x74", "\x6d\x66\x2d\x72\x6e\x67");
            _0x0093.type = "\x72\x61\x6e\x67\x65";
            _0x0093.min = "\x30";
            _0x0093.max = "\x30\x2e\x35";
            _0x0093.step = "\x30\x2e\x30\x31";
            const _0x0094 = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x6c\x61\x62");
            const _0x0095 = _0x007b("\x73\x70\x61\x6e");
            const _0x0096 = _0x007b("\x62");
            _0x0094.append(_0x0095, _0x0096);
            const _0x0097 = _0x007b("\x69\x6e\x70\x75\x74", "\x6d\x66\x2d\x72\x6e\x67");
            _0x0097.type = "\x72\x61\x6e\x67\x65";
            _0x0097.min = "\x30\x2e\x35";
            _0x0097.max = "\x34";
            _0x0097.step = "\x30\x2e\x31";
            const _0x0098 = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x73\x65\x63");
            const _0x0099 = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x73\x65\x67");
            const _0x009a = {};
            for (const [_0x009b, _0x009c] of [
                    ["\x65\x6e", "\x45\x6e\x67\x6c\x69\x73\x68"],
                    ["\x6a\x61", "\u65e5\u672c\u8a9e"]
                ]) {
                const _0x009d = _0x007b("\x62\x75\x74\x74\x6f\x6e", "", _0x009c);
                _0x009d.onclick = () => {
                    _0x0001.lang = _0x009b;
                    _0x0005();
                    _0x00a4();
                };
                _0x009a[_0x009b] = _0x009d;
                _0x0099.appendChild(_0x009d);
            }
            const _0x009e = _0x007b("\x64\x69\x76", "\x6d\x66\x2d\x66\x6f\x6f\x74");
            const _0x009f = (_0x00a0, _0x00a1) => {
                const _0x00a2 = parseFloat(_0x00a0.min);
                const _0x00a3 = parseFloat(_0x00a0.max);
                _0x00a0.value = String(_0x00a1);
                _0x00a0.style.setProperty("\x2d\x2d\x70", ((_0x00a1 - _0x00a2) / (_0x00a3 - _0x00a2)) * 100 + "\x25");
            };
            const _0x00a4 = () => {
                _0x0087.textContent = _0x0078("\x74\x69\x74\x6c\x65");
                _0x0088.className = "\x6d\x66\x2d\x73\x77" + (_0x0001.enabled ? "\x20\x6f\x6e" : "");
                _0x0089.textContent = _0x0078("\x74\x61\x72\x67\x65\x74\x73");
                for (const _0x00a5 in _0x008b) {
                    _0x008b[_0x00a5].lbl.textContent = _0x0078(_0x00a5);
                    _0x008b[_0x00a5].b.className = "\x6d\x66\x2d\x63\x62" + (_0x0001.parts[_0x00a5] ? "\x20\x6f\x6e" : "");
                }
                _0x0091.textContent = _0x0078("\x73\x70\x65\x65\x64");
                _0x0092.textContent = _0x0001.speed <= 0 ? _0x0078("\x73\x74\x6f\x70\x70\x65\x64") : _0x0001.speed.toFixed(2);
                _0x009f(_0x0093, _0x0001.speed);
                _0x0095.textContent = _0x0078("\x77\x69\x64\x74\x68");
                _0x0096.textContent = _0x0001.width.toFixed(1);
                _0x009f(_0x0097, _0x0001.width);
                _0x0098.textContent = _0x0078("\x6c\x61\x6e\x67");
                for (const _0x00a6 in _0x009a) {
                    _0x009a[_0x00a6].className = _0x00a6 === _0x0001.lang ? "\x6f\x6e" : "";
                }
                let _0x00a7 = 0;
                for (const _0x00a8 in _0x0009.hits) _0x00a7 += _0x0009.hits[_0x00a8];
                let _0x00a9 = false;
                for (const _0x00aa in _0x0009.fps)
                    if (_0x0009.fps[_0x00aa]) _0x00a9 = true;
                _0x009e.textContent = _0x0078("\x74\x61\x72\x67\x65\x74") + "\x20" + _0x00a7 + "\x20\x20" + _0x0078("\x76\x69\x65\x77") + "\x20" + (_0x00a9 ? "\x31\x50" : "\x33\x50") + (_0x0009.three ? "" : "\x20\x20" + _0x0078("\x6e\x6f\x54\x68\x72\x65\x65"));
            };
            _0x0088.onclick = () => {
                _0x0001.enabled = !_0x0001.enabled;
                _0x0005();
                _0x00a4();
            };
            _0x0093.oninput = () => {
                _0x0001.speed = parseFloat(_0x0093.value);
                _0x0005();
                _0x00a4();
            };
            _0x0097.oninput = () => {
                _0x0001.width = parseFloat(_0x0097.value);
                _0x0005();
                _0x00a4();
            };
            _0x0083.onclick = () => {
                const _0x00ab = !_0x0085.classList.contains("\x6f\x70\x65\x6e");
                _0x0085.classList.toggle("\x6f\x70\x65\x6e", _0x00ab);
                _0x0083.classList.toggle("\x6f\x70\x65\x6e", _0x00ab);
                _0x00a4();
            };
            ["\x74\x6f\x75\x63\x68\x73\x74\x61\x72\x74", "\x74\x6f\x75\x63\x68\x6d\x6f\x76\x65", "\x74\x6f\x75\x63\x68\x65\x6e\x64", "\x70\x6f\x69\x6e\x74\x65\x72\x64\x6f\x77\x6e", "\x70\x6f\x69\x6e\x74\x65\x72\x6d\x6f\x76\x65", "\x70\x6f\x69\x6e\x74\x65\x72\x75\x70", "\x6d\x6f\x75\x73\x65\x64\x6f\x77\x6e", "\x63\x6c\x69\x63\x6b"].forEach((_0x00ac) => _0x0082.addEventListener(_0x00ac, (_0x00ad) => _0x00ad.stopPropagation(), false));
            _0x0085.append(_0x0086, _0x0089, _0x008a, _0x0090, _0x0093, _0x0094, _0x0097, _0x0098, _0x0099, _0x009e);
            _0x0082.append(_0x0083, _0x0085);
            document.body.appendChild(_0x0082);
            setInterval(() => {
                if (_0x0085.classList.contains("\x6f\x70\x65\x6e")) _0x00a4();
            }, 1000);
            _0x00a4();
        }
        if (document.readyState === "\x6c\x6f\x61\x64\x69\x6e\x67") {
            document.addEventListener("\x44\x4f\x4d\x43\x6f\x6e\x74\x65\x6e\x74\x4c\x6f\x61\x64\x65\x64", _0x0080);
        } else {
            _0x0080();
        }
    };
    const _0x00ae = document.createElement("\x73\x63\x72\x69\x70\x74");
    _0x00ae.textContent = "\x28" + _0x0000.toString() + "\x29\x28\x29\x3b";
    (document.head || document.documentElement).appendChild(_0x00ae);
    _0x00ae.remove();
})();
