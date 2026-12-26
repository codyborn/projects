const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./preview-Cy3aScI7.js","./shapes-hx9oficZ.js","./Game-BpesKrR5.js"])))=>i.map(i=>d[i]);
import{A as e,Ar as t,At as n,B as r,Bn as i,Bt as a,C as o,Cr as s,Ct as c,D as l,Dr as u,Dt as d,E as f,Er as p,Et as m,F as h,Fn as g,Fr as _,Ft as v,G as y,Gt as b,H as x,Hn as S,Ht as C,I as w,Ir as T,It as E,J as ee,Jn as D,Jt as O,K as k,Kt as te,Ln as ne,Lt as re,M as ie,Mr as ae,Mt as oe,N as se,Nn as ce,Nr as le,Nt as ue,Or as de,Ot as fe,P as pe,Pn as me,Pr as he,Pt as ge,Q as _e,Qn as ve,Qt as ye,R as be,Rt as xe,S as Se,Sr as Ce,St as we,T as Te,Tr as Ee,Tt as De,Ut as Oe,V as ke,Vn as Ae,Vt as je,W as Me,Wt as Ne,X as Pe,Xn as Fe,Xt as Ie,Y as Le,Yn as Re,Z as A,Zn as ze,_ as j,_r as Be,_t as M,a as Ve,ar as He,at as Ue,b as N,br as P,c as We,cr as Ge,ct as Ke,d as qe,dr as Je,dt as Ye,er as Xe,et as Ze,f as Qe,ft as $e,g as et,gr as tt,gt as nt,h as rt,hr as it,ht as at,i as F,it as ot,j as st,jr as ct,k as lt,kr as ut,kt as dt,l as ft,lr as pt,lt as mt,m as ht,mt as gt,n as I,nn as _t,nr as vt,nt as yt,o as bt,or as xt,ot as St,p as L,pr as Ct,pt as wt,q as Tt,qn as Et,qt as Dt,r as R,rn as Ot,rr as kt,rt as At,s as jt,sr as Mt,st as Nt,t as Pt,tt as Ft,u as It,ur as Lt,ut as Rt,v as zt,vr as Bt,vt as Vt,w as Ht,wr as Ut,x as Wt,xr as Gt,xt as Kt,y as qt,yr as z,yt as Jt,z as Yt,zn as Xt,zt as Zt}from"./shapes-hx9oficZ.js";var Qt=Object.create,$t=Object.defineProperty,en=Object.getOwnPropertyDescriptor,tn=Object.getOwnPropertyNames,nn=Object.getPrototypeOf,rn=Object.prototype.hasOwnProperty,an=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),on=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(var i=tn(t),a=0,o=i.length,s;a<o;a++)s=i[a],!rn.call(e,s)&&s!==n&&$t(e,s,{get:(e=>t[e]).bind(null,s),enumerable:!(r=en(t,s))||r.enumerable});return e},sn=(e,t,n)=>(n=e==null?{}:Qt(nn(e)),on(t||!e||!e.__esModule||!rn.call(e,`default`)?$t(n,`default`,{value:e,enumerable:!0}):n,e));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function cn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ln(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var un={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},B={common:{diffuse:{value:new A(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new A(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new A(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new A(16777215)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},dn={basic:{uniforms:le([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:un.meshbasic_vert,fragmentShader:un.meshbasic_frag},lambert:{uniforms:le([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new A(0)},envMapIntensity:{value:1}}]),vertexShader:un.meshlambert_vert,fragmentShader:un.meshlambert_frag},phong:{uniforms:le([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new A(0)},specular:{value:new A(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:un.meshphong_vert,fragmentShader:un.meshphong_frag},standard:{uniforms:le([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new A(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:un.meshphysical_vert,fragmentShader:un.meshphysical_frag},toon:{uniforms:le([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new A(0)}}]),vertexShader:un.meshtoon_vert,fragmentShader:un.meshtoon_frag},matcap:{uniforms:le([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:un.meshmatcap_vert,fragmentShader:un.meshmatcap_frag},points:{uniforms:le([B.points,B.fog]),vertexShader:un.points_vert,fragmentShader:un.points_frag},dashed:{uniforms:le([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:un.linedashed_vert,fragmentShader:un.linedashed_frag},depth:{uniforms:le([B.common,B.displacementmap]),vertexShader:un.depth_vert,fragmentShader:un.depth_frag},normal:{uniforms:le([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:un.meshnormal_vert,fragmentShader:un.meshnormal_frag},sprite:{uniforms:le([B.sprite,B.fog]),vertexShader:un.sprite_vert,fragmentShader:un.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:un.background_vert,fragmentShader:un.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:un.backgroundCube_vert,fragmentShader:un.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:un.cube_vert,fragmentShader:un.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:un.equirect_vert,fragmentShader:un.equirect_frag},distance:{uniforms:le([B.common,B.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:un.distance_vert,fragmentShader:un.distance_frag},shadow:{uniforms:le([B.lights,B.fog,{color:{value:new A(0)},opacity:{value:1}}]),vertexShader:un.shadow_vert,fragmentShader:un.shadow_frag}};dn.physical={uniforms:le([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new A(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new A(0)},specularColor:{value:new A(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:un.meshphysical_vert,fragmentShader:un.meshphysical_frag};var fn={r:0,b:0,g:0},pn=new ge,mn=new ue;mn.set(-1,0,0,0,1,0,0,0,1);function hn(e,t,n,i,a,o){let s=new A(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let a=m(n);a&&a.isCubeTexture?(u===void 0&&(u=new v(new r(1,1,1),new Fe({name:`BackgroundCubeMaterial`,uniforms:Ee(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pn.makeRotationFromEuler(n.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(mn),u.material.toneMapped=_e.getTransfer(a.colorSpace)!==D,(d!==a||f!==a.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new v(new O(2,2),new Fe({name:`BackgroundMaterial`,uniforms:Ee(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=_e.getTransfer(a.colorSpace)!==D,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(fn,ct(e)),n.buffers.color.setClear(fn.r,fn.g,fn.b,r,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:y}}function gn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function _n(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function vn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(_(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&_(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&_(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function yn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Dt,s=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bn=class extends s{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new r(5,5,5),a=new Fe({name:`CubemapFromEquirect`,uniforms:Ee(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new v(i,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new Ze(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xn=256,Sn=3,Cn=20,wn=256,Tn=16,En=3,Dn=new P,On=new A,kn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ze(1,10,null),this._boxMesh=new v(new r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Dn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(On));let h=new Ze(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=In(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xn,ut(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=An(e,!1,!1),n=Math.log2(e)-Sn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=An(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=In()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mn(),this._integrationMaterial=Nn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-En)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function An(e,t,n){return new bn(e,{minFilter:d,generateMipmaps:t,type:we,colorSpace:dt,depthBuffer:n})}function jn(e,t,n){return new Fe({name:e,uniforms:t,vertexShader:un.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Mn(){return jn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wn}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nn(){return jn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tn}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pn(){return jn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cn}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fn(){return jn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function In(){return jn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ln(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new bn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new kn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new kn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Rn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&T(`WebGLRenderer: `+e+` extension not supported.`),t}}}function zn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?pt:Ge)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Bn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Vn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:de(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Hn(e,t,n){let r=new WeakMap,i=new Gt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ue(h,p,m,u);g.type=nt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Un(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Wn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Gn(e,t,n,r,i,a){let o=new s(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new x;d.setAttribute(`position`,new at([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new at([0,2,0,0,2,0],2));let f=new g({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new v(d,f),m=new Ne(-1,1,1,-1,0,1),h=null,_=null,y=!1,b,S=null,C=[],w=!1;this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=o.width,n=o.height;C.length>0&&c===null&&(c=new s(t,n,{type:we,depthBuffer:!1,stencilBuffer:!1}),l=new s(t,n,{type:we,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new mt(t,n),a===!0&&(u.format=Ke,u.type=Ct)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(y||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=b,y=!0;let n=o,r=c;for(let i=0;i<C.length;i++){let a=C[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(h!==e.outputColorSpace||_!==e.toneMapping){h=e.outputColorSpace,_=e.toneMapping,f.defines={},_e.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Wn[_];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(S),e.render(p,m),S=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var Kn=new He,qn=new mt(1,1),Jn=new Ft(1),Yn=new Ue,Xn=new ot,Zn=new yt,Qn=[],$n=[],er=new Float32Array(16),tr=new Float32Array(9),nr=new Float32Array(4);function rr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Qn[i];if(a===void 0&&(a=new Float32Array(i),Qn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ir(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ar(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function or(e,t){let n=$n[t];n===void 0&&(n=new Int32Array(t),$n[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ir(n,t))return;e.uniform2fv(this.addr,t),ar(n,t)}}function lr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ir(n,t))return;e.uniform3fv(this.addr,t),ar(n,t)}}function ur(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ir(n,t))return;e.uniform4fv(this.addr,t),ar(n,t)}}function dr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ir(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ar(n,t)}else{if(ir(n,r))return;nr.set(r),e.uniformMatrix2fv(this.addr,!1,nr),ar(n,r)}}function fr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ir(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ar(n,t)}else{if(ir(n,r))return;tr.set(r),e.uniformMatrix3fv(this.addr,!1,tr),ar(n,r)}}function pr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ir(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ar(n,t)}else{if(ir(n,r))return;er.set(r),e.uniformMatrix4fv(this.addr,!1,er),ar(n,r)}}function mr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ir(n,t))return;e.uniform2iv(this.addr,t),ar(n,t)}}function gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ir(n,t))return;e.uniform3iv(this.addr,t),ar(n,t)}}function _r(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ir(n,t))return;e.uniform4iv(this.addr,t),ar(n,t)}}function vr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ir(n,t))return;e.uniform2uiv(this.addr,t),ar(n,t)}}function br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ir(n,t))return;e.uniform3uiv(this.addr,t),ar(n,t)}}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ir(n,t))return;e.uniform4uiv(this.addr,t),ar(n,t)}}function Sr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Sr(qn):Kn,n.setTexture2D(t||a,i)}function wr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Xn,i)}function Tr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Sr(Jn):Zn,n.setTextureCube(t||a,i)}function Er(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Yn,i)}function Dr(e){switch(e){case 5126:return sr;case 35664:return cr;case 35665:return lr;case 35666:return ur;case 35674:return dr;case 35675:return fr;case 35676:return pr;case 5124:case 35670:return mr;case 35667:case 35671:return hr;case 35668:case 35672:return gr;case 35669:case 35673:return _r;case 5125:return vr;case 36294:return yr;case 36295:return br;case 36296:return xr;case 35678:case 36198:case 36298:case 36306:case 35682:return Cr;case 35679:case 36299:case 36307:return wr;case 35680:case 36300:case 36308:case 36293:return Tr;case 36289:case 36303:case 36311:case 36292:return Er}}function Or(e,t){e.uniform1fv(this.addr,t)}function kr(e,t){let n=rr(t,this.size,2);e.uniform2fv(this.addr,n)}function Ar(e,t){let n=rr(t,this.size,3);e.uniform3fv(this.addr,n)}function jr(e,t){let n=rr(t,this.size,4);e.uniform4fv(this.addr,n)}function Mr(e,t){let n=rr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Nr(e,t){let n=rr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pr(e,t){let n=rr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fr(e,t){e.uniform1iv(this.addr,t)}function Ir(e,t){e.uniform2iv(this.addr,t)}function Lr(e,t){e.uniform3iv(this.addr,t)}function Rr(e,t){e.uniform4iv(this.addr,t)}function zr(e,t){e.uniform1uiv(this.addr,t)}function Br(e,t){e.uniform2uiv(this.addr,t)}function Vr(e,t){e.uniform3uiv(this.addr,t)}function Hr(e,t){e.uniform4uiv(this.addr,t)}function Ur(e,t,n){let r=this.cache,i=t.length,a=or(n,i);ir(r,a)||(e.uniform1iv(this.addr,a),ar(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Sr(qn):Kn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Wr(e,t,n){let r=this.cache,i=t.length,a=or(n,i);ir(r,a)||(e.uniform1iv(this.addr,a),ar(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Xn,a[e])}function Gr(e,t,n){let r=this.cache,i=t.length,a=or(n,i);ir(r,a)||(e.uniform1iv(this.addr,a),ar(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Sr(Jn):Zn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Kr(e,t,n){let r=this.cache,i=t.length,a=or(n,i);ir(r,a)||(e.uniform1iv(this.addr,a),ar(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Yn,a[e])}function qr(e){switch(e){case 5126:return Or;case 35664:return kr;case 35665:return Ar;case 35666:return jr;case 35674:return Mr;case 35675:return Nr;case 35676:return Pr;case 5124:case 35670:return Fr;case 35667:case 35671:return Ir;case 35668:case 35672:return Lr;case 35669:case 35673:return Rr;case 5125:return zr;case 36294:return Br;case 36295:return Vr;case 36296:return Hr;case 35678:case 36198:case 36298:case 36306:case 35682:return Ur;case 35679:case 36299:case 36307:return Wr;case 35680:case 36300:case 36308:case 36293:return Gr;case 36289:case 36303:case 36311:case 36292:return Kr}}var Jr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dr(t.type)}},Yr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qr(t.type)}},Xr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Zr=/(\w+)(\])?(\[|\.)?/g;function Qr(e,t){e.seq.push(t),e.map[t.id]=t}function $r(e,t,n){let r=e.name,i=r.length;for(Zr.lastIndex=0;;){let a=Zr.exec(r),o=Zr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Qr(n,l===void 0?new Jr(s,e,t):new Yr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Xr(s),Qr(n,e)),n=e}}}var ei=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);$r(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ti(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ni=37297,ri=0;function ii(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ai=new ue;function oi(e){_e._getMatrix(ai,_e.workingColorSpace,e);let t=`mat3( ${ai.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(e)){case n:return[t,`LinearTransferOETF`];case D:return[t,`sRGBTransferOETF`];default:return _(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function si(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ii(e.getShaderSource(t),r)}return i}function ci(e,t){let n=oi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var li={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ui(e,t){let n=li[t];return n===void 0?(_(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var di=new P;function fi(){return _e.getLuminanceCoefficients(di),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${di.x.toFixed(4)}, ${di.y.toFixed(4)}, ${di.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gi).join(`
`)}function mi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gi(e){return e!==``}function _i(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yi=/^[ \t]*#include +<([\w\d./]+)>/gm;function bi(e){return e.replace(yi,xi)}function xi(e,t){let n=un[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bi(n)}var Si=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ci(e){return e.replace(Si,wi)}function wi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ti(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ei={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Di(e){return Ei[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Oi={302:`ENVMAP_MODE_REFRACTION`};function ki(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Oi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ai={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ji(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ai[e.combine]||`ENVMAP_BLENDING_NONE`}function Mi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Di(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ki(n),d=ji(n),f=pi(n),p=mi(a),m=i.createProgram(),h,g,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gi).join(`
`),g.length>0&&(g+=`
`)):(h=[Ti(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gi).join(`
`),g=[Ti(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:un.tonemapping_pars_fragment,n.toneMapping===0?``:ui(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,un.colorspace_pars_fragment,ci(`linearToOutputTexel`,n.outputColorSpace),fi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gi).join(`
`)),o=bi(o),o=_i(o,n),o=vi(o,n),s=bi(s),s=_i(s,n),s=vi(s,n),o=Ci(o),s=Ci(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let y=v+h+o,b=v+g+s,x=ti(i,i.VERTEX_SHADER,y),S=ti(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=si(i,x,`vertex`),n=si(i,S,`fragment`);de(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):_(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(S),w=new ei(i,m),T=hi(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ni)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ri++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var Ni=0,Pi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fi(e),t.set(e,n)),n}},Fi=class{constructor(e){this.id=Ni++,this.code=e,this.usedTimes=0}};function Ii(e){return e===1030||e===37490||e===36285}function Li(e,t,n,r,i,a){let o=new De,s=new Pi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&_(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let ee,D,O,k;if(S){let e=dn[S];ee=e.vertexShader,D=e.fragmentShader}else{ee=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,ie=m.isBatchedMesh===!0,ae=!!i.map,oe=!!i.matcap,se=!!x,ce=se&&x.isPMREMTexture===!0,le=!!i.aoMap,ue=!!i.lightMap,de=!!i.bumpMap&&i.wireframe===!1,fe=!!i.normalMap,pe=!!i.displacementMap,me=!!i.emissiveMap,he=!!i.metalnessMap,ge=!!i.roughnessMap,ve=i.anisotropy>0,ye=i.clearcoat>0,be=i.diffuseRoughness>0,xe=i.dispersion>0,Se=i.retroreflectivity>0,Ce=i.iridescence>0,we=i.sheen>0,Te=i.transmission>0,Ee=ve&&!!i.anisotropyMap,De=ye&&!!i.clearcoatMap,Oe=ye&&!!i.clearcoatNormalMap,ke=ye&&!!i.clearcoatRoughnessMap,Ae=be&&!!i.diffuseRoughnessMap,je=Ce&&!!i.iridescenceMap,Me=Ce&&!!i.iridescenceThicknessMap,Ne=we&&!!i.sheenColorMap,Pe=we&&!!i.sheenRoughnessMap,Fe=!!i.specularMap,Ie=!!i.specularColorMap,Le=!!i.specularIntensityMap,Re=Te&&!!i.transmissionMap,A=Te&&!!i.thicknessMap,ze=!!i.gradientMap,j=!!i.alphaMap,Be=i.alphaTest>0,M=!!i.alphaHash,Ve=!!i.extensions,He=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(He=e.toneMapping);let Ue=ce?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,N={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ie,batchingColor:ie&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:oe,envMap:se,envMapMode:se&&x.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ue.length-1:null,envMapSize:ce?Ue[0].width:null,aoMap:le,lightMap:ue,bumpMap:de,normalMap:fe,displacementMap:pe,emissiveMap:me,normalMapObjectSpace:fe&&i.normalMapType===1,normalMapTangentSpace:fe&&i.normalMapType===0,packedNormalMap:fe&&i.normalMapType===0&&Ii(i.normalMap.format),metalnessMap:he,roughnessMap:ge,anisotropy:ve,anisotropyMap:Ee,clearcoat:ye,clearcoatMap:De,clearcoatNormalMap:Oe,clearcoatRoughnessMap:ke,diffuseRoughness:be,diffuseRoughnessMap:Ae,dispersion:xe,retroreflection:Se,iridescence:Ce,iridescenceMap:je,iridescenceThicknessMap:Me,sheen:we,sheenColorMap:Ne,sheenRoughnessMap:Pe,specularMap:Fe,specularColorMap:Ie,specularIntensityMap:Le,transmission:Te,transmissionMap:Re,thicknessMap:A,gradientMap:ze,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:j,alphaTest:Be,alphaHash:M,combine:i.combine,mapUv:ae&&p(i.map.channel),aoMapUv:le&&p(i.aoMap.channel),lightMapUv:ue&&p(i.lightMap.channel),bumpMapUv:de&&p(i.bumpMap.channel),normalMapUv:fe&&p(i.normalMap.channel),displacementMapUv:pe&&p(i.displacementMap.channel),emissiveMapUv:me&&p(i.emissiveMap.channel),metalnessMapUv:he&&p(i.metalnessMap.channel),roughnessMapUv:ge&&p(i.roughnessMap.channel),anisotropyMapUv:Ee&&p(i.anisotropyMap.channel),clearcoatMapUv:De&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:je&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&p(i.sheenRoughnessMap.channel),specularMapUv:Fe&&p(i.specularMap.channel),specularColorMapUv:Ie&&p(i.specularColorMap.channel),specularIntensityMapUv:Le&&p(i.specularIntensityMap.channel),transmissionMapUv:Re&&p(i.transmissionMap.channel),thicknessMapUv:A&&p(i.thicknessMap.channel),alphaMapUv:j&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(fe||ve),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ae||j),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&fe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&_e.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:me&&i.emissiveMap.isVideoTexture===!0&&_e.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ve&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ve&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return N.vertexUv1s=c.has(1),N.vertexUv2s=c.has(2),N.vertexUv3s=c.has(3),c.clear(),N}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=f[e.type],n;if(t){let e=dn[t];n=Lt.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Mi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Ri(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function zi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Vi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||zi),r.length>1&&r.sort(t||Bi),i.length>1&&i.sort(t||Bi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Hi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Vi,e.set(t,[i])):n>=r.length?(i=new Vi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ui(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new P,color:new A};break;case`SpotLight`:n={position:new P,direction:new P,color:new A,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new P,color:new A,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new P,skyColor:new A,groundColor:new A};break;case`RectAreaLight`:n={color:new A,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=n,n}}}function Wi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Gi=0;function Ki(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function qi(e){let t=new Ui,n=Wi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new P);let i=new P,a=new ge,o=new ge;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ki);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Gi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ji(e){let t=new qi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Yi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ji(e),t.set(n,[a])):r>=i.length?(a=new Ji(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zi=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qi=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],$i=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ea=new ge,ta=new P,na=new P;function ra(e,t,n){let r=new Vt,i=new z,a=new z,o=new Gt,c=new re,l=new xe,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Xi,fragmentShader:Zi}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new x;g.setAttribute(`position`,new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new v(g,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(_(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){_(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let v=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=v,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){_(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new s(i.x,i.y,{format:ce,type:we,minFilter:m,magFilter:m,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new mt(i.x,i.y,nt),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=Nt,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=je,f.map.depthTexture.magFilter=je}else u.isPointLight?(f.map=new bn(i.x),f.map.depthTexture=new Ft(i.x,it)):(f.map=new s(i.x,i.y),f.map.depthTexture=new mt(i.x,i.y,it)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=Nt,this.type===1?(f.map.depthTexture.compareFunction=v?518:515,f.map.depthTexture.minFilter=m,f.map.depthTexture.magFilter=m):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=je,f.map.depthTexture.magFilter=je);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let y=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let b=f.camera.layers.mask&4294967294?f.camera.layers:c.layers;for(let t=0;t<y;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ta.setFromMatrixPosition(u.matrixWorld),e.position.copy(ta),na.copy(e.position),na.add(Qi[t]),e.up.copy($i[t]),e.lookAt(na),e.updateMatrixWorld(),n.makeTranslation(-ta.x,-ta.y,-ta.z),ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(ea,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),T(n,c,i,u,b,this.type)}f.isPointLightShadow!==!0&&this.type===3&&C(f,c),f.needsUpdate=!1}S=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function C(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new s(i.x,i.y,{format:ce,type:we}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,y,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ia(e,t){function n(){let t=!1,n=new Gt,r=null,i=new Gt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?he(e.DEPTH_TEST):ge(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ae[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?he(e.STENCIL_TEST):ge(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new A(0,0,0),T=0,E=!1,ee=null,D=null,O=null,k=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,ie=0,ae=e.getParameter(e.VERSION);ae.indexOf(`WebGL`)===-1?ae.indexOf(`OpenGL ES`)!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),re=ie>=2):(ie=parseFloat(/^WebGL (\d)/.exec(ae)[1]),re=ie>=1);let oe=null,se={},ce=e.getParameter(e.SCISSOR_BOX),le=e.getParameter(e.VIEWPORT),ue=new Gt().fromArray(ce),fe=new Gt().fromArray(le);function pe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let me={};me[e.TEXTURE_2D]=pe(e.TEXTURE_2D,e.TEXTURE_2D,1),me[e.TEXTURE_CUBE_MAP]=pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[e.TEXTURE_2D_ARRAY]=pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),me[e.TEXTURE_3D]=pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),he(e.DEPTH_TEST),o.setFunc(3),we(!1),Te(1),he(e.CULL_FACE),Se(0);function he(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ge(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function _e(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ve(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ye(t){return h!==t&&(e.useProgram(t),h=t,!0)}let be={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};be[103]=e.MIN,be[104]=e.MAX;let xe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function Se(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ge(e.BLEND),g=!1);else if(g===!1&&(he(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:de(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:de(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:de(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:de(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(be[n],be[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(xe[r],xe[i],xe[o],xe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function Ce(t,n){t.side===2?ge(e.CULL_FACE):he(e.CULL_FACE);let r=t.side===1;n&&(r=!r),we(r),t.blending===1&&t.transparent===!1?Se(0):Se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),De(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):ge(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function Te(t){t===0?ge(e.CULL_FACE):(he(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function Ee(t){t!==O&&(re&&e.lineWidth(t),O=t)}function De(t,n,r){t?(he(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ge(e.POLYGON_OFFSET_FILL)}function Oe(t){t?he(e.SCISSOR_TEST):ge(e.SCISSOR_TEST)}function ke(t){t===void 0&&(t=e.TEXTURE0+ne-1),oe!==t&&(e.activeTexture(t),oe=t)}function je(t,n,r){r===void 0&&(r=oe===null?e.TEXTURE0+ne-1:oe);let i=se[r];i===void 0&&(i={type:void 0,texture:void 0},se[r]=i),(i.type!==t||i.texture!==n)&&(oe!==r&&(e.activeTexture(r),oe=r),e.bindTexture(t,n||me[t]),i.type=t,i.texture=n)}function Me(){let t=se[oe];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ne(){try{e.compressedTexImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Pe(){try{e.compressedTexImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Fe(){try{e.texSubImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Ie(){try{e.texSubImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Le(){try{e.compressedTexSubImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Re(){try{e.compressedTexSubImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function ze(){try{e.texStorage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function j(){try{e.texStorage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Be(){try{e.texImage2D(...arguments)}catch(e){de(`WebGLState:`,e)}}function M(){try{e.texImage3D(...arguments)}catch(e){de(`WebGLState:`,e)}}function Ve(t){return d[t]===void 0?e.getParameter(t):d[t]}function He(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ue(t){ue.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ue.copy(t))}function N(t){fe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),fe.copy(t))}function P(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function We(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},oe=null,se={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new A(0,0,0),T=0,E=!1,ee=null,D=null,O=null,k=null,te=null,ue.set(0,0,e.canvas.width,e.canvas.height),fe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:he,disable:ge,bindFramebuffer:_e,drawBuffers:ve,useProgram:ye,setBlending:Se,setMaterial:Ce,setFlipSided:we,setCullFace:Te,setLineWidth:Ee,setPolygonOffset:De,setScissorTest:Oe,activeTexture:ke,bindTexture:je,unbindTexture:Me,compressedTexImage2D:Ne,compressedTexImage3D:Pe,texImage2D:Be,texImage3D:M,pixelStorei:He,getParameter:Ve,updateUBOMapping:P,uniformBlockBinding:We,texStorage2D:ze,texStorage3D:j,texSubImage2D:Fe,texSubImage3D:Ie,compressedTexSubImage2D:Le,compressedTexSubImage3D:Re,scissor:Ue,viewport:N,reset:Ge}}function aa(e,r,o,s,c,l,f){let p=r.has(`WEBGL_multisampled_render_to_texture`)?r.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new z,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,w=new FinalizationRegistry(e=>S.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):u(`canvas`)}function ee(e,t,n){let r=1,i=Je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=E(n,a));let o=t?E(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),_(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&_(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.generateMipmaps}function O(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(t,i,a,o,s,c=!1){if(t!==null){if(e[t]!==void 0)return e[t];_(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let l;o&&(l=r.get(`EXT_texture_norm16`),l||_(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=i;if(i===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),i===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),i===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),i===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),i===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),i===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),i===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),i===e.RGBA){let t=c?n:_e.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&r.get(`EXT_color_buffer_float`),u}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,_(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function re(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);s.get(e).__ref=t,S.add(t),w.register(e,t,t)}function ae(e){let t=s.get(e).__ref;t!==void 0&&(S.delete(t),w.unregister(t))}function oe(e){ce(e.target)}function se(e){le(e.target)}function ce(e){e.removeEventListener(`dispose`,oe),ae(e),pe(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function le(e){e.removeEventListener(`dispose`,se),ae(e),he(e)}function ue(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?le(t):ce(t))}S.clear(),y.clear()}function pe(e){let t=s.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&me(e),Object.keys(r).length===0&&x.delete(n)}s.remove(e)}function me(t){let n=s.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],f.memory.textures--}function he(t){let n=s.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ce(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=s.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),s.remove(i[t])}s.remove(t)}let ge=0;function ve(){ge=0}function ye(){return ge}function be(e){ge=e}function xe(){let e=ge;return e>=c.maxTextures&&_(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+c.maxTextures),ge+=1,e}function Se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function Ce(t,n){let r=s.get(t);if(t.isVideoTexture&&Ge(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)_(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)_(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ie(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);o.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function we(t,n){let r=s.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Ie(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),o.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))}function Te(t,n){let r=s.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Ie(r,t,n):o.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function Ee(t,n){let r=s.get(t);t.version>0&&r.__version!==t.version?Re(r,t,n):o.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let De={[i]:e.REPEAT,[Le]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},ke={[je]:e.NEAREST,[Oe]:e.NEAREST_MIPMAP_NEAREST,[C]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[fe]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},Ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Me(t,n){if(n.type===1015&&r.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&_(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,De[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,De[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,De[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ke[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ke[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,Ae[n.compareFunction])),r.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&r.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||s.get(n).__currentAnisotropy){let i=r.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,c.getMaxAnisotropy())),s.get(n).__currentAnisotropy=n.anisotropy}}}function Ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,oe),ie(n));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=Se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&me(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function Pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Fe(t,n,r,i){let a=t.updateRanges;if(a.length===0)o.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<a.length;e++){let t=a[s],r=a[e],i=t.start+t.count,o=Pe(r.start,n.width,4),c=Pe(t.start,n.width,4);r.start<=i+1&&o===c&&Pe(r.start+r.count-1,n.width,4)===o?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,a[s]=r)}a.length=s+1;let c=o.getParameter(e.UNPACK_ROW_LENGTH),l=o.getParameter(e.UNPACK_SKIP_PIXELS),u=o.getParameter(e.UNPACK_SKIP_ROWS);o.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=a.length;t<s;t++){let s=a[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;o.pixelStorei(e.UNPACK_SKIP_PIXELS,u),o.pixelStorei(e.UNPACK_SKIP_ROWS,d),o.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,r,i,n.data)}t.clearUpdateRanges(),o.pixelStorei(e.UNPACK_ROW_LENGTH,c),o.pixelStorei(e.UNPACK_SKIP_PIXELS,l),o.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ie(n,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let u=Ne(n,r),d=r.source;o.bindTexture(a,n.__webglTexture,e.TEXTURE0+i);let f=s.get(d);if(d.version!==f.__version||u===!0){if(o.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=_e.getPrimaries(_e.workingColorSpace),n=r.colorSpace===``?null:_e.getPrimaries(r.colorSpace),i=r.colorSpace===``||t===n?e.NONE:e.BROWSER_DEFAULT_WEBGL;o.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),o.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),o.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}o.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let n=ee(r.image,!1,c.maxTextureSize);n=qe(r,n);let s=l.convert(r.format,r.colorSpace),p=l.convert(r.type),m=te(r.internalFormat,s,p,r.normalized,r.colorSpace,r.isVideoTexture);Me(a,r);let h,g=r.mipmaps,v=r.isVideoTexture!==!0,b=f.__version===void 0||u===!0,x=d.dataReady,S=re(r,n);if(r.isDepthTexture)m=ne(r.format===Ke,r.type),b&&(v?o.texStorage2D(e.TEXTURE_2D,1,m,n.width,n.height):o.texImage2D(e.TEXTURE_2D,0,m,n.width,n.height,0,s,p,null));else if(r.isDataTexture){if(g.length>0){v&&b&&o.texStorage2D(e.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],v?x&&o.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,s,p,h.data):o.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,s,p,h.data);r.generateMipmaps=!1}else v?(b&&o.texStorage2D(e.TEXTURE_2D,S,m,n.width,n.height),x&&Fe(r,n,s,p)):o.texImage2D(e.TEXTURE_2D,0,m,n.width,n.height,0,s,p,n.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){v&&b&&o.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,n.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],r.format!==1023){if(s!==null){if(v){if(x){if(r.layerUpdates.size>0){let n=t(h.width,h.height,r.format,r.type);for(let t of r.layerUpdates){let r=h.data.subarray(t*n/h.data.BYTES_PER_ELEMENT,(t+1)*n/h.data.BYTES_PER_ELEMENT);o.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,t,h.width,h.height,1,s,r)}}else o.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,n.depth,s,h.data)}}else o.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,n.depth,0,h.data,0,0)}else _(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&o.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,n.depth,s,p,h.data):o.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,n.depth,0,s,p,h.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{v&&b&&o.texStorage2D(e.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],r.format===1023?v?x&&o.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,s,p,h.data):o.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,s,p,h.data):s===null?_(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&o.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,s,h.data):o.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(r.isDataArrayTexture){if(v){if(b&&o.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,n.width,n.height,n.depth),x){if(r.layerUpdates.size>0){let i=t(n.width,n.height,r.format,r.type);for(let t of r.layerUpdates){let r=n.data.subarray(t*i/n.data.BYTES_PER_ELEMENT,(t+1)*i/n.data.BYTES_PER_ELEMENT);o.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,t,n.width,n.height,1,s,p,r)}r.clearLayerUpdates()}else o.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,n.width,n.height,n.depth,s,p,n.data)}}else o.texImage3D(e.TEXTURE_2D_ARRAY,0,m,n.width,n.height,n.depth,0,s,p,n.data)}else if(r.isData3DTexture)v?(b&&o.texStorage3D(e.TEXTURE_3D,S,m,n.width,n.height,n.depth),x&&o.texSubImage3D(e.TEXTURE_3D,0,0,0,0,n.width,n.height,n.depth,s,p,n.data)):o.texImage3D(e.TEXTURE_3D,0,m,n.width,n.height,n.depth,0,s,p,n.data);else if(r.isFramebufferTexture){if(b){if(v)o.texStorage2D(e.TEXTURE_2D,S,m,n.width,n.height);else{let t=n.width,r=n.height;for(let n=0;n<S;n++)o.texImage2D(e.TEXTURE_2D,n,m,t,r,0,s,p,null),t>>=1,r>>=1}}}else if(r.isHTMLTexture){if(`texElementImage2D`in e){let t=e.canvas;if(t.hasAttribute(`layoutsubtree`)||t.setAttribute(`layoutsubtree`,`true`),n.parentNode!==t){t.appendChild(n),y.add(r),t.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},t.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,n);else{let t=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,t,r,i,n)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&b){let t=Je(g[0]);o.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],v?x&&o.texSubImage2D(e.TEXTURE_2D,t,0,0,s,p,h):o.texImage2D(e.TEXTURE_2D,t,m,s,p,h);r.generateMipmaps=!1}else if(v){if(b){let t=Je(n);o.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}x&&o.texSubImage2D(e.TEXTURE_2D,0,0,0,s,p,n)}else o.texImage2D(e.TEXTURE_2D,0,m,s,p,n);D(r)&&r.mipmapsAutoUpdate===!0&&O(a),f.__version=d.version,r.onUpdate&&r.onUpdate(r)}n.__version=r.version}function Re(t,n,r){if(n.image.length!==6)return;let i=Ne(t,n),a=n.source;o.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let u=s.get(a);if(a.version!==u.__version||i===!0){o.activeTexture(e.TEXTURE0+r);let t=_e.getPrimaries(_e.workingColorSpace),s=n.colorSpace===``?null:_e.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;o.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),o.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),o.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),o.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=ee(n.image[e],!0,c.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=qe(n,m[e]);let h=m[0],g=l.convert(n.format,n.colorSpace),v=l.convert(n.type),y=te(n.internalFormat,g,v,n.normalized,n.colorSpace),b=n.isVideoTexture!==!0,x=u.__version===void 0||i===!0,S=a.dataReady,C=re(n,h);Me(e.TEXTURE_CUBE_MAP,n);let w;if(n.isDepthTexture){if(y=ne(n.format===Ke,n.type),x){if(b)o.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)o.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,v,null)}}else if(f){b&&x&&o.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let t=0;t<6;t++){w=m[t].mipmaps;for(let r=0;r<w.length;r++){let i=w[r];n.format===1023?b?S&&o.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,v,i.data):o.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,v,i.data):g===null?_(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&o.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):o.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(w=n.mipmaps,b&&x){w.length>0&&C++;let t=Je(m[0]);o.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&o.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,v,m[t].data):o.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,v,m[t].data);for(let n=0;n<w.length;n++){let r=w[n].image[t].image;b?S&&o.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,v,r.data):o.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,r.width,r.height,0,g,v,r.data)}}else{b?S&&o.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,v,m[t]):o.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,v,m[t]);for(let n=0;n<w.length;n++){let r=w[n];b?S&&o.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,v,r.image[t]):o.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,g,v,r.image[t])}}}D(n)&&n.mipmapsAutoUpdate===!0&&O(e.TEXTURE_CUBE_MAP),u.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function A(t,n,r,i,a,c){let u=l.convert(r.format,r.colorSpace),d=l.convert(r.type),f=te(r.internalFormat,u,d,r.normalized,r.colorSpace),m=s.get(n),h=s.get(r);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>c),r=Math.max(1,n.height>>c);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?o.texImage3D(a,c,f,t,r,n.depth,0,u,d,null):o.texImage2D(a,c,f,t,r,0,u,d,null)}o.bindFramebuffer(e.FRAMEBUFFER,t),We(n)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,h.__webglTexture,0,P(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,h.__webglTexture,c),o.bindFramebuffer(e.FRAMEBUFFER,null)}function ze(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;We(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,P(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,P(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=l.convert(a.format,a.colorSpace),s=l.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);We(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,P(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,P(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function j(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(o.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=s.get(n.depthTexture);a.__renderTarget=n;let c=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),i?Ee(n.depthTexture,0):Ce(n.depthTexture,0);let l=a.__webglTexture,u=P(n),d=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,f=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)We(n)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(n.depthTexture.format===1027)We(n)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Be(t){let n=s.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)j(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?j(n.__webglFramebuffer[0],t,0):j(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(o.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ze(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?o.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):o.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ze(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}o.bindFramebuffer(e.FRAMEBUFFER,null)}function M(t,n,r){let i=s.get(t);n!==void 0&&A(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Be(t)}function Ve(t){let n=t.texture,r=s.get(t),i=s.get(n);t.addEventListener(`dispose`,se),ie(t);let a=t.textures,c=t.isWebGLCubeRenderTarget===!0,u=a.length>1;if(u||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,f.memory.textures++),c){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(u)for(let t=0,n=a.length;t<n;t++){let n=s.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&We(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],o.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=l.convert(i.format,i.colorSpace),s=l.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),u=P(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ze(r.__webglDepthRenderbuffer,t,!0)),o.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){o.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),Me(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)A(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else A(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);D(n)?O(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),o.unbindTexture()}else if(u){for(let n=0,i=a.length;n<i;n++){let i=a[n],c=s.get(i),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),o.bindTexture(l,c.__webglTexture),Me(l,i),A(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,l,0),D(i)&&O(l)}o.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),o.bindTexture(a,i.__webglTexture),Me(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)A(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else A(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);D(n)?O(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),o.unbindTexture()}t.depthBuffer&&Be(t)}function He(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=k(e),n=s.get(r).__webglTexture;o.bindTexture(t,n),O(t),o.unbindTexture()}}}let Ue=[];function N(t){if(t.samples>0){if(We(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=s.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)o.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),o.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);o.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?o.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):o.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let o=0;o<n.length;o++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[o]);let t=s.get(n[o]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),h===!0&&(Ue.length=0,Ue.push(e.COLOR_ATTACHMENT0+o),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ue.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ue))}if(o.bindFramebuffer(e.READ_FRAMEBUFFER,null),o.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){o.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let r=s.get(n[t]).__webglTexture;o.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}o.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function P(e){return Math.min(c.maxSamples,e.samples)}function We(e){let t=s.get(e);return e.samples>0&&r.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ge(e){let t=f.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}function qe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_e.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&_(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):de(`WebGLTextures: Unsupported texture color space:`,n)),t}function Je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=xe,this.resetTextureUnits=ve,this.getTextureUnits=ye,this.setTextureUnits=be,this.setTexture2D=Ce,this.setTexture2DArray=we,this.setTexture3D=Te,this.setTextureCube=Ee,this.rebindTextures=M,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=A,this.useMultisampledRTT=We,this.dispose=ue}function oa(e,t){function n(n,r=``){let i,a=_e.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var sa=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ca=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,la=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wt(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fe({vertexShader:sa,fragmentShader:ca,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new v(new O(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ua=class extends $e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new la,v={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new z,T=null,E=null,ee=new te;ee.viewport=new Gt;let D=new te;D.viewport=new Gt;let O=[ee,D],k=new be,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new Ut,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new Ut,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new Ut,S[e]=t),t.getHandSpace()};function ie(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ne=null,re=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,d=null,r=null,x=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&_(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&_(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?Ke:Nt,a=y.stencil?Ct:it);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new s(f.textureWidth,f.textureHeight,{format:_t,type:Je,depthTexture:new mt(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new s(p.framebufferWidth,p.framebufferHeight,{format:_t,type:Je,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=D.near=ee.near=t,k.far=D.far=ee.far=n,(ne!==k.near||re!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ne=k.near,re=k.far),k.layers.mask=e.layers.mask|6,ee.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;se(k,i);for(let e=0;e<a.length;e++)se(a[e],i);k.projectionMatrix.copy(ee.projectionMatrix),k.projectionMatrixInverse.copy(ee.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,k,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ye*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(u=i.getViewerPose(l||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=O[n];o===void 0&&(o=new te,o.layers.enable(n),o.viewport=new Gt,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new wt,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let de=new cn;de.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},da=new ge,fa=new ue;fa.set(-1,0,0,0,1,0,0,0,1);function pa(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ct(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(da.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(fa),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ma(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?_(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):_(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function v(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:v}}var ha=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ga=null;function _a(){return ga===null&&(ga=new St(ha,16,16,ce,we),ga.name=`DFG_LUT`,ga.minFilter=m,ga.magFilter=m,ga.wrapS=Le,ga.wrapT=Le,ga.generateMipmaps=!1,ga.needsUpdate=!0),ga}var va=class{constructor(e={}){let{canvas:t=p(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:h=Je}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=h,y=new Set([Ot,me,Xt]),b=new Set([Je,it,Bt,Ct,tt,Be]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},w=null,T=null,E=[],ee=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,te=null,ne=null,re=null,ie=null;this._outputColorSpace=Et;let oe=0,se=0,ce=null,le=-1,ue=null,fe=new Gt,pe=new Gt,ve=null,ye=new A(0),be=0,xe=t.width,Se=t.height,Te=1,Ee=null,De=null,Oe=new Gt(0,0,xe,Se),ke=new Gt(0,0,xe,Se),Ae=!1,je=new Vt,Me=new Jt,Ne=!1,Pe=!1,Fe=new ge,Ie=new P,Le=new Gt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function j(){return ce===null?Te:1}let M=n;function Ve(e,n){return t.getContext(e,n)}let He,Ue,N,We,Ge,Ke,qe,Ye,Xe,Ze,Qe,$e,et,nt,rt,at,F,ot,st,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),M===null){let t=`webgl2`;if(M=Ve(t,e),M===null)throw Ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),de(`WebGLRenderer: `+e.message),e}function ft(){He=new Rn(M),He.init(),lt=new oa(M,He),Ue=new vn(M,He,e,lt),N=new ia(M,He),Ue.reversedDepthBuffer&&m&&N.buffers.depth.setReversed(!0),ne=M.createFramebuffer(),re=M.createFramebuffer(),ie=M.createFramebuffer(),We=new Vn(M),Ge=new Ri,Ke=new aa(M,He,N,Ge,Ue,lt,We),qe=new Ln(O),Ye=new ln(M),ut=new gn(M,Ye),Xe=new zn(M,Ye,We,ut),Ze=new Un(M,Xe,Ye,ut,We),ot=new Hn(M,Ue,Ke),rt=new yn(Ge),Qe=new Li(O,qe,He,Ue,ut,rt),$e=new pa(O,Ge),et=new Hi,nt=new Yi(He),F=new hn(O,qe,N,Ze,g,c),at=new ra(O,Ze,Ue),dt=new ma(M,We,Ue,N),st=new _n(M,He,We),ct=new Bn(M,He,We),We.programs=Qe.programs,O.capabilities=Ue,O.extensions=He,O.properties=Ge,O.renderLists=et,O.shadowMap=at,O.state=N,O.info=We}v!==1009&&(D=new Gn(v,t.width,t.height,o,r,i));let pt=new ua(O,M);this.xr=pt,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=He.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=He.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(e){e!==void 0&&(Te=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){pt.isPresenting?_(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Te),t.height=Math.floor(n*Te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Te,Se*Te).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)de(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){_(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Oe)},this.setViewport=function(e,t,n,r){e.isVector4?Oe.set(e.x,e.y,e.z,e.w):Oe.set(e,t,n,r),N.viewport(fe.copy(Oe).multiplyScalar(j()).round())},this.getScissor=function(e){return e.copy(ke)},this.setScissor=function(e,t,n,r){e.isVector4?ke.set(e.x,e.y,e.z,e.w):ke.set(e,t,n,r),N.scissor(pe.copy(ke).multiplyScalar(j()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(e){N.setScissorTest(Ae=e)},this.setOpaqueSort=function(e){Ee=e},this.setTransparentSort=function(e){De=e},this.getClearColor=function(e){return e.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=y.has(t)}if(e){let e=ce.texture.type,t=b.has(e),n=F.getClearColor(),r=F.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,M.clearBufferuiv(M.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,M.clearBufferiv(M.COLOR,0,S))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),te=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),F.dispose(),et.dispose(),nt.dispose(),Ke.dispose(),Ge.dispose(),qe.dispose(),Ze.dispose(),Xe.dispose(),ut.dispose(),dt.dispose(),Qe.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,St),pt.removeEventListener(`sessionend`,L),wt.stop()};function mt(e){e.preventDefault(),ae(`WebGLRenderer: Context Lost.`),k=!0}function ht(){ae(`WebGLRenderer: Context Restored.`),k=!1;let e=We.autoReset,t=at.enabled,n=at.autoUpdate,r=at.needsUpdate,i=at.type;ft(),We.autoReset=e,at.enabled=t,at.autoUpdate=n,at.needsUpdate=r,at.type=i}function gt(e){de(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function I(e){let t=e.target;t.removeEventListener(`dispose`,I),_t(t)}function _t(e){vt(e),Ge.remove(e)}function vt(e){let t=Ge.get(e).programs;t!==void 0&&(t.forEach(function(e){Qe.releaseProgram(e)}),e.isShaderMaterial&&Qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Re);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=It(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Xe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=Ye.get(c),g=ct,g.setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*j()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*j()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(He.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ye.get(c).bytesPerElement:1,o=Ge.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yt(e,t,n,r){te!==null&&e.isNodeMaterial&&te.setObject(r,e),Ne===!0&&rt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Mt(e,t,r),e.side=0,e.needsUpdate=!0,Mt(e,t,r),e.side=2):Mt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),te!==null&&te.renderStart(e,t,n),T=nt.get(n),T.init(t),ee.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),te!==null&&te.updateLights(T.state.lightsArray),Pe=this.localClippingEnabled,Ne=rt.init(this.clippingPlanes,Pe),Ne===!0&&rt.setGlobalState(this.clippingPlanes,t),te!==null&&at.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),T=ee.pop(),te!==null&&te.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ge.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}He.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(e){bt&&bt(e)}function St(){wt.stop()}function L(){wt.start()}let wt=new cn;wt.setAnimationLoop(xt),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){bt=e,pt.setAnimationLoop(e),e===null?wt.stop():wt.start()},pt.addEventListener(`sessionstart`,St),pt.addEventListener(`sessionend`,L),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){de(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;te!==null&&te.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=D!==null&&(ce===null||n)&&D.begin(O,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,ce),T=nt.get(e,ee.length),T.init(t),T.state.textureUnits=Ke.getTextureUnits(),ee.push(T),Fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Me.setFromArrayCamera(t):je.setFromProjectionMatrix(Fe,Ce,t.reversedDepth),Pe=this.localClippingEnabled,Ne=rt.init(this.clippingPlanes,Pe),w=et.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,O.sortObjects)}Tt(e,t,0,O.sortObjects),w.finish(),te!==null&&te.updateLights(T.state.lightsArray),O.sortObjects===!0&&w.sort(Ee,De),ze=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ze&&F.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&rt.beginShadows();let i=T.state.shadowsArray;if(at.render(i,e,t),Ne===!0&&rt.endShadows(),(r&&D.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];R(n,r,e,a)}ze&&F.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(w,e,n,n.viewport)}}else r.length>0&&R(n,r,e,t),ze&&F.render(e),Dt(w,e,t)}ce!==null&&se===0&&(Ke.updateMultisampleRenderTarget(ce),Ke.updateRenderTargetMipmap(ce)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),ut.resetDefaultState(),le=-1,ue=null,ee.pop(),ee.length>0?(T=ee[ee.length-1],Ke.setTextureUnits(T.state.textureUnits),Ne===!0&&rt.setGlobalState(O.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,te!==null&&te.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Me:je;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Le.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Fe);let i=Ze.update(e),a=e.material;a.visible&&w.push(e,i,a,n,Le.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Me:je;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Le.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Le.copy(e.boundingSphere.center)),Le.applyMatrix4(e.matrixWorld).applyMatrix4(Fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,Le.z,s,t)}}else a.visible&&w.push(e,i,a,n,Le.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),Ne===!0&&rt.setGlobalState(O.clippingPlanes,n),r&&N.viewport(fe.copy(r)),i.length>0&&kt(i,t,n),a.length>0&&kt(a,t,n),o.length>0&&kt(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function R(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=He.has(`EXT_color_buffer_half_float`)||He.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new s(1,1,{generateMipmaps:!0,type:e?we:Je,minFilter:d,samples:Math.max(4,Ue.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let c=O.getRenderTarget(),l=O.getActiveCubeFace(),u=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(ye),be=O.getClearAlpha(),be<1&&O.setClearColor(16777215,.5),O.clear(),ze&&F.render(n);let f=O.toneMapping;O.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),Ne===!0&&rt.setGlobalState(O.clippingPlanes,r),kt(e,n,r),Ke.updateMultisampleRenderTarget(a),Ke.updateRenderTargetMipmap(a),He.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,At(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ke.updateMultisampleRenderTarget(a),Ke.updateRenderTargetMipmap(a))}O.setRenderTarget(c,l,u),O.setClearColor(ye,be),p!==void 0&&(r.viewport=p),O.toneMapping=f}function kt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&At(o,t,n,s,l,c)}}function At(e,t,n,r,i,a){te!==null&&i.isNodeMaterial&&te.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function jt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Mt(e,t,n){t.isScene!==!0&&(t=Re);let r=Ge.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=Qe.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=Qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=qe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,I),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ft(e,s),d}else s.uniforms=Qe.getUniforms(e),te!==null&&e.isNodeMaterial&&te.build(e,n,s),e.onBeforeCompile(s,O),d=Qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rt.uniform),Ft(e,s),r.needsLights=Rt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=jt(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Nt(e,t,n,r,i){let a=Ge.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Mt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Pt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ei.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ft(e,t){let n=Ge.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function It(e,t,n,r,i){t.isScene!==!0&&(t=Re),Ke.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?O.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:_e.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=qe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ge.get(r),y=T.state.lights;if(Ne===!0&&(Pe===!0||e!==ue)){let t=e===ue&&r.id===le;rt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rt.numPlanes||v.numIntersection!==rt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===jt(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Nt(r,t,i,s,h):Mt(r,t,i),te&&r.isNodeMaterial&&te.onUpdateProgram(r,S,v));let w=!1,E=!1,ee=!1,D=S.getUniforms(),k=v.uniforms;if(N.useProgram(S.program)&&(w=!0,E=!0,ee=!0),r.id!==le&&(le=r.id,E=!0),w||ue!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(M,`projectionMatrix`,e.projectionMatrix),D.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(M,Ie.setFromMatrixPosition(e.matrixWorld)),Ue.logarithmicDepthBuffer&&D.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,E=!0,ee=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(M,`sunShadowMap`,y.state.sunShadowMap,Ke),y.state.directionalShadowMap.length>0&&D.setValue(M,`directionalShadowMap`,y.state.directionalShadowMap,Ke),y.state.spotShadowMap.length>0&&D.setValue(M,`spotShadowMap`,y.state.spotShadowMap,Ke),y.state.pointShadowMap.length>0&&D.setValue(M,`pointShadowMap`,y.state.pointShadowMap,Ke)),i.isSkinnedMesh){D.setOptional(M,i,`bindMatrix`),D.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(M,`boneTexture`,e.boneTexture,Ke))}i.isBatchedMesh&&(D.setOptional(M,i,`batchingTexture`),D.setValue(M,`batchingTexture`,i._matricesTexture,Ke),D.setOptional(M,i,`batchingIdTexture`),D.setValue(M,`batchingIdTexture`,i._indirectTexture,Ke),D.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(M,`batchingColorTexture`,i._colorsTexture,Ke));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&ot.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=_a()),E){if(D.setValue(M,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&Lt(k,ee),a&&r.fog===!0&&$e.refreshFogUniforms(k,a),$e.refreshMaterialUniforms(k,r,Te,Se,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}ei.upload(M,Pt(v),k,Ke)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ei.upload(M,Pt(v),k,Ke),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(M,`center`,i.center),D.setValue(M,`modelViewMatrix`,i.modelViewMatrix),D.setValue(M,`normalMatrix`,i.normalMatrix),D.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,S),dt.bind(n,S)}}return S}function Lt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Rt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=Ge.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ge.get(e.texture).__webglTexture=t,Ge.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ge.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=Ge.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),ve=e.scissorTest,N.viewport(fe),N.scissor(pe),N.setScissorTest(ve),le=-1;return}if(o.__webglFramebuffer===void 0)Ke.setupRenderTarget(e);else if(o.__hasExternalTextures)Ke.rebindTextures(e,Ge.get(e.texture).__webglTexture,Ge.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ge.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ke.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ge.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ke.useMultisampledRTT(e)===!1?Ge.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),ve=e.scissorTest}else fe.copy(Oe).multiplyScalar(Te).floor(),pe.copy(ke).multiplyScalar(Te).floor(),ve=Ae;if(n!==0&&(r=ne),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(fe),N.scissor(pe),N.setScissorTest(ve),i){let r=Ge.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ge.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ge.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}le=-1};function zt(e){let t=Ge.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ue.textureFormatReadable(e.format),t.__typeReadable=Ue.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){de(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ge.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=zt(o);if(u.__formatReadable===!1){de(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){de(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{let e=ce===null?null:Ge.get(ce).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ge.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let d=zt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,lt.convert(l),lt.convert(u),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null);let p=ce===null?null:Ge.get(ce).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,p);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await he(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(f),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ke.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(Ke.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ke.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(Ke.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ge.get(e),r=Ge.get(t),h=Ge.get(n.__renderTarget),g=Ge.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ge.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ge.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ge.has(e)){let n=Ge.get(e),r=Ge.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,re),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){Ge.get(e).__webglFramebuffer===void 0&&Ke.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ke.setTextureCube(e,0):e.isData3DTexture?Ke.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ke.setTexture2DArray(e,0):Ke.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,N.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ce}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(e),t.unpackColorSpace=_e._getUnpackColorSpace()}},ya=class{static isWebGL2Available(){try{let e=document.createElement(`canvas`);return!!(window.WebGL2RenderingContext&&e.getContext(`webgl2`))}catch{return!1}}static isColorSpaceAvailable(e){try{let t=document.createElement(`canvas`),n=window.WebGL2RenderingContext&&t.getContext(`webgl2`);return n.drawingBufferColorSpace=e,n.drawingBufferColorSpace===e}catch{return!1}}static getWebGL2ErrorMessage(){return this._getErrorMessage(2)}static _getErrorMessage(e){let t={1:`WebGL`,2:`WebGL 2`},n={1:window.WebGLRenderingContext,2:window.WebGL2RenderingContext},r=`Your $0 does not seem to support <a href="http://khronos.org/webgl/wiki/Getting_a_WebGL_Implementation" style="color:#000">$1</a>`,i=document.createElement(`div`);return i.id=`webglmessage`,i.style.fontFamily=`monospace`,i.style.fontSize=`13px`,i.style.fontWeight=`normal`,i.style.textAlign=`center`,i.style.background=`#fff`,i.style.color=`#000`,i.style.padding=`1.5em`,i.style.width=`400px`,i.style.margin=`5em auto 0`,r=n[e]?r.replace(`$0`,`graphics card`):r.replace(`$0`,`browser`),r=r.replace(`$1`,t[e]),i.innerHTML=r,i}},ba=`
vec2 rippleSlope(vec2 p, float t) {
  vec2 s = vec2(0.0);
  ${Array.from({length:7},(e,t)=>{let n=(96+(t%2?1:-1)*(12+t*9))*Math.PI/180,r=.55+t*.17,i=2*Math.PI/r;return{dx:Math.cos(n),dz:Math.sin(n),k:i,speed:.3*Math.sqrt(9.8*i),slope:.11-t*.008}}).map(e=>`s += vec2(${e.dx.toFixed(4)}, ${e.dz.toFixed(4)}) * (${e.slope.toFixed(4)} * cos(dot(vec2(${e.dx.toFixed(4)}, ${e.dz.toFixed(4)}), p) * ${e.k.toFixed(4)} + t * ${e.speed.toFixed(4)}));`).join(`
  `)}
  return s;
}
`,xa=`
uniform float uTime;
varying vec3 vWorld;
#include <fog_pars_vertex>
${h}

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  world.y += waveHeight(world.xz, uTime);
  vWorld = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,Sa=`
uniform float uTime;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uFoam;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec4 uIslands[64];
uniform int uIslandCount;
varying vec3 vWorld;
#include <fog_pars_fragment>
${h}
${ba}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
  vec2 p = vWorld.xz;
  vec3 viewDir = normalize(cameraPosition - vWorld);
  // Ripples fade out with distance before they alias into shimmer.
  float near = 1.0 - smoothstep(22.0, 40.0, length(cameraPosition - vWorld));

  // Slopes are exaggerated for shading only, so the swell shows without
  // making the waves (and everything floating on them) taller.
  vec3 n = waveNormal(p, uTime);
  vec2 slope = vec2(n.x, n.z) * 3.0 - rippleSlope(p, uTime) * near;
  n = normalize(vec3(slope.x, n.y, slope.y));
  float h = waveHeight(p, uTime);

  // Open water darkens in broad, slowly drifting patches, like depth changing
  // under the surface; the light turquoise is kept for the shallows.
  float depth = valueNoise(p * 0.06 + vec2(uTime * 0.004, 0.0)) * 0.65 + valueNoise(p * 0.15 - vec2(0.0, uTime * 0.006)) * 0.35;
  vec3 open = mix(uDeep * 1.12, uDeep * vec3(0.62, 0.74, 0.86), depth);

  // Color comes mostly from lighting the swell; height only lifts the crests a
  // touch, since strong height tinting reads as blotches sliding past on scroll.
  float fresnel = pow(1.0 - clamp(dot(n, viewDir), 0.0, 1.0), 3.0);
  vec3 color = mix(open, uShallow, clamp(0.12 + h * 2.0 + fresnel * 0.45, 0.0, 1.0));

  // Shallows and surf around each island.
  float surf = 0.0;
  float shallow = 0.0;
  for (int i = 0; i < 64; i++) {
    if (i >= uIslandCount) break;
    vec4 isl = uIslands[i];
    float d = length(p - isl.xy) - isl.z;
    shallow = max(shallow, smoothstep(2.2, 0.0, d));
    float ring = smoothstep(0.45, 0.0, d) * (0.55 + 0.45 * sin(d * 18.0 - uTime * 2.6 + isl.w));
    surf = max(surf, ring * step(-0.2, d));
  }
  color = mix(color, uShallow * 1.05, shallow * 0.8);

  float diffuse = clamp(dot(n, uSunDir), 0.0, 1.0);
  color *= 0.78 + 0.3 * diffuse;
  vec3 halfVec = normalize(uSunDir + viewDir);
  float spec = pow(max(dot(n, halfVec), 0.0), 220.0);
  color += uSunColor * spec * 0.7;

  color = mix(color, uFoam, surf * 0.75);

  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`,Ca=class{mesh;islands=Array.from({length:64},()=>new Gt);constructor(e){let t=new O(140,160,e,e);t.rotateX(-Math.PI/2);let n=new Fe({vertexShader:xa,fragmentShader:Sa,fog:!0,uniforms:Lt.merge([B.fog,{uTime:{value:0},uShallow:{value:null},uDeep:{value:null},uFoam:{value:null},uSunDir:{value:new P(.4,.8,.3).normalize()},uSunColor:{value:null},uIslands:{value:this.islands},uIslandCount:{value:0}}])});this.mesh=new v(t,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1}setIslands(e){e.slice(0,64).forEach((e,t)=>{this.islands[t].set(e.x,e.z,e.radius,t*1.7)}),this.mesh.material.uniforms.uIslandCount.value=Math.min(e.length,64)}setColors(e,t,n,r){let i=this.mesh.material.uniforms;i.uShallow.value=e,i.uDeep.value=t,i.uFoam.value=n,i.uSunColor.value=r}setSunDirection(e){this.mesh.material.uniforms.uSunDir.value.copy(e).normalize()}follow(e,t){this.mesh.position.set(0,0,Math.round(e)-30),this.mesh.material.uniforms.uTime.value=t}},wa=new Ne(-1,1,1,-1,0,1),Ta=new class extends x{constructor(){super(),this.setAttribute(`position`,new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new at([0,2,0,0,2,0],2))}},Ea=class{constructor(e){this._mesh=new v(Ta,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,wa)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Da={value:0},Oa=Da,ka={value:0},Aa=`
float texHash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float texNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(texHash(i), texHash(i + vec3(1, 0, 0)), f.x), mix(texHash(i + vec3(0, 1, 0)), texHash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(texHash(i + vec3(0, 0, 1)), texHash(i + vec3(1, 0, 1)), f.x), mix(texHash(i + vec3(0, 1, 1)), texHash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
vec3 groundPatches(vec3 P) {
  // Only broad, soft patches: finer noise reads as grit at this scale.
  float soft = texNoise(P * 3.5 + 7.3);
  float shade = 1.0 + (soft - 0.5) * 0.16;
  // Sun-bleached patches on the high spots, lusher, cooler hollows in between.
  vec3 tint = mix(vec3(0.95, 0.99, 0.94), vec3(1.0), smoothstep(0.3, 0.5, soft));
  tint = mix(tint, vec3(1.06, 1.03, 0.9), smoothstep(0.6, 0.85, soft));
  return tint * shade;
}`,ja=new Zt({vertexColors:!0,roughness:.78,metalness:0,side:2});ja.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aTex;
varying float vTex;
varying vec3 vLocal;
varying vec3 vObjNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTex = aTex;
vLocal = position;
vObjNormal = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vTex;
varying vec3 vLocal;
varying vec3 vObjNormal;
${Aa}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  vec3 P = vLocal;
  float big = texNoise(P * 6.0);
  float fine = texNoise(P * 34.0);
  float up = abs(normalize(vObjNormal).y);
  float shade = 1.0;
  vec3 tint = vec3(1.0);
  if (vTex < 0.5) {
    shade = 1.0 + (fine - 0.5) * 0.05;
  } else if (vTex < 1.5) {
    tint = groundPatches(P);
    shade = mix(0.8, 1.0, smoothstep(0.3, 0.85, up));
  } else if (vTex < 2.5) {
    float band = sin(P.y * 55.0 + big * 4.0) * 0.5 + 0.5;
    shade = 0.9 + band * 0.13 + (fine - 0.5) * 0.14;
    shade *= mix(0.78, 1.0, smoothstep(-0.25, 0.3, P.y));
  } else {
    float strata = sin(P.y * 34.0 + big * 5.0) * 0.5 + 0.5;
    shade = 0.88 + strata * 0.11 + (fine - 0.5) * 0.2;
    shade *= mix(1.0, 1.07, smoothstep(0.6, 0.95, up));
  }
  diffuseColor.rgb *= shade * tint;
}`)};var Ma=new Zt({vertexColors:!0,roughness:.25,metalness:.1,emissive:new A(`#ffc76b`),emissiveIntensity:0}),Na=`
uniform float uTime;
varying vec3 vWater;
varying vec3 vLocal;
varying vec3 vObjNormal;
float wHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float wNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), f.x), mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
/** Ripple coordinates: downstream for rivers, a slow drift for still water. */
vec2 rippleUV(float scale) {
  float across = (vLocal.x + vLocal.z) * scale;
  if (vWater.y > 0.0) return vec2(vWater.x * scale - uTime * vWater.y * 2.2, across);
  return vLocal.xz * scale + vec2(uTime * 0.35, -uTime * 0.25);
}`,Pa=new Zt({vertexColors:!0,roughness:.14,metalness:0,side:2});Pa.onBeforeCompile=e=>{e.uniforms.uTime=Da,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aWater;
varying vec3 vWater;
varying vec3 vLocal;
varying vec3 vObjNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWater = aWater;
vLocal = position;
vObjNormal = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Na}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  float edge = vWater.z;
  float speed = vWater.y;
  // White water only where a fast stream actually drops, not on the flat run-up to the lip.
  float steep = 1.0 - abs(normalize(vObjNormal).y);
  float fall = step(0.001, speed) * smoothstep(0.2, 0.55, steep);
  vec3 base = diffuseColor.rgb;
  vec3 deep = base * vec3(0.6, 0.74, 0.88);
  vec3 shallow = mix(base, vec3(0.5, 0.92, 0.86), 0.4) * 1.1;
  vec3 col = mix(shallow, deep, smoothstep(0.05, 0.85, edge));
  // Broken foam along the banks.
  float wob = wNoise(vLocal.xz * 46.0 + uTime * 0.6);
  float shore = (1.0 - smoothstep(0.0, 0.1 + wob * 0.08, edge)) * 0.8;
  // Fine streaks moving downstream, kept off the banks.
  float streak = 0.0;
  if (speed > 0.0) {
    float n = wNoise(vec2(vWater.x * 16.0 - uTime * speed * 3.0, (vLocal.x + vLocal.z) * 11.0));
    streak = smoothstep(0.7, 0.95, n) * 0.28 * smoothstep(0.15, 0.6, edge);
  }
  // White water down a fall.
  float white = fall * (0.5 + 0.4 * smoothstep(0.35, 0.85, wNoise(vec2(vWater.x * 34.0 - uTime * speed * 5.0, (vLocal.x + vLocal.z) * 30.0))));
  diffuseColor.rgb = mix(col, vec3(1.0), clamp(shore + streak + white, 0.0, 1.0));
}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
  vec2 q = rippleUV(26.0);
  float e = 0.06;
  float h0 = wNoise(q) + 0.5 * wNoise(q * 2.3 + 7.1);
  float hx = wNoise(q + vec2(e, 0.0)) + 0.5 * wNoise((q + vec2(e, 0.0)) * 2.3 + 7.1);
  float hz = wNoise(q + vec2(0.0, e)) + 0.5 * wNoise((q + vec2(0.0, e)) * 2.3 + 7.1);
  vec3 bump = vec3(h0 - hx, 0.0, h0 - hz) / e * 0.045;
  normal = normalize(normal + (viewMatrix * vec4(bump, 0.0)).xyz);
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  float fres = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
  totalEmissiveRadiance += vec3(0.72, 0.88, 1.0) * fres * 0.3 * (1.0 - step(0.001, vWater.y) * smoothstep(0.2, 0.55, 1.0 - abs(normalize(vObjNormal).y)));
}`)};var Fa={solid:ja,glass:Ma,water:Pa};function Ia(e,t){Da.value=e,ka.value=t,Ma.emissiveIntensity=t*1.2}var La=[`full`,`lite`,`solo`,`flat`],Ra=`map3d-tier-3`,za=`map3d-last`,Ba=`map3d-open`;function Va(){try{return window.localStorage}catch{return null}}function Ha(e){try{return Va()?.getItem(e)??null}catch{return null}}function Ua(e,t){try{t===null?Va()?.removeItem(e):Va()?.setItem(e,t)}catch{}}function Wa(e){return!!e&&La.includes(e)}function Ga(e){return La[Math.min(La.indexOf(e)+1,La.length-1)]}var Ka=null,qa=()=>{},Ja=!1;function Ya(){let e=new URLSearchParams(window.location.search).get(`tier`),t=!!Ha(Ba);if(t&&(Ka=Ha(za)??`no details`),Wa(e))return{tier:e,forced:!0};let n=Ha(Ra),r=Wa(n)?n:ie?`lite`:`full`;return t&&(qa=()=>Ua(Ra,n),r=Ga(r),Ua(Ra,r)),{tier:r,forced:!1}}var Xa=Ya().tier,Za=Xa===`full`?1/0:Xa===`lite`?3:+(Xa===`solo`);function Qa(e){let t=new URLSearchParams(window.location.search).get(e);return t===`1`||t!==`0`&&null}var $a=Qa(`shadows`)??Xa===`full`,eo=$a?`on`:`off (baked)`,to=Qa(`models`)??Za>0,no=Xa===`full`?0:Xa===`lite`?.15:.35;function ro(e,t){Ua(Ba,`1`),window.addEventListener(`pagehide`,()=>Ja||Ua(Ba,null)),document.addEventListener(`visibilitychange`,()=>Ja||Ua(Ba,document.hidden?null:`1`)),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),Ja=!0;let n=`${Ha(za)??Xa} (GPU reset)`;Ua(Ba,`1`),Ua(za,n),t(n)})}function io(e){Ja||Ua(za,`${Xa}, ${e}`)}function ao(){qa()}var oo=[{id:`none`,label:`Standard`},{id:`pixel`,label:`Pixel art`},{id:`anime`,label:`Cozy anime`},{id:`toy`,label:`Miniature toy`}];function so(){let e=new URLSearchParams(window.location.search).get(`style`);return oo.some(t=>t.id===e)?e:`toy`}var co=4,lo=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,uo=`
#include <packing>
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uTexel;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;

/** Inverse view depth: linear in screen space across any flat surface. */
float invDepth(vec2 uv) {
  return 1.0 / -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar);
}

/**
 * How strongly this pixel sits on the near side of a silhouette, from the
 * Laplacian of inverse depth. Flat or gently curved surfaces (the ocean at a
 * grazing angle included) give ~0.
 */
float silhouette(vec2 uv, vec2 step) {
  float c = invDepth(uv);
  float lap = invDepth(uv + vec2(step.x, 0.0)) + invDepth(uv - vec2(step.x, 0.0))
            + invDepth(uv + vec2(0.0, step.y)) + invDepth(uv - vec2(0.0, step.y)) - 4.0 * c;
  return max(-lap, 0.0) / c;
}

vec3 saturate3(vec3 c, float amount) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return max(mix(vec3(l), c, amount), 0.0);
}`,fo=`
${uo}
uniform vec2 uRes;

float bayer4(vec2 p) {
  vec2 q = mod(floor(p), 4.0);
  float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return m[int(q.y * 4.0 + q.x)] / 16.0;
}

void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  c = saturate3(c, 1.2);
  // Dark outline on the near side of every silhouette, one art pixel wide.
  float edge = step(0.008, silhouette(vUv, uTexel));
  c *= 1.0 - edge * 0.5;
  // A limited palette: posterize in display space with a light ordered dither.
  vec3 s = pow(c, vec3(1.0 / 2.2));
  float levels = 8.0;
  s = floor(s * levels + bayer4(vUv * uRes) * 0.5 + 0.25) / levels;
  gl_FragColor = vec4(pow(clamp(s, 0.0, 1.0), vec3(2.2)), 1.0);
  #include <colorspace_fragment>
}`,po=`
${uo}
uniform float uLine;

void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  float l = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4);

  // Cel shading: snap brightness to a few soft-edged bands, keeping each pixel's hue.
  float ls = pow(l, 1.0 / 2.2) * 4.0;
  float band = (floor(ls) + smoothstep(0.3, 0.7, fract(ls))) / 4.0;
  c *= pow(band, 2.2) / l;
  // Shadows lean cool and lavender, lit areas warm, like painted backgrounds.
  float shade = 1.0 - smoothstep(0.2, 0.5, band);
  c = mix(c * vec3(1.05, 1.02, 0.95), c * vec3(0.84, 0.86, 1.12), shade * 0.5);
  c = saturate3(c, 1.18);

  // A soft glow around bright areas.
  vec3 glow = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    vec2 o = vec2(cos(a), sin(a)) * uTexel * 7.0 * uLine;
    glow += max(texture2D(tColor, vUv + o).rgb - 0.55, 0.0);
  }
  c += glow / 8.0 * 0.6;

  // Thin ink lines.
  float edge = smoothstep(0.003, 0.009, silhouette(vUv, uTexel * uLine));
  c = mix(c, vec3(0.13, 0.1, 0.16), edge * 0.8);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,mo=`
${uo}
uniform float uBlur;
uniform float uSoft;
uniform vec2 uAspect;

void main() {
  vec3 sharp = texture2D(tColor, vUv).rgb;
  // Tilt-shift: in focus across the middle band, blurring toward the top and bottom.
  float amount = smoothstep(0.1, 0.48, abs(vUv.y - 0.5));
  float radius = mix(1.5, uBlur, amount) * uSoft;
  vec3 sum = vec3(0.0);
  float golden = 2.39996;
  for (int i = 0; i < 20; i++) {
    float r = sqrt((float(i) + 0.5) / 20.0);
    float a = float(i) * golden;
    sum += texture2D(tColor, vUv + vec2(cos(a), sin(a)) * r * radius * uTexel).rgb;
  }
  vec3 soft = sum / 20.0;
  vec3 c = mix(sharp, soft, amount);
  // Glossy plastic bloom on highlights.
  c += max(soft - 0.6, 0.0) * 0.5;

  // Bright, saturated, slightly contrasty, like painted plastic under studio light.
  c = saturate3(c, 1.35);
  c = pow(c, vec3(1.08)) * 1.1;
  c *= vec3(1.03, 1.0, 0.97);
  float v = length((vUv - 0.5) * uAspect);
  c *= 1.0 - smoothstep(0.45, 1.0, v) * 0.35;
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;function ho(e,t={}){return new Fe({vertexShader:lo,fragmentShader:e,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tDepth:{value:null},uTexel:{value:new z},uNear:{value:.1},uFar:{value:100},...t}})}var go=class{renderer;style=`none`;target=null;quad=new Ea;materials={pixel:ho(fo,{uRes:{value:new z}}),anime:ho(po,{uLine:{value:1}}),toy:ho(mo,{uBlur:{value:10},uSoft:{value:1},uAspect:{value:new z(1,1)}})};size=new z;roughness=Fa.solid.roughness;constructor(e){this.renderer=e}get current(){return this.style}setStyle(e){this.style=e,Fa.solid.roughness=e===`toy`?.42:this.roughness,this.rebuildTarget()}set softness(e){this.materials.toy.uniforms.uSoft.value=e}resize(){this.rebuildTarget()}rebuildTarget(){if(this.target?.depthTexture?.dispose(),this.target?.dispose(),this.target=null,this.style===`none`)return;this.renderer.getDrawingBufferSize(this.size);let e=this.style===`pixel`,t=this.renderer.getPixelRatio(),n=e?Math.max(1,Math.floor(this.size.x/(co*t))):this.size.x,r=e?Math.max(1,Math.floor(this.size.y/(co*t))):this.size.y,i=e?je:m;this.target=new s(n,r,{type:we,minFilter:i,magFilter:i,samples:e||Xa!==`full`?0:ie?2:4,depthTexture:new mt(n,r)});let a=this.materials[this.style];a.uniforms.tColor.value=this.target.texture,a.uniforms.tDepth.value=this.target.depthTexture,a.uniforms.uTexel.value.set(1/n,1/r),this.style===`pixel`&&a.uniforms.uRes.value.set(n,r),this.style===`anime`&&(a.uniforms.uLine.value=Math.max(1,t*.75)),this.style===`toy`&&(a.uniforms.uBlur.value=9*t,a.uniforms.uAspect.value.set(n/r,1))}render(e,t){if(!this.target||this.style===`none`){t.layers.enable(1),this.renderer.render(e,t);return}t.layers.disable(1);let n=this.materials[this.style],r=t;n.uniforms.uNear.value=r.near,n.uniforms.uFar.value=r.far,this.renderer.setRenderTarget(this.target),this.renderer.render(e,t),this.renderer.setRenderTarget(null),this.quad.material=n,this.quad.render(this.renderer);let i=t.layers.mask,a=this.renderer.autoClear,o=e.background;e.background=null,t.layers.set(1),this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(e,t),this.renderer.autoClear=a,e.background=o,t.layers.mask=i}},_o={waterShallow:new A(`#7fe6ef`),waterDeep:new A(`#1b9cc0`),foam:new A(`#ffffff`),fog:new A(`#4dd0e1`),hemiSky:new A(`#ffffff`),hemiGround:new A(`#4dd0e1`),hemiIntensity:1.6,sun:new A(`#fff4e0`),sunIntensity:2.2,spriteTint:new A(`#ffffff`),routeOpacity:.55},vo={waterShallow:new A(`#1f5a78`),waterDeep:new A(`#0b1c3c`),foam:new A(`#a9b8ff`),fog:new A(`#121332`),hemiSky:new A(`#8f9cff`),hemiGround:new A(`#0f1a3a`),hemiIntensity:.55,sun:new A(`#b8c4ff`),sunIntensity:.6,spriteTint:new A(`#7f86c8`),routeOpacity:.35},yo=class{current=bo(_o);night=!1;t=0;constructor(e){this.night=e,this.t=+!!e,this.apply()}update(e){let t=+!!this.night;if(this.t===t)return!1;let n=e/.8;return this.t=t>this.t?Math.min(t,this.t+n):Math.max(t,this.t-n),this.apply(),!0}get blend(){return this.t}apply(){let e=this.current,t=this.t*this.t*(3-2*this.t);for(let n of Object.keys(_o)){let r=_o[n],i=vo[n];r instanceof A&&i instanceof A?e[n].copy(r).lerp(i,t):e[n]=r+(i-r)*t}}};function bo(e){let t={};for(let[n,r]of Object.entries(e))t[n]=r instanceof A?r.clone():r;return t}var xo=oe.degToRad(45),So=new P(-.35,.85,.4).normalize(),Co=38,wo=class{spacer;renderer;fx;scene=new Re;camera=new te(Co,1,.5,200);ocean;theme;hemi;sun;sunDir=So.clone();focus=new P;distance=20;scrollStartZ=0;scrollEndZ=0;pxPerUnit=40;clock=new Pe;updatables=[];raycaster=new ne;ndc=new z;elapsed=0;paused=!1;constructor(e,t,n){this.spacer=t,this.renderer=new va({canvas:e,antialias:Xa===`full`&&!ie,powerPreference:`high-performance`}),this.renderer.outputColorSpace=Et,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,ie?1.5:2)),this.fx=new go(this.renderer),this.theme=new yo(n);let r=this.theme.current;this.scene.background=r.fog,this.scene.fog=new M(r.fog,30,70),this.hemi=new c(r.hemiSky,r.hemiGround,r.hemiIntensity),this.sun=new Rt(r.sun,r.sunIntensity),this.sun.position.copy(this.sunDir).multiplyScalar(30),this.scene.add(this.hemi,this.sun,this.sun.target),this.renderer.shadowMap.enabled=$a,this.renderer.shadowMap.type=1,this.sun.castShadow=$a,this.sun.shadow.mapSize.setScalar(ie?1024:2048),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.02,this.ocean=new Ca(ie?96:160),this.ocean.setColors(r.waterShallow,r.waterDeep,r.foam,r.sun),this.ocean.setSunDirection(this.sunDir),this.scene.add(this.ocean.mesh)}applyTheme(){let e=this.theme.current;this.scene.fog.color.copy(e.fog),this.hemi.color.copy(e.hemiSky),this.hemi.groundColor.copy(e.hemiGround),this.hemi.intensity=e.hemiIntensity,this.sun.color.copy(e.sun),this.sun.intensity=e.sunIntensity}get time(){return this.elapsed}onUpdate(e){this.updatables.push(e)}add(...e){this.scene.add(...e)}configureView(e,t,n,r=8){let i=window.innerWidth,a=window.innerHeight;this.renderer.setSize(i,a,!1),this.fx.resize(),this.camera.aspect=i/a,this.camera.updateProjectionMatrix();let o=Math.atan(Math.tan(oe.degToRad(Co/2))*this.camera.aspect);this.distance=oe.clamp(e*1.04/Math.tan(o),r,46),this.scrollStartZ=this.solveFocusFor(t,st()?.62:.74),this.scrollEndZ=Math.max(this.scrollStartZ,this.solveFocusFor(n,-.15)),this.placeCamera(this.scrollStartZ);let s=this.tmp.set(0,0,this.scrollStartZ).project(this.camera).y,c=this.tmp.set(0,0,this.scrollStartZ+1).project(this.camera).y;this.pxPerUnit=Math.abs(s-c)*.5*a;let l=(this.scrollEndZ-this.scrollStartZ)*this.pxPerUnit;this.spacer.style.height=`${Math.ceil(l+a)}px`;let u=this.visibleBounds(),d=this.sun.shadow.camera,f=(u.maxZ-u.minZ)/2;this.shadowCenterZ=(u.minZ+u.maxZ)/2-this.focus.z,d.left=-(u.halfX+1.5),d.right=u.halfX+1.5,d.top=f+1.5,d.bottom=-(f+1.5),d.near=1,d.far=80,d.updateProjectionMatrix(),this.syncScroll()}shadowCenterZ=0;scrollYFor(e){return(oe.clamp(e,this.scrollStartZ,this.scrollEndZ)-this.scrollStartZ)*this.pxPerUnit}syncScroll(){let e=this.scrollStartZ+window.scrollY/this.pxPerUnit;this.placeCamera(oe.clamp(e,this.scrollStartZ,this.scrollEndZ))}visibleBounds(){let e=Math.atan(Math.tan(oe.degToRad(Co/2))*this.camera.aspect),t=Math.tan(e)*this.distance,n=this.distance*Math.tan(oe.degToRad(Co/2))/Math.sin(xo);return{halfX:t,minZ:this.focus.z-n*1.3,maxZ:this.focus.z+n*.9}}edgeA=new P;edgeB=new P;waterHalfXAt(e){this.camera.updateMatrixWorld();let t=this.ndcOnWater(1,-1,this.edgeA),n=this.ndcOnWater(1,.98,this.edgeB);if(!t||!n||Math.abs(n.z-t.z)<1e-6)return this.visibleBounds().halfX;let r=(e-t.z)/(n.z-t.z);return Math.max(t.x+(n.x-t.x)*r,0)}ndcOnWater(e,t,n){this.ndc.set(e,t),this.raycaster.setFromCamera(this.ndc,this.camera);let r=this.raycaster.ray;if(r.direction.y>=0)return null;let i=-r.origin.y/r.direction.y;return n.copy(r.origin).addScaledVector(r.direction,i)}raycast(e,t,n){return this.ndc.set(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.intersectObjects(n,!0)[0]??null}pickWater(e,t,n){this.ndc.set(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera);let r=this.raycaster.ray;if(r.direction.y>=0)return null;let i=-r.origin.y/r.direction.y;return n.copy(r.origin).addScaledVector(r.direction,i)}start(){this.renderer.setAnimationLoop(()=>this.frame())}frame(){let e=Math.min(this.clock.getDelta(),1/20);if(!this.paused){this.elapsed+=e,this.theme.update(e)&&this.applyTheme(),this.syncScroll(),this.ocean.follow(this.focus.z,this.elapsed);for(let t of this.updatables)t(e,this.elapsed);this.fx.render(this.scene,this.camera)}}placeCamera(e){this.focus.set(0,0,e),this.camera.position.set(0,Math.sin(xo)*this.distance,e+Math.cos(xo)*this.distance),this.camera.lookAt(this.focus),this.camera.updateMatrixWorld(),this.sun.target.position.copy(this.focus),this.sun.target.position.z+=this.shadowCenterZ,this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir,30)}tmp=new P;solveFocusFor(e,t){let n=Math.atan(-t*Math.tan(oe.degToRad(Co/2))),r=Math.sin(xo)*this.distance;return e-(Math.cos(xo)*this.distance-r/Math.tan(xo+n))}},To={cities:[{name:`Vitalia`,subtitle:`Roatan, Honduras`,dates:`Jan 3rd - Feb 10th`,duration:`39 days`,islandImg:`./images/roatan.png`,size:180,year:2024},{name:`Tokyo`,dates:`Feb 12th - Mar 2nd`,duration:`20 days`,islandImg:`./images/tokyo.png`,islandGif:`./images/tokyo.gif`,size:180,year:2024},{name:`Orange County`,dates:`Mar 3rd - Mar 10th`,duration:`8 days`,islandImg:`./images/orange_county.png`,size:140,year:2024},{name:`New York`,dates:`Mar 10th - Mar 16th`,duration:`7 days`,islandImg:`./images/NY.png`,size:200,year:2024},{name:`Lisbon`,subtitle:`Carvoeiro, Sintra`,dates:`Mar 17th - May 25th`,duration:`70 days`,islandImg:`./images/lisbon.png`,islandGif:`./images/lisbon.gif`,size:150,year:2024},{name:`London`,dates:`May 26th - Jul 6th`,duration:`42 days`,islandImg:`./images/london.png`,size:180,year:2024},{name:`Brussels`,dates:`Jul 6th - Jul 13th`,duration:`8 days`,islandImg:`./images/brussels.png`,size:160,year:2024},{name:`Amsterdam`,dates:`Jul 13th - Jul 20th`,duration:`8 days`,islandImg:`./images/amsterdam.png`,size:160,year:2024},{name:`New York`,dates:`Jul 20th - Aug 6th`,duration:`18 days`,islandImg:`./images/NY.png`,size:200,year:2024},{name:`Las Vegas`,dates:`Aug 6th - Aug 11th`,duration:`6 days`,islandImg:`./images/vegas.png`,size:180,year:2024},{name:`Boulder`,dates:`Aug 11th - Sep 2nd`,duration:`23 days`,islandImg:`./images/boulder.png`,size:180,year:2024},{name:`New York`,dates:`Sep 2nd - Sep 8th`,duration:`7 days`,islandImg:`./images/NY.png`,size:200,year:2024},{name:`Montreal`,dates:`Sep 8th - Sep 22nd`,duration:`15 days`,islandImg:`./images/montreal.png`,size:160,year:2024},{name:`Miami`,dates:`Sep 22nd - Sep 28th`,duration:`7 days`,islandImg:`./images/miami.png`,year:2024},{name:`Iceland`,dates:`Sep 28th - Oct 6th`,duration:`9 days`,islandImg:`./images/iceland.png`,size:180,year:2024},{name:`Lisbon`,dates:`Oct 6th - Oct 19th`,duration:`14 days`,islandImg:`./images/lisbon.png`,islandGif:`./images/lisbon.gif`,size:150,year:2024},{name:`New York`,dates:`Oct 19th - Oct 26th`,duration:`8 days`,islandImg:`./images/NY.png`,size:200,year:2024},{name:`Seoul`,dates:`Oct 26th - Nov 2nd`,duration:`8 days`,islandImg:`./images/seoul.png`,size:160,year:2024},{name:`Chiang Mai`,dates:`Nov 2nd - Nov 10th`,duration:`9 days`,islandImg:`./images/chiang_mai.png`,size:160,year:2024},{name:`Bangkok`,dates:`Nov 10th - Nov 17th`,duration:`8 days`,islandImg:`./images/bangkok.png`,size:160,year:2024},{name:`Hong Kong`,dates:`Nov 17th - Nov 24th`,duration:`8 days`,islandImg:`./images/hong_kong.png`,size:180,year:2024},{name:`Tokyo`,subtitle:`Minakami, Nikko`,dates:`Nov 24th - Dec 14th`,duration:`21 days`,islandImg:`./images/tokyo.png`,islandGif:`./images/tokyo.gif`,size:180,year:2024},{name:`Orange County`,subtitle:`Yorba Linda`,dates:`Dec 14th - Dec 24th`,duration:`11 days`,islandImg:`./images/orange_county.png`,size:140,year:2024},{name:`Boulder`,dates:`Dec 24th - Dec 28th`,duration:`5 days`,islandImg:`./images/denver.png`,size:180,year:2024},{name:`Miami`,subtitle:`Key Largo, New Orleans`,dates:`Jan 1st - Apr 6th`,duration:`96 days`,islandImg:`./images/miami.png`,blog:`./posts/miami.md`,blogTitle:`Tied down`,year:2025},{name:`New York`,dates:`Apr 6 - Apr 25th`,duration:`21 days`,islandImg:`./images/NY.png`,size:200,year:2025},{name:`Madrid`,dates:`Apr 26 - May 2nd`,duration:`7 days`,islandImg:`./images/madrid.png`,size:150,year:2025},{name:`Granada`,dates:`May 2nd - May 11th`,duration:`10 days`,islandImg:`./images/granada.png`,size:180,year:2025},{name:`Hyeres`,subtitle:`Marseille, Toulon, St Tropez`,dates:`May 12th - Jun 7th`,duration:`26 days`,islandImg:`./images/hyeres.png`,islandGif:`./images/hyeres.gif`,blog:`./posts/hyeres.md`,blogTitle:`Bread is the answer`,size:160,year:2025},{name:`Antibes`,subtitle:`Nice, Monaco`,dates:`Jun 7th - Jun 28th`,duration:`22 days`,islandImg:`./images/antibes.png`,blog:`./posts/antibes.md`,blogTitle:`When you can't beat em`,size:160,year:2025},{name:`Cannes`,dates:`Jun 28th - Jul 6th`,duration:`8 days`,islandImg:`./images/cannes.png`,islandGif:`./images/cannes.gif`,size:160,year:2025},{name:`Scotland`,subtitle:`Aviemore, Isle of Skye, Glencoe`,dates:`Jul 6th - Aug 17th`,duration:`43 days`,islandImg:`./images/scotland.png`,size:150,year:2025},{name:`Dakhla`,subtitle:`Casablanca, Morocco`,dates:`Aug 17th - Sep 13th`,duration:`26 days`,islandImg:`./images/dakhla.png`,blog:`./posts/dakhla.md`,blogTitle:`The French have watches`,size:160,year:2025},{name:`Lisbon`,dates:`Sep 13th - Sep 21st`,duration:`9 days`,islandImg:`./images/lisbon.png`,islandGif:`./images/lisbon.gif`,size:150,year:2025},{name:`New York`,dates:`Sep 21st - Oct 11th`,duration:`20 days`,islandImg:`./images/NY.png`,size:200,year:2025},{name:`Santiago`,dates:`Oct 11th - Oct 18th`,duration:`8 days`,islandImg:`./images/santiago.png`,size:160,year:2025},{name:`Patagonia`,dates:`Oct 18th - Nov 15th`,duration:`28 days`,islandImg:`./images/patagonia.png`,islandGif:`./images/patagonia.gif`,size:180,year:2025},{name:`Buenos Aires`,subtitle:`Colonia del Sacramento, Iguazu Falls`,dates:`Nov 15th - Nov 29th`,duration:`14 days`,islandImg:`./images/buenos_aires.png`,size:160,year:2025},{name:`Joshua Tree`,dates:`Nov 29th - Dec 8th`,duration:`10 days`,islandImg:`./images/joshua_tree.png`,size:140,year:2025},{name:`New York`,dates:`Dec 8th - Dec 12th`,duration:`5 days`,islandImg:`./images/NY.png`,size:200,year:2025},{name:`Orange County`,dates:`Dec 12th - Dec 27th`,duration:`15 days`,islandImg:`./images/orange_county.png`,size:140,year:2025},{name:`La Ventana`,subtitle:`La Paz, Puerto San Carlos`,dates:`Dec 27th - Jan 5th`,duration:`10 days`,islandImg:`./images/la_ventana.png`,size:140,year:2025},{name:`New York`,dates:`Jan 5th - Jan 13th`,duration:`9 days`,islandImg:`./images/NY.png`,size:200,year:2026},{name:`Miami`,dates:`Jan 13th - Feb 13th`,duration:`32 days`,islandImg:`./images/miami.png`,year:2026},{name:`Denver`,subtitle:`Boulder, Tabernash`,dates:`Feb 15th - Mar 30th`,duration:`45 days`,islandImg:`./images/denver.png`,size:180,year:2026},{name:`New York`,dates:`Mar 30th - May 16th`,duration:`48 days`,islandImg:`./images/NY.png`,blog:`./posts/new_york.md`,blogTitle:`The City`,size:200,year:2026},{name:`Montana`,dates:`May 16th - Jun 21st`,duration:`37 days`,islandImg:`./images/montana.png`,islandGif:`./images/montana.gif`,blog:`./posts/montana.md`,blogTitle:`Minerals`,size:200,year:2026},{name:`New York`,dates:`Jun 21st - Jun 30th`,duration:`10 days`,islandImg:`./images/NY.png`,size:200,year:2026},{name:`Boulder`,dates:`Jun 30th - Aug 16th`,duration:`48 days`,islandImg:`./images/boulder.png`,blog:`./posts/boulder.md`,blogTitle:`Bierstadt`,size:180,year:2026},{name:`Munich`,dates:`Aug 17th - Aug 22nd`,duration:`6 days`,islandImg:`./images/munich.png`,size:160,year:2026},{name:`Innsbruck`,subtitle:`Rotholz, Oktoberfest`,dates:`Aug 24th - Sep 26th`,duration:`34 days`,islandImg:`./images/innsbruck.png`,blog:`./posts/austria.md`,blogTitle:`Austria`,size:180,year:2026},{name:`Salzkammergut`,subtitle:`Bad Goisern, Gosau`,dates:`Sep 27th - Oct 4th`,duration:`8 days`,islandImg:`./images/salzkammergut.png`,size:160,year:2026},{name:`New York`,dates:`Oct 4th - Oct 17th`,duration:`14 days`,islandImg:`./images/NY.png`,size:200,year:2026},{name:`Zermatt`,subtitle:`Switzerland`,dates:`Oct 17th - Oct 31st`,duration:`15 days`,islandImg:`./images/switzerland.png`,blog:`./posts/zermatt.md`,blogTitle:`Zermatt`,size:180,year:2026},{name:`Mumbai`,subtitle:`Devcon 8`,dates:`Nov 1st - Nov 7th`,duration:`7 days`,islandImg:`./images/mumbai.png`,size:160,year:2026},{name:`Nepal`,subtitle:`Manaslu Circuit`,dates:`Nov 7th - Nov 22nd`,duration:`16 days`,islandImg:`./images/nepal.png`,blog:`./posts/kathmandu.md`,blogTitle:`Nepal`,size:180,year:2026},{name:`Tokyo`,dates:`Nov 23rd - Dec 1st`,duration:`9 days`,islandImg:`./images/tokyo.png`,islandGif:`./images/tokyo.gif`,size:180,year:2026},{name:`New York`,dates:`Dec 1st - Dec 5th`,duration:`5 days`,islandImg:`./images/NY.png`,size:200,year:2026},{name:`Orange County`,dates:`Dec 5th - Dec 29th`,duration:`25 days`,islandImg:`./images/orange_county.png`,size:140,year:2026},{name:`Oahu`,dates:`Dec 29th - Feb 28th`,duration:`62 days`,islandImg:`./images/oahu.png`,size:200,year:2026}],quotes:[`The things you own end up owning you.`,`Travel is not a reward for working, it's education for living.`,`If a problem can be solved by money or time, it's not a problem.`,`It's a dangerous business, Frodo, going out your door. You step onto the road, and if you don't keep your feet, there's no knowing where you might be swept off to.`,`Go back? No good at all! Go sideways? Impossible! Go forward? Only thing to do! On we go!`,`A ship in harbor is safe, but that is not what ships are built for.`,`Every day is a journey, and the journey itself is home.`,`You certainly usually find something, if you look, but it is not always quite the something you were after.`]},Eo=[{name:`Austria`,key:`austria`,members:[`Innsbruck`,`Salzkammergut`],subtitle:`Innsbruck + Bad Goisern`}];function Do(e){let t=[];for(let n of e){let r=Eo.find(e=>e.members.includes(n.name));if(!r){t.push(n);continue}if(n.name!==r.members[0])continue;let i=r.members.map(t=>e.find(e=>e.name===t)).filter(e=>!!e),a=i[0],o=i[i.length-1],s=i.reduce((e,t)=>e+(parseInt(t.duration,10)||0),0);t.push({...a,name:r.name,key:r.key,subtitle:r.subtitle,dates:`${a.dates.split(` - `)[0]} - ${o.dates.split(` - `).pop()}`,duration:`${s} days`,size:Math.max(...i.map(e=>e.size??0))||a.size,blog:i.find(e=>e.blog)?.blog,blogTitle:i.find(e=>e.blog)?.blogTitle,stops:r.subtitle?void 0:i.map(e=>({name:e.name,subtitle:e.subtitle,dates:e.dates,duration:e.duration}))})}return t}var Oo=Do(To.cities),ko=To.quotes;function Ao(e){return e.key?e.key:(e.islandImg.split(`/`).pop()??e.islandImg).replace(/\.[a-z0-9]+$/i,``)}function jo(){return Oo.filter(e=>e.blog)}var Mo={Jan:0,January:0,Feb:1,February:1,Mar:2,March:2,Apr:3,April:3,May:4,Jun:5,June:5,Jul:6,July:6,Aug:7,August:7,Sep:8,Sept:8,September:8,Oct:9,October:9,Nov:10,November:10,Dec:11,December:11};function No(e,t){let[n,r]=e.replace(/(\d+)(st|nd|rd|th)/,`$1`).trim().split(` `),i=Mo[n],a=parseInt(r,10);return i!==void 0&&!isNaN(a)?new Date(t,i,a):null}function Po(e,t){if(!e.includes(` - `))return null;let n=t??new Date().getFullYear(),[r,i]=e.split(` - `),a=No(r,n),o=No(i,n);return a&&o&&o<a&&(o=No(i,n+1)),a&&o?{start:a,end:o}:null}function Fo(e){let t=Po(e.dates,e.year);if(!t)return!1;let n=new Date((t.start.getTime()+t.end.getTime())/2).getMonth();return n>=10||n<=2}function Io(e=new Date){return Oo.findIndex(t=>{let n=Po(t.dates,t.year);return!!n&&e>=n.start&&e<=n.end})}var Lo=120,Ro=e=>e>600;function zo(e,t=!1){let n=t&&Ro(e),r=n?1:e>900?4:e>600?2:1,i=r===1?0:r===2?4.6:4.4,a=n?5.3:r===1?6.2:5.8,o=n?3.2:r===1?4.4:2.3,s=n?3.4:5.2,c=[],l=[],u=Oo.map((e,t)=>({city:e,index:t})).reverse(),d=0,f=null,p=0;for(let{city:e,index:t}of u){let n=!1;e.year&&e.year!==f&&(n=f!==null,f!==null&&(d=(p%r===0?d-a:d)+o),l.push({year:e.year,z:d}),d+=s,f=e.year,p=0);let u=Math.floor(p/r),m=p%r;u%2==1&&(m=r-1-m);let h=r===1?0:(m-(r-1)/2)*i,g=(e.size??Lo)/Lo*2.1;c.push({city:e,index:t,x:h,z:d,width:g,radius:g*.47,crossesYear:n}),p++,p%r===0&&(d+=a)}let m=c[c.length-1];return{islands:c,years:l,titleZ:n?-1:-2.6,endZ:m?m.z:0,halfWidth:r===1?1.9:(r-1)/2*i+2.5,columns:r,minDistance:n?6.5:8,below:n?-.12:r===1?.5:0,zoomed:n}}var Bo=new xt,Vo=new Se,Ho=new Map;function Uo(e){return Wo(pe(e))}function Wo(e){let t=Ho.get(e);return t||(t=Bo.loadAsync(e).then(e=>(e.colorSpace=Et,e.anisotropy=4,e)),Ho.set(e,t)),t}async function Go(){try{let e=await fetch(`${l}manifest.json`,{cache:`no-cache`});return e.ok?await e.json():{}}catch{return{}}}var Ko=new Map;function qo(e){let t=Ko.get(e);return t||(t=Vo.loadAsync(l+e),Ko.set(e,t)),t}function V(e,t,n,r=1,i=[0,0,0]){let a=typeof r==`number`?new P(r,r,r):new P(...r),o=new Ie().setFromEuler(new Ye(i[0],i[1],i[2],`YXZ`));return new ge().compose(new P(e,t,n),o,a)}var H=(e,t,n)=>new P(e,t,n);function U(e,t,n=1){let r=t.clone().sub(e),i=r.length(),a=new Ie().setFromUnitVectors(new P(0,1,0),r.normalize()),o=e.clone().add(t).multiplyScalar(.5);return new ge().compose(o,a,new P(n,i,n))}var W={plain:0,ground:1,earth:2,rock:3},Jo=new Set([`position`,`normal`,`aWater`]);function Yo(e,t,n=!1){let r=e.clone();r.clearGroups();for(let e of Object.keys(r.attributes))n&&e===`color`||(!Jo.has(e)||e===`aWater`&&t!==`water`)&&r.deleteAttribute(e);if(r.attributes.normal||r.computeVertexNormals(),!r.index){let e=r.attributes.position.count,t=new Uint32Array(e);for(let n=0;n<e;n++)t[n]=n;r.setIndex(new ke(t,1))}if(t===`water`&&!r.attributes.aWater){let e=r.attributes.position.count,t=new Float32Array(e*3);for(let n=0;n<e;n++)t[n*3+2]=.7;r.setAttribute(`aWater`,new ke(t,3))}return r}function Xo(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t=t>>>0||1,()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}var G=class e{rand;shore=null;ground=`#6cbf3c`;topY=.36;roads=[];detail=!0;stack=[new ge];buckets={solid:[],glass:[],water:[]};parts=[];tmp=new ge;color=new A;tex=W.plain;footprints=[];peaks=[];capture=null;constructor(e=`island`){this.rand=Xo(e)}range(e,t){return e+this.rand()*(t-e)}group(e,t){this.stack.push(this.top.clone().multiply(e));try{t()}finally{this.stack.pop()}}get top(){return this.stack[this.stack.length-1]}textured(e,t){let n=this.tex;this.tex=e;try{t()}finally{this.tex=n}}geometries(e){return this.buckets[e]}footprint(e,t){if(this.capture)return t();this.capture={kind:e,geos:[],parts:[]};try{return t()}finally{let e=this.capture;this.capture=null,this.commitFootprint(e)}}add(e,t,n,r=`solid`){let i=Yo(e,r);i.applyMatrix4(n?this.tmp.multiplyMatrices(this.top,n):this.top),this.color.set(t);let a=i.attributes.position.count,o=new Float32Array(a*3);for(let e=0;e<a;e++)o[e*3]=this.color.r,o[e*3+1]=this.color.g,o[e*3+2]=this.color.b;i.setAttribute(`color`,new ke(o,3)),i.setAttribute(`aTex`,new ke(new Float32Array(a).fill(this.tex),1)),this.buckets[r].push(i),this.capture?.geos.push(i)}bake(e,t,n=`solid`){let r=Yo(e,n,!0);r.applyMatrix4(t?this.tmp.multiplyMatrices(this.top,t):this.top),r.setAttribute(`aTex`,new ke(new Float32Array(r.attributes.position.count).fill(this.tex),1)),this.buckets[n].push(r),this.capture?.geos.push(r)}part(e,t,n){let r={factory:e,matrix:t?this.top.clone().multiply(t):this.top.clone(),halfX:n?.halfX??0,halfZ:n?.halfZ??0};this.parts.push(r),this.capture?.parts.push(r)}removeFootprint(e){let t=new Set(e.geos);for(let e of[`solid`,`glass`,`water`]){let n=this.buckets[e];for(let e=n.length-1;e>=0;e--)t.has(n[e])&&n.splice(e,1)[0].dispose()}for(let t of e.parts){let e=this.parts.indexOf(t);e>=0&&this.parts.splice(e,1)}let n=this.footprints.indexOf(e);n>=0&&this.footprints.splice(n,1)}template(){let e=[];for(let t of[`solid`,`glass`,`water`]){let n=this.buckets[t];if(!n.length)continue;let r=Ht(n);for(let e of n)e.dispose();r&&e.push({bucket:t,geometry:r})}return{meshes:e,parts:this.parts,shore:this.shore}}static model(t,n=`model`){let r=new e(n);t(r);let i=new Kt;for(let{bucket:e,geometry:t}of r.template().meshes)i.add(new v(t,Fa[e]));return i}commitFootprint(e){let t=1/0,n=-1/0,r=1/0,i=-1/0,a=(e,a,o,s)=>{e<t&&(t=e),a>n&&(n=a),o<r&&(r=o),s>i&&(i=s)};for(let t of e.geos){let e=t.attributes.position;for(let t=0;t<e.count;t++)a(e.getX(t),e.getX(t),e.getZ(t),e.getZ(t))}for(let t of e.parts){let e=t.matrix.elements;for(let n of[-1,1])for(let r of[-1,1]){let i=e[12]+e[0]*t.halfX*n+e[8]*t.halfZ*r,o=e[14]+e[2]*t.halfX*n+e[10]*t.halfZ*r;a(i,i,o,o)}}let o=Math.max(n-t,i-r);!Number.isFinite(o)||o<.012||o>1.4||this.footprints.push({kind:e.kind,minX:t,maxX:n,minZ:r,maxZ:i,geos:e.geos,parts:e.parts})}};function Zo(e){e.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!t.material.transparent&&t.material!==Fa.water,t.receiveShadow=!0)})}function Qo(e){let t=new Kt;for(let{bucket:n,geometry:r}of e.meshes)t.add(new v(r,Fa[n]));let n=[];for(let{factory:r,matrix:i}of e.parts){let e=r(),a=new Kt;a.applyMatrix4(i),a.add(e.object),t.add(a),e.update&&n.push(e.update)}return Zo(t),{object:t,update(e,t){for(let r of n)r(e,t)},shore:e.shore}}var K={grass:`#8fd14f`,grassDark:`#6cbf3c`,foliage:`#5cb83a`,foliageDark:`#3f9a34`,pine:`#2f8f46`,palmLeaf:`#3fae3f`,trunk:`#9a5a2c`,trunkDark:`#7a4320`,dirt:`#e0913f`,dirtDark:`#c46a2a`,sand:`#f2c65a`,sandLight:`#f8dc8c`,sandDark:`#e0a940`,cobble:`#e9c88e`,cobbleDark:`#d9b072`,snow:`#f4f8fb`,ice:`#c6ecf7`,rock:`#b3aca2`,rockDark:`#8f877d`,redRock:`#d9783a`,redRockDark:`#b5552a`,mountain:`#c97b4a`,mountainGrey:`#a7a3a6`,water:`#3cc3d9`,waterDeep:`#2a8fc4`,pool:`#55dbe6`,lake:`#3aa9db`,river:`#4fb3e8`,foam:`#f2fbff`,white:`#f7f3ea`,cream:`#f4e7c6`,stucco:`#f2c87a`,ochre:`#f0b44c`,ochreDark:`#c98a2e`,terracotta:`#e8642c`,roofRed:`#d9472b`,roofOrange:`#ee7a32`,teal:`#3cc9b7`,tealDark:`#2aa596`,blueRoof:`#3b7fd9`,wood:`#b07440`,woodDark:`#80502a`,log:`#b8743c`,metal:`#5c6168`,black:`#2a2a2e`,windowBlue:`#2f5f8a`,windowTeal:`#2f8f9a`,glassBlue:`#3f86c9`,red:`#d62828`,pink:`#ff4fa3`,yellow:`#ffd23f`},$o=new Zt({color:`#f4f1ea`,roughness:1,transparent:!0,opacity:.9}),es=new Zt({color:`#ffffff`,roughness:1,transparent:!0,opacity:.75}),ts=new Zt({color:`#ffb13b`,emissive:`#ff7a1a`,emissiveIntensity:1.4});function ns(e,t=!0){let n=document.createElement(`canvas`);n.width=96,n.height=64;let r=n.getContext(`2d`);e.forEach((i,a)=>{r.fillStyle=i,t?r.fillRect(n.width/e.length*a,0,n.width/e.length+1,n.height):r.fillRect(0,n.height/e.length*a,n.width,n.height/e.length+1)});let i=new y(n);return i.colorSpace=Et,i}function rs(e,t,n,r,i={}){let a=i.poleHeight??.35,o=i.width??.16,s=i.height??.11;e.add(F(1,1,6),i.pole??K.wood,V(t,n+a/2,r,[.008,a,.008])),e.add(zt(`low`),i.pole??K.ochre,V(t,n+a+.008,r,.014));let c=new Zt({map:i.texture??ns(i.stripes??[`#e2552d`],!i.horizontal),side:2,roughness:.9});e.part(()=>{let e=new O(o,s,10,4).translate(o/2,-s/2,0),t=new v(e,c),n=e.attributes.position,r=Float32Array.from(n.array),i=Math.random()*6;return{object:t,update(t){for(let e=0;e<n.count;e++){let a=r[e*3]/o;n.setZ(e,Math.sin(a*5-t*4+i)*.018*a),n.setY(e,r[e*3+1]-a*a*.01)}n.needsUpdate=!0,e.computeVertexNormals()}}},V(t+.006,n+a,r))}function is(e,t,n={}){let r=n.count??6,i=n.height??.35,a=n.size??.035,o=n.period??3.5,s=n.spread??.06;e.part(()=>{let e=new Kt,t=Array.from({length:r},()=>e.add(new v(zt(`low`),n.steam?es:$o)).children.at(-1)),c=Math.random()*10;return{object:e,update(e){t.forEach((t,n)=>{let l=(e/o+n/r+c)%1;t.position.set(Math.sin(l*4+n)*s*l+l*s,l*i,Math.cos(l*3+n)*s*.5*l),t.scale.setScalar(a*(.6+l*1.6)*(1-l**4))})}}},V(t.x,t.y,t.z))}function as(e,t,n,r,i=.9){e.add(F(.55,1,12),K.cobbleDark,V(t,n+.02,r,[.16,.04,.14])),e.add(F(.6,1,10),K.cobble,V(t,n+.06,r,[.08,.06,.07])),e.part(()=>{let e=new Kt,t=new v(F(.6,1,10),es);e.add(t);let n=[];for(let t=0;t<14;t++){let t=new v(zt(),$o);e.add(t),n.push(t)}let r=Math.random()*10;return{object:e,update(a){let o=(a+r)%10/10,s=Math.max(0,Math.min(1,o*8)*Math.min(1,(.55-o)*6));if(e.visible=s>.002,!e.visible)return;let c=s*i;t.scale.set(.03+s*.02,c*.85,.03+s*.02),t.position.y=c*.85/2,n.forEach((e,t)=>{let r=(a*(.35+s*.5)+t/n.length)%1,i=.03+r*(.04+s*.07);e.position.set(Math.sin(t*2.3+a)*.03*r,c*(.55+r*.5),Math.cos(t*1.7)*.03*r),e.scale.setScalar(i*(1-r**3)*Math.min(1,s*3))})}}},V(t,n+.08,r))}var os=new Zt({color:`#d9f6ff`,roughness:.3,transparent:!0,opacity:.85});function ss(e,t,n,r,i=.12,a=K.cream){e.add(F(1,1,18),a,V(t,n+.02,r,[i,.04,i])),e.add(F(1,1,18),K.pool,V(t,n+.041,r,[i*.84,.002,i*.84]),`water`),e.add(F(.7,1,10),a,V(t,n+.07,r,[i*.18,.06,i*.18])),e.add(F(1,.4,12),a,V(t,n+.11,r,[i*.42,.02,i*.42])),e.part(()=>{let e=new Kt,t=Array.from({length:16},()=>e.add(new v(zt(`low`),os)).children.at(-1));return{object:e,update(e){t.forEach((t,n)=>{let r=(e*.9+n/16)%1,a=n*2.39996,o=r*i*.62;t.position.set(Math.cos(a)*o,4*r*(1-r)*i*.9,Math.sin(a)*o),t.scale.setScalar(i*.07*(1-r*.4))})}}},V(t,n+.12,r))}function cs(e,t,n,r,i=.15){e.part(()=>{let e=new Kt,t=Array.from({length:6},(t,n)=>{let r=new v(zt(`low`),es);return r.position.x=(n/5-.5)*i,e.add(r),r});return{object:e,update(e){t.forEach((t,n)=>{let r=.022+Math.sin(e*5+n*1.9)*.008;t.scale.set(r*1.3,r*.8,r),t.position.y=Math.abs(Math.sin(e*3+n))*.01})}}},V(t,n,r))}function ls(e,t,n,r){e.part(()=>{let e=new Kt,t=Array.from({length:4},(t,n)=>{let r=new v(R(6),ts);return r.position.set(Math.cos(n*1.6)*.012,0,Math.sin(n*1.6)*.012),e.add(r),r});return{object:e,update(e){t.forEach((t,n)=>{let r=.8+Math.sin(e*13+n*2.1)*.2+Math.sin(e*7.3+n)*.1;t.scale.set(.02,.07*r,.02)})}}},V(t,n,r))}function us(e,t,n,r={}){let i=new Tt(n),a=i.getLength(),o=r.speed??.12,s=r.dwell??1.5,c=!r.pingPong&&n[0].distanceTo(n[n.length-1])>.08;e.part(()=>{let e=t.clone(),n=new P,l=Math.random()*10;return{object:e,update(t,u){let d,f=!0;if(r.pingPong){let e=a/o,n=e+s,r=(t+l)%(n*2);r<n?d=Math.min(1,r/e):(d=1-Math.min(1,(r-n)/e),f=!1)}else d=(t+l)*o/a%1;if(c){let t=Math.min(1,Math.min(d,1-d)*a/.05);e.visible=t>.02,e.scale.setScalar(Math.max(t,.02))}i.getPointAt(d,e.position),i.getTangentAt(d,n),f||n.negate();let p=-Math.atan2(n.z,n.x),m=Math.atan2(n.y,Math.hypot(n.x,n.z)),h=1-Math.exp(-(u??1/30)*5);e.rotation.order=`YZX`,e.rotation.y=p,e.rotation.z+=(m-e.rotation.z)*h,e.rotation.x=0}}})}function ds(e,t,n,r={}){let i=new Tt(n,!!r.closed,`centripetal`);i.arcLengthDivisions=600;let a=i.getLength(),o=r.speed??.08,s=r.dwell??2,c=e=>r.closed?(e/a%1+1)%1:Math.min(1,Math.max(0,e/a)),l=[],u=0;for(let e of t)l.push(u+e.length/2),u+=e.length;e.part(()=>{let e=new Kt,n=t.map(t=>e.add(t.model.clone()).children.at(-1)),d=r.funnel,f=3.2,p=d?Array.from({length:14},()=>e.add(new v(zt(`low`),$o)).children.at(-1)):[],m=Math.random()*60,h=new P,g=new P,_=e=>{if(r.pingPong){let t=(a-u)/o,n=e%((t+s)*2);return u+o*(n<t+s?Math.min(t,n):Math.max(0,t-(n-t-s)))}return r.closed?e*o:e*o%(a+u)};return{object:e,update(e){let o=e+m,s=_(o);n.forEach((e,n)=>{let o=s-l[n],u=t[n].length*.32,d=r.closed||r.pingPong?1:Math.min(1,Math.min(o,a-o)/.05);i.getPointAt(c(o+u),h),i.getPointAt(c(o-u),g),e.visible=d>.02&&!(r.hidden?.(h)&&r.hidden(g)),e.visible&&(e.scale.copy(t[n].model.scale).multiplyScalar(d),e.position.copy(h).add(g).multiplyScalar(.5),h.sub(g),e.rotation.set(0,-Math.atan2(h.z,h.x),Math.atan2(h.y,Math.hypot(h.x,h.z)),`YZX`))}),p.forEach((e,t)=>{let n=(o+t*f/14)%f,a=n/f;i.getPointAt(c(_(o-n)-l[0]+d.x),h),e.visible=!r.hidden?.(h);let s=Math.floor((o+t*f/14)/f)*14+t,u=Math.sin(s*12.9),p=Math.sin(s*7.3);e.position.set(h.x+a*(.04+u*.03),h.y+d.y+(d.rise??.14)*a**.65*(1+p*.25),h.z+a*u*.025),e.scale.setScalar((d.size??.021)*(.4+a*1.3)*(1+p*.3)*(1-a**3))})}}})}var fs=.012;function ps(e,t,n,r,i,a={}){let o=new P;e.part(()=>{let e=t.clone(),n=Math.random()*6;return e.rotation.y=a.ry??0,{object:e,update(t){e.position.y=Math.sin(t*1.3+n)*(a.amp??.01),e.rotation.z=Math.sin(t*1.1+n)*(a.roll??.05),e.rotation.x=Math.sin(t*.9+n*2)*(a.roll??.05)*.6,a.spin&&(e.rotation.y=(a.ry??0)+t*a.spin);let r=e.parent;if(a.sea&&r){r.getWorldPosition(o);let{x:n,z:i}=o,a=w(n,i,t),s=.25;e.position.y+=r.worldToLocal(o.set(n,a,i)).y+fs,e.rotation.z+=Math.atan((w(n+s,i,t)-a)/s),e.rotation.x-=Math.atan((w(n,i+s,t)-a)/s)}}}},V(n,r,i,a.s??1))}function ms(e,t,n,r,i,a,o,s={}){let c=s.ry??0,l=s.s??1,u=s.dip??.6;e.group(V(i,a,o,l,[0,c,0]),()=>t(e));let d=G.model(n);e.part(()=>{let e=d.clone(),t=Math.random()*20;return{object:e,update(n){let r=(n+t)%7/7,i=Math.max(0,Math.min(1,(r-.55)*8)*Math.min(1,(.95-r)*8));e.rotation.z=-i*u}}},V(i,a,o,l,[0,c,0]).multiply(V(r.x,r.y,r.z)))}function hs(e,t,n,r=.35){let i=G.model(e=>{e.add(F(1,1,8),K.white,V(0,.004,0,[.06,.008,.02],[0,0,0])),e.add(F(.8,1,6),K.black,V(0,.04,0,[.012,.06,.012],[0,0,.25])),e.add(zt(`low`),`#f1c29a`,V(-.012,.08,0,.012))}),a=G.model(e=>{for(let t=0;t<5;t++){let n=-.9+t/4*1.8;e.add(zt(`low`),t%2?K.pink:K.yellow,V(0,Math.cos(n)*.12,Math.sin(n)*.12,[.03,.012,.03],[n,0,0]))}});e.part(()=>{let e=new Kt,t=i.clone(),n=a.clone();e.add(t,n);let o=new Zt({color:`#333`}),s=new v(F(1,1,3),o);e.add(s);let c=Math.random()*6,l=new P,u=new P;return{object:e,update(e){let i=e*.35+c;t.position.set(Math.cos(i)*r,.05,Math.sin(i)*r*.45),t.rotation.y=-i-Math.PI/2,n.position.set(t.position.x-Math.cos(i+1.2)*.12,.38+Math.sin(e*1.7)*.03,t.position.z-Math.sin(i+1.2)*.06),n.rotation.y=t.rotation.y,l.copy(t.position).setY(.06),u.copy(n.position),s.position.copy(l).add(u).multiplyScalar(.5),s.scale.set(.002,l.distanceTo(u),.002),s.quaternion.setFromUnitVectors(new P(0,1,0),u.sub(l).normalize())}}},V(t,0,n))}function gs(e,t,n,r,i,a=.15){e.part(()=>{let e=t.clone(),n=Math.random()*6;return{object:e,update(t){e.rotation.y=t*a+n,e.position.y=Math.sin(t*.8+n)*.02}}},V(n,r,i))}var q=.36;function _s(e,t,n=0,r=0){return e.map(e=>new z(e.x*t+n,e.y*t+r))}function vs(e,t={}){let n=t.topY??.36,r=t.outline??Pt(e.rand,t.radius??.95,t.wobble??.05,56,t.stretch??[1,1]);return e.shore=_s(r,1.015),e.ground=t.top??K.grass,e.topY=n,e.textured(t.paved?W.plain:W.earth,()=>{e.add(j(_s(r,.97),-.5,n-.2,.03,.14),t.sideDark??K.dirtDark),e.add(j(r,n-.24,n-.06,.035),t.side??K.dirt)}),e.textured(t.paved?W.plain:W.ground,()=>e.add(j(_s(r,1.015),n-.1,n,.045),t.top??K.grass)),r}function ys(e,t,n,r,i=K.grass,a=K.dirt){e.textured(W.earth,()=>e.add(j(_s(t,.985),n,r-.05,.03),a)),e.textured(W.ground,()=>e.add(j(t,r-.08,r,.04),i))}function bs(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i].y,s=e[a].y,c=e[i].x,l=e[a].x;o>n!=s>n&&t<(l-c)*(n-o)/(s-o)+c&&(r=!r)}return r}function xs(e,t,n,r=q,i){let a=(e,n)=>{if(i&&!bs(i,e,n))return r;let a=0;for(let r of t){let t=(e-r.x)/r.sx,i=(n-r.z)/r.sz,o=t*t+i*i;o<1&&(a+=r.h*.5*(1+Math.cos(Math.PI*Math.sqrt(o))))}return r+a},o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e of t)o=Math.min(o,e.x-e.sx),s=Math.max(s,e.x+e.sx),c=Math.min(c,e.z-e.sz),l=Math.max(l,e.z+e.sz);let u=[],d=[];for(let e=0;e<=28;e++){let t=c+e/28*(l-c);for(let e=0;e<=28;e++){let n=o+e/28*(s-o);u.push(n,a(n,t),t)}}let f=(e,t)=>u[(t*29+e)*3+1],p=r+.008;for(let e=0;e<28;e++)for(let t=0;t<28;t++){if(f(t,e)<=p&&f(t+1,e)<=p&&f(t+1,e+1)<=p&&f(t,e+1)<=p)continue;let n=e*29+t,r=n+1,i=n+28+1,a=i+1;d.push(n,i,r,r,i,a)}let m=new x;return m.setAttribute(`position`,new at(u,3)),m.setIndex(d),m.computeVertexNormals(),e.textured(W.ground,()=>e.add(m,n)),a}function Ss(e,t,n,r){let i=e.range(0,6.28),a=e.range(.22,.36),o=e=>Math.max(0,1-e*e)**.7,s=e=>.15+a*Math.sin(e*2.6+i),c=e=>r.height*o(e)*(.75+.25*Math.sin(e*4.2+i)),l=e=>r.width/2*(.5+.5*o(e)),u=e=>{let t=[];for(let n=0;n<=20;n++){let i=n/20*2-1,a=s(i),o=c(i);for(let n=0;n<=6;n++){let s=n/6,c=e?a+(1-a)*s:-1+(a+1)*s,u=e?o*(1-s)**1.15:o*(1-(1-s)**1.25);t.push(i*r.length/2,u,c*l(i))}}let n=[];for(let e=0;e<20;e++)for(let t=0;t<6;t++){let r=e*7+t,i=r+6+1;n.push(r,r+1,i,i,r+1,i+1)}let i=new x;return i.setAttribute(`position`,new at(t,3)),i.setIndex(n),i.computeVertexNormals(),i},d=V(t,r.y??.33999999999999997,n,1,[0,(r.ry??0)+Math.PI,0]);e.textured(W.ground,()=>{e.add(u(!1),r.paint??K.sand,d),e.add(u(!0),r.shade??K.sandDark,d)})}function Cs(e,t,n=q,r=K.water,i){i&&e.add(j(_s(t,1+i.width),n-.02,n+.006,.006),i.paint),e.add(Wt(t,n+.008),r,void 0,`water`)}function ws(e,t,n){return new A(e).lerp(new A(t),n).getStyle()}var Ts=.045;function Es(e,t,n,r){let i=n.clone().setY(0);if(i.lengthSq()<1e-8)return null;i.normalize();let a=Ns(e,t.x,t.z);if(a>r)return null;let o=t.clone();if(a>0)for(let n=0;n<r+.3;n+=.004){let r=t.clone().addScaledVector(i,n);if(Ns(e,r.x,r.z)<=0){o=r;break}}else for(let n=0;n<.6;n+=.004){let r=t.clone().addScaledVector(i,-n);if(Ns(e,r.x,r.z)>=0){o=r;break}}return{at:o,out:Ds(e,o.x,o.z)}}function Ds(e,t,n){let r=1/0,i=new P,a=0,o=0;for(let t of e)a+=t.x/e.length,o+=t.y/e.length;for(let s=0,c=e.length-1;s<e.length;c=s++){let l=e[c],u=e[s],d=u.x-l.x,f=u.y-l.y,p=d*d+f*f||1,m=Math.max(0,Math.min(1,((t-l.x)*d+(n-l.y)*f)/p)),h=Math.hypot(l.x+d*m-t,l.y+f*m-n);h<r&&(r=h,i.set(f,0,-d),i.x*(l.x+d*m-a)+i.z*(l.y+f*m-o)<0&&i.negate())}return i.normalize()}function Os(e,t,n,r,i,a=.049){let{at:o,out:s}=e,c=[];for(let e of[.05,.02])c.push(o.clone().addScaledVector(s,-e).setY(t));for(let e of[0,.25,.5,.75,1]){let t=e*Math.PI/2,r=Math.sin(t)*Ts,a=n-Ts+Math.cos(t)*Ts;c.push(o.clone().addScaledVector(s,r+Math.sin(t)*i).setY(Math.max(a+Math.cos(t)*i,a)))}if(r<n-Ts-.005)for(let e of[.35,1])c.push(o.clone().addScaledVector(s,a).setY(n-Ts+(r-(n-Ts))*e));return c}function ks(e,t,n,r){if(!e)return t;let i=0,a=t.length,o=t=>Ns(e,t.x,t.z)<=.06;if(n)for(;i<a-2&&o(t[i]);)i++;if(r)for(;a>i+2&&o(t[a-1]);)a--;return t.slice(i,a)}function As(e,t,n,r=K.river,i=1,a,o=!0){let s=o&&e.shore?Fs(e.shore,t,n,!0,.16,o===`tail`):t,c=o?e.shore:null,l=s.length,u=s[0].y,d=e.topY,f=(e,t)=>{let r=c?Es(c,e,e.clone().sub(t),n/2+.08):null;return r?{c:r,fall:Os(r,u,d,0,.004,.056999999999999995)}:null},p=l>1&&o!==`tail`?f(s[0],s[1]):null,m=l>1?f(s[l-1],s[l-2]):null,h=ks(c,s,!!p,!!m),g=[...p?p.fall.slice().reverse():[],...h,...m?m.fall:[]],_=a===null?null:a??ws(ws(e.ground,`#8a7350`,.45),`#000000`,.06);if(_){let t=e=>e.slice(0,3),r=h;if(o===`tail`){let e=0,t=1;for(;t<h.length-2&&e<.12;t++)e+=h[t].distanceTo(h[t-1]);r=h.slice(t-1)}let i=[...p?t(p.fall).reverse():[],...r,...m?t(m.fall):[]];e.add(ht(i.map(e=>e.clone().setY(e.y-.003)),n+.08,{samples:i.length*2,tight:!0}),_),e.add(ht(i.map(e=>e.clone().setY(e.y-.0015)),n+.03,{samples:i.length*2,tight:!0}),ws(_,`#3a3428`,.35))}e.add(ht(g,n,{speed:i,samples:g.length*2,tight:!0,fromMiddle:!!p&&!!m}),r,void 0,`water`);for(let t of[p,m]){if(!t)continue;let{at:r,out:i}=t.c,a=r.clone().addScaledVector(i,.075);e.group(V(a.x,.02,a.z,1,[0,Math.atan2(-i.x,-i.z),0]),()=>cs(e,0,0,0,n*.9))}}function js(e,t,n,r){let i=n.clone().setY(0).normalize(),a=t.clone();for(let n=0;n<1&&(a=t.clone().addScaledVector(i,n),!(Ns(e,a.x,a.z)<-r));n+=.005);return a}function J(e,t,n,r,i={}){let a=i.reach??.3,o=i.fit??!0?e.shore:null,s=o?Fs(o,t,n,!1,a):t,c=s.length,l=e=>!!o&&Ns(o,e.x,e.z)<n/2+.06,u=c>1&&l(s[0]),d=c>1&&l(s[c-1]),f=s;o&&u&&(f=[js(o,f[0],f[0].clone().sub(f[1]),.08),...f]),o&&d&&(f=[...f,js(o,f[f.length-1],f[f.length-1].clone().sub(f[f.length-2]),.08)]);let p=o?(e,t)=>Ns(o,e,t)-.008:void 0,m=(t,n,r)=>{let i=f.map(e=>e.clone().setY(e.y+n));e.add(ht(i,t,{samples:Math.max(i.length*3,24),clip:p}),r);for(let[n,a]of[[u,i[0]],[d,i[i.length-1]]])n||e.add(new ee(t/2,16).rotateX(-Math.PI/2),r,V(a.x,a.y,a.z))};(i.verge??!0)&&m(n+.04,-.002,ws(r,e.ground,.55)),m(n,0,r)}function Ms(e,t,n,r={}){let i=e.shore,a=i&&(r.fit??!0)?Fs(i,t,n,!1,r.reach??.3):t,o=new Tt(a,!1,`catmullrom`,.5),s=o.getSpacedPoints(Math.max(8,Math.round(o.getLength()*25)));return i?s.filter(e=>Ns(i,e.x,e.z)>(r.inset??.06)):s}function Ns(e,t,n){let r=1/0;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[a].x,s=e[a].y,c=e[i].x,l=e[i].y,u=c-o,d=l-s,f=u*u+d*d||1,p=Math.max(0,Math.min(1,((t-o)*u+(n-s)*d)/f)),m=Math.hypot(o+u*p-t,s+d*p-n);m<r&&(r=m)}return bs(e,t,n)?r:-r}function Ps(e,t,n){let r=t.x,i=t.z;for(let t=0;t<24;t++){let t=Ns(e,r,i);if(t>=n)break;let a=.015,o=Ns(e,r+a,i)-t,s=Ns(e,r,i+a)-t,c=Math.hypot(o,s)||1,l=Math.max(.012,n-t);r+=o/c*l,i+=s/c*l}return new P(r,t.y,i)}function Fs(e,t,n,r,i=.16,a=!1){if(t.length<2)return t;let o=n/2+.025,s=(t,n)=>{let a=Ns(e,t.x,t.z);return!r&&a>=o+i?t:Is(e,t,n,o)},c=t[0].clone().sub(t[1]),l=t[t.length-1].clone().sub(t[t.length-2]),u=[a?t[0]:s(t[0],c),...t.slice(1,-1).map(t=>Ps(e,t,o*.35)),s(t[t.length-1],l)],d=new Tt(u,!1,`catmullrom`,.15),f=Math.max(10,Math.round(d.getLength()*14));return d.getSpacedPoints(f).map(t=>Ps(e,t,.02))}function Is(e,t,n,r){let i=n.clone();if(i.y=0,i.lengthSq()<1e-8)return Ps(e,t,r);i.normalize();let a=Ns(e,t.x,t.z)<r?-1:1,o=t.clone();for(let n=.012;n<1.8;n+=.012){let s=t.clone().addScaledVector(i,a*n),c=Ns(e,s.x,s.z);if(a<0?c>=r:c<=r)return s.setY(t.y);c>0&&(o=s)}return o.setY(t.y)}function Ls(e,t,n=0){let r=e[0],i=1/0;for(let n of e){let e=Math.abs(Math.atan2(Math.sin(Math.atan2(n.y,n.x)-t),Math.cos(Math.atan2(n.y,n.x)-t)));e<i&&(i=e,r=n)}let a=r.length();return r.clone().multiplyScalar((a-n)/a)}var Rs=`car/sedan-sports.glb,car/suv.glb,city-suburban/building-type-a.glb,city-suburban/building-type-c.glb,city-suburban/building-type-e.glb,city-suburban/building-type-k.glb,city-suburban/tree-large.glb,city-suburban/tree-small.glb,holiday/cabin-corner.glb,holiday/cabin-doorway.glb,holiday/cabin-roof-chimney.glb,holiday/cabin-roof-snow-chimney.glb,holiday/cabin-roof-snow.glb,holiday/cabin-roof.glb,holiday/cabin-wall-roof.glb,holiday/cabin-wall.glb,holiday/cabin-window-a.glb,holiday/cabin-window-b.glb,holiday/cabin-window-c.glb,holiday/rocks-medium.glb,holiday/rocks-small.glb,holiday/sled.glb,holiday/snowman-hat.glb,holiday/tree-snow-a.glb,holiday/tree-snow-b.glb,holiday/tree-snow-c.glb,nature/cactus_short.glb,nature/cactus_tall.glb,nature/campfire_logs.glb,nature/canoe.glb,nature/fence_simple.glb,nature/flower_purpleA.glb,nature/flower_purpleB.glb,nature/flower_redA.glb,nature/flower_redB.glb,nature/flower_yellowA.glb,nature/flower_yellowB.glb,nature/flower_yellowC.glb,nature/mushroom_red.glb,nature/mushroom_redGroup.glb,nature/mushroom_tan.glb,nature/mushroom_tanGroup.glb,nature/plant_bush.glb,nature/plant_bushDetailed.glb,nature/plant_bushLarge.glb,nature/plant_bushSmall.glb,nature/rock_largeA.glb,nature/rock_largeB.glb,nature/rock_largeC.glb,nature/rock_largeD.glb,nature/rock_smallA.glb,nature/rock_smallB.glb,nature/rock_smallC.glb,nature/rock_smallE.glb,nature/rock_tallA.glb,nature/rock_tallB.glb,nature/rock_tallE.glb,nature/tree_cone.glb,nature/tree_default.glb,nature/tree_default_fall.glb,nature/tree_detailed.glb,nature/tree_detailed_fall.glb,nature/tree_fat.glb,nature/tree_fat_fall.glb,nature/tree_oak.glb,nature/tree_oak_fall.glb,nature/tree_palmBend.glb,nature/tree_palmDetailedShort.glb,nature/tree_palmDetailedTall.glb,nature/tree_palmTall.glb,nature/tree_pineDefaultA.glb,nature/tree_pineDefaultB.glb,nature/tree_pineRoundA.glb,nature/tree_pineRoundC.glb,nature/tree_pineTallA.glb,nature/tree_pineTallA_detailed.glb,nature/tree_pineTallB.glb,nature/tree_pineTallB_detailed.glb,nature/tree_small_fall.glb,nature/tree_tall.glb,pirate/boat-row-small.glb,pirate/chest.glb,pirate/rocks-sand-a.glb,pirate/rocks-sand-b.glb,sketchfab/bison.glb,sketchfab/storefront.glb,sketchfab/tokyo_tower.glb,survival/rock-sand-a.glb,train/train-electric-bullet-a.glb,train/train-electric-bullet-b.glb,train/train-electric-bullet-c.glb`.split(`,`),zs={leafsGreen:`#5cb83a`,grass:`#6cbf3c`,leafsDark:`#2f8f46`,leafsFall:`#e8842c`},Bs=new Se,Vs=new Map,Hs=new Map,Us=new Set,Ws=new WeakMap,Gs=new Set;async function Ks(){Me.enabled=!0;try{try{let e=await fetch(`${l}kenney.pack`);if(e.ok){let t=await e.arrayBuffer(),n=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),i=4+n;for(let[e,n,a]of r)await fc(e,t.slice(i+n,i+n+a));return}}catch(e){console.warn(`Kenney pack failed, loading models one by one`,e)}for(let e of Rs)await fc(e)}finally{Me.clear(),Me.enabled=!1;for(let e of Gs)typeof ImageBitmap<`u`&&e instanceof ImageBitmap&&!Us.has(e)&&e.close();Gs.clear()}}function qs(e){return Vs.has(e)}function Js(e,t,n,r,i,a,o=0,s={}){let c=Vs.get(t);if(!c)return!1;let l=V(n,r,i,s.stretch?[a*s.stretch[0],a*s.stretch[1],a*s.stretch[2]]:a,[s.tilt?.[0]??0,o,s.tilt?.[1]??0]);s.native&&l.multiply(c.native);let u=()=>{for(let[t,n]of Object.entries(c.buckets))e.bake(n,l,t);return!0},d=s.footprint??(t.includes(`campfire`)?!1:t.includes(`building`)?`structure`:`prop`);return d?e.footprint(d,u):u()}function Ys(e){let t=Vs.get(e);if(!t?.buckets.solid)return null;let n=new v(t.buckets.solid,Fa.solid);return n.castShadow=!0,n.receiveShadow=!0,n}function Xs(e){let t=Vs.get(e),n=Ys(e);if(!t||!n)return null;n.matrixAutoUpdate=!1,n.matrix.copy(t.native);let r=new Kt;r.add(n);let i=new Yt().setFromBufferAttribute(t.buckets.solid.attributes.position).applyMatrix4(t.native);return{object:r,min:i.min,max:i.max}}function Zs(e,t,n,r,i,a,s=0,c={}){let l=Hs.get(t);if(!l)return!1;let u=c.tint?tc(t,l,c.tint):l;if(c.glow)return $s(e,c.tint?`${t}|${c.tint}`:t,u,c.glow,V(n,r,i,a,[0,s,0]),c.footprint);let{halfX:d,halfZ:f}=u.userData,p=()=>e.part(()=>({object:o(u)}),V(n,r,i,a,[0,s,0]),{halfX:d,halfZ:f});return c.footprint===!1?p():e.footprint(`structure`,p),!0}var Qs=new Map;function $s(e,t,n,r,i,a){let s=`${t}|glow|${r}`,c=Qs.get(s);if(!c){let e=o(n),t=[],i=new Map;e.traverse(e=>{let n=e;if(!n.isMesh)return;let a=(Array.isArray(n.material)?n.material:[n.material]).map(e=>{if(!i.has(e)){let n=e.clone();n.emissive.set(r),n.emissiveIntensity=0;let a=e.onBeforeCompile;e.userData.tinted?(n.onBeforeCompile=(t,n)=>{a.call(e,t,n),t.fragmentShader=t.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance *= tintShade;`)},n.customProgramCacheKey=()=>`${e.customProgramCacheKey()}-glow`):n.emissiveMap=n.map,i.set(e,n),t.push(n)}return i.get(e)});n.material=Array.isArray(n.material)?a:a[0]}),e.userData={...n.userData},c={scene:e,materials:t},Qs.set(s,c)}let{scene:l,materials:u}=c,{halfX:d,halfZ:f}=l.userData,p=()=>e.part(()=>({object:o(l),update(){for(let e of u)e.emissiveIntensity=ka.value*1.6}}),i,{halfX:d,halfZ:f});return a===!1?p():e.footprint(`structure`,p),!0}var ec=new Map;function tc(e,t,n){let r=`${e}|${n}`,i=ec.get(r);if(i)return i;let a=o(t),s=new A(n),c=`vec3(${s.r.toFixed(4)}, ${s.g.toFixed(4)}, ${s.b.toFixed(4)})`,l=new Map;return a.traverse(e=>{let t=e;if(!t.isMesh)return;let r=(Array.isArray(t.material)?t.material:[t.material]).map(e=>{if(!l.has(e)){let t=e.clone();t.color.set(`#ffffff`),t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
  float tintShade = 0.55 + 0.9 * dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
  diffuseColor.rgb = ${c} * tintShade;`)},t.customProgramCacheKey=()=>`tint-${n}`,t.userData.tinted=!0,l.set(e,t)}return l.get(e)});t.material=Array.isArray(t.material)?r:r[0]}),a.userData={...t.userData},ec.set(r,a),a}function nc(e,t){let n=new Yt().setFromObject(t),r=n.getSize(new P),i=1/Math.max(r.y,1e-4),a=new Kt;t.position.set(-(n.min.x+n.max.x)/2,-n.min.y,-(n.min.z+n.max.z)/2),a.add(t),a.scale.setScalar(i),t.traverse(e=>{let t=e;if(t.isMesh){t.castShadow=!0,t.receiveShadow=!0;for(let e of Array.isArray(t.material)?t.material:[t.material]){e.map&&(e.map.anisotropy=4);for(let t of[e.map,e.normalMap,e.emissiveMap,e.roughnessMap,e.metalnessMap,e.aoMap])t?.image&&Us.add(t.image);e.side=2}}});let o=new Kt;o.add(a),o.userData={halfX:r.x*i/2,halfZ:r.z*i/2},Hs.set(e,o)}function rc(e){let t=e.image;if(!t)return null;if(Ws.has(t))return Ws.get(t);Gs.add(t);let n=null;try{let e=document.createElement(`canvas`);e.width=t.width,e.height=t.height;let r=e.getContext(`2d`,{willReadFrequently:!0});r.drawImage(t,0,0),n=r.getImageData(0,0,t.width,t.height)}catch{n=null}return Ws.set(t,n),n}var ic=new A;function ac(e,t,n,r,i){n-=Math.floor(n),r-=Math.floor(r);let a=Math.min(e.width-1,Math.floor(n*e.width)),o=(Math.min(e.height-1,Math.floor((t.flipY?1-r:r)*e.height))*e.width+a)*4;i.setRGB(e.data[o]/255,e.data[o+1]/255,e.data[o+2]/255,Et)}var oc=[`city-commercial/`,`city-suburban/`,`city-industrial/`,`fantasy-town/`,`castle/`];function sc(e){return e.startsWith(`holiday/`)?/window|lantern|lamp|light/.test(e):oc.some(t=>e.startsWith(t))}var cc=new A;function lc(e,t){cc.copy(e).convertLinearToSRGB();let n=cc.b>.78&&cc.b-cc.r>.08&&cc.r>.44&&cc.g>.6,r=t&&cc.r>.95&&cc.g>.75&&cc.b<.75;return n||r}function uc(e,t,n,r,i,a){let o=dc(e,t,n,r);if(!o||!i)return{solid:o,glass:null};let s=o.attributes.color,c=[],l=[],u=new A;for(let e=0;e<s.count;e+=3)u.fromBufferAttribute(s,e),(lc(u,a)?l:c).push(e);if(!l.length)return{solid:o,glass:null};let d=e=>{if(!e.length)return null;let t=new x;for(let n of Object.keys(o.attributes)){let r=o.attributes[n],i=new Float32Array(e.length*3*r.itemSize);e.forEach((e,t)=>i.set(r.array.subarray(e*r.itemSize,(e+3)*r.itemSize),t*3*r.itemSize)),t.setAttribute(n,new ke(i,r.itemSize))}return t},f={solid:d(c),glass:d(l)};return o.dispose(),f}function dc(e,t,n,r){let i=e.geometry,a=i.index,o=i.attributes.position,s=i.attributes.normal,c=i.attributes.uv,l=Math.min(n+r,a?a.count:o.count)-n;if(l<3)return null;let u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l*3),p=t.color.clone(),m=zs[t.name];m&&!t.map&&p.set(m);let h=t.map?rc(t.map):null,g=new P,_=new P,v=new ge().copy(e.matrixWorld).invert().transpose();for(let r=0;r<l;r+=3){let i=0,l=0;for(let t=0;t<3;t++){let f=a?a.getX(n+r+t):n+r+t;g.fromBufferAttribute(o,f).applyMatrix4(e.matrixWorld),u.set([g.x,g.y,g.z],(r+t)*3),s&&(_.fromBufferAttribute(s,f).transformDirection(v),d.set([_.x,_.y,_.z],(r+t)*3)),c&&(i+=c.getX(f)/3,l+=c.getY(f)/3)}h&&t.map&&c?(ac(h,t.map,i,l,ic),ic.multiply(p)):ic.copy(p);for(let e=0;e<3;e++)f.set([ic.r,ic.g,ic.b],(r+e)*3)}let y=new x;return y.setAttribute(`position`,new ke(u,3)),s?y.setAttribute(`normal`,new ke(d,3)):y.computeVertexNormals(),y.setAttribute(`color`,new ke(f,3)),y}async function fc(e,t){if(Vs.has(e))return;let n;try{let r=`${l}kenney/${e}`;n=t?await Bs.parseAsync(t,r.slice(0,r.lastIndexOf(`/`)+1)):await Bs.loadAsync(r)}catch(t){console.warn(`Kenney model failed: ${e}`,t);return}let r=n.scene;r.updateMatrixWorld(!0),e.startsWith(`sketchfab/`)&&nc(e,r);let i=[],a=[],o=sc(e),s=/lantern|lamp|light/.test(e);r.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],r=t.geometry.groups.length?t.geometry.groups:[{start:0,count:1/0,materialIndex:0}];for(let e of r){let r=n[e.materialIndex??0];if(!r||!(`color`in r))continue;let c=uc(t,r,e.start,e.count,o,s);c.solid&&i.push(c.solid),c.glass&&a.push(c.glass)}});let c=e=>{if(!e.length)return null;let t=Ht(e);for(let t of e)t.dispose();if(!t)return null;let n=Te(t,1e-5);return t.dispose(),n},u=c(i),d=c(a);if(!u)return;let f=new Yt().setFromBufferAttribute(u.attributes.position);d&&f.union(new Yt().setFromBufferAttribute(d.attributes.position));let p=f.getSize(new P),m=1/Math.max(p.y,1e-4);for(let e of d?[u,d]:[u])e.translate(-(f.min.x+f.max.x)/2,-f.min.y,-(f.min.z+f.max.z)/2),e.scale(m,m,m);let h=new ge().makeTranslation((f.min.x+f.max.x)/2,f.min.y,(f.min.z+f.max.z)/2).multiply(new ge().makeScale(1/m,1/m,1/m));Vs.set(e,{buckets:d?{solid:u,glass:d}:{solid:u},halfX:p.x*m/2,halfZ:p.z*m/2,native:h})}var pc=(()=>{let e=null;return()=>e??=new k(1,1,8,et(10))})();function mc(e,t,n,r,i=.4,a=`#f6b7d0`){return e.footprint(`prop`,()=>{e.add(F(.8,1,7),K.trunk,V(t,n+i*.22,r,[.028,i*.44,.028]));for(let[o,s,c,l]of[[0,.62,0,.32],[-.22,.52,.08,.24],[.2,.54,-.06,.26],[.05,.78,.1,.2],[-.08,.7,-.12,.18]])e.add(zt(),a,V(t+o*i,n+s*i,r+c*i,i*l));e.add(zt(),`#fff6f8`,V(t,n+i*.66,r,i*.12))})}function hc(e,t,n,r,i=.06,a=K.rock){return e.footprint(`prop`,()=>{if(a===K.rock&&qs(`nature/rock_largeA.glb`)){let a=[`nature/rock_largeA.glb`,`nature/rock_largeB.glb`,`nature/rock_largeC.glb`,`nature/rock_largeD.glb`,`nature/rock_tallA.glb`,`nature/rock_tallB.glb`,`nature/rock_tallE.glb`];Js(e,a[Math.floor(e.rand()*a.length)],t,n,r,i*1.8,e.rand()*6.28);return}let o=V(t,n+i*.3,r,[i,i*.7,i*.9],[e.rand(),e.rand()*6,0]);e.textured(W.rock,()=>e.add(rt(),a,o))})}function gc(e,t,n,r,i=.32,a=K.foliage){return e.footprint(`prop`,()=>{let o=i>.28?[`nature/cactus_tall.glb`,`nature/cactus_short.glb`]:[`nature/cactus_short.glb`,`nature/cactus_tall.glb`];if(a===K.foliage&&Js(e,o[0],t,n,r,i,t*3))return;let s=i*.1;e.add(pc(),a,V(t,n+i*.5,r,[s,i*.4,s]));for(let o of[-1,1]){let c=n+i*e.range(.35,.5),l=t+o*s*2.2;e.add(pc(),a,V(t+o*s*1.2,c,r,[s*.7,s*1.3,s*.7],[0,0,Math.PI/2])),e.add(pc(),a,V(l,c+i*.14,r,[s*.7,i*.12,s*.7]))}})}function _c(e,t,n,r,i){let a=i.faces??[`front`,`right`],[o,s]=i.fill??[.5,.55],[c,l]=i.band??[.08,.92];for(let u of a){let a=u===`front`||u===`back`?t:r,d=a/i.cols,f=n*(l-c)/i.rows,p=d*o,m=f*s;for(let o=+!!i.skipGround;o<i.rows;o++)for(let s=0;s<i.cols;s++){let l=-a/2+d*(s+.5),h=n*c+f*(o+.5),g=It(p,m,i.rounded?p/2:Math.min(p,m)*.15,.016),_=i.paint??K.windowBlue;u===`front`?e.add(g,_,V(l,h,r/2+.002),`glass`):u===`back`?e.add(g,_,V(-l,h,-r/2-.002),`glass`):u===`right`?e.add(g,_,V(t/2+.002,h,-l,1,[0,Math.PI/2,0]),`glass`):e.add(g,_,V(-t/2-.002,h,l,1,[0,Math.PI/2,0]),`glass`)}}}function vc(e,t,n,r,i){let a=i.paint??K.terracotta,o=i.overhang??.03,s=i.height??Math.min(t,n)*.45;switch(i.kind){case`hip`:e.add(Qe(),a,V(0,r,0,[t+o*2,s,n+o*2]));break;case`gable`:e.add(qe(),a,V(0,r,0,[t+o*2,s,n+o*2]));break;case`gableX`:e.add(qe(),a,V(0,r,0,[n+o*2,s,t+o*2],[0,Math.PI/2,0]));break;case`flat`:e.add(L(t+o*2,.03,n+o*2,.01),a,V(0,r+.015,0));break;case`dome`:e.add(jt(),a,V(0,r,0,[t*.48,s,n*.48]));break;case`cone`:e.add(R(10),a,V(0,r,0,[Math.max(t,n)*.62,s,Math.max(t,n)*.62]))}}function yc(e,t,n,r,i){return e.footprint(`structure`,()=>{e.group(V(t,n,r,1,[0,i.ry??0,0]),()=>{if(e.add(L(i.w,i.h,i.d,i.soft??.015),i.paint,V(0,i.h/2,0)),i.trim&&e.add(L(i.w+.02,.03,i.d+.02,.01),i.trim,V(0,i.h-.01,0)),i.windows&&_c(e,i.w,i.h,i.d,i.windows),i.door!==!1){let t=Math.min(.12,i.h*.4);e.add(L(Math.min(.07,i.w*.3),t,.02,.008),i.door??K.woodDark,V(0,t/2,i.d/2+.002))}i.roof&&vc(e,i.w,i.d,i.h,i.roof)})})}function bc(e,t,n,r,i,a=.045){let o=(t,n,o)=>{let s=Math.max(2,Math.round(t/(a*2)));for(let c=0;c<s;c++){let l=-t/2+t/s*(c+.5),u=o?V(l,r+a/2,n):V(n,r+a/2,l);e.add(L(a,a,a,.008),i,u)}};o(t,n/2-a/2,!0),o(t,-n/2+a/2,!0),o(n-a*2,t/2-a/2,!1),o(n-a*2,-t/2+a/2,!1)}function xc(e,t,n,r,i){return e.footprint(`structure`,()=>{let a=i.d??i.w;yc(e,t,n,r,{w:i.w,h:i.h,d:a,paint:i.paint,ry:i.ry,windows:i.windows,roof:i.roof,door:i.door??!1}),i.crenellated&&e.group(V(t,n,r,1,[0,i.ry??0,0]),()=>bc(e,i.w+.02,a+.02,i.h,i.paint))})}function Sc(e,t,n,r=.14,i=.1,a=K.cream){let o=n.clone().sub(t),s=o.length(),c=new ze;c.moveTo(-s/2,0),c.quadraticCurveTo(0,i*2.2,s/2,0),c.lineTo(s/2,-.05),c.lineTo(-s/2,-.05),c.closePath();let l=new b;l.absarc(0,-.05,s*.28,0,Math.PI,!1),c.holes.push(l);let u=new gt(c,{depth:r,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:1,curveSegments:10});u.translate(0,0,-r/2);let d=t.clone().add(n).multiplyScalar(.5);e.add(u,a,V(d.x,d.y,d.z,1,[0,-Math.atan2(o.z,o.x),0]))}function Cc(e,t,n,r){let i=r.paint??`#d9532b`,a=r.width??.1,o=n.clone().sub(t),s=o.length(),c=t.clone().add(n).multiplyScalar(.5);e.group(V(c.x,0,c.z,1,[0,-Math.atan2(o.z,o.x),0]),()=>{e.add(L(s,.03,a,.006),i,V(0,r.deckY,0));let t=[-s*.27,s*.27];for(let n of t){for(let t of[-1,1])e.add(L(.03,r.towerH,.03,.006),i,V(n,r.towerH/2,t*a*.45));e.add(L(.03,.025,a,.006),i,V(n,r.towerH*.92,0)),e.add(L(.03,.025,a,.006),i,V(n,r.deckY-.04,0)),e.add(F(1,1,8),K.rockDark,V(n,(r.deckY-.05)/2-.1,0,[.04,r.deckY+.1,.04]))}for(let n of[-1,1]){let o=n*a*.45,c=e=>{let n=t[0],i=t[1];if(e<n)return r.deckY+(e+s/2)/(n+s/2)*(r.towerH*.92-r.deckY);if(e>i)return r.deckY+(s/2-e)/(s/2-i)*(r.towerH*.92-r.deckY);let a=(e-n)/(i-n);return r.deckY+.03+(r.towerH*.92-r.deckY-.03)*(2*a-1)**2},l=[];for(let e=0;e<=16;e++){let t=-s/2+s*e/16;l.push(new P(t,c(t),o))}e.add(N(l,.007,4),i);for(let t=1;t<16;t++){let n=-s/2+s*t/16,a=c(n);a-r.deckY>.02&&e.add(F(1,1,3),i,V(n,(a+r.deckY)/2,o,[.003,a-r.deckY,.003]))}}})}function wc(e,t,n,r,i,a={}){let o=r.clone().sub(n).setY(0).normalize(),s=n.clone();for(let e=0;e<2;e+=.005){let r=n.clone().addScaledVector(o,e);if(t(r.x,r.z)){s=r;break}}return Tc(e,s.clone().addScaledVector(o,-.07),s.clone().addScaledVector(o,i),a.width??.1,a.paint??K.wood,a.floor)}function Tc(e,t,n,r=.12,i=K.wood,a){return e.footprint(`structure`,()=>{let o=n.clone().sub(t),s=o.length(),c=-Math.atan2(o.z,o.x),l=Math.max(3,Math.round(s/.04));for(let a=0;a<l;a++){let o=t.clone().lerp(n,(a+.5)/l);e.add(L(s/l-.006,.018,r,.004),a%2?i:K.wood,V(o.x,o.y,o.z,1,[0,c,0]))}let u=new P(-o.z,0,o.x).normalize().multiplyScalar(r/2-.01);for(let r of[.25,.65,1]){let i=t.clone().lerp(n,r),o=a??i.y-.15,s=i.y+.01-o;for(let t of[-1,1]){let n=i.clone().addScaledVector(u,t);e.add(F(1,1,6),K.woodDark,V(n.x,o+s/2,n.z,[.012,s,.012]))}}})}function Ec(e,t,n,r,i=0,a=K.white){e.group(V(t,n,r,1,[0,i,0]),()=>{e.add(L(.06,.012,.15,.004),a,V(0,.03,.02)),e.add(L(.06,.012,.07,.004),a,V(0,.06,-.075,1,[.7,0,0]));for(let t of[-1,1])for(let n of[-.04,.07])e.add(I(),K.woodDark,V(t*.025,.012,n,[.008,.025,.008]))})}function Dc(e,t,n,r,i=0){let a=[K.red,K.yellow,K.teal,K.pink,`#7d5cff`];e.group(V(t,n,r,1,[0,i,0]),()=>{e.add(L(.16,.24,.04,.01),K.stucco,V(0,.12,0,1,[-.12,0,0]));for(let t=0;t<9;t++)e.add(zt(`low`),a[t%a.length],V(e.range(-.06,.06),e.range(.03,.22),.025-t*5e-4,.011))})}function Oc(e,t,n=.05){let r=e.shore,i=r?t.map(e=>Ns(r,e.x,e.z)<.04?Ps(r,e,.05):e):t;for(let t=0;t<i.length-1;t++){let r=i[t],a=i[t+1],o=a.clone().sub(r),s=new P(-o.z,0,o.x).normalize().multiplyScalar(n/2);for(let t of[-1,1])e.add(F(1,1,4),K.metal,U(r.clone().addScaledVector(s,t).setY(r.y+.006),a.clone().addScaledVector(s,t).setY(a.y+.006),.004));let c=Math.max(1,Math.round(o.length()/.03));for(let t=0;t<c;t++){let i=r.clone().lerp(a,(t+.5)/c);e.add(I(),K.woodDark,V(i.x,i.y+.002,i.z,[n*1.5,.006,.01],[0,-Math.atan2(o.z,o.x)+Math.PI/2,0]))}}}var kc=new Map;function Ac(e,t=.6){let n=`${e}|${t}`,r=kc.get(n);return r||kc.set(n,r=new Zt({color:e,roughness:t})),r}var jc=[`#e94b3c`,`#f5c542`,`#2f74c8`,`#3fae5f`,`#f08bb4`,`#ff8c3a`];function Mc(e,t,n,r,i={}){let a=i.y??.36,o=a+r+.06,s=i.ry??0,c=.03,l=i.frameColor??`#c8ccd4`;e.footprint(`structure`,()=>{e.group(V(t,a,n,1,[0,s,0]),()=>{let t=i.frame===`back`?[-1]:[-1,1];for(let n of t)for(let t of[-1,1]){let s=new P(t*r*.55,0,n*.045+(i.frame===`back`?-.08:0)),c=new P(0,o-a,n*.045);e.add(F(1,1,6),l,U(s,c,.008))}e.add(L(r*1.3,.03,.14,.008),`#7d6a58`,V(0,.015,0))})});let u=i.count??12,d=i.gondolas??jc,f=i.pods===`capsule`,p=Ac(i.rim??`#f4f6fa`,.5);e.part(()=>{let e=new Kt,t=new Kt;e.add(t);for(let e of[-1,1]){let n=new v(new Mt(r,.006,5,48),p);n.position.z=e*c,t.add(n)}let n=new At(.0025,.0025,r,4).translate(0,r/2,0),a=[],o=f?new Xe(.02,10,8).scale(1.5,1,1):new At(.022,.018,.03,8);for(let r=0;r<u;r++){let i=r/u*Math.PI*2;for(let e of[-1,1]){let r=new v(n,p);r.rotation.z=i,r.position.z=e*c,t.add(r)}let s=new v(o,Ac(d[r%d.length],f?.25:.7));e.add(s),a.push(s)}e.add(new v(new At(.018,.018,.1,10).rotateX(Math.PI/2),p));let s=i.speed??.25;return{object:e,update(e){let n=e*s;t.rotation.z=n,a.forEach((e,t)=>{let i=n+t/u*Math.PI*2+Math.PI/2;e.position.set(Math.cos(i)*r,Math.sin(i)*r-(f?0:.02),0)})}}},V(t,o,n,1,[0,s,0]))}function Nc(e,t,n,r,i=[`#e94b3c`,`#f4f6fa`]){e.footprint(`structure`,()=>{e.add(F(1,1,16),`#7d6a58`,V(t,q+.01,n,[.12,.02,.12])),e.add(F(1,1,8),`#c8ccd4`,V(t,q+r/2,n,[.012,r,.012]))});let a=.09;e.part(()=>{let e=new Kt;for(let t=0;t<10;t++){let n=new v(new At(.004,.11,.05,2,1,!0,t/10*Math.PI*2,Math.PI*2/10),Ac(i[t%2]));n.position.y=.03,e.add(n)}let t=new At(.0015,.0015,.1,3).translate(0,-.05,0),n=new At(.012,.012,.008,6).translate(0,-.1,0);for(let r=0;r<10;r++){let i=new Kt,o=r/10*Math.PI*2;i.position.set(Math.cos(o)*a,0,Math.sin(o)*a),i.rotation.y=-o,i.rotation.z=.75,i.add(new v(t,Ac(`#f4f6fa`)),new v(n,Ac(`#f5c542`))),e.add(i)}return{object:e,update(t){e.rotation.y=-t*1.4}}},V(t,q+r,n))}function Pc(e,t,n,r,i=K.red,a=.08){let o=t.distanceTo(n)/a;e.part(()=>{let e=new Kt,a=new v(new At(.002,.002,.04,3).translate(0,-.02,0),Ac(`#5b6270`)),s=new v(new At(.03,.03,.04,6).translate(0,-.06,0),Ac(i,.4)),c=new v(new At(.031,.031,.016,6).translate(0,-.055,0),Ac(`#6fa8d6`,.2));e.add(a,s,c);let l=new P,u=Math.random()*10;return{object:e,update(i){let a=o+1.5,s=(i+u)%(a*2),c=s<a?Math.min(1,s/o):1-Math.min(1,(s-a)/o),d=c*c*(3-2*c);l.copy(t).lerp(n,d),l.y-=Math.sin(d*Math.PI)*r,e.position.copy(l)}}})}function Fc(e,t,n,r={}){let i=new Tt(t),a=r.from??.2,o=r.to??.8,s=[];for(let e=0;e<=12;e++){let t=i.getPoint(a+(o-a)*e/12);s.push(t.setY(r.y??t.y+.004))}us(e,n,s,{speed:r.speed??.07,pingPong:!0,dwell:1.2})}function Ic(e){let t=`#6b3f22`,n=[new z(.22,0),new z(.14,.05),new z(-.13,.06),new z(-.18,.05),new z(-.18,-.05),new z(-.13,-.06),new z(.14,-.05)];e.add(j(n,-.02,.045,.008,.2),t),e.add(j(n.map(e=>e.clone().multiplyScalar(.92)),.04,.05,.003),`#a0703f`),e.add(L(.07,.04,.11,.008),t,V(-.145,.06,0)),e.add(L(.05,.012,.115,.003),`#4a2a16`,V(-.145,.085,0)),e.add(L(.05,.02,.07,.006),t,V(.17,.05,0,1,[0,0,.25]));let r=[[.02,1],[.13,.72],[-.12,.55]],i=[new z(.03,0),new z(.04,.12),new z(.02,.22),new z(-.03,.27),new z(-.13,.25),new z(-.12,.12),new z(-.09,0)];for(let[t,n]of r){let r=t<-.1?.08:.06;e.add(F(1,1,5),`#3a2414`,V(t,r+.15*n,0,[.004,.3*n+.02,.004])),e.add(j(i.map(e=>e.clone().multiplyScalar(n)),-.003,.003,.001),`#c0392b`,V(t,r+.01,.008,1,[-Math.PI/2,0,0]));for(let i=1;i<=4;i++)e.add(I(),`#4a2216`,V(t-.045*n,r+.01+.055*i*n,.012,[.17*n,.004,.003]))}}function Lc(e){e.add(L(.34,.035,.07,.016),`#8a5a36`,V(0,.018,0)),e.add(L(.06,.05,.05,.012),`#8a5a36`,V(.17,.035,0,1,[0,0,.5]));for(let t of[-.08,.06])for(let n of[-1,1])e.add(F(1,1,4),`#5a3a22`,V(t,.06,n*.026,[.003,.05,.003]));e.add(L(.2,.008,.08,.003),`#e94b6c`,V(-.01,.086,0)),e.add(F(1,1,4),K.metal,U(new P(-.16,.04,0),new P(-.3,0,0),.004)),e.add(L(.04,.03,.03,.006),`#4a4f58`,V(-.17,.05,0))}var Rc=[[-1,-1],[1,-1],[1,1],[-1,1]];function zc(e,t,n,r,i={}){return e.footprint(`structure`,()=>{let a=i.h??.9,o=i.base??a*.2,s=i.paint??`#e23b2f`,c=i.accent??K.white;e.group(V(t,n,r),()=>{let t=e=>o*(1-e*.78),n=(e,n,r)=>H(n*t(e),a*e,r*t(e));for(let r=0;r<5;r++){let i=r/5,o=(r+1)/5,l=r%2?s:c;for(let[t,r]of Rc)e.add(F(1,1,5),l,U(n(i,t,r),n(o,t,r),.009));for(let t=0;t<4;t++){let r=Rc[t],a=Rc[(t+1)%4];e.add(F(1,1,4),s,U(n(i,r[0],r[1]),n(o,a[0],a[1]),.0045)),e.add(F(1,1,4),s,U(n(i,a[0],a[1]),n(o,r[0],r[1]),.0045))}let u=a*o,d=t(o);for(let t=0;t<4;t++){let n=Rc[t],r=Rc[(t+1)%4];e.add(F(1,1,4),c,U(H(n[0]*d,u,n[1]*d),H(r[0]*d,u,r[1]*d),.0055))}}for(let n of[.46,.74]){let r=t(n)*1.35;e.add(F(1,1,16),c,V(0,a*n,0,[r,.012,r])),e.add(F(1,1,16),s,V(0,a*n+.016,0,[r*.72,.018,r*.72]))}e.add(F(1,1,8),c,V(0,a+.055,0,[.016,.12,.016])),e.add(R(8),s,V(0,a+.14,0,[.018,.09,.018]))})})}function Bc(e,t,n,r,i=.55){return e.footprint(`structure`,()=>{e.group(V(t,n,r),()=>{e.add(L(i*.72,i*.07,i*.72,.008),K.white,V(0,i*.035,0)),e.add(L(i*.52,i*.05,i*.52,.006),K.white,V(0,i*.09,0)),e.add(jt(),K.white,V(0,i*.14,0,i*.2)),e.add(L(i*.12,i*.07,i*.12,.004),`#f0d24a`,V(0,i*.36,0));for(let t=0;t<7;t++){let n=t/7,r=i*(.07-n*.04);e.add(F(1,1,12),`#f0d24a`,V(0,i*(.42+n*.26),0,[r,.012,r]))}e.add(R(8),`#f5dc6a`,V(0,i*.72,0,[i*.028,i*.14,i*.028])),e.add(zt(),`#f5dc6a`,V(0,i*.86,0,i*.02))})})}function Vc(e,t,n,r){return e.footprint(`structure`,()=>{e.add(L(.07,.15,.07,.006),K.red,V(t,n+.075,r)),e.add(L(.046,.07,.008,.004),K.windowBlue,V(t,n+.085,r+.036),`glass`),e.add(L(.08,.012,.08,.003),K.red,V(t,n+.156,r)),e.add(zt(),K.yellow,V(t,n+.17,r,.012))})}function Hc(e,t,n,r,i){for(let a of t)for(let t of[-1,1])e.add(F(1,1,12),K.black,V(a,r,t*n,[r,i,r],[Math.PI/2,0,0])),e.add(F(1,1,8),`#d8dde3`,V(a,r,t*(n+i*.5+.001),[r*.55,.004,r*.55],[Math.PI/2,0,0]))}var Uc=e=>e.map(([e,t])=>new z(e,t));Uc([[-.24,.035],[.24,.035],[.252,.06],[.244,.08],[.2,.092],[.09,.104],[-.2,.106],[-.243,.086],[-.252,.06]]),Uc([[.095,.1],[.022,.152],[-.05,.158],[-.12,.144],[-.205,.1]]),Uc([[.03,.15],[-.05,.162],[-.122,.148],[-.212,.101],[-.15,.1],[-.11,.132],[-.05,.146],[.03,.142]]);function Wc(e,t={}){return e.footprint(`prop`,()=>{let n=.34;e.add(L(n,.09,.15,.02),t.body??K.yellow,V(0,.075,0)),e.add(L(n,.075,.152,.02),t.upper??K.cream,V(0,.155,0)),e.add(L(.35000000000000003,.02,.16,.008),K.white,V(0,.2,0));for(let t=0;t<5;t++){let r=-.34/2+n/5*(t+.5);for(let t of[-1,1])e.add(L(.045,.05,.004,.006),K.windowBlue,V(r,.155,t*.077),`glass`)}for(let t of[-1,1])e.add(L(.004,.05,.1,.006),K.windowBlue,V(t*.171,.155,0),`glass`);e.add(I(),K.metal,V(0,.25,0,[.008,.1,.008],[0,0,.6])),e.add(L(n*.9,.02,.12,.006),K.black,V(0,.025,0))})}function Gc(e){let t=[new z(.24,0),new z(.12,.075),new z(-.2,.075),new z(-.22,0),new z(-.2,-.075),new z(.12,-.075)];e.add(j(t,-.03,.05,.015,.25),K.white),e.add(j(t.map(e=>e.clone().multiplyScalar(1.02)),0,.02,.004),K.tealDark),e.add(L(.2,.05,.11,.02),K.cream,V(-.04,.075,0)),e.add(L(.14,.03,.115,.012),`#1d2c3c`,V(-.02,.08,0),`glass`),e.add(L(.12,.035,.09,.015),K.white,V(-.06,.115,0))}function Kc(e,t=K.black,n=K.yellow){e.add(L(.17,.035,.1,.012),t,V(-.01,.042,0)),e.add(L(.07,.05,.11,.014),t,V(-.06,.075,0)),e.add(L(.05,.075,.075,.016),t,V(.07,.07,0,1,[0,0,-.18])),e.add(zt(),`#fff6d2`,V(.098,.085,0,.012),`glass`),e.add(L(.006,.05,.07,.003),`#1d2c3c`,V(.075,.13,0,1,[0,0,-.25]),`glass`),e.add(L(.05,.02,.09,.006),`#6b3a2a`,V(-.045,.105,0));for(let[t,n]of[[.06,.045],[.06,-.045],[-.085,.05],[-.085,-.05]])e.add(F(1,1,5),K.metal,V(t,.13,n,[.004,.08,.004]));e.add(L(.17,.016,.115,.007),n,V(-.01,.175,0)),e.add(L(.014,.09,.115,.006),n,V(-.09,.13,0)),Hc(e,[-.06],.055,.022,.018),e.add(F(1,1,12),K.black,V(.075,.022,0,[.022,.018,.022],[Math.PI/2,0,0]))}var qc=`#ff5a6e`;function Jc(e){for(let t of[-.012,.012])e.add(F(1,1,8),`#d9445a`,V(0,.07,t,[.004,.14,.004]));e.add(zt(),qc,V(0,.15,0,[.055,.035,.035],[0,0,.25]));for(let t of[-1,1])e.add(zt(),`#e8465c`,V(-.012,.158,t*.026,[.04,.022,.012],[0,0,.35]));e.add(zt(),`#ff7a8a`,V(-.045,.162,0,[.025,.016,.022]))}function Yc(e){e.add(N([new P(0,0,0),new P(.02,.05,0),new P(-.005,.09,0),new P(.015,.12,0)],.007,5),qc),e.add(zt(),qc,V(.02,.123,0,.016)),e.add(R(5),K.cream,V(.03,.12,0,[.008,.018,.008],[0,0,-2])),e.add(R(5),K.black,V(.042,.108,0,[.006,.016,.006],[0,0,-2.6]))}function Xc(e){let t=`#5a341c`;for(let n of[.06,-.06])for(let r of[-.03,.03])e.add(F(.8,1,8),t,V(n,.03,r,[.014,.06,.014]));e.add(zt(),`#7a4a2a`,V(-.02,.085,0,[.1,.05,.05])),e.add(zt(),t,V(.05,.1,0,[.06,.065,.055]))}function Zc(e){e.add(zt(),`#4a2a16`,V(.035,-.01,0,[.04,.035,.032]));for(let t of[-1,1])e.add(F(.4,1,4),K.cream,U(new P(.03,.015,t*.022),new P(.035,.035,t*.04),.006))}function Qc(e,t,n,r,i=0){return e.footprint(`prop`,()=>{e.group(V(t,n,r,1,[0,i,0]),()=>{for(let t of[.025,-.02])for(let n of[-.016,.016])e.add(F(1,1,6),K.black,V(t,.02,n,[.008,.04,.008]));e.add(zt(),K.white,V(0,.06,0,[.046,.034,.032])),e.add(zt(),`#f7f7f7`,V(-.016,.078,0,[.03,.024,.026])),e.add(zt(),K.white,V(.012,.072,.012,.022)),e.add(zt(),K.black,V(.042,.064,0,[.016,.014,.014])),e.add(zt(),`#f2c6b0`,V(.05,.06,0,[.008,.006,.008]))})})}var $c=84,el=1.3,tl=el*2/$c;function nl(e,t,n){for(let r of e){let e=r.attributes.position,i=r.index,a=r.attributes.aTex,o=r.attributes.color,s=i?i.count:e.count;for(let r=0;r<s;r+=3){let s=i?i.getX(r):r,c=i?i.getX(r+1):r+1,l=i?i.getX(r+2):r+2,u=e.getX(s),d=e.getY(s),f=e.getZ(s),p=e.getX(c),m=e.getY(c),h=e.getZ(c),g=e.getX(l),_=e.getY(l),v=e.getZ(l),y=p-u,b=m-d,x=h-f,S=g-u,C=_-d,w=v-f,T=b*w-x*C,E=x*S-y*w,ee=y*C-b*S,D=Math.hypot(T,E,ee);if(D<1e-12)continue;let O=Math.abs(E)/D;if(O<.15)continue;let k=(h-v)*(u-g)+(g-p)*(f-v);if(Math.abs(k)<1e-12)continue;let te=Math.max(0,Math.floor((Math.min(u,p,g)+el)/tl)),ne=Math.min(83,Math.floor((Math.max(u,p,g)+el)/tl)),re=Math.max(0,Math.floor((Math.min(f,h,v)+el)/tl)),ie=Math.min(83,Math.floor((Math.max(f,h,v)+el)/tl));for(let e=te;e<=ne;e++){let r=-1.3+(e+.5)*tl;for(let i=re;i<=ie;i++){let c=-1.3+(i+.5)*tl,l=((h-v)*(r-g)+(g-p)*(c-v))/k,y=((v-f)*(r-g)+(u-g)*(c-v))/k,b=1-l-y;if(l<-1e-4||y<-1e-4||b<-1e-4)continue;let x=l*d+y*m+b*_,S=e*$c+i;n?x>t.water[S]&&(t.water[S]=x):x<=t.top[S]||(t.top[S]=x,t.tex[S]=a?Math.round(a.getX(s)):W.plain,t.flat[S]=O,o&&(t.color[S*3]=o.getX(s),t.color[S*3+1]=o.getY(s),t.color[S*3+2]=o.getZ(s)))}}}}}function rl(e){let t=e.geometries(`solid`);for(let e=t.length-1;e>=0;e--){let n=t[e],r=n.attributes.position,i=n.index;if(!i||r.count<200)continue;let a=1/0,o=-1/0;for(let e=0;e<r.count;e++){let t=r.getY(e);t<a&&(a=t),t>o&&(o=t)}if(a<.31||o-a<.04)continue;let s=a+.006,c=[];for(let e=0;e<i.count;e+=3){let t=i.getX(e),n=i.getX(e+1),a=i.getX(e+2);r.getY(t)<=s&&r.getY(n)<=s&&r.getY(a)<=s||c.push(t,n,a)}c.length===0?(n.dispose(),t.splice(e,1)):c.length!==i.count&&n.setIndex(c)}}function il(e,t={}){let n=t.density??1,r={top:new Float32Array(7056).fill(-1/0),tex:new Int8Array(7056).fill(-1),flat:new Float32Array(7056),color:new Float32Array(21168),water:new Float32Array(7056).fill(-1/0)};nl(e.geometries(`solid`),r,!1),nl(e.geometries(`glass`),r,!1),nl(e.geometries(`water`),r,!0);let i=(e,t)=>r.tex[e]===W.ground&&r.flat[e]>.7&&Math.abs(r.top[e]-t)<.04&&r.water[e]<r.top[e]-.003,a=new A,o=new A,s=[`#ff8fb1`,`#ffe066`,`#ffffff`,`#c3a6ff`,`#ff9f5a`],c=t=>t[Math.floor(e.rand()*t.length)],l=(t,n,r,i,a,o)=>{Js(e,c(t),n,r-.002,i,a*e.range(.75,1.25),e.rand()*6.28,{footprint:!1})||o()};e.textured(W.plain,()=>{for(let t=1;t<83;t++)for(let u=1;u<83;u++){let d=t*$c+u;if(!i(d,r.top[d])||!i(d-1,r.top[d])||!i(d+1,r.top[d])||!i(d-$c,r.top[d])||!i(d+$c,r.top[d]))continue;let f=e.rand()/n,p=-1.3+(t+.5+(e.rand()-.5)*.6)*tl,m=-1.3+(u+.5+(e.rand()-.5)*.6)*tl,h=r.top[d]-(1-r.flat[d])*.03,[g,_,v]=[r.color[d*3],r.color[d*3+1],r.color[d*3+2]];a.setRGB(g,_,v);let y=Math.min(g,_,v)>.7,b=!y&&_>g&&_>v,x=!y&&!b&&g>_&&_>v&&v<g*.6,S=Math.sin(p*9.1+m*3.7)*Math.sin(m*8.3-p*2.9);if(b){let t=S>.3?.05:.008,n=S<-.6?.006:0;f<t?l(al,p,h,m,.04,()=>ul(e,p,h,m,c(s))):f<t+n?l(ol,p,h,m,.03,()=>{}):f<t+n+.003&&l(sl,p,h,m,.02,()=>dl(e,p,h,m,o.copy(a).multiplyScalar(.7)))}else x?f<.012?l(ll,p,h,m,.022,()=>dl(e,p,h,m,o.copy(a).multiplyScalar(e.range(.55,.75)))):f<.016&&dl(e,p,h,m,`#fff3e0`,.6):y?f<.006&&l(cl,p,h,m,.025,()=>dl(e,p,h,m,`#8a8f99`)):f<.008&&l(sl,p,h,m,.02,()=>dl(e,p,h,m,o.copy(a).multiplyScalar(.7)))}})}var al=[`nature/flower_purpleA.glb`,`nature/flower_purpleB.glb`,`nature/flower_redA.glb`,`nature/flower_redB.glb`,`nature/flower_yellowA.glb`,`nature/flower_yellowB.glb`,`nature/flower_yellowC.glb`],ol=[`nature/mushroom_red.glb`,`nature/mushroom_redGroup.glb`,`nature/mushroom_tan.glb`,`nature/mushroom_tanGroup.glb`],sl=[`nature/rock_smallA.glb`,`nature/rock_smallB.glb`,`nature/rock_smallC.glb`,`nature/rock_smallE.glb`],cl=[`holiday/rocks-small.glb`,`holiday/rocks-medium.glb`],ll=[`pirate/rocks-sand-a.glb`,`pirate/rocks-sand-b.glb`,`survival/rock-sand-a.glb`];function ul(e,t,n,r,i){e.add(R(3),`#4f8f3a`,V(t,n-.002,r,[.003,.03,.003])),e.add(We(0),i,V(t,n+.03,r,.009))}function dl(e,t,n,r,i,a=1){let o=e.range(.01,.022)*a;e.add(rt(),i,V(t,n+o*.15,r,[o,o*.55,o*.85],[0,e.rand()*6,0]))}var fl=.012,pl=.02;function ml(e){let t=e.footprints,n=t.filter(e=>e.kind===`prop`);for(let r=0;r<12;r++){let r=!1;for(let i of n){let n=0,a=0;for(let e of t){if(e===i)continue;let t=hl(i,e);if(!t)continue;let r=e.kind===`prop`?.5:1;n+=t.x*r,a+=t.z*r}let o=Math.hypot(n,a);if(o<1e-4)continue;let s=.07;o>s&&(n*=s/o,a*=s/o);let c=(i.minX+i.maxX)/2+n,l=(i.minZ+i.maxZ)/2+a;if(e.shore){let t=Math.min(.05,(i.maxX-i.minX)*.2),r=Ps(e.shore,new P(c,0,l),t);n+=r.x-c,a+=r.z-l}Math.hypot(n,a)<1e-4||(gl(i,n,a),r=!0)}if(!r)break}}function hl(e,t){let n=t.kind===`structure`?pl:fl,r=Math.min(e.maxX,t.maxX)-Math.max(e.minX,t.minX),i=Math.min(e.maxZ,t.maxZ)-Math.max(e.minZ,t.minZ);if(r<=-n||i<=-n)return null;let a=r+n,o=i+n,s=(e.minX+e.maxX)/2,c=(t.minX+t.maxX)/2,l=(e.minZ+e.maxZ)/2,u=(t.minZ+t.maxZ)/2;return a<o?{x:(s===c?1:Math.sign(s-c))*a,z:0}:{x:0,z:(l===u?1:Math.sign(l-u))*o}}function gl(e,t,n){for(let r of e.geos)r.translate(t,0,n);for(let r of e.parts)r.matrix.elements[12]+=t,r.matrix.elements[14]+=n;e.minX+=t,e.maxX+=t,e.minZ+=n,e.maxZ+=n}function _l(e){if(e.peaks.length)for(let t of e.footprints.slice()){if(t.kind!==`prop`)continue;let n=(t.minX+t.maxX)/2,r=(t.minZ+t.maxZ)/2,i=1/0;for(let e of t.geos)e.computeBoundingBox(),i=Math.min(i,e.boundingBox.min.y);for(let e of t.parts)i=Math.min(i,e.matrix.elements[13]);Number.isFinite(i)&&e.peaks.some(e=>{let t=Math.hypot((n-e.x)/e.rx,(r-e.z)/e.rz);if(t>=1)return!1;let a=e.y+e.h*(e.round?Math.sqrt(1-t*t):1-t);return i<a-.04})&&e.removeFootprint(t)}}var vl=[`#2f6fd6`,`#ffffff`,`#e0352b`,`#2fa84f`,`#f5c518`];function yl(e,t,n,r={}){let i=r.post??.22,a=r.sag??.06,o=r.flag??.03,s=[...r.tiedA?[]:[t],...r.tiedB?[]:[n]];for(let t of s)e.add(F(1,1,6),`#6b4a32`,V(t.x,t.y+i/2,t.z,[.007,i,.007]));let c=r.tiedA?t.clone():t.clone().add(new P(0,i-.01,0)),l=r.tiedB?n.clone():n.clone().add(new P(0,i-.01,0)),u=e=>c.clone().lerp(l,e).add(new P(0,-Math.sin(Math.PI*e)*a,0)),d=Math.hypot(n.x-t.x,n.z-t.z),f=-Math.atan2(n.z-t.z,n.x-t.x);for(let t=0;t<12;t++){let n=u(t/12),r=u((t+1)/12);e.add(F(1,1,4),`#d8cfc0`,U(n,r,.0025))}let p=Math.max(3,Math.floor(d/(o*1.25)));for(let t=1;t<p;t++){let n=u(t/p),i=r.colors??vl;e.add(I(),i[t%i.length],V(n.x,n.y-o*.55,n.z,[o,o*1.05,.002],[0,f,(e.rand()-.5)*.25]))}}function bl(e,t,n,r){let i=new Tt(t,!0,`centripetal`),a=i.getLength(),o=r.speed??.25,s=r.gap??.006;e.part(()=>{let e=new Kt,t=[],c=0;for(let i of n){let n=Xs(i.file);if(!n)continue;let a=(n.max.z-n.min.z)*r.scale,o=new Kt,l=n.object;l.scale.setScalar(r.scale),l.position.set(0,-n.min.y*r.scale,-((n.min.z+n.max.z)/2)*r.scale),i.reversed&&(l.rotation.y=Math.PI,l.position.z*=-1),o.add(l),e.add(o),t.push({object:o,back:c+a/2}),c+=a+s}let l=new P;return{object:e,update(e){let n=e*o/a%1;for(let e of t){let t=n-e.back/a;t-=Math.floor(t),i.getPointAt(t,e.object.position),i.getTangentAt(t,l),e.object.rotation.y=Math.atan2(l.x,l.z)}}}})}var xl=new Fe({uniforms:{uTime:Oa,uNight:ka},transparent:!0,depthWrite:!1,side:2,blending:2,fog:!1,vertexShader:`
uniform float uTime;
attribute vec2 aCurtain;
varying vec2 vCurtain;
void main() {
  vCurtain = aCurtain;
  vec3 p = position;
  // Slow folds travelling along the curtain, swinging more at the top.
  float fold = sin(aCurtain.x * 9.0 + uTime * 0.35) * 0.05 + sin(aCurtain.x * 23.0 - uTime * 0.6) * 0.02;
  p.z += fold * (0.4 + aCurtain.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,fragmentShader:`
uniform float uTime;
uniform float uNight;
varying vec2 vCurtain;
void main() {
  float u = vCurtain.x;
  float v = vCurtain.y;
  // Vertical rays that drift and flicker.
  float rays = 0.5 + 0.5 * sin(u * 70.0 + uTime * 0.8 + sin(u * 11.0 - uTime * 0.3) * 4.0);
  rays = 0.35 + 0.65 * pow(rays, 2.5);
  float shimmer = 0.75 + 0.25 * sin(uTime * 1.7 + u * 31.0);
  // A bright lower hem fading up into the dark.
  float hem = smoothstep(0.0, 0.08, v) * (1.0 - smoothstep(0.25, 1.0, v));
  float ends = smoothstep(0.0, 0.18, u) * (1.0 - smoothstep(0.82, 1.0, u));
  vec3 green = vec3(0.25, 1.0, 0.55);
  vec3 violet = vec3(0.55, 0.3, 0.95);
  vec3 col = mix(green, violet, smoothstep(0.45, 1.0, v));
  col *= 1.0 + (1.0 - smoothstep(0.0, 0.2, v)) * 0.8;
  float a = rays * shimmer * hem * ends * uNight * 0.75;
  gl_FragColor = vec4(col, a);
}`});function Sl(e,t){let n=e.length,r=new Float32Array(n*8*3),i=new Float32Array(n*8*2);for(let a=0;a<n;a++)for(let o=0;o<8;o++){let s=o/7,c=e[a],l=(a*8+o)*3;r[l]=c.x,r[l+1]=c.y+s*t,r[l+2]=c.z-s*t*.25,i[(a*8+o)*2]=a/(n-1),i[(a*8+o)*2+1]=s}let a=[];for(let e=0;e<n-1;e++)for(let t=0;t<7;t++){let n=e*8+t,r=n+8;a.push(n,r,n+1,r,r+1,n+1)}let o=new x;return o.setAttribute(`position`,new ke(r,3)),o.setAttribute(`aCurtain`,new ke(i,2)),o.setIndex(a),o}function Cl(e,t,n=.6){let r=(e,n,r,i)=>Array.from({length:40},(a,o)=>{let s=o/39,c=(s-.5)*n;return new P(c,t+Math.sin(s*Math.PI)*.06,e+Math.sin(s*Math.PI*1.6+i)*r)});e.part(()=>{let e=new v(Sl(r(-.55,2,.22,0),n),xl);return e.add(new v(Sl(r(-.8,1.6,.16,1.4),n*.8),xl)),e.renderOrder=10,e.frustumCulled=!1,{object:e,update(){e.visible=ka.value>.01}}})}var Y=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},wl=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(Y(n,r)*(1-o)+Y(n+1,r)*o)*(1-s)+(Y(n,r+1)*(1-o)+Y(n+1,r+1)*o)*s},X=()=>We(1),Z=(e,t,n,r=.003)=>Math.min(e,t,n)<.022||Math.max(e,t,n)<.06?I().clone().scale(e,t,n):L(e,t,n,r);function Tl(e,t,n,r,i,a,o=40){return Array.from({length:o},(s,c)=>{let l=c/o*Math.PI*2,u=1+.07*Math.sin(l*3+a)+.04*Math.sin(l*5+a*2),d=new P(t+Math.cos(l)*r*u,0,n+Math.sin(l)*i*u),f=e.shore?Ps(e.shore,d,.05):d;return new z(f.x,f.z)})}function El(e,t,n,r){let i=r[0]-n[0],a=r[1]-n[1],o=Math.max(0,Math.min(1,((e-n[0])*i+(t-n[1])*a)/(i*i+a*a||1)));return{t:o,d:Math.hypot(e-n[0]-i*o,t-n[1]-a*o)}}function Dl(e,t){let n=t.slope??1.95,r=t.foot??.07,[i,a]=t.rough??[.13,.05],o=t.cell??.027,[s,c,l,u]=t.bounds,d=t.ice??[],f=(t,n)=>e.shore?Ns(e.shore,t,n):1,p=(e,t)=>{let n={r:1/0,h:0,s:0};for(let r=0;r<d.length-1;r++){let i=d[r],a=d[r+1],{t:o,d:s}=El(e,t,i,a),c=i[3]+(a[3]-i[3])*o;s/c<n.r&&(n={r:s/c,h:i[2]+(a[2]-i[2])*o,s:r+o})}return n},m=(e,o)=>{let s=-.05;for(let r of t.ridges){r.length===1&&(s=Math.max(s,r[0][2]-n*Math.hypot(e-r[0][0],o-r[0][1])));for(let t=0;t<r.length-1;t++){let{t:i,d:a}=El(e,o,r[t],r[t+1]);s=Math.max(s,r[t][2]+(r[t+1][2]-r[t][2])*i-n*a)}}s>0&&(s=s*s/(s+r));let c=Math.min(1,Math.max(0,s)*3);s+=(wl(e*15+3,o*15)-.5)*i*c+(wl(e*34,o*34+9)-.5)*a*c;let l=p(e,o);if(l.r<1.5){let e=Math.min(1,Math.max(0,(1.6-l.r)/.6));e=e*e*(3-2*e),s=s*(1-e)+(l.h+.012-.03*l.r*l.r)*e}return Math.min(s,(f(e,o)-.035)*(t.rim??7))},h=Math.round((c-s)/o),g=Math.round((u-l)/o),_=[],v=t.smooth?0:.55;for(let e=0;e<=g;e++)for(let t=0;t<=h;t++){let n=s+t*o+(Y(t,e)-.5)*o*v,r=l+e*o+(Y(e+50,t)-.5)*o*v;_.push([n,m(n,r),r])}let y=t.rock??[`#8d8791`,`#9b959c`,`#7f7a86`],b=t.grassPaint??[`#5aa83a`,`#66b540`,`#74bf48`],S=t.grass??.2,C={rock:{pos:[],col:[],tex:W.rock},snow:{pos:[],col:[],tex:W.plain},grass:{pos:[],col:[],tex:W.ground}},w=new A,T=(n,r,i)=>{if(Math.max(n[1],r[1],i[1])<=0)return;let a=r[0]-n[0],o=r[1]-n[1],s=r[2]-n[2],c=i[0]-n[0],l=i[1]-n[1],u=i[2]-n[2],f=o*u-s*l,m=s*c-a*u,h=a*l-o*c,g=Math.abs(m)/Math.hypot(f,m,h),_=(n[0]+r[0]+i[0])/3,v=(n[1]+r[1]+i[1])/3,x=(n[2]+r[2]+i[2])/3,T=wl(_*11+5,x*11),E=Y(_*91,x*77),ee=p(_,x),D,O;ee.r<1.02?(D=`snow`,O=(ee.s*4.5+ee.r*ee.r*.4)%1<.24?`#a3d7ec`:ee.s>d.length-1.5?`#cbe8f2`:`#eaf6fc`):t.snow!==void 0&&v>t.snow+T*.22&&g>.31-Math.max(0,v-t.snow-.15)*.45?(D=`snow`,O=E<.3?`#e6eff8`:`#f8fbff`):v<S+T*.13&&g>.3?(D=`grass`,O=t.drifts&&wl(_*7+20,x*9)*.8+E*.2>.6?t.drifts[Math.floor(E*t.drifts.length)]:E<.5?b[0]:E<.8?b[1]:b[2]):(D=`rock`,O=y[Math.floor(E*y.length)]),w.set(O);for(let t of[n,r,i])C[D].pos.push(t[0],e.topY+t[1],t[2]),C[D].col.push(w.r,w.g,w.b)};for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=_[e*(h+1)+t],r=_[e*(h+1)+t+1],i=_[(e+1)*(h+1)+t],a=_[(e+1)*(h+1)+t+1];(t+e)%2?(T(n,i,r),T(r,i,a)):(T(n,i,a),T(n,a,r))}let E=o*.5;for(let n of Object.values(C)){if(!n.pos.length)continue;let r=new x;if(r.setAttribute(`position`,new ke(new Float32Array(n.pos),3)),r.setAttribute(`color`,new ke(new Float32Array(n.col),3)),t.smooth){let e=[],t=new P;for(let r=0;r<n.pos.length;r+=3){let i=n.pos[r],a=n.pos[r+2];t.set(m(i-E,a)-m(i+E,a),2*E,m(i,a-E)-m(i,a+E)).normalize(),e.push(t.x,t.y,t.z)}r.setAttribute(`normal`,new ke(new Float32Array(e),3))}else r.computeVertexNormals();e.textured(n.tex,()=>e.bake(r))}return m}function Ol(e,t,n,r,i,a=`#9a8c78`,o=!1){e.textured(W.rock,()=>e.add(j(t,n-.01,r-.012,.004),a)),e.textured(o?W.ground:W.plain,()=>e.add(j(_s(t,1),r-.014,r,.004),i))}function kl(e,t,n,r,i={}){let a=i.floors??2,o=i.w??.14,s=i.d??.11,c=i.h??a*.062,l=i.bays??Math.max(2,Math.round(o/.045)),u=i.wall??K.cream,d=i.trim??`#fff8e8`,f=i.roof??K.terracotta,p=c/a;e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,i.ry??0,0]),()=>{e.textured(i.stone?W.rock:W.plain,()=>e.add(Z(o,c,s,.004),u,V(0,c/2,0))),e.add(Z(o+.006,.008,s+.006,.002),`#9a8c7c`,V(0,.004,0));let t=(t,n,r)=>e.group(n,()=>{let n=r?l:Math.max(1,Math.round(s/o*l)),c=t/n,u=Math.min(.021,c*.5),f=Math.min(.032,p*.52),m=r?Math.floor(n/2):-1;for(let t=0;t<a;t++)for(let a=0;a<n;a++){let o=(a-(n-1)/2)*c;if(t===0&&a===m){let t=Math.min(.046,p*.8);e.add(I(),d,V(o,t/2+.002,.001,[u+.012,t+.004,.006])),e.add(I(),i.door??K.woodDark,V(o,t/2,.0025,[u+.004,t,.006]));continue}if(r&&i.shop&&t===0){e.add(I(),d,V(o,p*.42,.001,[c*.86,p*.62,.005])),e.add(I(),K.windowBlue,V(o,p*.42,.002,[c*.74,p*.5,.006]),`glass`);continue}let s=t*p+p*.56;if(e.add(I(),d,V(o,s,.001,[u+.007,f+.007,.005])),e.add(I(),K.windowBlue,V(o,s,.002,[u,f,.006]),`glass`),e.add(I(),d,V(o,s,.0035,[.0022,f,.005])),i.shutters)for(let t of[-1,1])e.add(I(),i.shutters,V(o+t*(u*.5+.0075),s,.002,[.008,f+.004,.005]));if(i.boxes&&r){e.add(I(),`#8a5530`,V(o,s-f/2-.006,.006,[u+.008,.007,.009]));for(let t=0;t<3;t++)e.add(X(),[`#e2345f`,`#ff7aa8`,`#f05a3c`][(t+a)%3],V(o+(t-1)*u*.42,s-f/2-.001,.008,.005))}}});if(t(o,V(0,0,s/2),!0),t(o,V(0,0,-s/2,1,[0,Math.PI,0]),!1),t(s,V(o/2,0,0,1,[0,Math.PI/2,0]),!1),t(s,V(-o/2,0,0,1,[0,-Math.PI/2,0]),!1),i.awning)for(let t=0;t<8;t++)e.add(I(),t%2?`#fff8ec`:i.awning,V(-o/2+o*(t+.5)/8,p*.86,s/2+.016,[o/8,.004,.036],[.45,0,0]));let n=i.kind??`gable`;if(n===`flat`){for(let[t,n,r,i]of[[0,s/2,o+.008,.008],[0,-s/2,o+.008,.008],[o/2,0,.008,s],[-o/2,0,.008,s]])e.add(I(),f,V(t,c+.006,n,[r,.014,i]));return}let r=i.pitch??.6,m=n===`front`;if(e.group(V(0,c,0,1,[0,m?Math.PI/2:0,0]),()=>{let t=m?s:o,a=m?o:s,c=a/2*Math.tan(r),l=.014,d=(a/2+l)/Math.cos(r);if(n===`hip`){let n=Al(t+.024,a+.024,c);e.add(n,f,V(0,-.002,0));return}let p=new x,h=[-a/2,0,a/2,0,0,c],g=[];for(let e of[-1,1])for(let n=0;n<6;n+=2)g.push(e*(t/2-5e-4),h[n+1],h[n]);p.setAttribute(`position`,new ke(new Float32Array(g),3)),p.computeVertexNormals(),e.textured(i.stone?W.rock:W.plain,()=>e.add(p,u));for(let n of[-1,1]){let o=e=>V(0,Math.tan(r)*(a/4-l/2)+e,n*(a/4+l/2),1,[n*r,0,0]);if(e.add(Z(t+.026,.008,d,.002),f,o(.004)),i.snow)e.add(Z(t+.022,.012,d*.94,.005),`#f8fbff`,o(.012));else{let n=new A(f).multiplyScalar(.82);for(let r=0;r<4;r++)e.add(I(),n,o(.0085).multiply(V(0,0,d*(r/4-.36),[t+.027,.002,.0035])))}}i.snow||e.add(I(),new A(f).multiplyScalar(.72),V(0,c+.012,0,[t+.028,.006,.008]))}),i.chimney){let t=s/2*Math.tan(r);e.add(I(),`#a8614a`,V(o*.28,c+t*.8+.012,-s*.12,[.018,.04,.018])),e.add(I(),i.snow?`#f8fbff`:`#7c4a3a`,V(o*.28,c+t*.8+.034,-s*.12,[.024,.006,.024]))}}))}function Al(e,t,n){let r=Math.max(0,e/2-t/2),i=[-e/2,0,t/2],a=[e/2,0,t/2],o=[e/2,0,-t/2],s=[-e/2,0,-t/2],c=[-r,n,0],l=[r,n,0],u=new x;return u.setAttribute(`position`,new ke(new Float32Array([i,a,l,i,l,c,a,o,l,o,s,c,o,c,l,s,i,c].flat()),3)),u.computeVertexNormals(),u}function jl(e,t={}){for(let n of[-1,1])e.add(F(1,1,6),t.legs??`#3a4152`,V(n*.004,.009,n*.003,[.0033,.018,.0033]));e.add(X(),t.jacket??K.red,V(0,.026,0,[.0085,.012,.0075])),e.add(X(),t.skin??`#c98f66`,V(0,.043,0,.0068)),t.hat&&e.add(X(),t.hat,V(0,.0472,0,[.0074,.0045,.0074])),t.pack===`big`?(e.add(Z(.017,.03,.015,.004),t.packPaint??`#1f6fc4`,V(-.0135,.031,0)),e.add(F(1,1,8),`#e8642c`,V(-.0135,.0495,0,[.005,.02,.005],[Math.PI/2,0,0]))):t.pack&&e.add(Z(.012,.017,.009,.003),t.packPaint??`#3f8f4a`,V(-.0105,.028,0)),t.pole&&e.add(F(1,1,4),`#444a55`,V(.013,.016,.009,[.001,.032,.001],[0,0,-.18]))}function Q(e,t,n,r=1.3){n.forEach(([n,i,a,o],s)=>e.group(V(n,t,i,r,[0,a,0]),()=>jl(e,{jacket:o,legs:[`#3a4152`,`#5a4a3c`,`#2d3a55`][s%3],hat:[`#4a2f20`,`#2a2018`,`#d8b25a`,`#7a4a28`][s%4]})))}function Ml(e,t,n,r,i=.09,a=`#3a3f48`){e.add(F(1,1,6),a,V(t,n+i/2,r,[.0028,i,.0028])),e.add(F(1,1,8),a,V(t,n+.004,r,[.007,.008,.007])),e.add(X(),`#ffe9a8`,V(t,n+i,r,[.009,.01,.009]),`glass`),e.add(R(8),a,V(t,n+i+.007,r,[.009,.008,.009]))}function Nl(e,t,n,r,i=K.red,a=1){e.group(V(t,n,r,a),()=>{e.add(F(1,1,6),`#d8c8a8`,V(0,.035,0,[.002,.07,.002])),e.add(F(1,1,12),`#f4ead6`,V(0,.024,0,[.016,.003,.016])),e.add(F(.08,1,8),i,V(0,.07,0,[.036,.018,.036]));for(let t=0;t<3;t++)e.add(F(1,1,8),K.woodDark,V(Math.cos(t*2.1)*.026,.007,Math.sin(t*2.1)*.026,[.006,.014,.006]))})}function Pl(e,t,n,r=.02){let i=[],a=[];for(let a=0;a<=16;a++)for(let o=0;o<=28;o++){let s=o/28*2-1,c=a/16*2-1,l=Math.min(1,Math.min(1-Math.abs(c),(1-Math.abs(s))*e/t));i.push(s*e/2,n*l**1.35+r*Math.abs(s)**6*Math.abs(c)**4,c*t/2)}for(let e=0;e<16;e++)for(let t=0;t<28;t++){let n=e*29+t;a.push(n,n+28+1,n+1,n+1,n+28+1,n+28+2)}let o=new x;return o.setAttribute(`position`,new ke(new Float32Array(i),3)),o.setIndex(a),o.computeVertexNormals(),o}function Fl(e,t,n,r={}){let i=r.sag??.03,a=r.n??9,o=r.colors??[`#ffe39a`],s=e=>t.clone().lerp(n,e).add(new P(0,-Math.sin(Math.PI*e)*i,0));for(let t=0;t<a;t++)e.add(F(1,1,4),`#4a4038`,U(s(t/a),s((t+1)/a),.0013));for(let t=1;t<a;t++){let n=s(t/a);e.add(X(),o[t%o.length],V(n.x,n.y-.006,n.z,r.size??.006),`glass`)}}function Il(e,t,n,r,i,a,o,s=0){e.textured(W.rock,()=>{e.add(ft(e.rand,9,6,.55),o,V(t,n,r,[i,a,i*.8],[0,e.rand()*6,s])),e.add(ft(e.rand,7,4,.5),o,V(t+i*.55,n,r+i*.2,[i*.6,a*.55,i*.5],[0,e.rand()*6,-s])),e.add(ft(e.rand,7,4,.5),o,V(t-i*.6,n,r+i*.25,[i*.55,a*.32,i*.5],[0,e.rand()*6,s]))})}function Ll(e,t,n,r,i,a=.12,o=.05,s=!1){let c=o*.62,l=i.length;e.add(F(1,1,6),`#e4dfd4`,V(t,n+a/2,r,[.0022,a,.0022])),e.add(X(),`#e8b83a`,V(t,n+a+.002,r,.0045)),i.forEach((i,u)=>e.add(I(),i,s?V(t+o/2,n+a-(u+.5)*c/l,r,[o,c/l,.002]):V(t+(u+.5)*o/l,n+a-c/2,r,[o/l,c,.002])))}function Rl(e,t,n,r,i,a=!1){for(let o=0;o<t.length-1;o++){let s=t[o],c=t[o+1],l=s.distanceTo(c),u=-Math.atan2(c.z-s.z,c.x-s.x),d=s.clone().add(c).multiplyScalar(.5);if(e.textured(W.rock,()=>e.add(I(),i,V(d.x,d.y+n/2,d.z,[l+r*.5,n,r],[0,u,0]))),!a)continue;let f=Math.max(1,Math.round(l/.032));for(let t=0;t<f;t++){let a=s.clone().lerp(c,(t+.5)/f);e.add(I(),new A(i).lerp(new A(`#ffffff`),.18),V(a.x,a.y+n+.007,a.z,[l/f*.55,.015,r],[0,u,0]))}}}function zl(e,t,n,r,i,a=0){let o=(Y(a,9)-.5)*.12;e.add(F(.65,1,6),`#a07850`,V(t+o*i*.5,n+i/2,r,[.0064,i,.0064],[0,0,-o]));let s=t+o*i,c=n+i;e.add(X(),`#b08a58`,V(s,c-.014,r,[.0135,.022,.0135]));for(let t=0;t<16;t++){let n=[.55,.05,-.45][t%3];e.add(R(3),[`#6cc04c`,`#55a844`,`#468f3a`][t%3],V(s,c,r,[.017,.07,.005],[Math.PI/2-n,t*.98+a,0]))}}var Bl=e=>e.map(([e,t])=>new z(e,t)),Vl=(e,t,n,r,i=0)=>Bl([[-n/2,r/2],[n/2,r/2],[n/2,-r/2],[-n/2,-r/2]].map(([n,r])=>[e+n*Math.cos(i)+r*Math.sin(i),t-n*Math.sin(i)+r*Math.cos(i)]));function Hl(e,t,n,r,i=.006){e.add(j(t,n-.012,n+i,.002),r)}function Ul(e,t,n,r,i={}){let a=i.wall??`#e6e2d8`,o=i.glass??`#5f9cc4`,s=i.skin??`grid`,c=0;return e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,i.ry??0,0]),()=>{let t=i.w??.11,n=i.d??.1,r=[[i.h??.4,1],...i.tiers??[]];e.add(Z(t+.012,.014,n+.012,.002),`#a9a59c`,V(0,.007,0)),r.forEach(([l,u],d)=>{let f=t*u,p=n*u;e.add(Z(f,l,p,.003),s===`curtain`?o:a,V(0,c+l/2,0),s===`curtain`?`glass`:`solid`);let m=Math.max(1,Math.round(l/.032)),h=l/m;for(let[t,n,r]of[[f,p/2,0],[p,f/2,Math.PI/2],[f,p/2,Math.PI],[p,f/2,-Math.PI/2]])e.group(V(0,c,0,1,[0,r,0]),()=>{let c=Math.max(2,Math.round(t/.024)),u=t/c;if(s===`curtain`){for(let r=0;r<=c;r++)e.add(I(),a,V(-t/2+r*u,l/2,n,[.0022,l,.004]));for(let r=1;r<=m;r++)e.add(I(),a,V(0,r*h-.001,n,[t,.003,.005]))}else for(let a=0;a<m;a++){let l=(a+.55)*h;if(s===`bands`)e.add(I(),o,V(0,l,n,[t*.94,h*.52,.004]),`glass`);else for(let r=0;r<c;r++)e.add(I(),o,V(-t/2+(r+.5)*u,l,n,[u*.6,h*.6,.004]),`glass`);i.balconies&&r===0&&a&&e.add(I(),i.balconies,V(0,a*h,n+.008,[t*.96,.006,.018]))}});c+=l;let g=new A(a).multiplyScalar(.93);for(let t of[-1,1])e.add(I(),g,V(0,c+.004,t*p/2,[f+.004,.01,.005])),e.add(I(),g,V(t*f/2,c+.004,0,[.005,.01,p]));if(d<r.length-1)return;let _=i.top??`plant`;if(_===`plant`)e.add(Z(f*.42,.022,p*.4,.002),`#b8bcc0`,V(-f*.12,c+.011,-p*.1)),e.add(I(),`#8e959b`,V(f*.25,c+.007,p*.18,[f*.2,.014,p*.2]));else if(_===`pad`)e.add(F(1,1,16),`#7f868c`,V(0,c+.005,0,[f*.36,.01,f*.36])),e.add(F(1,1,16),`#f3f3ee`,V(0,c+.0105,0,[f*.25,.002,f*.25])),e.add(F(1,1,16),`#7f868c`,V(0,c+.011,0,[f*.2,.0024,f*.2]));else if(_===`tank`){for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.add(I(),`#5a4636`,V(t*.009,c+.01,n*.009,[.0025,.02,.0025]));e.add(F(1,1,10),`#8a5f40`,V(0,c+.033,0,[.0155,.028,.0155])),e.add(R(10),`#5a4030`,V(0,c+.047,0,[.0175,.013,.0175]))}else if(_===`garden`)for(let t=0;t<6;t++)e.add(X(),t%2?`#5cab42`:`#78c052`,V((Y(t,3)-.5)*f*.7,c+.008,(Y(t,7)-.5)*p*.7,.013))})})),n+c}function Wl(e,t=K.red,n={}){let r=n.kind??`hatch`,i=r===`sport`?.8:1;if(e.add(Z(.082,.018*i,.036,.005),t,V(0,.0165*i+.002,0)),r===`van`)e.add(Z(.07,.026,.035,.004),t,V(-.005,.036,0)),e.add(I(),`#bfe0f0`,V(.0305,.038,0,[.002,.013,.028]),`glass`),e.add(I(),`#bfe0f0`,V(.016,.039,0,[.022,.011,.036]),`glass`);else{let n=r===`pickup`?.008:-.006,a=r===`pickup`?.026:.044;e.add(Z(a,.015*i,.031,.005),`#26384a`,V(n,.0325*i,0),`glass`),e.add(Z(a*.8,.004,.029,.002),t,V(n-.001,.0405*i,0))}r===`taxi`&&e.add(I(),`#fff3c0`,V(-.006,.0455,0,[.006,.006,.016]),`glass`);for(let t of[-.025,.026])e.add(F(1,1,10),`#26262b`,V(t,.0085,0,[.0085,.038,.0085],[Math.PI/2,0,0]));for(let t of[-1,1])e.add(I(),`#fff6d2`,V(.041,.019*i,t*.012,[.002,.005,.007]),`glass`),e.add(I(),`#d8342c`,V(-.041,.019*i,t*.012,[.002,.004,.007]),`glass`)}function Gl(e,t=`#2f74c8`,n=1,r=`#f6f3ea`){let i=.036*n+.008;e.add(Z(.15,i,.042,.005),t,V(0,.01+i/2,0));for(let r=0;r<n;r++){e.add(I(),`#a9d2e8`,V(.002,.034+r*.036,0,[.136,.014,.0435]),`glass`);for(let n=0;n<6;n++)e.add(I(),t,V(-.055+n*.0225,.034+r*.036,0,[.003,.014,.0445]));e.add(I(),`#a9d2e8`,V(.0745,.034+r*.036,0,[.002,.016,.034]),`glass`)}e.add(I(),r,V(0,.0215,0,[.151,.003,.0432]));for(let t of[-.045,.046])e.add(F(1,1,10),`#26262b`,V(t,.0095,0,[.0095,.044,.0095],[Math.PI/2,0,0]))}function Kl(e,t,n=.09,r={}){if(J(e,t,n,r.paint??`#5f646d`,{fit:r.fit,reach:r.reach}),e.roads.push({line:Ms(e,t,n,{reach:r.reach,fit:r.fit}),width:n}),r.dash===null)return;let i=e.shore;for(let n=0;n<t.length-1;n++){let a=t[n],o=t[n+1],s=Math.max(1,Math.round(a.distanceTo(o)/.07));for(let a=0;a<s;a++){let o=ql(t,n,(a+.5)/s),c=ql(t,n,(a+.6)/s);i&&Ns(i,o.x,o.z)<.03||e.add(I(),r.dash??`#f3e6b8`,V(o.x,o.y+.0022,o.z,[.03,.001,.0035],[0,-Math.atan2(c.z-o.z,c.x-o.x),0]))}}}function ql(e,t,n){let r=t=>e[Math.max(0,Math.min(e.length-1,t))],[i,a,o,s]=[r(t-1),r(t),r(t+1),r(t+2)],c=(e,t,r,i)=>t+.5*n*(r-e+n*(2*e-5*t+4*r-i+n*(3*(t-r)+i-e)));return H(c(i.x,a.x,o.x,s.x),c(i.y,a.y,o.y,s.y),c(i.z,a.z,o.z,s.z))}function Jl(e,t,n,r={}){let i=n.length>2?n.slice(1,-1):n,a=(e,t)=>{let n=0,r=1/0;return e.forEach((e,i)=>{let a=Math.hypot(e.x-t.x,e.z-t.z);a<r&&([r,n]=[a,i])}),{i:n,d:r}},o=(e,t)=>{let n=e[Math.max(0,t-1)],r=e[Math.min(e.length-1,t+1)],i=Math.hypot(r.x-n.x,r.z-n.z)||1;return{x:-(r.z-n.z)/i,z:(r.x-n.x)/i}},s=e=>i.reduce((t,n)=>t+a(e,n).d,0)/i.length,c=e.roads.filter(e=>e.line.length>3).sort((e,t)=>s(e.line)-s(t.line))[0];if(!c||s(c.line)>c.width)return us(e,t,n,{speed:r.speed});let{line:l,width:u}=c,d=0;for(let e of i){let{i:t}=a(l,e),n=o(l,t);d+=((e.x-l[t].x)*n.x+(e.z-l[t].z)*n.z)/i.length}d=Math.max(-u*.34,Math.min(u*.34,d));let f=l.map((e,t)=>{let n=o(l,t);return H(e.x+n.x*d,e.y+.002,e.z+n.z*d)});a(l,n[0]).i>a(l,n[n.length-1]).i&&f.reverse(),us(e,t,f,{speed:r.speed})}var Yl=e=>j([new z(e[0],-e[1]),new z(e[2],-e[3]),new z(e[4],-e[5])],-8e-4,8e-4,0).rotateX(Math.PI/2);function Xl(e,t=`#fffaf0`,n=`#ffffff`,r=`#f05a3c`){e.add(j(Bl([[.078,0],[.034,.022],[-.058,.02],[-.058,-.02],[.034,-.022]]),-.02,.022,.004,.2),t),e.add(I(),`#b98a5a`,V(-.012,.0225,0,[.07,.002,.026])),e.add(F(1,1,5),`#dfe3e6`,V(.01,.11,0,[.002,.18,.002])),e.add(Yl([.006,.035,-.055,.035,.008,.198]),n),e.add(Yl([.016,.032,.073,.027,.012,.175]),r)}function Zl(e,t=`#2f86b8`,n=`#c9955c`){let r=Bl([[.06,0],[.03,.018],[-.045,.017],[-.052,0],[-.045,-.017],[.03,-.018]]);e.add(j(r,-.012,.016,.003,.25),t),e.add(j(r.map(e=>e.clone().multiplyScalar(.84)),.012,.0168,0),n);for(let t of[-.022,.012])e.add(I(),`#8a5a36`,V(t,.019,0,[.008,.003,.031]))}function Ql(e,t,n,r,i=`#e2542c`,a={}){let o=a.goods??[`#e0412f`,`#ffd23f`,`#7cc04a`,`#f47a2c`];e.footprint(`prop`,()=>e.group(V(t,n,r,a.s??1,[0,a.ry??0,0]),()=>{e.add(Z(.07,.022,.03,.002),`#b07440`,V(0,.014,0));for(let t=0;t<6;t++)e.add(X(),o[t%o.length],V(-.027+t*.011,.028,.002,.0058));for(let t of[-1,1])e.add(F(1,1,4),`#e4dfd4`,V(t*.033,.035,-.012,[.0016,.07,.0016]));for(let t=0;t<6;t++)e.add(I(),t%2?`#fff8ec`:i,V(-.03+t*.0122,.066,.002,[.0122,.003,.046],[.3,0,0]))}))}function $l(e,t,n,r,i=0,a=`#b98a5a`){e.group(V(t,n,r,1,[0,i,0]),()=>{e.add(I(),a,V(0,.014,0,[.05,.004,.015])),e.add(I(),a,V(0,.023,-.008,[.05,.012,.003]));for(let t of[-1,1])e.add(I(),`#4a4a50`,V(t*.02,.006,0,[.003,.014,.012]))})}function eu(e,t,n,r,i=.12,a=0,o=[`#6aa842`,`#7dbb4c`,`#5b9a3a`]){e.add(F(.7,1,5),`#8a6242`,V(t,n+i*.25,r,[i*.05,i*.5,i*.05]));let s=a*1.7;for(let[c,l,u,d]of[[0,.76,0,.27],[.17,.62,.08,.21],[-.16,.64,-.05,.21],[.01,.6,-.17,.19]])e.add(X(),o[(a+(l>.7?0:1))%o.length],V(t+(c*Math.cos(s)+u*Math.sin(s))*i,n+l*i,r+(u*Math.cos(s)-c*Math.sin(s))*i,d*i,[0,s,0]))}function tu(e,t,n,r,i=.14,a=0,o=!1,s=`#3f7f42`){e.add(F(1,1,5),`#6e4a30`,V(t,n+i*.09,r,[i*.045,i*.18,i*.045]));let c=new A(s).multiplyScalar(.9+Y(a,5)*.25);for(let s=0;s<4;s++){let l=i*(.27-s*.058),u=n+i*(.14+s*.2);e.add(R(7),c,V(t,u,r,[l,i*.32,l],[0,a+s,0])),o&&e.add(R(7),`#f8fbff`,V(t,u+i*.085,r,[l*.78,i*.25,l*.78],[0,a+s,0]))}}function nu(e,t,n,r,i=.16,a=`#3f7a3a`){e.add(F(1,1,5),`#6e4a30`,V(t,n+i*.05,r,[i*.03,i*.1,i*.03])),e.add(X(),a,V(t,n+i*.52,r,[i*.115,i*.48,i*.115])),e.add(R(7),a,V(t,n+i*.6,r,[i*.095,i*.42,i*.095]))}function ru(e,t,n,r,i=.17){e.add(F(.7,1,6),`#8a5a38`,V(t,n+i*.38,r,[i*.045,i*.78,i*.045])),e.add(X(),`#4d8f3c`,V(t,n+i*.84,r,[i*.42,i*.17,i*.4])),e.add(X(),`#5da346`,V(t+.01,n+i*.92,r+.01,[i*.28,i*.12,i*.26]))}function iu(e,t,n,r,i={}){let a=i.seed??1,o=i.gap??.05,s=i.clear??.03,c=e.footprints.filter(e=>e.kind===`structure`),l=[];for(let u=0;u<t;u++){let t=n[0]+Y(u,a)*(n[1]-n[0]),d=n[2]+Y(u,a+31)*(n[3]-n[2]);e.shore&&Ns(e.shore,t,d)<(i.coast??.07)||i.clump&&wl(t*5+a,d*5)<i.clump||c.some(e=>t>e.minX-s&&t<e.maxX+s&&d>e.minZ-s&&d<e.maxZ+s)||i.keep&&!i.keep(t,d)||l.some(([e,n])=>Math.hypot(e-t,n-d)<o)||(l.push([t,d]),r(t,d,u))}}var $=(e,t)=>(n,r)=>{for(let i=0;i<e.length-1;i++){let a=e[i],o=e[i+1],s=o.x-a.x,c=o.z-a.z,l=Math.max(0,Math.min(1,((n-a.x)*s+(r-a.z)*c)/(s*s+c*c||1)));if(Math.hypot(n-a.x-s*l,r-a.z-c*l)<t)return!1}return!0},au=(e,t=.03)=>(n,r)=>!bs(e,n,r)&&Ns(e,n,r)<-t;function ou(e,t,n,r,i){let a=i.d??.04,o=i.w/i.n,s=o*.33,c=i.wall??K.cream;e.group(V(t,n,r,1,[0,i.ry??0,0]),()=>{e.add(Z(i.w,i.h,a,.003),c,V(0,i.h/2,0)),e.add(I(),new A(c).lerp(new A(`#ffffff`),.3),V(0,i.h+.002,0,[i.w+.008,.007,a+.01]));for(let t=0;t<i.n;t++){let n=-i.w/2+(t+.5)*o,r=i.h*.78-s,c=i.lit?`glass`:`solid`;e.add(I(),i.dark??`#5a4638`,V(n,r/2,a/2,[s*2,r,.004]),c),e.add(F(1,1,12),i.dark??`#5a4638`,V(n,r,a/2,[s,.004,s],[Math.PI/2,0,0]),c)}})}function su(e,t,n,r,i,a,o={}){let s=o.drumH??i*.7,c=o.tall??1,l=o.drum??K.cream;e.add(F(1,1,20),l,V(t,n+s/2,r,[i*.94,s,i*.94]));for(let a=0;a<10;a++){let o=a/10*Math.PI*2+.31;e.add(I(),K.windowBlue,V(t+Math.cos(o)*i*.94,n+s*.5,r+Math.sin(o)*i*.94,[.003,s*.6,i*.2],[0,-o,0]),`glass`)}e.add(F(1,1,20),l,V(t,n+s,r,[i*1.05,i*.08,i*1.05])),e.add(jt(),a,V(t,n+s,r,[i,i*c,i]));let u=new A(a).multiplyScalar(.82);for(let a=0;a<8;a++){let o=a/8*Math.PI*2,l=Array.from({length:6},(e,t)=>{let n=t/5*1.45;return new P(Math.cos(o)*Math.cos(n)*i*1.005,Math.sin(n)*i*c*1.005,Math.sin(o)*Math.cos(n)*i*1.005)});e.add(N(l,i*.025,4),u,V(t,n+s,r))}let d=n+s+i*c;return e.add(F(1,1,8),l,V(t,d+i*.1,r,[i*.17,i*.28,i*.17])),e.add(R(8),a,V(t,d+i*.24,r,[i*.2,i*.24,i*.2])),e.add(F(1,1,4),o.finial??`#e8b83a`,V(t,d+i*.55,r,[i*.02,i*.24,i*.02])),d+i*.67}var cu=`#c8102e`;function lu(e){vs(e,{radius:.98,top:`#86c64c`});let t=Dl(e,{ridges:[[[-.86,-.3,.2],[-.66,-.5,.46],[-.42,-.58,.74],[-.2,-.62,.5],[.02,-.62,.36],[.24,-.62,.52],[.46,-.56,.86],[.66,-.46,.5],[.84,-.26,.22]],[[-.42,-.58,.74],[-.38,-.36,.42],[-.3,-.2,.16]],[[.46,-.56,.86],[.5,-.36,.5],[.44,-.22,.2]],[[.24,-.62,.52],[.18,-.42,.26]]],bounds:[-.98,.98,-.96,.06],slope:1.75,foot:.09,snow:.44,grass:.24,rough:[.12,.06],rock:[`#a9a6a4`,`#97959a`,`#b7b1aa`],grassPaint:[`#5f9f3c`,`#74b044`,`#83bd4c`]}),n=(e,n)=>q+Math.max(0,t(e,n)),r=q+.012,i=[H(-.98,r,.38),H(-.62,r,.45),H(-.22,r,.5),H(-.05,r,.7),H(-.04,r,.98)];As(e,i,.13,`#5cc0b4`,.9,`#b9ad98`);let a=[`#f2a7a0`,`#f6cf6a`,`#8fc9a8`,`#f5ead2`,`#e88a5c`,`#9cc3e0`,`#e9b7cf`];for(let t=0;t<7;t++)kl(e,-.82+t*.099,q,.255+t*.0155,{w:.096,d:.1,floors:t%3==1?3:2,h:(t%3==1?.14:.105)+Y(t,2)*.015,bays:3,ry:-.15,kind:t%2?`front`:`gable`,pitch:.75,wall:a[t],roof:[`#a8523a`,`#7c4a3a`,`#b8603f`][t%3],shutters:t%2?`#4a7a5a`:void 0,boxes:t%2==0,door:`#5a3a28`});kl(e,-.38,q,.06,{w:.15,d:.1,floors:3,h:.17,bays:4,wall:`#f7efe0`,roof:`#9a4a34`,pitch:.7,door:`#5a3a28`}),e.group(V(-.38,q,.125),()=>{e.add(Z(.052,.13,.026,.002),`#efe0c0`,V(0,.065,0));for(let t of[.05,.1])e.add(I(),K.windowBlue,V(0,t,.0135,[.038,.022,.002]),`glass`);e.add(I(),`#f5b921`,V(0,.143,.002,[.066,.006,.05],[.7,0,0]),`glass`);for(let t=0;t<4;t++)e.add(I(),`#c98a1e`,V(0,.1295+t*.0095,.0185-t*.0112,[.066,.002,.002],[.7,0,0]))}),e.footprint(`structure`,()=>{let[t,n]=[-.64,.05];e.add(Z(.13,.1,.13,.003),`#f4e8cc`,V(t,q+.05,n-.02)),su(e,t,q+.1,n-.03,.05,`#5fa58a`,{drum:`#f4e8cc`});for(let r of[-1,1]){e.add(Z(.042,.19,.042,.002),`#f8eed6`,V(t+r*.05,q+.095,n+.05,[1,1.25,1]));for(let i of[.07,.15])e.add(I(),i>.1?`#3a2c28`:K.windowBlue,V(t+r*.05,q+i,n+.072,[.015,.03,.002]),i>.1?`solid`:`glass`);e.add(X(),`#5fa58a`,V(t+r*.05,q+.225,n+.05,[.025,.028,.025])),e.add(R(8),`#5fa58a`,V(t+r*.05,q+.247,n+.05,[.01,.034,.01]))}e.add(I(),`#5a3a28`,V(t,q+.025,n+.046,[.024,.05,.004]))});let[o,s]=[-.4,-.42],c=n(o,s),l=H(-.2,q+.09,.03),u=H(o+.03,c+.075,s+.02);for(let[t,n,r]of[[-.2,q,.03],[o,c-.03,s]])e.footprint(`structure`,()=>{e.add(Z(.09,.09,.07,.006),`#eef2f4`,V(t,n+.045,r)),e.add(I(),K.windowBlue,V(t,n+.055,r+.034,[.074,.032,.006]),`glass`),e.add(Z(.106,.012,.09,.004),`#dfe8ee`,V(t,n+.095,r,1,[.08,0,.06]))});let d=.03,f=e=>l.clone().lerp(u,e).add(H(0,-Math.sin(Math.PI*e)*d,0));for(let t=0;t<10;t++)e.add(F(1,1,4),`#4a4f58`,U(f(t/10),f((t+1)/10),.0022));Pc(e,l,u,d,cu),e.footprint(`structure`,()=>e.group(V(-.3,q,.49,1,[0,0,0]),()=>{e.add(Z(.055,.012,.21,.002),`#8d7a66`,V(0,.035,0));for(let t of[-1,1]){e.add(I(),`#2f7a5a`,V(t*.026,.056,0,[.003,.003,.21]));for(let n=0;n<9;n++)e.add(I(),`#2f7a5a`,V(t*.026,.047,-.1+n*.025,[.0025,.02,.0025]))}for(let t of[-1,1])e.add(Z(.055,.03,.02,.002),`#b9ad98`,V(0,.015,t*.095))})),Q(e,q+.04,[[-.3,.46,1.5,`#e2345f`],[-.31,.53,-1.5,`#ffd23f`]],1.15);let p=[H(-.3,q+.006,.61),H(-.34,q+.006,.7),H(-.52,q+.006,.74),H(-.7,q+.006,.62)];J(e,p,.045,`#d3bd92`,{reach:.02});let m=(t,n,r,i=.13)=>{kl(e,t,q,n,{w:i,d:.12,floors:2,h:.1,bays:3,ry:r,kind:`front`,pitch:.42,wall:`#a8703f`,trim:`#fff4dc`,roof:`#6e4a34`,boxes:!0,stone:!1,door:`#5a3420`,chimney:!0}),e.group(V(t,q,n,1,[0,r,0]),()=>{e.add(Z(i+.008,.045,.126,.002),`#fbf5e8`,V(0,.0225,0)),e.add(I(),`#7c4e2c`,V(0,.057,.072,[i*.92,.005,.02]));for(let t=0;t<9;t++)e.add(X(),t%2?`#e2345f`:`#ff7a9a`,V(-i*.42+t*i*.84/8,.066,.081,.0065));for(let t of[-1,1])e.add(I(),K.windowBlue,V(t*i*.28,.025,.064,[.02,.022,.003]),`glass`);e.add(I(),`#5a3420`,V(0,.019,.064,[.02,.036,.003]))})};m(-.62,.7-.06+.02,.25,.12),m(-.44,.83,.1,.12);let h=_s(Ve(.31,.185,40),1,.45,.4).map((e,t)=>e.multiplyScalar(1+Math.sin(t*.9)*.018));Cs(e,h,q,`#3fa9b8`,{paint:`#cdbf9a`,width:.045}),[[.24,.11,.09,.2,`#a8703f`],[.345,.085,.085,.1,`#f6e2a8`],[.62,.09,.085,-.1,`#f2c6b0`],[.72,.14,.085,-.4,`#a8703f`],[.3,-.02,.08,.1,`#f5ead2`],[.6,-.02,.08,-.1,`#8f5f38`],[.7,.02,.075,-.25,`#cfe0c4`]].forEach(([t,r,i,a,o],s)=>{let c=n(t,r);e.add(Z(i+.02,c-q+.03,.11,.003),`#a39a8c`,V(t,q+(c-q)/2-.013,r,1,[0,a,0])),kl(e,t,c,r,{w:i,d:.09,floors:2+s%2,h:.1+s%2*.03,bays:2,ry:a,kind:`front`,pitch:.85,wall:o,roof:[`#5a4238`,`#7a4a38`][s%2],boxes:!0,shutters:s%3?void 0:`#3f7f5a`,door:`#4a3020`,chimney:s%2==0})}),is(e,H(.33,q+.24,.05),{height:.18,size:.014,count:5}),e.footprint(`structure`,()=>e.group(V(.485,q,.1),()=>{e.add(Z(.07,.07,.11,.003),`#f6f1e4`,V(0,.035,-.03));for(let t of[-1,1])e.add(Z(.052,.006,.12,.002),`#5a4a48`,V(t*.02,.09,-.03,1,[0,0,-t*.86]));e.add(Z(.04,.14,.04,.002),`#fbf7ec`,V(0,.07,.036));for(let t of[-1,1])e.add(I(),`#3a2c28`,V(t*.008,.118,.057,[.007,.02,.002]));e.add(F(1,1,12),`#fffaf0`,V(0,.09,.057,[.011,.003,.011],[Math.PI/2,0,0])),e.add(I(),`#2a2420`,V(0,.093,.0592,[.0016,.009,.001])),e.add(R(4),`#4f5a55`,V(0,.14,.036,[.031,.045,.031],[0,Math.PI/4,0])),e.add(R(8),`#4f5a55`,V(0,.16,.036,[.012,.12,.012])),e.add(I(),`#5a3420`,V(0,.018,.057,[.014,.034,.002]))})),wc(e,(e,t)=>bs(h,e,t),H(.42,q+.022,.66),H(.43,q+.022,.44),.1,{width:.045,floor:q-.03}),ps(e,G.model(e=>Zl(e,`#c8102e`)),.5,q+.016,.5,{ry:1.3,amp:.002,roll:.03}),ps(e,G.model(e=>Zl(e,`#8a5a36`)),.36,q+.016,.47,{ry:1.8,amp:.002,roll:.03});let g=G.model(e=>{e.group(V(0,0,0,1.15),()=>Zl(e,`#fffaf0`)),e.add(Z(.055,.02,.026,.002),`#cfe4ee`,V(-.004,.03,0),`glass`),e.add(Z(.07,.004,.034,.002),cu,V(-.004,.042,0))});Fc(e,[H(.2,q+.016,.38),H(.45,q+.016,.32),H(.7,q+.016,.38)],g,{from:.1,to:.9,speed:.035,y:q+.016});for(let[t,n,r]of[[.6,.46,.4],[.64,.44,.9]])e.group(V(t,q+.013,n,1,[0,r,0]),()=>{e.add(X(),`#ffffff`,V(0,.004,0,[.012,.007,.008])),e.add(F(1,1,5),`#ffffff`,V(.011,.014,0,[.002,.018,.002],[0,0,-.2])),e.add(X(),`#ffffff`,V(.0145,.0235,0,.0035))});let _=-.34;Il(e,.16,n(.16,_)-.05,_,.075,.27,`#a39f9c`);let v=H(.18,n(.16,_)+.2,_),y=H(.43000000000000005,Math.max(n(.43000000000000005,_)+.02,n(.19,_)+.36),_);for(let t of[-1,1])e.add(F(1,1,4),`#d8433a`,U(v.clone().add(H(0,0,t*.011)),y.clone().add(H(0,0,t*.011)),.002));for(let t=0;t<=22;t++){let n=v.clone().lerp(y,t/22);e.add(I(),`#eef0f2`,V(n.x,n.y,n.z,[.0025,.0025,.024]))}for(let t=0;t<5;t++){let n=v.clone().lerp(y,.1+t*.19);e.group(V(n.x,n.y,n.z,1,[0,0,-.45]),()=>jl(e,{jacket:[`#ffd23f`,`#e2345f`,`#2b78c4`,`#f47a2c`,`#3cc9b7`][t],hat:[`#ffffff`,`#f47a2c`,`#ffd23f`][t%3],pack:`pack`}))}let b=[H(.08,q+.006,.93),H(.1,q+.006,.66),H(.08,q+.006,.4),H(-.02,q+.006,.2),H(.06,q+.006,.02)];J(e,b,.045,`#d3bd92`),[[.1,.62,1.57,`#f47a2c`],[.09,.54,1.6,`#2b78c4`]].forEach(([t,n,r,i],a)=>e.group(V(t,q+.006,n,1.5,[0,r,0]),()=>jl(e,{jacket:i,pack:`big`,packPaint:a?`#3f8f4a`:`#c8102e`,pole:!0})));let x=(t,n,r,i)=>e.group(V(t,q,n,1.1,[0,r,0]),()=>{e.add(Z(.05,.024,.022,.006),i,V(0,.028,0)),e.add(Z(.018,.016,.014,.003),i,V(.033,.036,0)),e.add(I(),`#f3e4d6`,V(.043,.033,0,[.004,.009,.012])),e.add(X(),`#e8b83a`,V(.028,.021,0,.004));for(let t of[-1,1]){e.add(I(),`#f3ead0`,V(.031,.047,t*.008,[.003,.008,.002],[t*.5,0,0]));for(let n of[-1,1])e.add(I(),i,V(n*.018,.009,t*.007,[.005,.018,.005]))}});x(.26,.76,.5,`#9a6a44`),x(.36,.83,2.7,`#b98a62`),x(.2,.86,-.4,`#8a5a3a`),x(-.2,.84,.2,`#a8764c`),m(.6,.72,-.35,.14);for(let[t,n,r]of[[.47,.75,cu],[.52,.82,`#ffffff`],[-.18,.21,cu],[-.12,.27,`#f0b02c`]])Nl(e,t,q,n,r,1);Q(e,q,[[.45,.8,1,`#3cc9b7`],[.56,.84,2,`#ffd23f`],[-.16,.26,0,`#2b78c4`],[-.36,.22,1.6,`#ffffff`],[-.3,.2,2.5,`#e2345f`],[.02,.3,-1,`#8a4fc0`]],1.2),Ll(e,.02,q,.12,[cu,`#ffffff`,cu],.18,.075,!0),Ll(e,.7,q,.77,[cu,`#ffffff`,cu],.14,.055,!0);for(let[t,n]of[[-.02,.52],[.04,.82],[.14,.44],[-.1,.38]])Ml(e,t,q,n,.085);Fl(e,H(-.45,q+.13,.17),H(-.2,q+.1,.08),{n:10}),$l(e,.32,q,.66,.2),iu(e,330,[-.92,.92,-.62,.1],(t,r,i)=>tu(e,t,n(t,r)-.012,r,.075+Y(i,8)*.05,i),{gap:.042,clear:.015,keep:(e,n)=>t(e,n)<.24&&t(e,n)>.012&&!(Math.abs(e+.28)<.05&&n>-.3)});let S=[$(b,.06),$(i,.11),$(p,.055),au(h,.05)];iu(e,240,[-.92,.92,-.16,.92],(t,n,r)=>r%3?tu(e,t,q,n,.08+Y(r,4)*.04,r):eu(e,t,q,n,.085,r),{seed:5,gap:.05,clump:.3,clear:.02,keep:(e,n)=>S.every(t=>t(e,n))&&!(e>.14&&e<.56&&n>.6&&n<.9)&&t(e,n)<.01})}function uu(e){vs(e,{radius:.97,top:`#8ccb55`});let t=q,n=[H(-.98,t+.006,.3),H(-.45,t+.006,.31),H(.1,t+.006,.33),H(.55,t+.006,.3),H(.98,t+.006,.2)];As(e,n,.17,`#4a93b4`,.7,`#a07866`);let r=[H(-.96,t+.007,.135),H(-.45,t+.007,.15),H(.1,t+.007,.165),H(.55,t+.007,.13),H(.96,t+.007,.03)],i=[H(-.92,t+.007,.46),H(-.45,t+.007,.475),H(.1,t+.007,.495),H(.55,t+.007,.465),H(.9,t+.007,.38)];J(e,r,.09,`#b0705c`),J(e,i,.075,`#b0705c`);let a=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1].x;)n++;return e[n].z+(t-e[n].x)/(e[n+1].x-e[n].x)*(e[n+1].z-e[n].z)},o=[`#8a4a3a`,`#3f3a3c`,`#b86a4c`,`#e8d9bc`,`#6a3a34`,`#4c5a5e`,`#c98a5a`,`#9a5444`,`#d9c4a0`,`#54403c`,`#b4583f`],s=-.72;for(let n=0;n<15&&s<.72;n++){let i=.076+Y(n,3)*.022,c=s+i/2;s+=i+.0015,c>.13&&c<.3||pu(e,c,t,a(r,c)-.105,i,.175+Y(n,6)*.06,n,o[n%o.length],-.02+(Y(n,8)-.5)*.02)}mu(e,.215,t,-.06),Hl(e,Tl(e,.215,.055,.075,.06,1,24),t,`#cbbfa8`);for(let r of[-.36,.42]){let i=a(n,r);Sc(e,H(r,t+.01,i-.14),H(r,t+.01,i+.14),.085,.045,`#a87058`);for(let n of[-1,1]){for(let a=0;a<9;a++){let o=a/8,s=t+.012+Math.sin(o*Math.PI)*.047;e.add(F(1,1,4),`#f4f1ea`,V(r+n*.039,s+.02,i-.13+o*.26,[.0018,.03,.0018]))}for(let a=0;a<8;a++){let o=(a+.5)/8,s=e=>Math.sin(e*Math.PI)*.047;e.add(I(),`#f4f1ea`,V(r+n*.039,t+.046+s(o),i-.13+o*.26,[.003,.003,.034],[-Math.atan2(s(o+.06)-s(o-.06),.031),0,0]))}for(let a=0;a<7;a++)e.add(X(),`#ffe39a`,V(r+n*.0445,t+.012+Math.sin((a+.5)/7*Math.PI)*.045,i-.09+a*.03,.0038),`glass`)}}let c=[];for(let e=0;e<9;e++)c.push([-.68+e*.024,a(r,-.6)+.052,1.35+Y(e,1)*.3,[`#26262b`,`#d8342c`,`#2b78c4`,`#f4c542`,`#3a8a5a`][e%5]]);for(let e=0;e<8;e++)c.push([0+e*.024,a(r,.1)+.052,1.4+Y(e,2)*.3,[`#3a8a5a`,`#26262b`,`#e8803c`,`#26262b`,`#8a4fc0`][e%5]]);for(let[n,r,i,a]of c)e.group(V(n,t+.007,r,1,[0,i,0]),()=>fu(e,a));let l=(e,t,n=!1)=>G.model(r=>r.group(V(0,0,0,1.25),()=>{fu(r,e,!0),r.group(V(-.004,.013,0,.92,[0,0,-.1]),()=>jl(r,{jacket:t})),n&&(r.add(Z(.024,.014,.016,.002),`#c98a4a`,V(.034,.014,0)),r.add(X(),`#ffe08a`,V(.034,.026,0,.0065)))}));us(e,l(`#26262b`,`#e2345f`),r.map(e=>e.clone().setZ(e.z+.016)).slice(0,5),{speed:.075}),us(e,l(`#2b78c4`,`#ffd23f`,!0),i.map(e=>e.clone()).reverse(),{speed:.06});for(let n=0;n<7;n++){let r=-.66+n*.22;Math.abs(r+.36)>.07&&Math.abs(r-.42)>.07&&Ml(e,r,t,a(i,r)-.043,.085)}let u=G.model(e=>{e.add(j(du(.105,.029),-.004,.014,.003,.15),`#23405c`),e.add(j(du(.103,.0275),.014,.0175,.001),`#fffaf0`),e.add(Z(.135,.018,.043,.006),`#bfe0f0`,V(-.012,.026,0),`glass`);for(let t=0;t<6;t++)e.add(I(),`#fffaf0`,V(-.074+t*.0245,.026,0,[.0025,.0195,.0445]));e.add(I(),`#fffaf0`,V(-.012,.036,0,[.132,.0025,.02]))}),d=n.map(e=>e.clone().setY(t+.008).setZ(e.z-.022));us(e,u,[d[0].clone().lerp(d[1],.35),d[1],d[2],d[3],d[3].clone().lerp(d[4],.6)],{speed:.045,pingPong:!0,dwell:1.5});for(let[r,i,o]of[[-.62,`#2f5a4a`,`#e8d9bc`],[-.08,`#7a3a34`,`#fffaf0`],[.68,`#2b4a6a`,`#d8a45a`]]){let s=a(n,r),c=r>.5?.052:.054;e.footprint(`structure`,()=>e.group(V(r,t+.008,s+c,1,[0,r>.5?.18:-.03,0]),()=>{e.add(j(du(.085,.021),-.004,.012,.002,.1),i),e.add(Z(.1,.022,.03,.003),o,V(-.01,.022,0)),e.add(I(),i,V(-.01,.0345,0,[.106,.004,.035]));for(let t=0;t<4;t++)e.add(I(),`#ffd98a`,V(-.046+t*.024,.023,.0152,[.012,.01,.002]),`glass`);for(let t=0;t<5;t++)e.add(X(),[`#e2345f`,`#ffd23f`,`#5cab42`][t%3],V(-.045+t*.017,.039,.008,.006));e.add(F(1,1,6),`#3a3f48`,V(.02,.043,-.005,[.003,.02,.003]))}))}Hl(e,Tl(e,-.34,.625,.36,.095,.7,44),t,`#cbbfa8`);let f=[[`#e2345f`,`#ff7aa8`,`#ffd23f`],[`#ffd23f`,`#f47a2c`,`#ffffff`],[`#b05ac8`,`#ff9ec4`,`#e2345f`],[`#ffffff`,`#ffd23f`,`#e2345f`]];[`#3a8a5a`,`#d8342c`,`#2f6a9a`,`#f0b02c`].forEach((n,r)=>{let i=-.62+r*.1;Ql(e,i,t+.005,.585,n,{goods:f[r],s:1.2});for(let n=0;n<6;n++){let a=i-.032+n%3*.031,o=.622+Math.floor(n/3)*.021;e.add(F(1,.75,6),`#8f979d`,V(a,t+.013,o,[.0095,.016,.0095])),e.add(X(),f[r][(n+r)%3],V(a,t+.026,o,[.011,.008,.011]))}});for(let[n,r,i]of[[-.19,.59,`#e8803c`],[-.11,.63,`#fffaf0`],[-.2,.67,`#e8803c`]])Nl(e,n,t+.005,r,i,1.05);Q(e,t+.006,[[-.57,.675,1.4,`#2b78c4`],[-.47,.68,1.7,`#ffd23f`],[-.36,.67,1.2,`#e2345f`],[-.27,.62,.2,`#ffffff`],[-.15,.61,2.8,`#3cc9b7`],[-.14,.68,.7,`#8a4fc0`]],1.25),Q(e,t+.008,[[-.2,a(r,-.2),.3,`#f47a2c`],[.2,.06,-1.4,`#2b78c4`],[.25,.07,-1.7,`#ffd23f`],[.62,a(r,.62),3,`#ffffff`],[.2,a(i,.2),.1,`#e2345f`]],1.25);let p=[`#e2342c`,`#ffd23f`,`#ff7aa8`,`#f47a2c`,`#9a4fc0`,`#ffffff`];hu(e,.42,.665,.44,.026,8,.024,-.12,p),hu(e,.42,-.4,.5,.032,11,.032,.1,[...p].reverse()),Q(e,t,[[.16,.62,0,`#2b78c4`],[.13,-.32,.2,`#ffffff`],[.15,-.29,.6,`#e2345f`]],1.25);let m=-.3,h=-.42,g=[H(-.98,t+.006,-.17),H(-.5,t+.006,-.19),H(-.02,t+.006,-.23),H(.06,t+.006,-.5),H(.05,t+.006,-.96)];As(e,g,.045,`#5aa8c4`,.5,`#7fb84c`),Ol(e,Tl(e,m,h,.17,.14,1.2,36),t,t+.025,`#9ad45f`,`#7aa84a`,!0),gu(e,m,t+.025,h),J(e,[H(m,t+.006,-.26),H(-.27999999999999997,t+.006,-.19999999999999998)],.035,`#d9c49a`,{fit:!1});for(let[n,r,i]of[[-.64,-.36,.4],[-.56,-.44,2.6],[-.7,-.27,1.2],[-.1,-.62,.2],[-.07,-.42,3]])e.group(V(n,t,r,.55,[0,i,0]),()=>Qc(e,0,0,0));let _=[$(n,.1),$(g,.045),$(r,.03),$(i,.055)];for(let n of[-.5,-.24,-.13,.31,.53,.76])eu(e,n,t+.004,a(r,n)+.045,.115,Math.round((n+1)*40),[`#7dbb4c`,`#8fca58`,`#6aa842`]);iu(e,520,[-.95,.95,-.92,.88],(n,r,i)=>eu(e,n,t,r,.095+Y(i,8)*.045,i),{gap:.1,clear:.05,clump:.3,keep:(e,t)=>_.every(n=>n(e,t))&&Math.hypot((e-m)/.24,(t-h)/.22)>1&&!(Math.abs(e-.42)<.3&&t<-.2&&t>-.62)&&!(Math.abs(e-.42)<.27&&t>.52&&t<.82)&&Math.hypot((e+.34)/.39,(t-.625)/.12)>1&&!(t>-.17&&t<.2)&&!(e<-.02&&t<-.2&&t>-.55&&e>-.76)})}var du=(e,t)=>[[e,0],[e*.72,t*.75],[e*.4,t],[-e*.85,t],[-e,t*.6],[-e,-t*.6],[-e*.85,-t],[e*.4,-t],[e*.72,-t*.75]].map(([e,t])=>new z(e,t));function fu(e,t,n=!1){for(let t of[-1,1])e.add(F(1,1,7),`#26262b`,V(t*.0125,.0095,0,[.0095,.0018,.0095],[Math.PI/2,0,0])),e.add(F(1,1,6),`#cfd4d8`,V(t*.0125,.0095,0,[.0065,.0021,.0065],[Math.PI/2,0,0]));e.add(I(),t,V(0,.0175,0,[.019,.0022,.0024],[0,0,.15])),e.add(I(),t,V(-.003,.013,0,[.0022,.014,.0022],[0,0,.35])),e.add(I(),t,V(.0095,.0195,0,[.0022,.02,.0022],[0,0,.25])),e.add(I(),`#3a3f48`,V(.0075,.0295,0,[.002,.002,n?.012:.015])),e.add(I(),`#5a3a22`,V(-.0065,.0225,0,[.008,.0025,.005]))}function pu(e,t,n,r,i,a,o,s,c){e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,c,0]),()=>{let t=.105,n=Math.round(a/.05),r=a/n,c=`#fffaf0`;e.add(Z(i,a,t,.002),s,V(0,a/2,0)),e.add(I(),`#6b625a`,V(0,.005,.002,[i+.002,.01,.109]));for(let t=0;t<n;t++)for(let n=0;n<3;n++){let a=(n-1)*i*.3,s=t*r+r*.55,l=r*(t===0?.68:.6-t*.035),u=t===0&&n===o%3;e.add(I(),c,V(a,s,.0535,[i*.235,l+.005,.004])),e.add(I(),u?[`#2f5a4a`,`#23405c`,`#8a2a2a`][o%3]:K.windowBlue,V(a,s-(u?.002:0),.0545,[i*.17,l,.004]),u?`solid`:`glass`),u||e.add(I(),c,V(a,s+l*.12,.0555,[i*.17,.0016,.004]))}for(let t=0;t<2;t++)e.add(I(),`#8f877c`,V((o%3-1)*i*.3,.004-t*.002,.058499999999999996+t*.005,[i*.3,.008-t*.003,.006]));let l=i/2,u=[[[l,0],[l,.011],[l*.75,.011],[l*.75,.024],[l*.5,.024],[l*.5,.037],[l*.25,.037],[l*.25,.052]],[[l,0],[l*.85,.006],[l*.5,.014],[l*.46,.045],[l*.52,.048],[l*0,.062]],[[l,0],[l*.92,.012],[l*.66,.022],[l*.5,.042],[l*.3,.053],[l*0,.058]],[[l,0],[l,.004],[l*.18,.046],[l*.18,.057]]][o%4],d=[...u,...u.map(([e,t])=>[-e,t]).reverse()].filter((e,t,n)=>t===0||Math.hypot(e[0]-n[t-1][0],e[1]-n[t-1][1])>1e-6),f=e=>j(d.map(([t,n])=>new z(t*e,-n*e)),0,.01,0).rotateX(Math.PI/2);e.add(f(1),s,V(0,a,t/2-.0095)),e.add(f(1.07),c,V(0,a,t/2-.0115)),e.add(I(),c,V(0,a,.0535,[i+.002,.004,.005])),e.add(I(),c,V(0,a+.022,.0535,[i*.24,.021,.003])),e.add(I(),K.windowBlue,V(0,a+.022,.0545,[i*.17,.016,.003]),`glass`),e.add(I(),`#5a3a22`,V(0,a+.038,.0605,[.0035,.0035,.018])),e.add(I(),`#3a3f48`,V(0,a+.031,.068,[.001,.012,.001]));let p=o%3?`#a8482f`:`#4a5058`,m=l/Math.cos(.78);for(let t of[-1,1])e.add(Z(m+.004,.006,.093,.002),p,V(t*l*.5,a+l*.49,-.006,1,[0,0,-t*.78]));e.add(j([[-l,0],[l,0],[0,l*.95]].map(([e,t])=>new z(e,-t)),0,.003,0).rotateX(Math.PI/2),s,V(0,a,-.0515)),o%2&&e.add(I(),`#8a4a3a`,V(l*.4,a+l*.75,-.02,[.01,.026,.012]))}))}function mu(e,t,n,r){e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{let t=`#a8583f`,n=`#efe5cc`;e.add(Z(.13,.11,.13,.002),t,V(0,.055,-.03));for(let t of[-1,1])e.add(Z(.093,.007,.136,.002),`#5a6a72`,V(t*.034,.135,-.03,1,[0,0,-t*.72]));e.add(j([[-.065,0],[.065,0],[0,.056]].map(([e,t])=>new z(e,-t)),0,.128,0).rotateX(Math.PI/2),t,V(0,.11,-.094));for(let t of[-1,1])e.add(I(),n,V(t*.046,.06,.0355,[.02,.066,.003])),e.add(I(),K.windowBlue,V(t*.046,.06,.0365,[.014,.058,.003]),`glass`);e.add(Z(.056,.24,.056,.002),t,V(0,.12,.03)),e.add(I(),`#5a3a22`,V(0,.02,.0585,[.022,.04,.002]));for(let t of[.08,.16,.24])e.add(I(),n,V(0,t,.03,[.062,.006,.062]));e.add(F(1,1,16),`#23405c`,V(0,.205,.0585,[.017,.003,.017],[Math.PI/2,0,0]));for(let[t,n]of[[.6,.013],[-.9,.009]])e.add(I(),`#e8b83a`,V(Math.sin(t)*n*.5,.205+Math.cos(t)*n*.5,.0605,[.002,n,.001],[0,0,-t]));e.add(Z(.044,.07,.044,.002),n,V(0,.277,.03)),e.add(Z(.032,.055,.032,.002),n,V(0,.337,.03));for(let[t,n,r]of[[.277,.0222,.05],[.337,.0162,.036]])for(let i of[0,1.57,-1.57])e.group(V(0,0,.03,1,[0,i,0]),()=>e.add(I(),`#ffcf7a`,V(0,t,n,[n*.75,r*.8,.002]),`glass`));e.add(X(),`#2f6ac4`,V(0,.378,.03,[.017,.017,.017])),e.add(F(1,1,10),`#e8b83a`,V(0,.367,.03,[.0185,.004,.0185])),e.add(R(6),`#e8b83a`,V(0,.392,.03,[.004,.035,.004]))}))}function hu(e,t,n,r,i,a,o,s,c){e.group(V(t,q,n,1,[0,s,0]),()=>{for(let t=0;t<a;t++){let n=(t-(a-1)/2)*o,s=Math.abs(t-(a-1)/2)/a,l=r*(1-s*s*.9);e.add(I(),`#4f9a3a`,V(0,.004,n,[l,.009,o*.62]));let u=Math.round(l/i);for(let r=0;r<u;r++)e.add(R(5),c[Math.floor(t/2)%c.length],V(-l/2+(r+.5)*l/u,.021,n+(Y(r,t)-.5)*.004,[i*.4,.015,o*.3],[Math.PI,r,0]))}})}function gu(e,t,n,r){let i=.36;e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{e.add(F(.94,1,8),`#b4634a`,V(0,.055,0,[.098,.11,.098],[0,Math.PI/8,0])),e.add(I(),`#2f5a4a`,V(0,.035,.0885,[.034,.066,.006])),e.add(F(1,1,8),`#d8c49a`,V(0,.115,0,[.145,.008,.145],[0,Math.PI/8,0]));for(let t=0;t<16;t++){let n=t/16*Math.PI*2+Math.PI/8,r=t%2?.131:.14;e.add(I(),`#f4f1ea`,V(Math.cos(n)*r,.133,Math.sin(n)*r,[.004,.03,.004])),t%2==0&&e.add(F(1,1,4),`#8a6242`,V(Math.cos(n)*.115,.085,Math.sin(n)*.115,[.003,.075,.003],[Math.sin(n)*.6,0,-Math.cos(n)*.6]))}for(let t=0;t<8;t++){let n=t/8*Math.PI*2+Math.PI/4;e.add(I(),`#f4f1ea`,V(Math.cos(n)*.131,.147,Math.sin(n)*.131,[.003,.004,.108],[0,-n,0]))}e.add(F(.6,1,8),`#8a7048`,V(0,.23,0,[.09,.23,.09],[0,Math.PI/8,0])),e.add(F(1,1,8),`#f4f1ea`,V(0,.345,0,[.058,.01,.058],[0,Math.PI/8,0]));for(let t of[.18,.26])e.add(I(),`#ffd98a`,V(0,t,.083-(t-.115)*.145,[.018,.022,.006],[-.15,0,0]),`glass`);e.add(X(),`#5f4a32`,V(0,i,-.004,[.058,.042,.066])),e.add(F(1,1,8),`#d8342c`,V(0,i,.068,[.011,.05,.011],[Math.PI/2,0,0]))})),e.part(()=>{let e=new Kt,t=G.model(e=>{for(let t=0;t<4;t++)e.group(V(0,0,0,1,[0,0,t*Math.PI/2]),()=>{e.add(I(),`#6b4a30`,V(0,.12,0,[.007,.24,.006])),e.add(I(),`#fff6e4`,V(.021,.145,.002,[.034,.18,.0018],[0,.18,0]));for(let t=0;t<7;t++)e.add(I(),`#8a6242`,V(.019,.06+t*.0285,.004,[.042,.0028,.003],[0,.18,0]));e.add(I(),`#8a6242`,V(.039,.145,0,[.003,.182,.003]))});e.add(X(),`#d8342c`,V(0,0,.004,.012))});return e.add(t),{object:e,update:t=>void(e.rotation.z=-t*.55)}},V(t,n+i,r+.096,1,[-.06,0,0]))}function _u(e){let t=.17,n=.36;vs(e,{radius:.97,top:`#f0d596`,side:`#d9b36a`,sideDark:K.sandDark,topY:t});let r=_s(Pt(e.rand,.84,.05,56),1,-.02,-.12);ys(e,r,.12000000000000001,n,`#e6d6b4`,`#c9ab77`);let i=`#e2c48c`,a=Array.from({length:25},(e,t)=>Ls(r,Math.PI*(1.04-t/24*1.12),0));e.textured(W.rock,()=>e.add(j(_s(r,1.012),.15000000000000002,.344,.004,-.02),i)),Rl(e,a.map(e=>H(e.x*.985,.356,e.y*.985)),.024,.02,`#ecd3a0`);for(let t of[3,12,21]){let n=a[t];e.textured(W.rock,()=>e.add(F(.9,1,16),`#d9ba80`,V(n.x,.275,n.y,[.062,.24,.062]))),e.add(F(1,1,16),`#f0dcae`,V(n.x,.39599999999999996,n.y,[.06,.01,.06]));for(let t=0;t<10;t++)e.add(I(),`#f0dcae`,V(n.x+Math.cos(t*.628)*.054,.408,n.y+Math.sin(t*.628)*.054,[.01,.016,.018],[0,-t*.628,0]))}let o=.44,s=-.4;Ol(e,Tl(e,o,s,.38,.32,2,48),n,.41,`#8cc04c`,`#b99f6c`,!0),Ol(e,Tl(e,o,s,.31,.26,2.6,48),.41,.45999999999999996,`#7fb544`,`#b99f6c`,!0);let c=(e,t)=>Array.from({length:8},(n,r)=>{let i=r/8*Math.PI*2+.25,a=r%2?t:e;return new z(o+Math.cos(i)*a,s+Math.sin(i)*a)});e.textured(W.rock,()=>e.add(j(c(.25,.115),.44999999999999996,.59,.004,-.12),i)),e.add(j(c(.256,.118),.582,.592,.002),`#f0dcae`),e.textured(W.rock,()=>e.add(F(.94,1,24),`#ecd29c`,V(o,.6499999999999999,s,[.098,.15,.098]))),e.add(F(1,1,24),`#f6e4ba`,V(o,.73,s,[.1,.014,.1]));for(let t=0;t<16;t++){let n=t/16*Math.PI*2;e.add(I(),`#f0dcae`,V(o+Math.cos(n)*.092,.744,s+Math.sin(n)*.092,[.012,.016,.016],[0,-n,0])),t%2&&e.add(I(),K.windowBlue,V(o+Math.cos(n)*.096,.6749999999999999,s+Math.sin(n)*.096,[.006,.022,.011],[0,-n,0]),`glass`)}Ll(e,o,.73,s,[`#2f4fb5`,`#ffffff`,`#e23a3a`],.17,.085);let l=[`#f3c98b`,`#eeb07a`,`#f6e0b0`,`#e99f7c`,`#f7ecd2`,`#edc26f`],u=[`#4f8fb0`,`#6ea58a`,`#7d9cc4`,`#a8563e`,`#3f7f86`];[[-.72,-.38,.13,2,.5],[-.58,-.5,.13,3,.25],[-.43,-.56,.12,3,.1],[-.12,-.63,.12,3,-.05],[.02,-.62,.12,2,-.1],[-.75,-.2,.12,3,.35],[-.61,-.3,.12,2,.2],[-.13,-.46,.13,2,-.1],[.02,-.44,.11,3,0],[-.77,-.02,.12,2,.3],[-.63,-.09,.12,3,.15],[-.49,-.14,.12,2,.05],[-.09,-.28,.11,3,-.1]].forEach(([t,r,i,a,o],s)=>kl(e,t,n,r,{w:i,d:.1,floors:a,ry:o,bays:3,h:a*.058,wall:l[s%l.length],roof:[`#d9663c`,`#cf5a35`,`#e07a48`][s%3],shutters:u[s%u.length],pitch:.38,chimney:s%3==0,boxes:s>8,awning:s>8?[`#e2542c`,`#2f86b8`,`#f0b02c`][s%3]:void 0,shop:s>8}));let d=(t,r,i,a)=>{e.textured(W.rock,()=>e.add(Z(i,a,i,.004),`#d9b880`,V(t,n+a/2,r))),e.add(Z(i+.012,.014,i+.012,.002),`#ead09c`,V(t,n+a,r));for(let o=0;o<4;o++)for(let s of[-1,1]){let c=-i/2+(o+.5)*i/4;e.add(I(),`#ead09c`,V(t+c,n+a+.014,r+i/2*s,[i/7,.018,.01])),e.add(I(),`#ead09c`,V(t+i/2*s,n+a+.014,r+c,[.01,.018,i/7]))}for(let o of[.35,.62,.85])e.add(I(),`#f7e8c4`,V(t,n+a*o,r+i/2,[.019,.033,.004])),e.add(I(),K.windowBlue,V(t,n+a*o,r+i/2+.001,[.013,.027,.005]),`glass`)};e.footprint(`structure`,()=>d(-.34,-.38,.1,.46)),e.footprint(`structure`,()=>d(-.28,-.6,.085,.36)),e.footprint(`structure`,()=>{e.add(Z(.13,.17,.16,.004),`#e8a55c`,V(-.45,.445,-.33)),e.group(V(-.45,.53,-.33,1,[0,Math.PI/2,0]),()=>e.add(Al(.17,.14,.05),`#cf5a35`)),e.add(F(1,1,16),`#fff0cf`,V(-.45,.49,-.249,[.02,.006,.02],[Math.PI/2,0,0])),e.add(F(1,1,16),K.windowBlue,V(-.45,.49,-.247,[.015,.006,.015],[Math.PI/2,0,0]),`glass`),e.add(I(),`#7a4626`,V(-.45,.395,-.249,[.032,.07,.005]));for(let t of[-1,1])e.add(I(),`#fbe2b4`,V(-.45+t*.052,.445,-.249,[.014,.17,.008]))});let f=Tl(e,.5,.16,.31,.19,.6,48);e.add(j(_s(f,1),.35,.374,.004),`#cbb894`),Cs(e,Tl(e,.5,.16,.285,.165,.6,48),.371,`#2b9fc9`);for(let[t,n,r]of[[.33,.2,1],[.46,.05,1.15],[.59,-.05,1],[.7,-.25,.9]]){let i=G.model(e=>{let t=[[.075,0],[.04,.02],[-.055,.019],[-.06,0],[-.055,-.019],[.04,-.02]].map(([e,t])=>new z(e,t));e.add(j(t,-.004,.022,.004,.25),`#fbfaf4`),e.add(j(_s(t,1.01),.01,.014,.001),r>1?`#1f4f8f`:`#c4322a`),e.add(j(_s(t,.86),.02,.024,.001),`#c98f55`),e.add(Z(.045,.012,.018,.004),`#fbfaf4`,V(-.004,.028,0)),e.add(F(1,1,5),`#dfe3e6`,V(.012,.115,0,[.0018,.19,.0018])),e.add(F(1,1,6),`#2a5a9a`,V(-.02,.044,0,[.0045,.062,.0045],[0,0,Math.PI/2]));for(let t of[.074,-.058])e.add(F(1,1,3),`#aab0b5`,U(H(t,.022,0),H(.012,.205,0),8e-4))});i.scale.setScalar(r),ps(e,i,t,.374,.12,{ry:Math.PI/2+n,amp:.0015,roll:.025})}for(let t of[.395,.525,.645])e.add(I(),`#b98a5a`,V(t,.378,.07,[.014,.006,.14]));e.footprint(`structure`,()=>{e.add(F(.72,1,14),`#fbfaf4`,V(.78,.44999999999999996,.24,[.024,.18,.024])),e.add(F(.9,1,14),`#d8432c`,V(.78,.47,.24,[.0225,.035,.0225])),e.add(F(1,1,14),`#3a3f48`,V(.78,.542,.24,[.026,.005,.026])),e.add(F(1,1,10),`#ffe39a`,V(.78,.558,.24,[.013,.028,.013]),`glass`),e.add(R(12),`#d8432c`,V(.78,.572,.24,[.018,.02,.018]))});let p=-.32,m=n;e.add(j(Tl(e,p,.36,.36,.24,1.4,44),.35,.3695,.002),`#d8c49c`),e.group(V(p,.362,.24,1,[0,.05,0]),()=>{e.add(Z(.27,.03,.12,.003),`#4a4452`,V(0,.015,0));for(let t of[-1,1])for(let n of[-1,1])e.add(F(1,1,6),`#9aa0a8`,V(t*.13,.1,n*.055,[.004,.17,.004]));e.add(Z(.29,.008,.14,.002),`#7d3fb0`,V(0,.188,0));for(let t=0;t<9;t++)e.add(I(),t%2?`#ffffff`:`#c23f8f`,V(-.128+t*.032,.18,.07,[.032,.016,.003]));e.add(I(),`#2d2838`,V(0,.105,-.056,[.25,.15,.003]));for(let t=0;t<6;t++)e.add(I(),[`#ff4fa3`,`#ffd23f`,`#3cc9b7`][t%3],V(-.09+t*.036,.105,-.053,[.012,.03+t%3*.024,.003]),`glass`);for(let t of[-.108,-.066,.066,.108])for(let n=0;n<2;n++)e.add(Z(.037,.05,.034,.003),`#24222a`,V(t,.056+n*.052,.036)),e.add(F(1,1,12),`#6a40c0`,V(t,.05+n*.052,.0545,[.0125,.003,.0125],[Math.PI/2,0,0])),e.add(F(1,1,10),`#e8e4f0`,V(t,.05+n*.052,.0565,[.005,.003,.005],[Math.PI/2,0,0])),e.add(F(1,1,8),`#ffb13b`,V(t,.072+n*.052,.0545,[.005,.003,.005],[Math.PI/2,0,0]));e.add(Z(.07,.034,.03,.003),`#f0f0f4`,V(0,.047,.03));for(let t of[-1,1])e.add(F(1,1,12),`#24222a`,V(t*.018,.066,.03,[.012,.004,.012]))}),Q(e,.39,[[p,.236,-1.57,`#ffd23f`]],1.3);let h=[],g=[`#e2345f`,`#2b78c4`,`#ffd23f`,`#3cc9b7`,`#f47a2c`,`#ffffff`,`#8a4fc0`,`#4fa83a`];for(let e=0;e<38;e++){let t=Y(e,4)*Math.PI*2,n=Math.sqrt(Y(e,5));h.push([p+Math.cos(t)*n*.25,.425+Math.sin(t)*n*.085,1.57+(Y(e,6)-.5)*1.4,g[e%8]])}for(let t of[0,1]){let n=G.model(e=>Q(e,0,h.filter((e,n)=>n%2===t),1.2));e.part(()=>{let e=n.clone();return{object:e,update:n=>void(e.position.y=.364+Math.abs(Math.sin(n*6.5+t*1.57))*.012)}})}let _=[[-.68,.16],[-.62,.46],[-.3,.6],[0,.5],[.02,.2]];for(let[t,n]of _)e.add(F(1,1,6),`#5a4a3c`,V(t,.435,n,[.0035,.15,.0035]));_.forEach(([t,n],r)=>{let[i,a]=_[(r+1)%_.length];r<4&&Fl(e,H(t,.51,n),H(i,.51,a),{n:14,sag:.03,colors:[`#ffe39a`,`#ff7aa8`,`#7fe0ff`,`#ffe39a`],size:.0075})});for(let[t,n,r]of[[-.02,0,`#e2542c`],[.08,-.06,`#2f86b8`],[.09,.05,`#f0b02c`],[.1,.22,`#e2542c`],[.12,.33,`#2f86b8`],[.24,.46,`#f0b02c`]])Nl(e,t,m,n,r,1.1);for(let[n,r,i]of[[-.5,.79,`#e2542c`],[-.34,.85,`#ffffff`],[-.18,.88,`#2f86b8`],[0,.88,`#f0b02c`],[.17,.87,`#e2542c`],[.33,.83,`#3cc9b7`]])e.group(V(n,t,r),()=>{e.add(F(1,1,5),`#f4ead6`,V(0,.045,0,[.0025,.09,.0025])),e.add(F(.06,1,8),i,V(0,.09,0,[.046,.022,.046])),e.add(I(),vu(n),V(.045,.003,.012,[.022,.004,.056]))});Q(e,t,[[-.42,.83,1,`#f1c29a`],[-.08,.91,1.8,`#e2345f`],[.09,.9,1.2,`#2b78c4`],[.25,.88,2,`#ffd23f`]],1.2);for(let[n,r,i]of[[.52,.72,.035],[.6,.66,.045],[.67,.58,.035],[-.66,.66,.036],[-.74,.56,.044]])e.textured(W.rock,()=>e.add(rt(),`#cdb58a`,V(n,t+i*.3,r,i,[0,n*9,0])));ps(e,G.model(Gc,`antibes-yacht`),.98,0,.78,{ry:.5,amp:.004,roll:.02,s:.95,sea:!0}),J(e,[H(.12,.369,-.34),H(.13,.369,-.1),H(.12,.369,.2),H(.2,.369,.44)],.06,`#cdb88e`,{fit:!1}),ss(e,-.2,.366,.02,.055,`#efe0bc`);for(let[t,n]of[[-.34,.03],[-.29,-.09],[-.12,-.09],[-.07,.04]]){e.add(F(.7,1,6),`#b9a88a`,V(t,.40499999999999997,n,[.006,.09,.006]));for(let[r,i,a,o]of[[0,.105,0,.036],[.022,.09,.012,.026],[-.022,.092,-.008,.027],[0,.092,-.024,.024]])e.add(X(),r>0?`#7dbb4c`:`#6aa842`,V(t+r,m+i,n+a,o))}for(let[t,n,r]of[[-.5,.08,`#2f86b8`],[-.6,.1,`#e2542c`],[-.42,-.02,`#f0b02c`],[0,-.12,`#3ca06a`]])e.group(V(t,.364,n),()=>{e.add(Z(.07,.022,.03,.002),`#b07440`,V(0,.014,0));for(let t=0;t<6;t++)e.add(X(),[`#e0412f`,`#ffd23f`,`#7cc04a`,`#f47a2c`][t%4],V(-.027+t*.011,.028,.002,.0058));for(let t of[-1,1])e.add(F(1,1,4),`#e4dfd4`,V(t*.033,.035,-.012,[.0016,.07,.0016]));for(let t=0;t<6;t++)e.add(I(),t%2?`#fff8ec`:r,V(-.03+t*.0122,.066,.002,[.0122,.003,.046],[.3,0,0]))});Q(e,.364,[[-.47,.13,-1.5,`#ffffff`],[-.58,.15,-1.7,`#e2345f`],[-.16,.09,2.8,`#2b78c4`],[-.25,-.04,.4,`#ffd23f`],[.02,-.06,-1.6,`#4fa83a`],[.06,.12,1.2,`#f47a2c`]],1.2);for(let[t,n]of[[.17,-.2],[.17,.02],[.18,.3],[.32,.42],[.5,.42]])Ml(e,t,m,n,.1);for(let[t,n,r]of[[.2,-.12,.27],[.19,.1,.24],[.38,.46,.22],[.5,.45,.25],[.62,.38,.2],[.27,.36,.21]])zl(e,t,m,n,r,t*15);for(let[t,n,r]of[[.74,-.24,.17],[.7,-.38,.16],[.2,-.42,.15],[.3,-.18,.13],[.62,-.16,.13]])e.add(F(.7,1,6),`#8a5a38`,V(t,.39999999999999997+r*.35,n,[.007,r*.8,.007])),e.add(zt(),`#4d8f3c`,V(t,.39999999999999997+r*.85,n,[r*.42,r*.17,r*.4])),e.add(zt(),`#5da346`,V(t+.01,.40499999999999997+r*.93,n+.01,[r*.28,r*.12,r*.26]))}var vu=e=>[`#ff7aa8`,`#7fd0e8`,`#fff1c0`][Math.abs(Math.round(e*20))%3];function yu(e){vs(e,{radius:.97,top:`#86c04c`});let t=(e,t,n=0)=>H(e,q+n,t),n=[...bu(e,Math.PI-.36).reverse(),t(-.3,.47,.008),t(.2,.47,.008),t(.56,.4,.008),...bu(e,.3)];As(e,n,.21,`#3fa8b8`,.8,`#b9ab8e`),Fc(e,n.map(e=>e.clone().add(H(0,0,-.045))),G.model(e=>e.group(V(0,0,0,.42),()=>Lc(e)),`bangkok-longtail`),{speed:.13,from:.14,to:.86});let r=-.34,i=.06;Hl(e,Vl(r,i,.5,.42),q,`#e2d6b8`),e.footprint(`structure`,()=>{Ol(e,Vl(r,i,.3,.3),q,q+.03,`#efe6d0`,`#d8ccb0`),Ol(e,Vl(r,i,.22,.22),q+.03,q+.066,`#f4ecd8`,`#ddd0b2`);for(let t=0;t<4;t++)e.group(V(r,q,i,1,[0,t*Math.PI/2,0]),()=>{for(let t=0;t<7;t++)e.add(I(),`#fff8e6`,V(0,.005+t*.0095,.168-t*.0085,[.04,.0105,.012]))});Tu(e,r,q+.066,i,.56,1);for(let t of[-1,1])for(let n of[-1,1])Tu(e,r+t*.185,q+.006,i+n*.15,.24,0)});let a=.27,o=.1;Hl(e,Vl(.32,o,.5,.32),q,`#e8ddc2`),e.footprint(`structure`,()=>Cu(e,a,q+.004,o)),e.footprint(`structure`,()=>wu(e,.5,q+.004,.02,.34));for(let[t,n]of[[.12,-.03],[.12,.23],[.42,.23]])e.footprint(`structure`,()=>wu(e,t,q+.004,n,.12));J(e,[t(-.72,.22,.0055),t(-.6,.255,.0055),t(-.34,.3,.0055),t(.2,.3,.0055),t(.56,.21,.0055),t(.68,.14,.0055)],.05,`#d8c39a`,{reach:0}),e.add(I(),K.wood,V(-.04,q+.018,.36,[.062,.007,.11]));for(let t of[-1,1])for(let n of[.35,.405])e.add(F(1,1,5),`#6b4630`,V(-.04+t*.026,q+.005,n,[.003,.03,.003]));e.group(V(-.04,q+.02,.375),()=>{for(let t of[-1,1])for(let n of[-1,1])e.add(F(1,1,5),`#f4ead6`,V(t*.024,.03,n*.024,[.002,.06,.002]));Su(e,0,.056,0,.066,.066,.03,`#d8542c`,`#f0c23c`)}),Q(e,q+.005,[[-.2,.31,0,`#f08a2c`],[-.17,.3,0,`#f08a2c`],[-.14,.305,0,`#f08a2c`],[.06,.31,1.2,`#2b78c4`],[.09,.3,1.8,`#ffffff`],[.33,.29,3,`#e2345f`],[-.5,.27,1.5,`#3cc9b7`],[-.34,.255,-1.57,`#ffffff`],[-.31,.26,-1.57,`#ffd23f`],[.27,.27,-1.57,`#8a4fc0`]],1.15),Q(e,q+.022,[[-.05,.37,1.4,`#e2345f`],[-.03,.385,1.6,`#ffd23f`]],1.1);let s=[t(-.86,-.2,.13),t(-.4,-.25,.13),t(.1,-.25,.13),t(.55,-.22,.13),t(.86,-.12,.13)],c=s.map(e=>e.clone().setY(q+.0065).add(H(0,0,.005)));Kl(e,c,.1),e.footprint(`structure`,()=>{for(let t=0;t<s.length-1;t++){let n=s[t],r=s[t+1],i=-Math.atan2(r.z-n.z,r.x-n.x),a=n.distanceTo(r);for(let t=0;t<5;t++){let o=n.clone().lerp(r,(t+.5)/5);e.add(I(),`#d3d0c8`,V(o.x,o.y-.006,o.z,[a/5+.004,.012,.05],[0,i,0]));for(let t of[-1,1])e.add(I(),`#e9e6de`,V(o.x+Math.sin(i)*t*.025,o.y+.005,o.z+Math.cos(i)*t*.025,[a/5+.004,.014,.003],[0,i,0]));t%2==0&&(e.add(F(1,1,8),`#c2beb4`,V(o.x,q+.058,o.z,[.008,.116,.008])),e.add(I(),`#c2beb4`,V(o.x,q+.113,o.z,[.014,.01,.044],[0,i,0])))}}});let l=G.model(e=>{for(let t of[0])e.add(Z(.078,.032,.03,.005),`#f4f6f8`,V(t*.082,.02,0)),e.add(I(),`#1f3f6c`,V(t*.082,.024,0,[.07,.013,.0312]),`glass`),e.add(I(),`#d8342c`,V(t*.082,.011,0,[.078,.004,.0314]))});ds(e,[0,1,2].map(()=>({model:l,length:.082})),s.map(e=>e.clone().setY(e.y+.002)).map((e,t)=>t===0?e.add(H(.13,0,-.012)):t===4?e.add(H(-.13,0,-.045)):e),{speed:.2});let u=(e,t)=>G.model(n=>n.group(V(0,0,0,.42),()=>Kc(n,e,t)));Jl(e,u(`#2b5fb4`,`#ffd23f`),c.map(e=>e.clone().add(H(0,.002,.026))),{speed:.09}),Jl(e,u(`#c4322a`,`#3ca06a`),c.map(e=>e.clone().add(H(0,.002,-.026))).reverse(),{speed:.07}),Hl(e,Bl([[-.56,-.36],[-.58,-.6],[-.36,-.77],[.08,-.79],[.3,-.64],[.54,-.54],[.72,-.38],[.6,-.27],[.1,-.36]]),q,`#c9c6bd`,.004),e.footprint(`structure`,()=>Eu(e,.24,q,-.5)),Ul(e,-.08,q,-.52,{w:.12,d:.09,h:.42,skin:`bands`,wall:`#f0e6d0`,glass:`#6d9ab8`,top:`none`,tiers:[[.06,.66]]}),e.add(X(),`#f0c23c`,V(-.08,q+.49,-.52,[.034,.036,.034])),e.add(R(8),`#f0c23c`,V(-.08,q+.52,-.52,[.006,.05,.006])),Ul(e,.46,q,-.42,{w:.1,d:.09,h:.34,skin:`bands`,wall:`#dfe4e8`,glass:`#4f8fb8`,ry:-.2,top:`pad`}),Ul(e,.63,q,-.33,{w:.1,d:.09,h:.23,skin:`bands`,wall:`#e9c9a8`,glass:`#5f8fae`,ry:-.35,top:`garden`}),Ul(e,.06,q,-.68,{w:.1,d:.09,h:.5,skin:`curtain`,wall:`#cfe0ea`,glass:`#4b88b0`,top:`plant`}),Ul(e,-.28,q,-.5,{w:.1,d:.1,h:.3,skin:`bands`,wall:`#e8d8c0`,glass:`#5f9cc4`,ry:.1,top:`pad`}),Ul(e,-.22,q,-.7,{w:.11,d:.09,h:.4,skin:`curtain`,wall:`#ffffff`,glass:`#58a0a8`,ry:.1,top:`garden`}),Ul(e,-.47,q,-.46,{w:.1,d:.09,h:.2,skin:`bands`,wall:`#d98a6a`,glass:`#7fb0c8`,ry:.2,top:`tank`}),Ul(e,-.44,q,-.65,{w:.1,d:.08,h:.3,skin:`bands`,wall:`#e6e2d8`,glass:`#5b88a8`,ry:.25,top:`plant`}),[[-.34,.535,.12,`#8a5a36`,[`#e0412f`,`#ffd23f`,`#7cc04a`]],[-.18,.555,-.1,`#6b8f4a`,[`#f47a2c`,`#ffd23f`]],[-.02,.54,.15,`#a8643a`,[`#7cc04a`,`#b8e07a`]],[.14,.555,0,`#8a5a36`,[`#ff7aa8`,`#ffffff`,`#b98cff`]],[.31,.53,.25,`#2f7f8f`,[`#ffd23f`,`#e0412f`]]].forEach(([t,n,r,i,a])=>ps(e,G.model(e=>{Zl(e,i);for(let t=0;t<9;t++)e.add(X(),a[t%a.length],V(.006+t%3*.012,.021+(t>5?.004:0),-.009+Math.floor(t/3)*.009,.0065));e.group(V(-.026,.012,0),()=>{jl(e,{jacket:a[0]}),e.add(R(10),`#e8cf8a`,V(0,.046,0,[.014,.01,.014]))})}),t,q+.013,n,{ry:r,amp:.002,roll:.03,s:1.1})),J(e,[t(-.52,.7,.0055),t(-.1,.74,.0055),t(.3,.71,.0055),t(.56,.6,.0055)],.055,`#d8c39a`,{reach:0});for(let[t,n,r,i]of[[-.44,.65,.25,`#e0412f`],[-.31,.665,.1,`#2f86b8`],[-.18,.68,.05,`#f0a02c`],[.2,.675,-.1,`#3ca06a`],[.33,.65,-.2,`#e0412f`]])Ql(e,t,q,n,i,{ry:r,s:1.1});e.footprint(`structure`,()=>Du(e,.02,q,.655,0)),e.footprint(`structure`,()=>Du(e,.49,q,.51,.35)),e.footprint(`structure`,()=>Du(e,-.57,q,.58,-.3)),Fl(e,t(-.52,.69,.13),t(-.04,.72,.13),{n:15,colors:[`#ffd86a`,`#ff8a5c`],size:.008,sag:.03}),Fl(e,t(.08,.72,.13),t(.5,.63,.13),{n:14,colors:[`#ffd86a`,`#ff8a5c`],size:.008,sag:.03});for(let[t,n]of[[-.52,.69],[-.04,.72],[.08,.72],[.5,.63]])e.add(F(1,1,5),`#5a4030`,V(t,q+.065,n,[.0028,.13,.0028]));Q(e,q+.005,Array.from({length:12},(e,t)=>[-.46+t*.075,.735-Math.abs(t-5)*.004-(t>9?.03:0),-1.2-Y(t,2),[`#2b78c4`,`#ffffff`,`#e2345f`,`#ffd23f`,`#3cc9b7`][t%5]]),1.15);for(let[t,n,r]of[[-.68,.14,.26],[-.72,.02,.22],[-.66,-.06,.24],[.7,.04,.24],[.64,-.04,.2],[.76,.01,.22],[-.02,.22,.2],[-.28,.82,.2],[.14,.83,.22],[.42,.74,.2],[-.62,.68,.19],[.62,.55,.2]])zl(e,t,q,n,r,t*17);for(let[t,n]of[[-.6,.235],[-.12,.265],[.12,.27],[.52,.2],[.66,.14]])Ml(e,t,q,n,.085,`#8a6a2c`);let d=$(n,.19),f=$(c,.09),p=$([t(-.6,.7),t(-.1,.74),t(.56,.6)],.05);for(let t=0;t<16;t++)xu(e,-.5+t*.075,q,t<9?-.375+Math.abs(t-4)*.006:-.37+(t-8)*.012,.07,t);iu(e,1100,[-.95,.95,-.95,.95],(t,n,r)=>xu(e,t,q,n,.085+Y(r,8)*.045,r),{gap:.076,coast:.05,clear:.045,keep:(e,t)=>d(e,t)&&!(Math.abs(e)>.68&&t>.02&&t<.5)&&f(e,t)&&p(e,t)&&!(t>.17&&t<.34)&&!(Math.abs(e-r)<.27&&Math.abs(t-i)<.23)&&!(Math.abs(e-a-.05)<.27&&Math.abs(t-o)<.18)})}function bu(e,t){let n=Ls(e.shore,t),r=Ds(e.shore,n.x,n.y);return[H(n.x-r.x*.13,q+.008,n.y-r.z*.13),H(n.x,q+.008,n.y)]}function xu(e,t,n,r,i,a,o=[`#4f9a3a`,`#6cb046`,`#418a3a`]){e.add(F(.7,1,4),`#7a5840`,V(t,n+i*.22,r,[i*.05,i*.44,i*.05])),e.add(X(),o[a%3],V(t,n+i*.66,r,[i*.32,i*.34,i*.32],[0,a,0])),e.add(X(),o[(a+1)%3],V(t+Math.cos(a)*i*.2,n+i*.52,r+Math.sin(a)*i*.2,i*.21))}function Su(e,t,n,r,i,a,o,s,c){let l=Math.atan2(o,a/2),u=Math.hypot(o,a/2);e.group(V(t,n,r),()=>{for(let t of[-1,1])e.group(V(0,o/2,t*a/4,1,[t*l,0,0]),()=>{e.add(I(),`#2f7f4f`,V(0,0,0,[i,.004,u])),e.add(I(),s,V(0,.0015,0,[i*.86,.004,u*.78]));for(let t of[-1,1])e.add(I(),c,V(t*i/2,.002,0,[.005,.007,u]))}),e.add(R(5),c,V(t*i/2,o+.002,0,[.0035,.024,.0035],[0,0,-t*.45]));let t=new x,n=[];for(let e of[-1,1])for(let[t,r]of e>0?[[a/2,0],[-a/2,0],[0,o]]:[[-a/2,0],[a/2,0],[0,o]])n.push(e*(i/2-.003),r,t*.96);t.setAttribute(`position`,new ke(new Float32Array(n),3)),t.computeVertexNormals(),e.add(t,c),e.add(I(),c,V(0,o+.003,0,[i,.004,.005]))})}function Cu(e,t,n,r){e.group(V(t,n,r),()=>{e.add(Z(.27,.018,.16,.002),`#f7efdc`,V(0,.009,0)),e.add(Z(.2,.066,.085,.002),`#fffaf0`,V(0,.05,0));for(let t=0;t<9;t++)for(let n of[-1,1])e.add(I(),`#fffaf0`,V(-.112+t*.028,.048,n*.062,[.0065,.062,.0065])),e.add(I(),`#e8b83a`,V(-.112+t*.028,.076,n*.062,[.009,.006,.009])),t<8&&(e.add(I(),`#e8b83a`,V(-.098+t*.028,.044,n*.0425,[.014,.036,.002])),e.add(I(),`#ffd98a`,V(-.098+t*.028,.043,n*.0435,[.009,.028,.002]),`glass`));for(let t of[-1,1])for(let n=0;n<4;n++)e.add(I(),`#efe4c8`,V(t*(.14+n*.008),.015-n*.0045,0,[.01,.006,.05]));for(let t of[-1,1])e.add(I(),`#2f7f4f`,V(0,.088,t*.06,[.26,.004,.05],[t*.42,0,0])),e.add(I(),`#e2662c`,V(0,.0895,t*.06,[.24,.004,.036],[t*.42,0,0]));Su(e,0,.092,0,.262,.105,.075,`#e2662c`,`#f0c23c`),Su(e,0,.108,0,.2,.098,.075,`#e2662c`,`#f0c23c`),Su(e,0,.124,0,.136,.09,.075,`#e2662c`,`#f0c23c`)})}function wu(e,t,n,r,i){let a=`#f0c23c`,o=`#d8a22c`;e.group(V(t,n,r,i),()=>{for(let t=0;t<4;t++)e.add(F(.94,1,12),t%2?a:o,V(0,.03+t*.055,0,[.25-t*.025,.056,.25-t*.025]),t%2?`glass`:`solid`);e.add(F(.62,1,14),a,V(0,.32,0,[.165,.2,.165])),e.add(X(),a,V(0,.4,0,[.105,.07,.105])),e.add(I(),o,V(0,.47,0,[.11,.05,.11]));for(let t=0;t<6;t++)e.add(F(.8,1,10),t%2?o:a,V(0,.51+t*.04,0,[.055-t*.0065,.04,.055-t*.0065]));e.add(R(8),a,V(0,.74,0,[.018,.26,.018]))})}function Tu(e,t,n,r,i,a){let o=[`#f3ead4`,`#e6d9ba`],s=[`#d86a5a`,`#4f9a8f`,`#e8b83a`,`#6a9ac4`];e.group(V(t,n,r,i),()=>{let t=(t,n,r,i)=>{e.add(I(),o[i%2],V(0,n+r/2,0,[t,r,t*.62])),e.add(I(),o[i%2],V(0,n+r/2,0,[t*.62,r,t])),e.add(I(),o[(i+1)%2],V(0,n+r/2,0,[t*.83,r,t*.83]))},n=a?9:6,r=0;for(let i=0;i<n;i++){let o=.33*(1-i/n)**1.25+.115,c=.46/n;if(t(o,r,c*.72,i),t(o*1.07,r+c*.72,c*.28,i+1),e.add(I(),`#f6ecd2`,V(0,r+c*.8,0,[o*.89,c*.2,o*.89]),`glass`),a&&i<7)for(let t=0;t<4;t++)for(let n=-1;n<=1;n++){let a=t*Math.PI/2,l=n*o*.24;e.add(I(),s[(i+n+t+4)%4],V(Math.cos(a)*o*.503-Math.sin(a)*l,r+c*.36,Math.sin(a)*o*.503+Math.cos(a)*l,[.022,c*.4,.022],[0,Math.PI/4,0]))}r+=c}for(let t=0;t<4;t++)e.group(V(0,r,0,1,[0,t*Math.PI/2,0]),()=>{e.add(I(),o[0],V(0,.045,.06,[.07,.09,.05])),e.add(I(),`#ffd98a`,V(0,.04,.0862,[.034,.06,.004]),`glass`),e.add(R(4),o[1],V(0,.09,.06,[.05,.07,.036],[0,Math.PI/4,0]))});let i=[[.075,0],[.083,.08],[.08,.17],[.068,.26],[.045,.33],[.02,.37]];for(let t=0;t<i.length-1;t++)e.add(F(i[t+1][0]/i[t][0],1,10),o[t%2],V(0,r+(i[t][1]+i[t+1][1])/2+.04,0,[i[t][0],i[t+1][1]-i[t][1],i[t][0]]));for(let t=1;t<5;t++)e.add(F(1,1,10),t%2?`#c9a85a`:`#7fa89a`,V(0,r+i[t][1]+.04,0,[i[t][0]*1.06,.01,i[t][0]*1.06]));e.add(R(6),`#f0c23c`,V(0,r+.4,0,[.013,.13,.013]))})}function Eu(e,t,n,r){let i=.024;e.group(V(t,n,r,1,[0,-.2,0]),()=>{e.add(I(),`#3f5f78`,V(0,24*i/2,0,[i*3,24*i,i*3]),`glass`);for(let t=0;t<24;t++)for(let n=0;n<5;n++)for(let r=0;r<5;r++){if(n!==0&&r!==0&&n!==4&&r!==4)continue;let a=Math.atan2(r-2,n-2),o=t/24*7-1.2,s=Math.cos(a-o);t>3&&s>.55&&Y(n*7+t,r)>.25||(e.add(I(),Y(n+t,r+5)>.45?`#6fa6c8`:`#5a90b4`,V((n-2)*i,(t+.5)*i,(r-2)*i,[i,i*.8,i]),`glass`),e.add(I(),`#dfe6ea`,V((n-2)*i,(t+.95)*i,(r-2)*i,[i,i*.12,i])))}e.add(I(),`#c9d2d8`,V(0,.5820000000000001,0,[i*3,.012,i*3]))})}function Du(e,t,n,r,i){e.group(V(t,n,r,1,[0,i,0]),()=>{for(let t of[-1,0,1])for(let n of[-1,1])e.add(F(1,1,5),`#6b4630`,V(t*.042,.015,n*.028,[.0035,.034,.0035]));e.add(I(),`#9a683e`,V(0,.032,0,[.11,.005,.085])),e.add(Z(.078,.042,.05,.002),`#b57a48`,V(0,.056,-.008));for(let t of[-1,0,1])e.add(I(),`#ffdf9a`,V(t*.023,.057,.0178,[.012,.022,.002]),`glass`);Su(e,0,.074,-.002,.108,.082,.046,`#a8502f`,`#8a4a2c`)})}function Ou(e,t){ku(e,t?.snow??!0)}function ku(e,t){Au(e,t);let n=(e,t,n=0)=>H(e,q+n,t),r=Dl(e,{ridges:[[[-.82,-.2,.12],[-.62,-.44,.34],[-.4,-.6,.44],[-.16,-.62,.52],[.08,-.56,.76],[.3,-.6,.5],[.5,-.56,.6],[.72,-.38,.28],[.86,-.18,.08]],[[.08,-.56,.74],[.02,-.36,.36],[-.06,-.24,.14]],[[.5,-.56,.58],[.46,-.34,.24]],[[-.4,-.6,.42],[-.44,-.4,.2]]],bounds:[-.97,.97,-.95,.06],slope:1.75,foot:.09,rim:3,snow:t?.32:.46,grass:t?.17:.27,rock:t?[`#8b93a0`,`#9ba3af`,`#7d8592`]:[`#9a8f8c`,`#a89c97`,`#8a807f`],grassPaint:t?[`#f4f8fc`,`#e9f0f8`,`#ffffff`]:[`#5f9f40`,`#6dae48`,`#7dbb50`],drifts:t?void 0:[`#a9b85a`,`#8fb04c`]}),i=(e,t,i=0)=>n(e,t,Math.max(0,r(e,t))+i);for(let[n,r,i,a,o]of[[-.8,-.16,.13,.27,.42],[-.68,-.2,.14,.33,.3],[-.555,-.225,.12,.28,.2]]){let s=[[-.5,0],[.5,0],[.42,.45],[.2,.78],[.02,1],[-.16,.8],[-.4,.5]].map(([e,t])=>new z(e*i,-t*a));e.footprint(`structure`,()=>{if(e.textured(W.rock,()=>e.add(j(s,-.03,.022,.006).rotateX(Math.PI/2),`#c4683e`,V(n,q-.02,r,1,[-.42,o,0]))),t)for(let t=0;t<4;t++)e.add(X(),`#f8fbff`,V(n+(t/3-.5)*i,q+.004,r+.035+Y(t,4)*.015-(t/3-.5)*i*o,[.035,.018,.024]))})}let a=Tl(e,.32,.36,.41,.25,2,44);if(t){e.add(j(ju(a,1.1),q-.02,q+.005,.004),`#dfe9f2`),e.add(j(a,q-.02,q+.008,.001),`#a5dcee`);for(let t=0;t<9;t++){let r=.2+Y(t,1)*.26,i=.3+Y(t,2)*.12,a=.04+Y(t,3)*.06,o=Array.from({length:9},(e,o)=>n(r+Math.cos(o*.4+t)*a,i+Math.sin(o*.4+t)*a*.7,.0088));e.add(N(o,.0014,3),`#e9f7fc`)}}else As(e,[n(.45,.595,.0085),n(.5,.7,.0085),n(.46,.95,.0085)],.075,K.river,1.2,`#a89c84`,`tail`),Mu(e,a,`#2fa3cf`,`#d6c79c`);wc(e,(e,t)=>bs(a,e,t),n(-.14,.34,.03),n(.2,.36,.03),.17,{width:.055,floor:q-.03}),is(e,Pu(e,-.36,q,.08,{w:.24,d:.15,h:.1,ry:.22,snow:t,roof:t?void 0:`#4f6a5a`}),{count:6,height:.26,size:.018}),Pu(e,-.72,q,.12,{w:.13,d:.1,h:.075,ry:.5,snow:t,roof:`#8a4a34`,porch:!1}),Fu(e,-.17,q,.06,.25,t);let o=[n(-.52,.27,.005),n(-.6,.45,.005),n(-.5,.66,.005),n(-.42,.95,.005)],s=t?`#cfd8e2`:`#c2a878`;J(e,o,.075,s,{reach:.1});let c=[n(-.33,.2,.0065),n(-.28,.29,.0065),n(-.15,.335,.0065)];J(e,c,.04,s,{fit:!1}),J(e,[n(-.33,.21,.006),n(-.42,.26,.006),n(-.53,.28,.006)],.045,s,{fit:!1}),e.group(V(-.585,q+.007,.42,1.25,[0,1.25,0]),()=>{if(Wl(e,`#d2483a`,{kind:`van`}),t)e.add(Z(.066,.008,.033,.003),`#f8fbff`,V(-.005,.052,0));else for(let t of[-1,1])e.add(X(),t<0?`#3cc0c9`:`#ffd23f`,V(0,.055,t*.009,[.042,.003,.006]))}),Iu(e,[n(-.68,.36),n(-.69,.5),n(-.6,.68),n(-.53,.76)],t);for(let[t,n]of[[-.47,.34],[-.42,.62],[-.2,.3]])Ml(e,t,q,n,.085);let l=-.2,u=.5;for(let t=0;t<9;t++)e.add(rt(),`#a49c92`,V(l+Math.cos(t*.7)*.034,q+.006,u+Math.sin(t*.7)*.034,.011));if(e.group(V(l,q+.004,u,.62),()=>ls(e,0,0,0)),[.4,1.5,2.6,3.9,5.3].forEach((n,r)=>{let i=l+Math.cos(n)*.092,a=u+Math.sin(n)*.082;e.group(V(i,q,a,.62,[0,Math.PI*1.5-n,0]),()=>Bu(e,[`#e2654a`,`#f0b44c`,`#3c8fae`][r%3],t)),r!==2&&Q(e,q+.008,[[i,a,Math.PI-n,[`#2b78c4`,`#e2345f`,`#f0b02c`,`#4fa83a`,`#8a4fc0`][r]]],1.15)}),t){[[.3,.33,.17,.09,1,`#e2345f`],[.4,.38,.12,.1,-1,`#2b78c4`],[.24,.38,.09,.07,1,`#ffd23f`],[.42,.35,.19,.12,1,`#3cc9b7`]].forEach(([t,r,i,a,o,s],c)=>{us(e,G.model(e=>e.group(V(0,.002,0,1.25,[0,0,-.12]),()=>jl(e,{jacket:s,hat:[`#ffffff`,`#e2345f`][c%2]}))),Array.from({length:17},(e,s)=>n(t+Math.cos(s*o*Math.PI/8)*i,r+Math.sin(s*o*Math.PI/8)*a,.008)),{speed:.09+c*.015})});for(let[t,n,r]of[[.3,`#f05a3c`,0],[.2,`#2b78c4`,1]])us(e,G.model(e=>e.group(V(0,.003,0,1.2),()=>{jl(e,{jacket:n,hat:`#26324a`});for(let t of[-1,1])e.add(I(),`#ffd23f`,V(.004,.001,t*.005,[.042,.0015,.004]))})),Array.from({length:22},(e,n)=>{let a=n/21;return i(t+Math.sin(a*15+r)*.045*(.4+a),-.44+a*.44,.012)}),{speed:.1,pingPong:!1});Js(e,`holiday/snowman-hat.glb`,-.12,q,.66,.1,.3,{footprint:!1}),Js(e,`holiday/sled.glb`,-.02,q,.7,.028,.8,{footprint:!1});for(let t=0;t<26;t++)e.add(X(),[`#ffcf6a`,`#ff7a6a`,`#7fe0ff`,`#9be27a`][t%4],V(-.1+Math.sin(t*2.4)*(.035-t*.0012),q+.035+t*.0058,.2+Math.cos(t*2.4)*(.035-t*.0012),.0052),`glass`);tu(e,-.1,q,.2,.2,3,!0)}else{us(e,G.model(e=>{e.add(X(),`#d8432c`,V(0,.007,0,[.062,.012,.0145])),e.add(X(),`#7a3a26`,V(0,.0125,0,[.05,.007,.01]));for(let t of[-.022,.02])e.group(V(t,.002,0,1.1),()=>jl(e,{jacket:t<0?`#ffd23f`:`#2b78c4`,hat:`#d8b25a`}));e.add(F(1,1,4),`#e8c890`,V(.03,.024,.014,[.0014,.05,.0014],[.7,0,.3]))}),Array.from({length:13},(e,t)=>n(.42+Math.cos(t*Math.PI/6)*.17,.36+Math.sin(t*Math.PI/6)*.1,.01)),{speed:.035}),Js(e,`nature/canoe.glb`,.02,q,.57,.024,1,{footprint:!1}),e.footprint(`structure`,()=>Lu(e,-.02,.74,.35,`#f08a3c`)),Q(e,q,[[.1,.72,2.6,`#3cc9b7`],[.13,.735,-.4,`#e2345f`]],1.2);for(let t=0;t<30;t++){let n=a[t*13%a.length],r={x:.32+(n.x-.32)*1.1,z:.36+(n.y-.36)*1.1};if(!(r.x<-.02&&Math.abs(r.z-.35)<.1)&&!(Math.abs(r.x-.44)<.08&&r.z>.45))for(let n=-1;n<=1;n++)e.add(R(3),n?`#8fae4a`:`#b9b05a`,V(r.x+n*.007,q,r.z,[.0035,.024+Y(t,n+2)*.014,.0035],[0,0,-n*.2]))}}let d=[n(-.12,.01,.006)];for(let e=0;e<=8;e++)d.push(i((e%2?.07:-.05)+e*.006,-.1-e*.045,.008));t||(e.add(N(Nu(d,i),.0045,4),`#d8bf90`),[.12,.25,.33,.48,.6,.72,.85].forEach((t,n)=>{let r=t*(d.length-1),a=d[Math.floor(r)],o=d[Math.floor(r)+1],s=a.clone().lerp(o,r%1),c=i(s.x,s.z,.004);e.group(V(c.x,c.y,c.z,1,[0,o.x>a.x?.5:2.6,0]),()=>{jl(e,{jacket:[`#e2345f`,`#ffd23f`,`#2b78c4`,`#f05a3c`][n%4],pack:`pack`,pole:!0}),e.add(X(),`#fff3c0`,V(.0068,.046,0,.0038),`glass`)})}));for(let[t,n,r]of[[.24,-.36,.3],[.29,-.33,2.5],[.34,-.38,1],[-.2,-.4,.4],[-.27,-.36,2.8],[.56,-.38,.6]]){let a=i(t,n,-.003);e.group(V(a.x,a.y,a.z,1.05,[0,r,0]),()=>Ru(e))}for(let[t,n,r]of[[.76,.2,2.6],[.8,.27,2.2]])e.group(V(t,q,n,1.1,[0,r,0]),()=>zu(e,t>.78));let f=[$(o,.075),$(c,.06),au(ju(a,1.12),0),$(d,.035)];iu(e,420,[-.92,.92,-.4,.88],(n,i,a)=>{let o=r(n,i);o>.26||t&&Math.abs(n-.25)<.08&&i<.02||(!t&&i>.05&&a%4==0?eu(e,n,q+Math.max(0,o)-.004,i,.13,a,[`#e8c23c`,`#d8cf4a`,`#a9c24a`]):tu(e,n,q+Math.max(0,o)-.006,i,.12+Y(a,8)*.09,a,t))},{seed:7,gap:.062,clear:.02,coast:.06,clump:.36,keep:(e,t)=>f.every(n=>n(e,t))&&Math.hypot(e-l,t-u)>.15&&!(e>.34&&e<.6&&t>.5)&&Math.hypot(e+.36,t-.24)>.13&&Math.hypot(e-.78,t-.23)>.07})}function Au(e,t){t?vs(e,{top:K.snow,side:`#c9a06a`,sideDark:`#9a7450`}):vs(e,{top:`#8cc152`,side:K.dirt,sideDark:K.dirtDark})}function ju(e,t){let n=e.reduce((e,t)=>e.add(t),new z).divideScalar(e.length);return e.map(e=>e.clone().sub(n).multiplyScalar(t).add(n))}function Mu(e,t,n,r,i=1.09,a=q){e.add(j(ju(t,i),a-.02,a+.0065,.005),r),e.add(Wt(t,a+.0095),n,void 0,`water`)}function Nu(e,t){let n=[];for(let r=0;r<e.length-1;r++)for(let i=0;i<8;i++){let a=e[r].clone().lerp(e[r+1],i/8);n.push(t(a.x,a.z,.004))}return n}function Pu(e,t,n,r,i={}){let a=i.w??.2,o=i.d??.14,s=i.h??.09,c=i.ry??0,l=i.porch??!0,u=i.log??`#b0713e`,d=i.roof??`#6b4a38`,f=o*.42,p=Math.atan2(f,o/2),m=a*.3,h=s+f+.035;e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,c,0]),()=>{e.textured(W.rock,()=>e.add(Z(a+.012,.018,o+.012,.002),`#9a938a`,V(0,.007,0))),e.add(I(),new A(u).multiplyScalar(.6),V(0,s/2,0,[a-.004,s,o-.004]));let t=Math.round(s/.0135),n=s/t/2;for(let r=0;r<t;r++){let t=(r+.5)*2*n+.008,i=new A(u).multiplyScalar(.92+Y(r,a*9)*.18);for(let r of[-1,1])e.add(F(1,1,6),i,V(0,t,r*o/2,[n,a+.022,n],[0,0,Math.PI/2])),e.add(F(1,1,6),i,V(r*a/2,t+n*.6,0,[n,o+.022,n],[Math.PI/2,0,0]))}e.add(qe(),new A(u).multiplyScalar(.95),V(0,s,0,[o,f,a],[0,Math.PI/2,0]));let r=o/2+.007,c=(t,n,i,a,o=V(0,0,r))=>e.group(o,()=>{e.add(I(),`#f3e6c8`,V(t,n,0,[i+.008,a+.008,.005])),e.add(I(),K.windowBlue,V(t,n,.001,[i,a,.006]),`glass`),e.add(I(),`#f3e6c8`,V(t,n,.0025,[.0025,a,.005])),e.add(I(),`#f3e6c8`,V(t,n,.0025,[i,.0025,.005]))});c(-a*.32,s*.56,.036,.034),c(a*.3,s*.56,.036,.034),e.add(I(),`#f3e6c8`,V(0,s*.36,r,[.035,s*.68,.005])),e.add(I(),`#3f6f5a`,V(0,s*.35,r+.001,[.028,s*.64,.006]));for(let t of[-1,1]){c(0,s*.56,.034,.034,V(t*(a/2+.007),0,0,1,[0,t*Math.PI/2,0])),c(0,s+f*.36,.02,.02,V(t*(a/2+.001),0,0,1,[0,t*Math.PI/2,0]));let n=(o/2+.022)/Math.cos(p),r=e=>V(0,s+f/2-.011*Math.tan(p)+e,t*(o/4+.011),1,[t*p,0,0]);if(e.add(Z(a+.044,.008,n,.002),d,r(.005)),i.snow)e.add(Z(a+.038,.015,n*.95,.006),`#f8fbff`,r(.0145));else for(let t=0;t<5;t++)e.add(I(),new A(d).multiplyScalar(.8),r(.0095).multiply(V(0,0,n*(t/5-.38),[a+.045,.002,.003])))}for(let t of a>.17?[-a*.27,a*.02]:[])e.group(V(t,s+f*.3,o*.27),()=>{e.add(I(),u,V(0,.012,.004,[.036,.036,.05])),e.add(I(),`#f3e6c8`,V(0,.014,.0295,[.028,.026,.003])),e.add(I(),K.windowBlue,V(0,.014,.031,[.022,.02,.003]),`glass`),e.add(qe(),i.snow?`#f8fbff`:d,V(0,.029,.003,[.05,.02,.064]))});if(e.textured(W.rock,()=>e.add(Z(.03,h,.03,.002),`#a39a8e`,V(m,h/2,-o*.12))),e.add(I(),i.snow?`#f8fbff`:`#7d756b`,V(m,h+.003,-o*.12,[.037,.007,.037])),l){e.add(Z(a*.94,.012,.055,.002),`#c08a55`,V(0,.008,r+.026));for(let t=0;t<4;t++)e.add(F(1,1,6),`#8a5a34`,V(-a*.43+t*a*.86/3,s*.44,r+.047,[.0038,s*.86,.0038]));e.add(Z(a*.98,.007,.07,.002),d,V(0,s*.93,r+.026,1,[.24,0,0])),i.snow&&e.add(Z(a*.96,.011,.066,.004),`#f8fbff`,V(0,s*.93+.008,r+.027,1,[.24,0,0]));for(let t of[-1,1])e.add(I(),`#8a5a34`,V(t*a*.29,s*.3,r+.047,[a*.26,.004,.004]))}}));let g=new P(m,h,-o*.12).applyAxisAngle(new P(0,1,0),c);return new P(t+g.x,n+g.y,r+g.z)}function Fu(e,t,n,r,i,a=!1){e.group(V(t,n,r,1,[0,i,0]),()=>{for(let t=0;t<3;t++)for(let n=0;n<6-t;n++)e.add(F(1,1,7),[`#d3a06a`,`#c08a55`,`#b57f4c`][(n+t)%3],V((n-(5-t)/2)*.0145,.0072+t*.0125,0,[.0072,.036,.0072],[Math.PI/2,0,0]));a&&e.add(Z(.05,.008,.036,.003),`#f8fbff`,V(0,.044,0))})}function Iu(e,t,n=!1){for(let r=0;r<t.length-1;r++){let i=t[r],a=t[r+1],o=i.distanceTo(a),s=-Math.atan2(a.z-i.z,a.x-i.x),c=i.clone().lerp(a,.5);for(let t of[.013,.025])e.add(I(),`#a87b4e`,V(c.x,c.y+t,c.z,[o,.004,.004],[0,s,0]));n&&e.add(I(),`#f8fbff`,V(c.x,c.y+.028,c.z,[o,.003,.0055],[0,s,0]));let l=Math.max(1,Math.round(o/.055));for(let t=0;t<=l;t++){let n=i.clone().lerp(a,t/l);e.add(I(),`#8a6240`,V(n.x,n.y+.017,n.z,[.006,.036,.006],[0,s,0]))}}}function Lu(e,t,n,r,i){e.group(V(t,q,n,1,[0,r,0]),()=>{e.add(qe(),i,V(0,0,0,[.09,.062,.1])),e.add(qe(),`#5a3a2a`,V(0,.001,.0485,[.036,.05,.005]),`glass`),e.add(I(),`#fff3d8`,V(0,.063,0,[.004,.003,.104]))})}function Ru(e){for(let t of[-.009,.01])for(let n of[-.004,.004])e.add(F(1,1,4),`#efeae0`,V(t,.008,n,[.002,.016,.002]));e.add(X(),`#fffdf6`,V(0,.021,0,[.0165,.0105,.0085])),e.add(X(),`#fffdf6`,V(.008,.026,0,[.009,.009,.0075])),e.add(X(),`#f4efe4`,V(.019,.032,0,[.0075,.0055,.0045])),e.add(R(4),`#e8e2d4`,V(.022,.0225,0,[.0025,.007,.002]));for(let t of[-1,1])e.add(R(4),`#3a3432`,V(.0165,.035,t*.0025,[.0012,.01,.0012],[0,0,.35]))}function zu(e,t=!1,n=`#b98350`){for(let t of[-.013,.013])for(let n of[-.0045,.0045])e.add(F(1,1,4),`#8f6238`,V(t,.013,n,[.0018,.026,.0018]));if(e.add(X(),n,V(0,.031,0,[.0205,.0095,.0085])),e.add(X(),`#fff6e6`,V(-.02,.033,0,.0042)),e.add(F(.7,1,5),n,V(.019,.041,0,[.0042,.021,.0042],[0,0,-.5])),e.add(X(),n,V(.027,.052,0,[.0085,.005,.0045])),t)for(let t of[-1,1])for(let n of[-.5,.35])e.add(F(.5,1,4),`#e8d8b8`,V(.0235+n*.005,.064,t*.006,[.0012,.02,.0012],[t*.5,0,-n]))}function Bu(e,t,n=!1){e.add(Z(.06,.01,.06,.003),t,V(0,.028,0)),e.add(Z(.06,.07,.01,.003),t,V(0,.062,-.03,1,[-.3,0,0]));for(let n of[-1,1])e.add(I(),t,V(n*.032,.022,0,[.008,.044,.056]));n&&e.add(I(),`#f8fbff`,V(0,.1,-.041,[.06,.007,.012]))}function Vu(e,t){ku(e,t?.snow??!1)}var Hu=`#ece0c4`,Uu=`#4f5c70`,Wu=`#e8b83a`;function Gu(e){vs(e,{radius:.97,top:`#8fca58`});let t=q;Hl(e,Vl(-.08,-.08,1.12,.62),t,`#b9b0a2`);for(let n=0;n<11;n++)e.add(I(),`#a49b8d`,V(-.08,t+.0066,-.02+(n-5)*.052,[1.1,8e-4,.004]));for(let n=0;n<9;n++)e.add(I(),`#a49b8d`,V(-.08+(n-4)*.12,t+.0066,-.08,[.004,8e-4,.6]));Ku(e,-.1,t,-.43);let n=[`#f0dfb8`,`#e2c9a0`,`#f6ead0`,`#d9b48c`,`#efe3c8`,`#e8cfa8`];for(let r=0;r<5;r++)qu(e,-.66+r*.006,t,-.3+r*.105,Math.PI/2,r,n[r]),qu(e,.5-r*.006,t,-.3+r*.105,-Math.PI/2,r+3,n[(r+3)%6]);let r=-.08,i=-.06,a=.52,o=.24;e.add(I(),`#5aa03e`,V(r,t+.008,i,[.54,.006,.26]));for(let n=0;n<34;n++)for(let s=0;s<16;s++){let c=(n+.5)/34*2-1,l=(s+.5)/16*2-1,u=c*a,d=l*o,f=Math.max(Math.abs(c),Math.abs(l)),p=[-.32,0,.32].map(e=>({d:Math.hypot(u-e,d),a:Math.atan2(d,u-e)})).sort((e,t)=>e.d-t.d)[0],m=.13+.045*Math.cos(p.a*6),h=f>.88?[`#e2345f`,`#ffd23f`][(n+s)%2]:p.d<.05?`#ffd23f`:p.d<m?`#e8432c`:p.d<m+.04?`#ffffff`:Math.sin(u*30)*Math.cos(d*30)>.25?`#b05ac8`:`#ff9ec4`;e.add(I(),h,V(r+u/2,t+.0125,i+d/2,[a/34-.0012,.006,o/16-.0012]))}Q(e,t+.006,[[-.4,0,.1,`#2b78c4`],[-.41,-.09,0,`#e2345f`],[-.27,.105,1.5,`#ffd23f`],[-.2,.11,1.7,`#ffffff`],[-.02,.105,1.5,`#3cc9b7`],[.05,.11,1.4,`#8a4fc0`],[.24,.03,3.1,`#f47a2c`],[.25,-.1,3,`#2b78c4`],[-.1,-.225,-1.5,`#ffffff`],[.1,-.22,-1.6,`#e2345f`]],1.25);for(let[n,r,i]of[[-.51,-.15,`#c4322a`],[-.5,.02,`#3a7a4a`],[-.51,.13,`#c4322a`],[.36,-.13,`#2f5fa8`],[.35,.04,`#c4322a`],[.36,.15,`#2f5fa8`]])Nl(e,n,t+.005,r,i,1.05);for(let n of[-.42,.27])for(let r of[-.24,.17])Ml(e,n,t+.005,r,.105);let s=[H(-.98,t+.006,.34),H(-.5,t+.006,.36),H(0,t+.006,.38),H(.5,t+.006,.36),H(.98,t+.006,.27)];J(e,s,.115,`#9a948c`);let c=new Tt([H(-.8,t+.012,.35),...s.slice(1,4).map(e=>e.clone().setY(t+.012)),H(.8,t+.012,.31)]).getSpacedPoints(50);Oc(e,c,.032);let l=G.model(e=>e.group(V(0,0,0,.42),()=>Wc(e,{body:`#c9ccd2`,upper:`#a98a5a`})));ds(e,[0,1].map(()=>({model:l,length:.15})),c.map(e=>e.clone().setY(t+.017)),{speed:.075}),Hl(e,Tl(e,-.42,.58,.34,.14,.8,44),t,`#d8ceb8`),Yu(e,-.52,t+.005,.56),Q(e,t+.006,[[-.5,.63,1.5,`#e2345f`],[-.46,.65,1.8,`#2b78c4`],[-.55,.66,1.2,`#ffd23f`],[-.24,.6,1.4,`#ffffff`],[-.18,.62,2.2,`#3cc9b7`],[-.29,.63,1.1,`#8a4fc0`]],1.25),Xu(e,-.24,t+.004,.52),Ql(e,-.38,t+.005,.53,`#7a4a2a`,{goods:[`#5a3220`,`#8a5a36`,`#f4e6d0`],s:1.15}),kl(e,.14,t,.55,{w:.14,floors:3,h:.17,kind:`front`,wall:`#c98a6a`,roof:Uu,shop:!0,awning:`#2f5fa8`,boxes:!0,ry:.05}),Zu(e,.14,t,.55),kl(e,.29,t,.54,{w:.13,floors:3,h:.155,kind:`front`,wall:`#f0e2c4`,roof:`#8a4a3a`,shop:!0,awning:`#3a7a4a`,ry:-.05}),kl(e,-.78,t,.5,{w:.12,floors:2,h:.125,kind:`gable`,wall:`#d9a07a`,roof:Uu,ry:.3,chimney:!0,boxes:!0});let u=[H(.42,t+.004,.5),H(.56,t+.004,.58),H(.7,t+.004,.5)];J(e,u,.04,`#e6d8b4`,{fit:!1}),J(e,[H(.56,t+.0045,.58),H(.44,t+.0045,.7),H(.2,t+.0045,.75),H(-.1,t+.0045,.74),H(-.26,t+.0045,.66)],.04,`#e6d8b4`,{fit:!1}),$l(e,.5,t,.5,-.4),$l(e,.63,t,.6,2.8),Q(e,t+.004,[[.6,.55,2,`#f47a2c`],[.32,.72,.2,`#e2345f`],[.02,.75,3,`#2b78c4`]],1.25),Ju(e,.66,t,-.5);let d=[H(.62,t+.0065,.33),H(.66,t+.0065,.05),H(.67,t+.0065,-.2),H(.66,t+.0065,-.36)];J(e,d,.055,`#9a948c`,{fit:!1}),us(e,G.model(e=>e.group(V(0,0,0,.85),()=>Wl(e,`#d8342c`))),d.slice(1).map(e=>e.clone().setY(t+.009)),{speed:.05});let f=[$(s,.1),$(d,.06),$(u,.055)];iu(e,700,[-.95,.95,-.92,.88],(n,r,i)=>eu(e,n,t,r,.1+Y(i,8)*.05,i,[`#5b9a3a`,`#6fae44`,`#7dbb4c`]),{gap:.09,clear:.04,clump:.25,keep:(e,t)=>f.every(n=>n(e,t))&&!(e>-.66&&e<.5&&t>-.4&&t<.4)&&Math.hypot((e+.42)/.37,(t-.58)/.17)>1&&Math.hypot(e-.66,t+.5)>.17&&!(t>.7&&t<.8&&e<.44&&e>-.3)})}function Ku(e,t,n,r){e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{let t=.7,n=.16,r=.19;e.add(Z(t,r,n,.003),Hu,V(0,r/2,0)),ou(e,0,0,.088,{w:.69,h:.062,d:.03,n:17,wall:`#f3e9d0`,dark:`#5a4638`});for(let t=0;t<17;t++)for(let[n,r]of[[.092,.036],[.146,.04]]){let i=-.345+(t+.5)*.0406;Math.abs(i)<.05||(e.add(I(),`#fffaf0`,V(i,n,.081,[.022,r+.006,.005])),e.add(I(),K.windowBlue,V(i,n,.0825,[.0155,r,.005]),`glass`),e.add(R(4),`#fffaf0`,V(i,n+r/2+.002,.082,[.013,.013,.004],[0,Math.PI/4,0])),t<16&&e.add(F(1,1,5),`#fffaf0`,V(i+.0203,.13,.084,[.0026,.12,.0026])))}for(let t of[-1,1])for(let n=0;n<3;n++)e.add(I(),K.windowBlue,V(t*.351,.13,-.05+n*.05,[.004,.05,.018]),`glass`);e.add(I(),`#fffaf0`,V(0,.193,0,[.71,.008,.17]));let i=[[-.16/2,0],[n/2,0],[0,.125]].map(([e,t])=>new z(e,-t));e.add(j(i,-.7/2,t/2,0).rotateX(Math.PI/2),Uu,V(0,.196,0,1,[0,Math.PI/2,0]));for(let t=0;t<3;t++)for(let r=0;r<12-t;r++){let i=(r-(11-t)/2)*.054;if(Math.abs(i)<.05)continue;let a=.2+t*.24;e.add(I(),Hu,V(i,.2+a*.125,n/2*(1-a),[.012,.016,.018])),e.add(I(),`#ffcf7a`,V(i,.2+a*.125,n/2*(1-a)+.0095,[.007,.01,.001]),`glass`),e.add(R(4),`#6a7688`,V(i,.20700000000000002+a*.125,n/2*(1-a),[.012,.014,.014],[0,Math.PI/4,0]))}for(let n=0;n<26;n++)e.add(R(4),`#fffaf0`,V(-.7/2+n/25*t,.196,.083,[.0045,.02,.0045]));for(let r of[-1,1])for(let i of[-1,1])e.add(F(1,1,8),Hu,V(r*t/2,.13,i*n/2,[.017,.26,.017])),e.add(R(8),Uu,V(r*t/2,.26,i*n/2,[.021,.08,.021])),e.add(X(),Wu,V(r*t/2,.343,i*n/2,.005));let a=n/2-.03;e.add(Z(.094,.36,.09,.002),`#f3e9d0`,V(0,.18,a)),e.add(I(),`#5a4638`,V(0,.024,.0955,[.03,.048,.003])),e.add(R(4),`#5a4638`,V(0,.048,.0955,[.021,.02,.002],[0,Math.PI/4,0]));for(let t of[.11,.175,.24,.31])for(let n of[-1,1])for(let r of[0,Math.PI/2,-Math.PI/2])e.group(V(0,0,a,1,[0,r,0]),()=>{e.add(I(),`#fffaf0`,V(n*.019,t,.0455,[.018,.052,.003])),e.add(I(),K.windowBlue,V(n*.019,t,.0465,[.012,.046,.003]),`glass`)});for(let t of[-1,1])for(let n of[-1,1])e.add(F(1,1,6),`#fffaf0`,V(t*.047,.2,a+n*.045,[.007,.4,.007])),e.add(R(6),`#fffaf0`,V(t*.047,.4,a+n*.045,[.009,.05,.009]));e.add(I(),`#fffaf0`,V(0,.362,a,[.104,.008,.1]));let o=.366;for(let[t,n]of[[.037,.1],[.028,.08],[.019,.06]]){e.add(F(.92,1,8),Hu,V(0,o+n/2,a,[t*.8,n,t*.8]));for(let r=0;r<8;r++){let i=r/8*Math.PI*2+Math.PI/8;e.add(F(1,1,5),`#fffaf0`,V(Math.cos(i)*t,o+n/2,a+Math.sin(i)*t,[.003,n,.003])),e.add(R(5),`#fffaf0`,V(Math.cos(i)*t,o+n,a+Math.sin(i)*t,[.005,.026,.005])),e.add(I(),`#ffcf7a`,V(Math.cos(i+.39)*t*.76,o+n*.5,a+Math.sin(i+.39)*t*.76,[.002,n*.6,t*.24],[0,-i-.39,0]),`glass`)}o+=n,e.add(F(1,1,8),`#fffaf0`,V(0,o,a,[t*1.05,.006,t*1.05]))}e.add(R(8),Hu,V(0,o,a,[.017,.15,.017])),e.add(X(),Wu,V(0,o+.16,a,[.007,.016,.007]));for(let t of[-1,1])e.add(X(),Wu,V(t*.009,o+.167,a,[.0095,.004,.003],[0,0,t*.5]))}))}function qu(e,t,n,r,i,a,o){e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,i,0]),()=>{let t=.12,n=.175+a%3*.012;e.add(Z(.098,n,t,.002),o,V(0,n/2,0));for(let t=0;t<3;t++)for(let n=0;n<3;n++){let r=(n-1)*.0285,i=.03+t*.056;e.add(I(),`#fffaf0`,V(r,i,.061,[.021,.042,.004])),e.add(I(),t||n!==1?K.windowBlue:`#5a3a28`,V(r,i,.0622,[.0155,.037,.004]),t||n!==1?`glass`:`solid`),n<2&&e.add(F(1,1,5),a%2?Wu:`#fffaf0`,V(r+.01425,i+.003,.064,[.0025,.046,.0025]))}for(let t of[.058,.114,n])e.add(I(),t===n?Wu:`#fffaf0`,V(0,t,.062,[.10200000000000001,.005,.01]));let r=[[[.046,0],[.04,.02],[.028,.026],[.026,.05],[.014,.056],[.01,.075]],[[.047,0],[.047,.016],[.035,.016],[.035,.033],[.023,.033],[.023,.05],[.011,.05],[.011,.07]],[[.045,0],[.043,.014],[.03,.03],[.022,.052],[.018,.066],[.006,.076]],[[.044,0],[.034,.018],[.036,.04],[.024,.048],[.012,.066],[.006,.068]]][a%4],i=[...r,...r.map(([e,t])=>[-e,t]).reverse()].map(([e,t])=>new z(e,-t));e.add(j(i,0,.012,0).rotateX(Math.PI/2),o,V(0,n,t/2-.01)),e.add(I(),`#fffaf0`,V(0,n+.024,.062,[.02,.03,.003])),e.add(I(),K.windowBlue,V(0,n+.024,.063,[.014,.025,.003]),`glass`);for(let r of[-1,1])e.add(X(),Wu,V(r*.043,n+.008,t/2-.002,.006));e.add(X(),Wu,V(0,n+r[r.length-1][1]+.007,t/2-.004,[.006,.012,.006])),e.add(I(),Wu,V(0,.0835-.0255,.0675,[.05,.004,.002]));for(let t of[-1,1])e.add(Z(.067,.006,.11399999999999999,.002),a%2?Uu:`#9a4a34`,V(t*.024,n+.024,-.005,1,[0,0,-t*.76]));e.add(j([[-.045,0],[.045,0],[0,.044]].map(([e,t])=>new z(e,-t)),0,.004,0).rotateX(Math.PI/2),o,V(0,n,-.12/2))}))}function Ju(e,t,n,r){let i=.155,a=.047;e.add(F(1,1,24),`#d8d2c4`,V(t,n+.005,r,[.13,.01,.13])),e.footprint(`structure`,()=>{let o=[-1,1].flatMap(e=>[-1,1].flatMap(t=>[-1,1].map(n=>H(e,t,n)))),s=o.map(e=>H((e.x-e.z)/Math.SQRT2,(e.x+e.y+e.z)/Math.sqrt(3),(2*e.y-e.x-e.z)/Math.sqrt(6)).applyAxisAngle(H(0,1,0),.35).multiplyScalar(i*.92).add(H(t,n+i*.92*Math.sqrt(3)+a+.012,r))),c=H(t,n+i*.92*Math.sqrt(3)+a+.012,r);o.forEach((t,n)=>{o.forEach((r,i)=>{i>n&&t.distanceTo(r)<2.01&&e.add(F(1,1,7),`#b9c2cc`,U(s[n],s[i],.0095))}),e.add(F(1,1,7),`#b9c2cc`,U(c,s[n],.0095))});for(let t of[...s,c]){e.add(zt(),`#dfe6ee`,V(t.x,t.y,t.z,a)),e.add(F(1,1,18),`#8fc4e0`,V(t.x,t.y,t.z,[a*1.006,.007,a*1.006]),`glass`);for(let n of[-1,1])e.add(F(1,1,18),`#c3ccd6`,V(t.x,t.y+n*a*.5,t.z,[a*.875,.0022,a*.875]))}s.filter(e=>e.y<c.y-.03&&e.y>n+a*2).forEach(i=>{let a=H(i.x-t,0,i.z-r).normalize(),o=H(-a.z,0,a.x);for(let t of[-1,1])e.add(F(1,1,5),`#9aa3ad`,U(i,H(i.x,n,i.z).addScaledVector(o,t*.035).addScaledVector(a,-.02),.0045))})}),Q(e,n+.01,[[t-.08,r+.09,.8,`#e2345f`],[t+.03,r+.115,1.6,`#ffd23f`],[t+.06,r+.105,1.9,`#2b78c4`]],1.15)}function Yu(e,t,n,r){e.footprint(`structure`,()=>e.group(V(t,n,r,1.2,[0,.12,0]),()=>{e.add(Z(.105,.052,.05,.006),`#ffd98a`,V(0,.036,0)),e.add(I(),`#fff1c0`,V(0,.045,.0252,[.07,.024,.002]),`glass`),e.add(I(),`#e2345f`,V(0,.019,.0255,[.106,.004,.002]));for(let t=0;t<7;t++)e.add(I(),t%2?`#fffaf0`:`#c4322a`,V(-.036+t*.012,.064,.036,[.012,.003,.028],[.35,0,0]));for(let t of[-1,1])e.add(F(1,1,10),`#26262b`,V(t*.03,.0095,0,[.0095,.052,.0095],[Math.PI/2,0,0]));e.group(V(0,.092,.005,1,[-.25,0,0]),()=>{e.add(Z(.07,.048,.01,.002),`#d9953f`,V(0,0,0));for(let t=0;t<5;t++)e.add(I(),`#f0b860`,V(-.032+t*.016,0,.0055,[.004,.048,.004]));for(let t=0;t<4;t++)e.add(I(),`#f0b860`,V(0,-.0215+t*.0143,.0055,[.07,.004,.004]));e.add(X(),`#ffffff`,V(.004,.012,.012,[.016,.009,.007])),e.add(X(),`#e2345f`,V(.006,.022,.014,.0068))})}))}function Xu(e,t,n,r){e.footprint(`structure`,()=>e.group(V(t,n,r,1.25),()=>{e.add(Z(.07,.1,.02,.003),`#d9cfb8`,V(0,.05,-.012)),e.add(F(1,1,12),`#b3a78e`,V(0,.075,-.0015,[.018,.002,.018],[Math.PI/2,0,0])),e.add(I(),`#b3a78e`,V(0,.055,-.0015,[.036,.04,.002])),e.add(Z(.085,.01,.03,.002),`#efe5cc`,V(0,.103,-.012)),e.add(F(1,.8,10),`#efe5cc`,V(0,.018,.012,[.028,.02,.02])),e.add(F(1,1,10),K.pool,V(0,.0285,.012,[.024,.002,.017]),`water`),e.group(V(0,.033,.002,.82,[0,-1.57,0]),()=>jl(e,{jacket:`#6b5230`,legs:`#6b5230`,skin:`#6b5230`}));for(let t=0;t<5;t++)e.add(X(),`#d8f1ff`,V(0,.05-t*t*.0011,.011+t*.0025,.0018))}))}function Zu(e,t,n,r){e.group(V(t,n,r,1,[0,.05,0]),()=>{e.add(I(),`#5fb8dc`,V(-.0715,.095,0,[.003,.13,.09])),e.add(I(),`#ffd23f`,V(-.0725,.05,0,[.003,.04,.09])),e.add(X(),`#ffffff`,V(-.0735,.135,.018,[.002,.013,.02])),e.add(X(),`#2b5fb4`,V(-.0735,.085,-.008,[.003,.022,.014])),e.add(X(),`#f1c29a`,V(-.0745,.114,-.008,[.003,.012,.012])),e.add(X(),`#e8803c`,V(-.0755,.125,-.008,[.003,.006,.011])),e.add(X(),`#ffffff`,V(-.0745,.062,.022,[.003,.009,.013]))})}var Qu=e=>F(e,1,4).clone().rotateY(Math.PI/4);function $u(e){let t=Pt(e.rand,.98,.045,110).map(e=>{let t=Math.atan2(e.y,e.x),n=Math.abs(t-.12),r=n<.4?Math.min(1,(.4-n)/.2):0;return e.clone().multiplyScalar(1-.25*r*r*(3-2*r))});vs(e,{outline:t,top:`#94c65a`,side:`#c79a62`});let n=q+.008,r=[H(-.08,n,-.98),H(-.08,n,-.3),H(-.08,n,.2),H(-.06,n,.98)],i=[H(-.98,n-.001,.02),H(-.5,n-.001,.03),H(.1,n-.001,.03),H(.56,n-.001,-.03)];Hl(e,Vl(-.36,-.42,.46,.66),q,`#cfc8b8`,.004),Hl(e,Vl(.27,-.42,.5,.62),q,`#cfc8b8`,.004),Hl(e,Vl(.28,.18,.44,.24),q,`#e6d8b8`,.005),Kl(e,i,.075),Kl(e,r,.15);for(let t of[-1,1])for(let r=0;r<24;r++)e.add(I(),`#f3e6b8`,V(-.078+t*.037,n+.0022,-.86+r*.075,[.003,.001,.03]));e.add(F(1,1,28),`#d9d2c0`,V(-.08,n+.002,.03,[.115,.008,.115])),e.add(F(1,1,28),`#7dbb4c`,V(-.08,n+.006,.03,[.1,.008,.1])),e.footprint(`structure`,()=>{e.add(Z(.075,.014,.075,.002),`#e8e2d2`,V(-.08,n+.014,.03)),e.add(F(.74,1,4),`#f6f1e4`,V(-.08,n+.4,.03,[.045,.77,.045],[0,Math.PI/4,0])),e.add(R(4),`#f6f1e4`,V(-.08,n+.785,.03,[.0335,.07,.0335],[0,Math.PI/4,0])),e.add(I(),`#5a4a3c`,V(-.08,n+.04,.0625,[.014,.04,.002]));for(let t of[-1,1])e.add(I(),`#fff1c0`,V(-.08+t*.05,n+.013,.08,[.012,.006,.008]),`glass`)});let a=(t,r)=>r.forEach((r,i)=>[...r].forEach((r,a)=>r===`#`&&e.add(I(),`#4f9a3a`,V(t+a*.0085,n+.044-i*.0085,.118,[.0088,.0088,.012]))));a(-.12,[`## `,`# #`,`## `,`# #`,`## `]),a(-.078,[` # `,`# #`,`###`,`# #`,`# #`]);let o=(t,n,r,i,a,o,s=0)=>{let c=a*.05;kl(e,t,q,n,{w:r,d:i,floors:a,h:c,bays:Math.round(r/.045),kind:`flat`,wall:o,roof:`#fff8e8`,door:`#3a5a4a`,ry:s,shop:!0}),e.group(V(t,q+c,n,1,[0,s,0]),()=>{e.add(Qu(.8),`#6a7480`,V(0,.028,0,[r*.67,.045,i*.67]));for(let t=0;t<4;t++)e.add(I(),`#ffe9a8`,V(-r*.33+t*r*.66/3,.026,i*.44,[.013,.018,.012]),`glass`);for(let t=1;t<a;t+=1)e.add(I(),`#4a4f58`,V(0,-c+t*.05+.006,i/2+.007,[r*.9,.006,.008]))})};o(-.25,-.24,.13,.12,4,`#f3e6cc`),o(-.4,-.24,.13,.12,5,`#ead2ac`),o(-.35,-.08,.13,.1,3,`#f7efdf`),o(.09,-.24,.13,.12,5,`#f6ead2`),o(.24,-.24,.13,.12,4,`#e6cba0`);for(let[t,n,r,i,a,o,s]of[[-.26,-.44,.11,.5,`#e9e2d2`,`bands`,`tank`],[-.42,-.45,.11,.36,`#c98a6a`,`bands`,`garden`],[-.27,-.63,.1,.4,`#d8dde2`,`curtain`,`plant`],[.1,-.44,.11,.42,`#f1e9d8`,`grid`,`plant`],[.26,-.45,.11,.56,`#dfe6ea`,`curtain`,`pad`],[.12,-.64,.1,.3,`#d9b48c`,`bands`,`tank`],[.42,-.42,.1,.4,`#eceff0`,`bands`,`garden`],[.3,-.63,.1,.36,`#b8604a`,`bands`,`plant`],[.55,-.32,.09,.48,`#cfe0ea`,`curtain`,`pad`]])Ul(e,t,q,n,{w:r,d:r*.9,h:i,wall:a,skin:o,top:s});e.footprint(`structure`,()=>e.group(V(-.7,q,-.2,1,[0,.35,0]),()=>{Ol(e,Vl(0,.02,.32,.2),0,.016,`#ece4d2`,`#d8ceb8`);for(let t of[-1,1])ou(e,t*.1,.016,0,{w:.11,h:.1,d:.13,n:4,wall:`#f4ecda`,dark:K.windowBlue,lit:!0});e.add(Z(.11,.13,.15,.003),`#f8f1e0`,V(0,.081,0));for(let t=0;t<6;t++)e.add(F(1,1,8),`#fffaf0`,V(-.045+t*.018,.066,.086,[.005,.1,.005]));e.add(Z(.12,.014,.03,.002),`#fffaf0`,V(0,.122,.085)),su(e,0,.146,0,.062,`#5fa88a`,{drum:`#f8f1e0`,drumH:.07,tall:1.35})})),e.footprint(`structure`,()=>e.group(V(.13,q,.13,1.05),()=>{let t=`#fffaf0`;ou(e,0,0,-.01,{w:.2,h:.055,d:.08,n:7,wall:t,dark:`#6b4a3a`}),ou(e,0,.057,-.014,{w:.2,h:.05,d:.07,n:7,wall:t,dark:`#3f8f6a`});for(let t of[-1,1])e.add(Z(.21,.006,.05,.002),`#c4603c`,V(0,.121,-.014+t*.021,1,[t*.5,0,0]));e.add(Z(.046,.18,.046,.002),t,V(0,.09,.008)),e.add(F(1,1,12),`#2a2420`,V(0,.15,.032,[.012,.002,.012],[Math.PI/2,0,0])),e.add(F(1,1,12),`#fff6d8`,V(0,.15,.0328,[.01,.002,.01],[Math.PI/2,0,0]),`glass`),e.add(Z(.034,.045,.034,.002),t,V(0,.202,.008)),e.add(I(),`#6b4a3a`,V(0,.2,.0255,[.012,.026,.002])),e.add(jt(),`#e07038`,V(0,.224,.008,[.022,.03,.022])),e.add(R(6),`#e8b83a`,V(0,.252,.008,[.005,.03,.005]))})),e.footprint(`structure`,()=>e.group(V(.41,q,.13,1.05,[0,-.25,0]),()=>{for(let t of[-1,1])kl(e,t*.075,0,0,{w:.09,d:.1,floors:3,h:.13,bays:3,kind:`flat`,wall:`#f09a9a`,roof:`#fff0ea`,trim:`#fffaf6`,door:`#5a7a6a`}),e.add(Qu(.8),`#8a94a0`,V(t*.075,.148,0,[.055,.03,.06]));e.add(Z(.064,.15,.08,.002),`#f3a8a4`,V(0,.075,0)),e.add(I(),`#7a3a3a`,V(0,.045,.041,[.032,.09,.003])),e.add(F(1,1,14),`#7a3a3a`,V(0,.09,.041,[.016,.003,.016],[Math.PI/2,0,0])),e.add(I(),`#fffaf6`,V(0,.122,.043,[.066,.006,.01])),Ll(e,0,.15,0,[`#74acdf`,`#ffffff`,`#74acdf`],.09,.05,!0)})),e.footprint(`structure`,()=>{e.add(Z(.022,.014,.022,.002),`#fffaf0`,V(.27,q+.012,.235)),e.add(R(4),`#fffaf0`,V(.27,q+.018,.235,[.012,.07,.012],[0,Math.PI/4,0])),e.add(X(),`#fffaf0`,V(.27,q+.093,.235,[.005,.009,.005]))}),Q(e,q+.005,[[.2,.24,1,`#74acdf`],[.24,.26,2,`#ffffff`],[.31,.24,.4,`#e2345f`],[.33,.26,3,`#74acdf`],[.12,.25,1.5,`#ffd23f`],[.4,.25,1.8,`#2b78c4`]],1.2);let s=[`#2f86c8`,`#f2c12e`,`#d8402f`,`#3fa65c`,`#ee7a2e`,`#8a56b0`,`#36b0a8`,`#e85a8a`];[[.13,.5,.1],[.24,.5,.05],[.35,.495,0],[.46,.48,-.08],[.57,.46,-.15],[.64,.58,-1.3]].forEach(([t,n,r],i)=>{let a=.105,o=2+ +(i%3==1),c=o*.058;kl(e,t,q,n,{w:a,d:.09,floors:o,h:c,bays:3,ry:r,kind:i%2?`flat`:`gable`,pitch:.3,wall:s[i],roof:s[(i+3)%8],shutters:s[(i+1)%8],trim:s[(i+5)%8],door:s[(i+2)%8],boxes:i%2==0}),e.group(V(t,q,n,1,[0,r,0]),()=>{for(let t=0;t<6;t++)for(let n of[-1,1])e.add(I(),s[i],V(n*.0535,c/2,-.038+t*.015,[.003,c,.005]));e.add(I(),s[(i+4)%8],V(0,.0605,.058,[a,.004,.028])),e.add(I(),s[(i+6)%8],V(0,.075,.071,[a,.003,.002]));for(let t=0;t<8;t++)e.add(I(),s[(i+6)%8],V(-.04935+t*a*.94/7,.068,.071,[.002,.014,.002]));i%2&&Q(e,.063,[[.02,.06,-1.57,s[(i+5)%8]]],1.1)})}),Hl(e,Vl(.36,.63,.5,.13,-.04),q,`#d9c8a4`);for(let[t,n]of[[.13,.6],[.36,.7],[.58,.64]])e.add(F(1,1,5),`#4a4038`,V(t,q+.06,n,[.0028,.12,.0028]));Fl(e,H(.13,q+.12,.6),H(.36,q+.12,.7),{n:12,colors:[`#ffe39a`,`#ff7aa8`,`#7fe0ff`]}),Fl(e,H(.36,q+.12,.7),H(.58,q+.12,.64),{n:12,colors:[`#ffe39a`,`#ff7aa8`,`#7fe0ff`]});for(let[t,n,r,i]of[[.27,.62,.9,`#d8202f`],[.42,.615,-.8,`#26262b`]])e.part(()=>{let e=G.model(e=>{Q(e,0,[[-.0125,0,0,`#1f1f26`],[.0125,0,3.14,i]],1.6),e.add(R(10),i,V(.014,0,0,[.017,.038,.017]))});return{object:e,update:t=>{e.rotation.y=t*r+Math.sin(t*2)*.5,e.rotation.z=Math.sin(t*1.3)*.12}}},V(t,q+.007,n));Q(e,q+.006,[[.18,.66,-.2,`#3fa65c`],[.33,.69,-1.6,`#ffffff`],[.48,.67,-2.3,`#f2c12e`],[.35,.58,1.6,`#2b78c4`],[.52,.6,2.8,`#e85a8a`]],1.2),Ql(e,.21,q,.76,`#d8402f`,{ry:.1}),Ql(e,.31,q,.79,`#2f86c8`,{ry:0});let c=Ls(t,-.29,.12),l=Ls(t,.53,.1),[u,d,f]=[(c.x+l.x)/2-.02,c.y,l.y],p=V(u,0,(d+f)/2,1,[0,-.6,0]).multiply(V(-u,0,-(d+f)/2));e.footprint(`structure`,()=>e.group(p,()=>{let t=(d+f)/2,n=q+.022;e.add(Z(.05,.01,f-d+.06,.002),`#f4f6f8`,V(u,n,t));for(let t of[-1,1])for(let r=0;r<14;r++)e.add(I(),`#ffffff`,V(u+t*.024,n+.013,d+r*(f-d)/13,[.002,.018,.002]));for(let r of[-1,1])e.add(I(),`#ffffff`,V(u+r*.024,n+.023,t,[.0025,.0025,f-d+.04]));e.add(F(1,1,10),`#dfe3e6`,V(u,q/2-.03,t+.04,[.024,q+.08,.024]));let r=H(u,n,t+.05),i=H(u,n+.27,t-.13);e.add(F(.2,1,6),`#ffffff`,U(r,i,.012));for(let a=0;a<9;a++)e.add(F(1,1,3),`#e6eaee`,U(r.clone().lerp(i,.25+a*.09),H(u,n,t+.02-a*.022),.0011))})),e.group(p,()=>Q(e,q+.028,[[u,d+.05,1.5,`#e2345f`],[u-.01,f-.06,-1.5,`#ffd23f`]],1.1)),ps(e,G.model(e=>Zl(e,`#f4f6f8`)),.95,0,.2,{ry:.3,amp:.003,roll:.03,s:1.2,sea:!0}),ps(e,G.model(e=>Zl(e,`#d8402f`)),.86,0,.08,{ry:2.9,amp:.003,roll:.03,s:1.1,sea:!0});for(let[t,n,r]of[[.74,-.34,.35],[.6,-.2,.3]])kl(e,t,q,n,{w:.13,d:.07,floors:3,h:.12,bays:5,ry:r,kind:`gable`,pitch:.3,wall:`#b4553c`,roof:`#6a4a44`,trim:`#efdcc0`,door:`#3a5a4a`});e.add(Z(.27,.006,.17,.002),`#6fb544`,V(-.55,q+.003,.29,1,[0,.12,0])),e.group(V(-.55,q+.007,.29,1,[0,.12,0]),()=>{for(let t=0;t<4;t++)e.add(I(),`#82c552`,V(-.1+t*.066,0,0,[.033,.001,.165]));for(let[t,n,r,i]of[[0,-.075,.24,.0025],[0,.075,.24,.0025],[-.12,0,.0025,.15],[.12,0,.0025,.15],[0,0,.0025,.15]])e.add(I(),`#ffffff`,V(t,.001,n,[r,.001,i]));for(let t of[-1,1]){for(let n of[-1,1])e.add(I(),`#ffffff`,V(t*.12,.013,n*.022,[.0025,.026,.0025]));e.add(I(),`#ffffff`,V(t*.12,.026,0,[.0025,.0025,.046]))}Q(e,0,[[-.07,.03,0,`#74acdf`],[-.03,-.03,.4,`#74acdf`],[.02,.045,-.4,`#74acdf`],[.05,-.01,3.1,`#d8202f`],[.085,.035,2.8,`#d8202f`],[-.105,0,0,`#ffd23f`],[.03,-.055,2.5,`#d8202f`]],1.15)}),e.part(()=>{let e=G.model(e=>e.add(X(),`#ffffff`,V(0,0,0,.0055)));return{object:e,update:t=>e.position.set(-.55+Math.sin(t*.7)*.08,q+.013+Math.abs(Math.sin(t*2.1))*.03,.29+Math.sin(t*1.1)*.045)}}),((t,n,r,i)=>eu(e,t,q,n,r,i,[`#d8302f`,`#e8483a`,`#c4242c`]))(-.3,.24,.24,1),$l(e,-.3,q,.33,0),$l(e,-.42,q,.44,.1),Cs(e,_s(Ve(.1,.066),1,-.4,.62),q,`#4fb0c0`,{paint:`#e6dcc4`,width:.02});for(let t=0;t<26;t++){let n=t/26*Math.PI*2;e.add(X(),[`#ff6f91`,`#ffffff`,`#e2345f`,`#ffb3c6`][t%4],V(-.4+Math.cos(n)*.125,q+.01,.62+Math.sin(n)*.09,.0125))}Q(e,q,[[-.24,.62,3,`#ffffff`],[-.33,.74,-1.4,`#8a56b0`],[-.3,.29,1.57,`#f2c12e`]],1.2),o(-.62,.53,.12,.1,3,`#f6ead2`,.3),o(-.75,.42,.1,.1,2,`#ecc9a0`,.6);let m=e=>[H(-.078+e*.055,n+.002,-.84),H(-.08+e*.055,n+.002,-.2),H(-.08+e*.13,n+.002,.03),H(-.08+e*.055,n+.002,.26),H(-.066+e*.055,n+.002,.84)];us(e,G.model(e=>Gl(e,`#d8302f`,1)),m(-1),{speed:.1}),us(e,G.model(e=>{e.group(V(0,0,0),()=>Wl(e,`#26262b`,{kind:`taxi`})),e.add(I(),`#ffd23f`,V(-.006,.043,0,[.036,.003,.029]))}),m(1).reverse(),{speed:.13});for(let[t,r,i]of[[-.12,-.45,`#2b78c4`],[-.045,-.62,`#ffffff`],[-.11,.5,`#ffd23f`],[-.03,.62,`#26262b`]])e.group(V(t,n,r,1,[0,Math.PI/2,0]),()=>Wl(e,i));for(let t of[-.7,-.35,.3,.55,.78])for(let n of[-1,1])Ml(e,-.075+n*.088,q,t,.1);let h=[`#a67ad8`,`#b98ae4`,`#9468cc`],g=[$(r,.115),$(i,.06)],_=(e,t)=>g.every(n=>n(e,t))&&Math.hypot(e+.08,t-.03)>.15&&Math.hypot((e+.4)/1.5,t-.62)>.13&&!(Math.abs(e+.55)<.17&&Math.abs(t-.29)<.11)&&!(e>.05&&t>.05&&t<.7);for(let t=0;t<9;t++)for(let n of[-1,1]){let r=.24+t*.075;n>0&&r>.4&&r<.7||eu(e,-.07+n*.112,q,r,.11,t+n,h)}iu(e,260,[-.92,.92,-.92,.94],(t,n,r)=>eu(e,t,q,n,.085+Y(r,2)*.035,r,r%3==0?h:void 0),{seed:4,gap:.09,clear:.02,keep:_})}function ed(e){let t=.16,n=.35;vs(e,{radius:.97,top:`#f8e3b4`,side:`#e4c284`,sideDark:K.sandDark,topY:t});let r=e.shore,i=_s(Pt(e.rand,.83,.05,56,[1.08,.78]),1,0,-.27);ys(e,i,.14,n,`#8cc653`,`#dcc08c`),e.shore=i;let a=(e,t,r=.0065)=>H(e,n+r,t),o=e=>.13-e*e*.24,s=Array.from({length:11},(e,t)=>a(-.75+t*.15,o(-.75+t*.15))),c=[a(-.12,.12),a(-.2,-.2),a(-.18,-.52),a(.15,-.6),a(.55,-.56),a(.76,-.47)];Kl(e,c,.06,{dash:null,fit:!1}),Kl(e,s,.1),Ol(e,Tl(e,-.55,-.34,.32,.31,1),.32999999999999996,.42,`#d8c79a`,`#d9b27c`,!0),Ol(e,Tl(e,-.56,-.43,.23,.21,2),.39999999999999997,.495,`#dccb9f`,`#d0a872`,!0);let l=[`#f8dfa8`,`#f3c08e`,`#fdf0d0`,`#f0a98a`,`#eecb84`],u=[`#cc6238`,`#bd5530`,`#d87546`],d=[`#7fa8b8`,`#6f9a7a`,`#a8bfc8`];[[-.77,-.24,.07,2,.5],[-.66,-.15,.07,3,.25],[-.53,-.115,.07,2,.05],[-.4,-.15,.07,3,-.2],[-.315,-.25,.07,2,-.5],[-.7,-.38,.145,2,.3],[-.6,-.31,.145,2,.1],[-.45,-.32,.145,2,-.15],[-.7,-.52,.145,2,.3],[-.62,0,0,2,.25],[-.47,.03,0,3,.15],[-.76,-.07,0,3,.35],[-.33,.04,0,2,.05]].forEach(([t,r,i,a,o],s)=>kl(e,t,n+i-.003,r,{w:.105,d:.08,floors:a,ry:o,h:a*.047+.01,kind:s%4==2?`front`:`gable`,pitch:.38,wall:l[s%5],roof:u[s%3],shutters:d[s%3],boxes:s%2==1,shop:i===0,awning:i===0?[`#e2542c`,`#2f86b8`,`#3ca06a`][s%3]:void 0})),e.footprint(`structure`,()=>e.group(V(-.53,.492,-.46),()=>{e.add(Z(.15,.085,.075,.003),`#e6c48c`,V(.02,.042,-.02));for(let t of[-1,1])e.add(Z(.16,.007,.05,.002),`#c65c34`,V(.02,.095,-.02+t*.021,1,[t*.45,0,0]));for(let t=0;t<4;t++)e.add(I(),K.windowBlue,V(0+t*.028,.048,.018,[.01,.034,.003]),`glass`);e.add(Z(.062,.27,.062,.003),`#eccf9c`,V(-.085,.135,.012));for(let t of[.09,.175,.262])e.add(Z(.069,.007,.069,.002),`#f7e6c0`,V(-.085,t,.012));for(let[t,n,r]of[[0,0,.032],[Math.PI/2,.032,0],[-Math.PI/2,-.032,0]])e.group(V(-.085+n,0,.012+r,1,[0,t,0]),()=>{e.add(F(1,1,16),`#9a6a34`,V(0,.205,0,[.0225,.003,.0225],[Math.PI/2,0,0])),e.add(F(1,1,16),`#fff6dc`,V(0,.205,.001,[.019,.004,.019],[Math.PI/2,0,0]),`glass`),e.add(I(),`#3a2c28`,V(0,.211,.004,[.002,.013,.001])),e.add(I(),`#3a2c28`,V(.005,.205,.004,[.011,.002,.001])),e.add(I(),`#5a4638`,V(0,.245,0,[.014,.022,.003])),e.add(I(),`#5a4638`,V(0,.13,0,[.009,.026,.003]))});for(let t of[-1,1])for(let n of[-1,1])e.add(I(),`#f7e6c0`,V(-.085+t*.027,.272,.012+n*.027,[.012,.014,.012]));Ll(e,-.085,.265,.012,[`#2b5fb4`,`#ffffff`,`#e0302c`],.09,.045)})),e.footprint(`structure`,()=>e.group(V(.5,n,-.17,1,[0,-.2,0]),()=>{let t=.4,n=.12,r=.24,i=`#fffaf0`;e.add(Z(t,r,n,.004),i,V(0,r/2,0));for(let r=0;r<5;r++){let i=r*.046+.028;for(let t of[-1,1])for(let a=0;a<13;a++)e.add(I(),r===0?`#ffe9b8`:`#8fb6cc`,V(-.168+a*.028,i,t*n/2,[.0125,.027,.004]),`glass`);if(r){e.add(I(),`#efe0bc`,V(0,i-.018,.065,[t*.93,.004,.012]));for(let t=0;t<13;t+=2)e.add(I(),`#5f7f90`,V(-.168+t*.028,i-.011,.06999999999999999,[.02,.009,.0015]))}for(let n of[-1,1])for(let r of[-.03,0,.03])e.add(I(),`#8fb6cc`,V(n*t/2,i,r,[.004,.027,.012]),`glass`)}e.add(F(.9,1,4),`#7d8c98`,V(0,.256,0,[t*.69,.032,n*.7],[0,0,0]).multiply(V(0,0,0,1,[0,Math.PI/4,0])));for(let r of[-1,1]){e.add(F(1,1,16),i,V(r*t*.5,.13,n/2-.012,[.036,.26,.036]));for(let i=0;i<5;i++)for(let a=0;a<5;a++){let o=Math.PI/2+(a-2)*.62-r*.3;e.add(I(),`#8fb6cc`,V(r*t*.5+Math.cos(o)*.036,i*.046+.028,n/2-.012+Math.sin(o)*.036,[.003,.027,.0105],[0,-o,0]),`glass`)}su(e,r*t*.5,.26,n/2-.012,.034,`#6f7f8c`,{drum:i,tall:1.35})}e.add(Z(.09,.03,.03,.002),i,V(0,.27,n/2-.02));for(let t=0;t<7;t++)e.add(X(),`#ffcf5a`,V(-.034+t*.0113,.272,n/2-.0035,.0042),`glass`);e.add(Z(t*1.02,.012,.07,.002),`#efe3c8`,V(0,.006,.095));for(let t=0;t<9;t++)e.add(I(),t%2?`#ffffff`:`#2f86b8`,V(-.04+t*.01,.052,.09,[.01,.004,.05],[.3,0,0]));for(let t of[-.15,-.1,.1,.15])Nl(e,t,.012,.105,`#ffffff`,.85);[`#2b5fb4`,`#ffffff`,`#e0302c`,`#ffd23f`].forEach((t,n)=>Ll(e,-.135+n*.09,.27,0,n%2?[t]:[`#2b5fb4`,`#ffffff`,`#e0302c`],.06,.03))})),e.add(Z(.4,.008,.3,.003),`#e9dcc4`,V(.09,.351,-.17,1,[0,.04,0])),e.footprint(`structure`,()=>e.group(V(.09,n,-.24,1,[0,.04,0]),()=>{let t=`#f4ead8`,n=`#7fb6cc`;e.add(Z(.32,.1,.2,.004),t,V(0,.05,-.04)),e.add(Z(.27,.07,.17,.004),t,V(0,.135,-.05)),e.add(Z(.18,.05,.12,.004),`#e8dcc4`,V(.01,.195,-.07)),e.add(I(),n,V(0,.065,.0605,[.3,.052,.003]),`glass`),e.add(I(),n,V(0,.138,.0355,[.25,.042,.003]),`glass`);for(let n=0;n<12;n++)e.add(I(),t,V(-.148+n*.027,.065,.062,[.003,.054,.003]));for(let t of[-1,1])for(let r of[.05,.135])e.add(I(),n,V(t*(r<.1?.16:.135),r,-.04,[.003,.036,.14]),`glass`);for(let t=0;t<10;t++)e.add(I(),`#e9dfcb`,V(0,.048-t*.005,.066+t*.0095,[.16,.096-t*.01,.0098])),e.add(I(),`#d3202e`,V(0,.0968-t*.01,.066+t*.0095,[.088,.0022,.0099])),e.add(I(),`#b81826`,V(0,.092-t*.01,.0712+t*.0095,[.088,.0095,8e-4]));e.add(I(),`#d3202e`,V(0,.0075,.21,[.088,.004,.115]));for(let t of[-1,1])for(let n=0;n<6;n++)e.add(F(1,1,6),`#e8b83a`,V(t*.05,.02,.165+n*.02,[.0016,.026,.0016])),n<5&&e.add(I(),`#7a1420`,V(t*.05,.028,.175+n*.02,[.0018,.002,.018]));e.add(Z(.17,.06,.006,.002),`#1f3f6c`,V(0,.14,.041)),e.add(F(1,1,5),`#ffd75a`,V(0,.132,.0455,[.0016,.034,.0016]),`glass`);for(let t=0;t<7;t++)e.add(X(),`#ffd75a`,V(Math.sin((t-3)*.5)*.013,.149+Math.cos((t-3)*.5)*.009,.0455,[.0024,.011,.0012],[0,0,-(t-3)*.5]),`glass`);for(let t of[-1,1])for(let n=0;n<4;n++)e.add(I(),`#fff6dc`,V(t*(.03+n*.012),.14,.0455,[.0075,.004,.001]),`glass`);[`#ffd23f`,`#26262b`,`#3cc9b7`,`#26262b`].forEach((t,n)=>e.group(V((n%2?1:-1)*.014,n<2?.048:.01,n<2?.112:.215,1.2,[0,1.9,0]),()=>{n%2==0&&e.add(R(9),t,V(0,0,0,[.0125,.03,.0125])),jl(e,{jacket:t,legs:`#26262b`,hat:n%2?`#2a2018`:`#d8a45a`})}));for(let t of[-1,1])for(let n=0;n<6;n++)e.group(V(t*(.066+n%2*.013),.004,.16+n*.02,1.15,[0,t>0?Math.PI:0,0]),()=>{jl(e,{jacket:[`#3a4152`,`#26262b`,`#5a4a3c`][n%3],hat:`#2a2018`}),e.add(I(),`#17181c`,V(.012,.037,0,[.008,.007,.01])),n%3==0&&e.add(X(),`#ffffff`,V(.018,.041,0,.0035),`glass`)})}));for(let t of[-.1,.28])e.group(V(t,n,-.12),()=>{e.add(F(1,1,6),`#3a3f48`,V(0,.012,0,[.005,.024,.005])),e.add(F(1,1,10),`#3a3f48`,V(0,.032,0,[.013,.022,.013],[-.5,0,0])),e.add(F(1,1,10),`#fff6dc`,V(0,.0425,-.0055,[.0115,.003,.0115],[-.5,0,0]),`glass`)});for(let[t,r,i,a,o,s]of[[.02,-.72,.15,.2,`#fbf3e2`,`#ffffff`],[.24,-.76,.14,.26,`#f6e2c4`,`#ffffff`],[.46,-.7,.15,.19,`#ffffff`,`#efe0bc`],[.64,-.6,.12,.23,`#fbeedd`,`#ffffff`],[.36,-.45,.13,.17,`#f8e6cc`,`#ffffff`],[.72,-.36,.11,.17,`#ffffff`,`#efe0bc`]])Ul(e,t,n,r,{w:i,d:.09,h:a,skin:`bands`,wall:o,glass:`#7fa8bc`,balconies:s,top:`garden`,ry:-t*.2});J(e,Array.from({length:9},(e,t)=>a(-.56+t*.14,o(-.56+t*.14)+.165-Math.abs(t-4)*.012)),.045,`#ecd9b4`,{fit:!1});for(let t=0;t<17;t++){let r=-.76+t*.095;Math.abs(r-.09)>.09&&zl(e,r,n,o(r)+.072,.19+Y(t,3)*.06,t),Math.abs(r-.09)>.1&&r>-.25&&t%2&&zl(e,r+.03,n,o(r)-.068,.17+Y(t,4)*.05,t+3),t%4==1&&Ml(e,r+.045,n,o(r)+.066,.09,`#2f4f6a`),t%4==3&&$l(e,r+.045,n,o(r)+.1,0,`#2f86b8`)}for(let t=0;t<24;t++)e.add(X(),[`#e2345f`,`#ffd23f`,`#ff7aa8`][t%3],V(-.66+t*.056,.356,o(-.66+t*.056)+.128,[.017,.009,.01]));let f=e=>s.map(t=>t.clone().add(new P(0,.002,e)));Jl(e,G.model(e=>Wl(e,`#17181c`)),f(.024),{speed:.06}),Jl(e,G.model(e=>Wl(e,`#d8342c`,{kind:`sport`})),f(-.022).reverse(),{speed:.1}),e.group(V(.2,.357,o(.2)-.03,1,[0,.06,0]),()=>Wl(e,`#17181c`)),Q(e,n,[[-.5,o(-.5)+.09,0,`#ffffff`],[-.2,o(-.2)+.1,3,`#e2345f`],[-.17,o(-.17)+.1,3,`#2b78c4`],[.34,o(.34)+.1,0,`#ffd23f`],[.58,o(.58)+.09,0,`#3cc9b7`],[-.39,.1,1,`#f47a2c`],[.3,.02,1,`#ffffff`]],1.2),iu(e,260,[-.9,.9,-.92,0],(t,r,i)=>i%3?eu(e,t,n,r,.075+Y(i,5)*.025,i):ru(e,t,n,r,.13),{gap:.066,clear:.014,coast:.05,keep:(e,t)=>$(c,.05)(e,t)&&t<o(e)-.1&&!(e<-.2&&Math.hypot((e+.55)/.36,(t+.34)/.35)<1)}),e.shore=r,e.add(j(_s(r,.985),.14,.161,.002),`#ead09a`),e.add(j(_s(r,.92),.14,.1625,.002),`#fbeac4`),[`#2f86b8`,`#e2542c`,`#f0b02c`,`#3ca06a`].forEach((n,r)=>{let i=-.48+r*.32;e.add(Z(.24,.008,.075,.002),`#d9b484`,V(i,.164,.47-Math.abs(i)*.1)),e.footprint(`structure`,()=>e.group(V(i,.168,.46-Math.abs(i)*.1),()=>{e.add(Z(.09,.036,.04,.002),`#fffaf0`,V(0,.018,0));for(let t=0;t<8;t++)e.add(I(),t%2?`#ffffff`:n,V(-.042+t*.012,.041,.008,[.012,.003,.066],[.14,0,0]));e.add(I(),`#ffe9b8`,V(0,.022,.0205,[.07,.014,.002]),`glass`)}));for(let r=0;r<3;r++)for(let a=0;a<4;a++){let o=i-.099+a*.066,s=.57+r*.082-Math.abs(i)*.18;Math.hypot(o,s)>.8||Math.abs(o-0)<.035&&r>0||e.group(V(o,t,s),()=>{e.add(F(1,1,4),`#f4ead6`,V(0,.03,0,[.002,.06,.002])),e.add(F(.06,1,8),(a+r)%2?`#ffffff`:n,V(0,.06,0,[.028,.014,.028]));for(let t of[-1,1])e.add(I(),`#ffffff`,V(t*.014,.006,.012,[.0125,.005,.036]))})}}),e.footprint(`structure`,()=>{for(let t=0;t<22;t++)e.add(I(),[`#c49767`,`#b98a5a`,`#d2a878`][t%3],V(0,.17400000000000002,.64+t*.022,[.06,.009,.02]));for(let t=0;t<6;t++)for(let n of[-1,1])e.add(F(1,1,5),`#7a5638`,V(n*.026,.06,.65+t*.09,[.005,.24,.005]));e.add(Z(.16,.009,.08,.002),`#c49767`,V(0,.17450000000000002,1.12));for(let t of[-1,1])for(let n of[1.09,1.15])e.add(F(1,1,5),`#7a5638`,V(t*.07,.06,n,[.005,.24,.005]))});for(let t of[-1,1])Nl(e,t*.045,.179,1.12,`#ffffff`,1);Q(e,.179,[[0,.95,1.5,`#ffffff`],[.01,1.02,-1.5,`#e2345f`]],1.2),Q(e,t,[[-.62,.6,1,`#f1c29a`],[-.3,.78,2,`#3cc9b7`],[.24,.8,1,`#ff7aa8`],[.48,.7,1.4,`#ffd23f`],[.1,.86,2,`#f1c29a`]],1.2);for(let[t,n]of[[-.42,1],[.24,2]])for(let r=0;r<8;r++)e.add(Z(.06,.012,.028,.002),n>1?`#efe3c8`:`#e9dcc0`,V(t,.33799999999999997-r*.022,Ls(i,Math.atan2(.3,t)).y-.02+r*.022));ps(e,G.model(e=>e.group(V(0,.01,0),()=>Gc(e))),.78,0,.98,{ry:-.35,amp:.004,roll:.02,s:1.15,sea:!0}),ps(e,G.model(e=>e.group(V(0,.01,0),()=>Gc(e))),-.82,0,.9,{ry:.5,amp:.004,roll:.02,s:.7,sea:!0}),ps(e,G.model(e=>e.group(V(0,.012,0),()=>{Zl(e,`#d8342c`),Q(e,.012,[[-.02,0,0,`#ffffff`]],.9)})),.26,0,1.16,{ry:.2,amp:.003,roll:.03,s:1.1,sea:!0})}function td(e){vs(e,{radius:.97,top:`#86c04c`});let t=(e,t,n=0)=>H(e,q+n,t),n=Dl(e,{ridges:[[[-.58,-.3,.12],[-.42,-.46,.29],[-.16,-.56,.4],[.1,-.52,.34]],[[.1,-.52,.34],[.38,-.56,.3],[.62,-.38,.12]],[[-.16,-.56,.4],[-.12,-.36,.2]]],bounds:[-.95,.9,-.95,.02],slope:1.15,foot:.17,grass:2,rough:[.08,.04],grassPaint:[`#4f8f3a`,`#5c9f40`,`#69ab48`]}),r=-.14,i=-.45,a=n(r,i)+.012;e.footprint(`structure`,()=>{e.textured(W.rock,()=>e.add(F(1,1.15,20),`#cdbfa2`,V(r,q+a-.06,i,[.115,.13,.095]))),e.add(F(1,1,20),`#efe4c8`,V(r,q+a+.007,i,[.118,.008,.098])),ad(e,r,q+a+.01,-.46,.27);for(let t of[-1,1])e.group(V(r+t*.077,q+a+.01,-.43,.55,[0,1.571,0]),()=>id(e)),od(e,r+t*.05,q+a+.01,-.39);let t=H(r,q+a+.004,-.355),o=H(-.09000000000000001,q+.004,0);for(let r=0;r<=30;r++){let i=t.clone().lerp(o,r/30);i.y=Math.max(i.y,q+n(i.x,i.z)+.004),e.add(I(),r%2?`#e8dcc0`:`#d8caa8`,V(i.x,i.y-.018,i.z,[.036,.04,.0155]));for(let t of[-1,1])e.add(X(),r%2?`#3ca06a`:`#e8b83a`,V(i.x+t*.022,i.y+.007+Math.sin(r*1.3)*.002,i.z,[.006,.007,.0095]))}for(let t of[-1,1])e.add(R(6),`#3ca06a`,V(o.x+t*.022,o.y,o.z+.012,[.009,.045,.009])),e.add(X(),`#e8b83a`,V(o.x+t*.022,o.y+.04,o.z+.018,[.007,.007,.012]))});let o=[t(-.95,.4,.008),t(-.3,.47,.008),t(.3,.45,.008),t(.95,.3,.008)];As(e,o,.1,`#46b0b4`,.4,`#a5613f`),Sc(e,t(0,.385,.01),t(0,.545,.01),.075,.022,`#c98a62`),e.footprint(`structure`,()=>{for(let t of[-1,1]){let n=[[t*.045,.335],[t*.15,.35],[t*.3,.335],[t*.4,.31]];for(let t=0;t<3;t++){let[r,i]=n[t],[a,o]=n[t+1],s=Math.hypot(a-r,o-i),c=-Math.atan2(o-i,a-r),l=t===2?.035:t?.05:.066;e.textured(W.rock,()=>e.add(I(),t%2?`#b8603c`:`#c06a44`,V((r+a)/2,q+l/2,(i+o)/2,[s+.01,l,.028],[0,c,0])));let u=Math.round(s/.03);for(let t=0;t<u;t++)e.add(I(),`#cf7a52`,V(r+(a-r)*(t+.5)/u,q+l+.006,i+(o-i)*(t+.5)/u,[.015,.014,.026],[0,c,0]))}e.textured(W.rock,()=>e.add(Z(.032,.088,.045,.003),`#b8603c`,V(t*.052,q+.044,.335))),e.add(R(4),`#cf7a52`,V(t*.052,q+.087,.335,[.024,.016,.03],[0,Math.PI/4,0]))}}),J(e,[t(0,.38,.0055),t(0,.24,.0055),t(-.04,.1,.0055),t(-.09,.02,.0055)],.055,`#d8c39a`,{fit:!1}),J(e,[t(-.52,.24,.005),t(-.2,.245,.005),t(0,.24,.005),t(.3,.23,.005),t(.62,.15,.005)],.05,`#d8c39a`,{reach:0}),Hl(e,Vl(-.34,.09,.4,.24),q,`#e8ddc2`,.004),e.footprint(`structure`,()=>e.group(V(-.34,q+.004,.1,1.45,[0,1.571,0]),()=>id(e)));for(let t of[-1,1])e.footprint(`structure`,()=>od(e,-.34+t*.12,q+.004,.17));e.footprint(`structure`,()=>ad(e,-.34,q+.004,-.075,.24)),Bc(e,.15,q,.08,.34),e.footprint(`structure`,()=>sd(e,.46,q,.02)),Q(e,q+.005,[[-.28,.24,0,`#f08a2c`],[-.25,.25,0,`#f08a2c`],[-.22,.24,0,`#f08a2c`],[-.19,.25,0,`#f08a2c`],[.02,.27,-1.57,`#ffffff`],[-.02,.29,-1.57,`#e2345f`],[.3,.22,2,`#2b78c4`],[.33,.21,1,`#ffd23f`],[.5,.17,-1.57,`#3cc9b7`],[0,.41,-1.57,`#2b78c4`]],1.15),J(e,[t(0,.56,.0055),t(0,.7,.0055),t(-.02,.8,.0055)],.06,`#d8c39a`,{reach:0}),J(e,[t(-.56,.62,.005),t(-.25,.68,.005),t(0,.7,.005),t(.3,.7,.005)],.05,`#d8c39a`,{reach:0});for(let[t,n,r,i]of[[-.46,.6,.2,`#e0412f`],[-.34,.62,.12,`#8a4fc0`],[-.22,.635,.06,`#f0a02c`],[-.1,.64,.02,`#2f86b8`],[-.36,.735,3.3,`#3ca06a`],[-.24,.755,3.2,`#e0412f`],[-.12,.765,3.14,`#f0a02c`]])Ql(e,t,q,n,i,{ry:r,s:1.15});Q(e,q+.005,Array.from({length:11},(e,t)=>[-.48+t*.044,.655+Math.min(t,6)*.007+Y(t,2)*.012,Y(t,3)*6,[`#2b78c4`,`#ffffff`,`#e2345f`,`#ffd23f`,`#3cc9b7`][t%5]]),1.15);for(let[t,n]of[[-.54,.58],[-.03,.62]])e.add(F(1,1,5),`#5a4030`,V(t,q+.065,n,[.0028,.13,.0028]));Fl(e,t(-.54,.58,.13),t(-.03,.62,.13),{n:17,colors:[`#ffd86a`,`#ff8a5c`,`#ff6fa8`],size:.0085,sag:.02});for(let[t,n,r]of[[[[.12,.56],[.32,.54],[.33,.65],[.12,.665]],.02,`#a8d84e`],[[[.34,.535],[.52,.49],[.56,.59],[.35,.645]],.026,`#8ccb46`],[[[.54,.485],[.7,.42],[.72,.5],[.58,.58]],.02,`#b8e05a`],[[[.13,.735],[.33,.715],[.31,.81],[.14,.835]],.014,`#9ad24a`],[[[.35,.66],[.55,.605],[.53,.7],[.36,.78]],.014,`#7fc4a8`]]){if(Ol(e,Bl(t),q,q+n,r,`#9a7a4c`),r===`#7fc4a8`)continue;let[i,a,o,s]=t;for(let t=1;t<5;t++)for(let r=1;r<9;r++){let c=r/9,l=t/5,u=(i[0]*(1-c)+a[0]*c)*(1-l)+(s[0]*(1-c)+o[0]*c)*l,d=(i[1]*(1-c)+a[1]*c)*(1-l)+(s[1]*(1-c)+o[1]*c)*l;e.add(R(4),`#5fa838`,V(u,q+n-.002,d,[.0055,.018,.0055]))}}e.group(V(.44,q+.014,.69,1.15),()=>Q(e,0,[[0,0,.4,`#2b5fb4`]],1)),e.add(R(10),`#e8cf8a`,V(.44,q+.069,.69,[.016,.011,.016]));for(let[t,n,r,i]of[[.68,.1,2.6,1],[.74,.17,2.9,.62],[.6,.2,.3,.9]])cd(e,t,q,n,r,i);let s=[t(-.62,.32,.007),t(-.3,.385,.007),t(-.1,.39,.007)];J(e,s.map(e=>e.clone().setY(q+.0045)),.05,`#b9a98e`,{reach:0}),us(e,G.model(e=>{Wl(e,`#d8342c`,{kind:`pickup`}),e.add(Z(.042,.02,.034,.003),`#d8342c`,V(-.02,.036,0))}),s,{speed:.05});let c=G.model(e=>{e.add(F(1,.78,10),`#ffd08a`,V(0,0,0,[.014,.03,.014]),`glass`),e.add(X(),`#ffe2ae`,V(0,.015,0,[.014,.006,.014]),`glass`),e.add(X(),`#ff9a3c`,V(0,-.015,0,[.005,.004,.005]),`glass`)});e.part(()=>{let e=new Kt,t=Array.from({length:22},(t,n)=>{let r=c.clone();return e.add(r),{l:r,x:-.6+Y(n,1)*1.15,z:0+Y(n,2)*.65,o:Y(n,3),s:.75+Y(n,4)*.6}});return{object:e,update:e=>t.forEach(({l:t,x:n,z:r,o:i,s:a},o)=>{let s=(e*.035+i)%1;t.position.set(n+Math.sin(e*.4+o)*.03+s*.1,q+.12+s*.85,r),t.scale.setScalar(a*Math.min(1,s*8,(1-s)*6))})}});for(let[t,n,r]of[[-.6,.14,.24],[-.68,.22,.2],[.3,.13,.18],[.76,.02,.2],[-.62,.68,.18],[.07,.62,.17],[.62,.62,.17],[-.08,.86,.18]])zl(e,t,q,n,r,t*13);for(let[t,n]of[[-.05,.3],[.05,.3],[.05,.6],[-.42,.265],[.36,.25]])Ml(e,t,q,n,.08,`#8a6a2c`);let l=[`#3f7f34`,`#4f9340`,`#5ca347`];iu(e,1500,[-.92,.9,-.92,0],(t,r,i)=>nd(e,t,q+Math.max(0,n(t,r))-.006,r,.08+Y(i,8)*.03,i,l),{gap:.061,coast:.06,clear:0,keep:(e,t)=>n(e,t)>.03&&Math.abs(e+.115)>.055});let u=$(o,.12);iu(e,1100,[-.92,.9,-.92,.92],(t,n,r)=>nd(e,t,q,n,.09+Y(r,8)*.03,r),{gap:.075,coast:.04,clear:.04,seed:3,keep:(e,t)=>u(e,t)&&n(e,t)<.01&&(Math.abs(e)>.64||t>.82||t<-.08||e<-.55&&t<.24)&&!(e>.55&&t>.04&&t<.26)&&Math.abs(e+.115)>.06})}function nd(e,t,n,r,i,a,o=[`#5f9f3c`,`#74b548`,`#549238`]){e.add(F(.7,1,4),`#7a5840`,V(t,n+i*.22,r,[i*.05,i*.44,i*.05])),e.add(X(),o[a%3],V(t,n+i*.66,r,[i*.32,i*.34,i*.32],[0,a,0])),e.add(X(),o[(a+1)%3],V(t+Math.cos(a)*i*.2,n+i*.52,r+Math.sin(a)*i*.2,i*.21))}function rd(e,t,n,r,i,a,o){let s=Math.atan2(i,r/2),c=Math.hypot(i,r/2);e.group(V(0,t,0),()=>{for(let t of[-1,1])e.group(V(0,i/2,t*r/4,1,[t*s,0,0]),()=>{e.add(I(),a,V(0,0,0,[n,.004,c]));for(let t of[-1,1])e.add(I(),o,V(t*n/2,.0015,0,[.0045,.0065,c]));e.add(I(),o,V(0,.001,t*c/2,[n,.005,.003]))}),e.add(R(5),o,V(t*n/2,i,0,[.003,.022,.003],[0,0,-t*.5]));let t=new x,l=[];for(let e of[-1,1])for(let[t,a]of e>0?[[r/2,0],[-r/2,0],[0,i]]:[[-r/2,0],[r/2,0],[0,i]])l.push(e*(n/2-.003),a,t*.96);t.setAttribute(`position`,new ke(new Float32Array(l),3)),t.computeVertexNormals(),e.add(t,o)})}function id(e){e.add(Z(.2,.012,.13,.002),`#f7efdc`,V(0,.006,0)),e.add(Z(.15,.045,.075,.002),`#fffaf0`,V(0,.034,0));for(let t of[-1,1]){e.add(I(),`#a8342a`,V(t*.0755,.034,0,[.003,.044,.07])),e.add(I(),`#ffd98a`,V(t*.077,.03,0,[.003,.034,.02]),`glass`);for(let n of[-1,1]){e.add(I(),`#e8b83a`,V(t*.077,.03,n*.021,[.003,.03,.01])),e.add(F(1,1,6),`#a8342a`,V(t*.092,.034,n*.03,[.003,.046,.003]));for(let t=0;t<4;t++)e.add(I(),`#ffd98a`,V(-.051+t*.034,.036,n*.038,[.012,.022,.002]),`glass`)}}let t=`#8a4a34`,n=`#e8b83a`;for(let n of[-1,1])e.add(I(),t,V(0,.057,n*.055,[.2,.004,.045],[n*.4,0,0]));rd(e,.06,.205,.088,.058,t,n),rd(e,.073,.155,.082,.058,`#96523a`,n),rd(e,.086,.1,.076,.058,t,n)}function ad(e,t,n,r,i){let a=`#f0c23c`,o=`#d8a22c`;e.group(V(t,n,r,i),()=>{e.add(I(),`#efe4c8`,V(0,.03,0,[.52,.06,.52]));for(let t=0;t<5;t++)e.add(F(.95,1,8),t%2?a:o,V(0,.09+t*.055,0,[.24-t*.022,.056,.24-t*.022]),t%2?`glass`:`solid`);e.add(F(.55,1,12),a,V(0,.42,0,[.14,.16,.14]));for(let t=0;t<7;t++)e.add(F(.8,1,10),t%2?o:a,V(0,.52+t*.036,0,[.07-t*.007,.036,.07-t*.007]));e.add(R(8),a,V(0,.76,0,[.02,.24,.02]))})}function od(e,t,n,r){e.add(F(1,1,5),`#d8a22c`,V(t,n+.035,r,[.0014,.07,.0014]));for(let i=0;i<4;i++)e.add(F(.3,1,10),`#f0c23c`,V(t,n+.045+i*.0095,r,[.0135-i*.0028,.005,.0135-i*.0028]))}function sd(e,t,n,r){let i=[`#b8694a`,`#c27a58`,`#a95f42`];e.group(V(t,n,r),()=>e.textured(W.rock,()=>{let t=[[.29,.03],[.25,.045],[.205,.035],[.165,.035],[.13,.05]],n=0;t.forEach(([t,r],a)=>{e.add(Z(t,r,t,.004),i[a%3],V(0,n+r/2,0)),n+=r});for(let t=0;t<4;t++)e.group(V(0,0,0,1,[0,t*Math.PI/2,0]),()=>{for(let t=0;t<12;t++)e.add(I(),`#d89a78`,V(0,.005+t*.0115,.17-t*.0085,[.045,.012,.012]));for(let t of[-1,1]){e.add(I(),i[1],V(t*.028,.06,.122,[.008,.012,.15],[.93,0,0]));for(let n of[.06,.1])e.add(X(),`#c9b49a`,V(t*n,.045,.128,[.011,.012,.012])),e.add(F(1,1,5),`#c9b49a`,V(t*n,.034,.139,[.0032,.022,.0032]))}e.add(I(),`#5a3426`,V(0,.17,.0645,[.034,.042,.004])),e.add(R(4),i[1],V(0,.19,.06,[.032,.03,.012],[0,Math.PI/4,0]))});for(let t=0;t<16;t++){let r=.02+Y(t,2)*.055,a=t%4,o=Math.floor(t/4);e.add(I(),i[t%3],V(-.042+a*.028,n+r/2,-.042+o*.028,[.029,r,.029]))}e.add(X(),`#6fae45`,V(.04,n+.03,.05,[.016,.01,.012]))}))}function cd(e,t,n,r,i,a){let o=`#8f8a8c`,s=`#7a7578`;e.footprint(`prop`,()=>e.group(V(t,n,r,a,[0,i,0]),()=>{e.add(X(),o,V(0,.055,0,[.044,.031,.028]));for(let t of[-1,1])for(let n of[-1,1])e.add(F(1,1,7),s,V(t*.024,.019,n*.014,[.0085,.038,.0085]));e.add(X(),o,V(.05,.068,0,[.021,.022,.018]));for(let t of[-1,1])e.add(X(),s,V(.042,.066,t*.021,[.013,.019,.004],[0,t*.5,0])),e.add(R(5),`#fffaf0`,V(.064,.056,t*.009,[.0022,.016,.0022],[0,0,-1.9])),e.add(X(),`#1c1a1c`,V(.064,.074,t*.012,.0022));[[.069,.054,.0068],[.0735,.04,.0056],[.0745,.027,.0046],[.0785,.017,.004]].forEach(([t,n,r])=>e.add(X(),o,V(t,n,0,[r,.0105,r]))),e.add(F(1,1,4),s,V(-.045,.045,0,[.0015,.03,.0015],[0,0,-.25]))}))}function ld(e){let t=.15,n=.33;vs(e,{outline:Pt(e.rand,.98,.03,72).map(e=>new z(e.x*(1-.3*Math.exp(-(((e.y-.24)/.2)**2))),e.y)),top:`#f6dfa6`,side:`#e2be78`,sideDark:K.sandDark,topY:t});let r=e.shore;e.add(j(_s(r,.985),.13,.151,.002),`#e6cd90`),e.add(j(_s(r,.93),.13,.1525,.002),`#f9e8bb`);let i=_s(Pt(e.rand,.8,.05,56,[1,.56]),1,0,-.46),a=_s(Pt(e.rand,.5,.07,50,[1.2,.27]),1,0,.72);ys(e,i,.13,n,`#93c955`,`#c98d5c`),ys(e,a,.13,.22,`#86bd4d`,`#d8a86c`);let o=.22;for(let t=0;t<26;t++){let n=Ls(a,t/26*Math.PI*2);if(Math.abs(n.x)>.36&&n.y<.74)continue;let r=.018+Y(t,1)*.02;e.textured(W.rock,()=>e.add(X(),[`#c9764a`,`#d98b5c`,`#b9683f`][t%3],V(n.x*1.02,.164,.72+(n.y-.72)*1.06,[r,r*1.2,r],[0,t,0])))}e.shore=i,e.topY=n;let s=Dl(e,{ridges:[[[-.44,-.66,.12],[-.12,-.64,.32],[.08,-.62,.34],[.26,-.66,.16]],[[.5,-.62,.2],[.68,-.56,.1]]],bounds:[-.88,.88,-.92,-.1],slope:1.05,foot:.14,grass:.24,rough:[.05,.04],rim:3,grassPaint:[`#7fb04a`,`#8dbb52`,`#6fa343`],rock:[`#c98660`,`#d89a70`,`#b9744e`]});e.topY=t;let c=(e,t)=>n+Math.max(0,s(e,t))-.008;e.footprint(`structure`,()=>{let t=-.63,n=c(0,t)-.01,r=`#dcc095`;e.textured(W.rock,()=>{e.add(Z(.05,.13,.05,.002),r,V(-.05,n+.06,t)),e.add(F(.95,1,10),r,V(.07,n+.045,t,[.027,.1,.027])),e.add(Z(.09,.06,.014,.002),r,V(.01,n+.025,-.618)),e.add(Z(.014,.05,.07,.002),r,V(-.05,n+.02,-.585)),e.add(F(.95,1,10),r,V(-.05,n+.02,-.545,[.018,.075,.018])),e.add(Z(.12,.045,.012,.002),r,V(.012,n+0,-.548))});for(let[r,i,a]of[[-.067,-.017,.13],[-.033,-.017,.13],[-.067,.017,.13],[-.033,.017,.13],[-.005,.012,.06],[.02,.012,.06],[.045,.012,.06]])e.add(I(),`#ead3ab`,V(0+r,n+a,t+i,[.013,.014,.013]));e.add(I(),`#5a4638`,V(-.05,n+.08,-.604,[.009,.026,.002]))});let l=[`#f6d9a4`,`#f2b98c`,`#fbeccb`,`#eec07a`,`#f4c9ae`],u=[`#cf6a3e`,`#c05a34`,`#d97a4a`],d=[`#7fa8b8`,`#8fb07a`,`#a0b8c8`];[[-.27,-.5,2,.12],[-.14,-.47,3,.05],[0,-.46,2,0],[.13,-.47,3,-.05],[.26,-.5,2,-.12],[-.36,-.385,3,.1],[-.23,-.365,2,.05],[-.1,-.355,3,.02],[.17,-.36,2,-.04],[.3,-.385,3,-.1],[-.48,-.27,2,.12],[-.34,-.255,3,.05],[.4,-.27,2,-.1]].forEach(([t,n,r,i],a)=>kl(e,t,c(t,n)-.012,n,{w:.115,d:.088,floors:r,ry:i,h:r*.048+.012,bays:2,kind:a%4==1?`front`:`gable`,pitch:.38,wall:l[a%5],roof:u[a%3],shutters:a%2?d[a%3]:void 0,boxes:a%5==0,chimney:a%3==0})),e.footprint(`structure`,()=>e.group(V(.035,c(.035,-.34)-.008,-.34),()=>{e.add(Z(.1,.085,.09,.003),`#ecd5a8`,V(0,.042,0));for(let t of[-1,1])e.add(Z(.062,.007,.1,.002),`#c86238`,V(t*.026,.098,0,1,[0,0,-t*.5]));e.add(R(4),`#ecd5a8`,V(0,.083,.044,[.068,.03,.004],[0,Math.PI/4,0])),e.add(Z(.036,.17,.036,.002),`#e4c894`,V(-.056,.085,.022)),e.add(R(4),`#c86238`,V(-.056,.17,.022,[.03,.034,.03],[0,Math.PI/4,0])),e.add(I(),`#4a3a30`,V(-.056,.145,.0405,[.013,.026,.002])),e.add(F(1,1,12),K.windowBlue,V(.008,.066,.046,[.013,.003,.013],[Math.PI/2,0,0]),`glass`),e.add(I(),`#6b4428`,V(.008,.02,.0455,[.022,.04,.003]))}));let f=(e,t)=>H(e,.3365,t);J(e,[f(-.3,-.18),f(-.05,-.165),f(.25,-.18)],.1,`#ead6ac`,{fit:!1}),kl(e,-.15,n,-.235,{w:.13,d:.085,floors:2,h:.11,wall:`#fff1d2`,roof:`#cf6a3e`,pitch:.38,shop:!0,awning:`#c8743a`,shutters:`#7fa8b8`,boxes:!0});for(let t=0;t<5;t++)e.add(X(),`#d9964a`,V(-.185+t*.008,.35800000000000004,-.17,[.0035,.016,.0035],[.2,0,(t-2)*.12]));e.add(Z(.045,.018,.016,.002),`#a8703c`,V(-.17,.342,-.168));for(let[t,n,r]of[[.02,-.19,`#e2542c`],[.1,-.155,`#2f86b8`],[.19,-.19,`#f0b02c`]])Nl(e,t,.336,n,r,1);Q(e,.337,[[-.2,-.135,1.57,`#ffffff`],[-.11,-.14,2,`#2b78c4`],[.05,-.15,1,`#e2345f`],[.14,-.18,3,`#ffd23f`],[-.27,-.16,0,`#3cc9b7`]],1.2);for(let t of[-.26,-.04,.24])Ml(e,t,n,-.122,.085);let p=[f(-.54,-.18),f(-.32,-.095),f(0,-.06),f(.32,-.095),f(.54,-.18)];Kl(e,p,.055,{fit:!1}),Jl(e,G.model(e=>e.group(V(0,0,0,.8),()=>Wl(e,`#2b78c4`))),p.map(e=>e.clone().add(new P(0,.002,.01))),{speed:.06});for(let t=0;t<7;t++)zl(e,-.45+t*.15,n,-.012-((t-3)*.15)**2*.25,.15+Y(t,2)*.04,t);for(let t=0;t<5;t++)for(let n=0;n<9;n++)e.add(X(),n%2?`#5f9a3a`:`#74ae48`,V(.49+n*.026+t*.004,.34,-.43+t*.036,[.0125,.012,.008]));iu(e,105,[-.86,.86,-.92,-.03],(t,n,r)=>{let i=c(t,n);r%4==0?nu(e,t,i,n,.12+Y(r,7)*.05):r%4==1?ru(e,t,i,n,.12+Y(r,8)*.04):r%4==2&&n>-.3?zl(e,t,i,n,.15+Y(r,9)*.06,r):eu(e,t,i-.003,n,.075,r,[`#7da04a`,`#8fb055`,`#6d9440`])},{gap:.08,clear:.012,coast:.045,keep:(e,t)=>!(e>.46&&e<.77&&t>-.47&&t<-.24)&&!(Math.abs(e)<.33&&t>-.24&&t<-.1)&&!(Math.hypot(e,t+.6)<.13)&&$(p,.05)(e,t)&&!(Math.abs(e)<.5&&t>-.09)}),e.shore=r;let m=(t,n,r,i,a)=>{e.add(j([[t,i],[n,i],[n,r],[t,r]].map(([e,t])=>new z(e*(1-.12*Math.sin((t-.1)/.36*Math.PI)),t)),.13999999999999999,.156,.002),a)},h=[`#63cfd6`,`#f2a7a4`,`#8fdcd8`,`#f7c3b0`,`#58c2d2`,`#f09a9e`,`#a8e2da`,`#6fd0d4`,`#f4b4a8`];for(let n=0;n<3;n++)for(let r=0;r<3;r++){let i=.06+n*.125,a=-.39+r*.26,o=i+.112,s=a+.248;m(a,s,i,o,`#fffaf0`),e.add(j([[a+.009,o-.009],[s-.009,o-.009],[s-.009,i+.009],[a+.009,i+.009]].map(([e,t])=>new z(e*(1-.12*Math.sin((t-.1)/.36*Math.PI)),t)),t,.1585,5e-4),h[n*3+r])}for(let[n,r,i]of[[-.43,.13,.028],[-.425,.19,.02],[.43,.14,.024]])e.add(R(9),`#ffffff`,V(n,t,r,[i,i*1.1,i]));let g=H(.04,.16,0);[[-.24,.16,.4],[-.16,.11,2.6],[.04,.26,-.5],[.2,.36,.3],[-.1,.37,.1],[-.2,.33,2.2]].forEach(([t,n,r],i)=>ms(e,Jc,Yc,g,t,.156,n,{ry:r,s:.62+i%3*.06,dip:1.1}));let _=.1585,v=[H(.62,_,-.2),H(.6,_,-.02),H(.5,_,.14),H(.47,_,.27),H(.5,_,.4),H(.54,_,.62)];Kl(e,v,.055,{fit:!1}),Jl(e,G.model(e=>e.group(V(0,0,0,.85),()=>Wl(e,`#ffffff`,{kind:`van`}))),v.map(e=>e.clone().add(new P(0,.002,0))),{speed:.05}),J(e,[H(-.62,_,-.2),H(-.6,_,0),H(-.49,_,.16),H(-.46,_,.27),H(-.5,_,.42),H(-.54,_,.62)],.035,`#dcbf88`,{fit:!1}),[[-.32,.71,.2],[-.06,.7,0],[.2,.71,-.1],[.4,.7,-.2]].forEach(([t,n,r],i)=>kl(e,t,o,n,{w:.1,d:.075,floors:i%2?2:1,h:i%2?.092:.055,ry:r,wall:l[(i+2)%5],roof:u[i%3],pitch:.36})),e.shore=a,iu(e,170,[-.66,.66,.56,.88],(t,n,r)=>ru(e,t,o,n,.1+Y(r,3)*.05),{seed:5,gap:.078,clear:.02,coast:.03}),e.shore=r;for(let[n,r,i]of[[-.2,.9,`#e2542c`],[-.06,.925,`#2f86b8`],[.08,.925,`#f0b02c`],[.22,.9,`#3cc9b7`]])Nl(e,n,t,r,i,1.05),e.add(I(),`#ffffff`,V(n+.045,.154,r,[.018,.004,.045]));Q(e,t,[[-.13,.93,1,`#ff7aa8`],[.15,.935,2,`#ffffff`],[-.56,.2,2.6,`#26313c`],[-.6,.12,2.8,`#f47a2c`],[.6,.2,0,`#26313c`]],1.2);for(let[t,n,r,i,a]of[[-.66,.06,.5,`#e2345f`,`#ffffff`],[.63,.13,-.6,`#ffd23f`,`#2b78c4`],[-.62,.42,.1,`#3cc9b7`,`#ffd23f`]])ud(e,t,.154,n,r,i,a);ps(e,G.model(e=>e.group(V(0,.016,0),()=>Xl(e,`#ffffff`,`#ffffff`,`#2b78c4`))),-1,0,.42,{ry:.7,amp:.004,roll:.03,s:1.1,sea:!0}),hs(e,1.36,.35,.2)}function ud(e,t,n,r,i,a,o,s=1){e.group(V(t,n,r,s,[0,i,0]),()=>{for(let t=0;t<7;t++){let n=(t-3)/3,r=.026*(1-n*n),i=t%2?o:a;e.add(I(),i,V(n*.06,r+.004,-n*n*.018,[.021,.003,.04*(1-.45*n*n)],[0,0,-n*.72])),e.add(X(),`#26313c`,V(n*.06,r+.005,.02*(1-.45*n*n)-n*n*.018,[.0115,.0045,.0045],[0,0,-n*.72]))}})}function dd(e){vs(e,{radius:.98,top:`#efcd84`,side:`#d9a653`,sideDark:K.dirtDark});let t=(e,t,n=.0065)=>H(e,q+n,t),n=`#f3c25c`,r=`#cf8f38`;Ss(e,.24,-.58,{length:.95,width:.56,height:.46,ry:-.18,paint:n,shade:r}),Ss(e,.54,-.3,{length:.62,width:.4,height:.3,ry:-.5,paint:`#f0bd56`,shade:r}),Ss(e,.14,-.34,{length:.62,width:.3,height:.17,ry:.15,paint:`#f6ca6a`,shade:`#d59a44`}),Ss(e,-.3,-.76,{length:.6,width:.26,height:.2,ry:.12,paint:n,shade:r}),Cs(e,_s(Pt(e.rand,.36,.09,36,[1.28,.6]),1,.12,.38),q,`#3fc9b8`,{paint:`#fbe9bd`,width:.12});let i=q+.012;As(e,[H(.12,i,.55),H(.1,i,.72),H(.06,i,.92)],.12,`#3fc9b8`,.6,`#fbe9bd`,`tail`),Ss(e,.35,.36,{length:.34,width:.2,height:.125,ry:-.3,paint:`#fffaf0`,shade:`#e2d8c4`,y:q+.002});let a=[t(-.95,.02),t(-.5,-.02),t(0,.02),t(.4,.04),t(.72,.16),t(.95,.34)];Kl(e,a,.075,{paint:`#6a6660`}),Jl(e,G.model(e=>Wl(e,`#f4efe2`,{kind:`pickup`})),(e=>a.map(t=>t.clone().add(new P(0,.002,e))))(.018),{speed:.09});let o=[`#fbf1de`,`#f2d3b0`,`#e9a98a`,`#f7e3bd`,`#ffffff`,`#e8c090`];[[-.8,-.2,.12,.11,0],[-.64,-.17,.13,.15,1],[-.34,-.16,.12,.1,2],[-.19,-.14,.12,.15,3],[-.72,-.36,.12,.16,4],[-.55,-.34,.12,.1,5],[-.2,-.31,.11,.11,0],[-.6,-.52,.13,.14,2],[-.44,-.54,.12,.1,3],[-.27,-.5,.11,.13,1]].forEach(([t,n,r,i,a],s)=>pd(e,t,n,r,.1,i,o[a],s)),gd(e,-.4,-.35),md(e,-.49,-.165,.12,.1,3,1),md(e,-.79,-.52,.12,.1,4,2),md(e,-.09,-.46,.1,.09,2,3),hd(e,-.67,-.63);for(let[t,n]of[[-.42,-.085],[-.555,-.08],[-.88,-.36],[-.03,-.37]]){e.add(R(9),`#c9b08a`,V(t,q,n,[.03,.022,.024]));for(let r=0;r<6;r++)e.add(I(),r%2?`#a9a59c`:`#c4bfb4`,V(t+.035+r%3*.01,q+.004+Math.floor(r/3)*.008,n,[.009,.008,.014]))}Ql(e,-.27,q,-.075,`#2f8f6a`,{goods:[`#f7d9a0`,`#e2a85a`,`#fff1d0`]}),Ql(e,-.72,q,-.085,`#c4432c`,{goods:[`#f47a2c`,`#e0412f`,`#7cc04a`]}),Q(e,q,[[-.22,-.066,.5,`#e2345f`],[-.2,-.074,3.4,`#3cc9b7`],[-.3,-.062,1.5,`#ffffff`],[-.68,-.07,1,`#2b78c4`],[-.76,-.08,0,`#f4efe2`],[-.12,-.07,2,`#c98a3a`],[-.59,.05,1,`#ffffff`]],1.2);for(let[t,n,r]of[[-.88,-.1,.2],[-.42,-.24,.19],[-.12,-.2,.21],[-.63,-.42,.17]])zl(e,t,q,n,r,t*20);let s=.108;e.footprint(`structure`,()=>e.group(V(.18,q+.002,s,1.15,[0,-.1,0]),()=>{Wl(e,`#d8c08a`,{kind:`pickup`}),e.add(I(),`#d8c08a`,V(.027,.038,0,[.024,.0025,.034],[0,0,1.1]));for(let t of[-1,1]){for(let n of[-.032,-.012])e.add(F(1,1,10),`#26262b`,V(n,.032,t*.008,[.0075,.003,.0075],[Math.PI/2,0,0]));e.add(I(),t>0?`#e2542c`:`#2b78c4`,V(-.022,.04,t*.008,[.02,.007,.005]))}})),is(e,H(.21,q+.045,s),{height:.17,size:.012,count:5,steam:!0}),Q(e,q,[[.252,.123,Math.PI,`#2b78c4`],[.248,.096,Math.PI,`#ffffff`],[.10999999999999999,.138,1,`#e2542c`]],1.2),us(e,G.model(e=>{[`#c4432c`,`#2b78c4`,`#f0b02c`,`#2f8f6a`].forEach((t,n)=>{e.group(V(.16-n*.105,0,n%2*.008,1.05),()=>vd(e,t,n<3)),n&&e.add(F(1,1,3),`#8a6a44`,U(H(.16-n*.105+.04,.07,0),H(.16-(n-1)*.105-.03,.055,0),.001))}),e.group(V(.235,0,0,1.25),()=>jl(e,{jacket:`#2f6fb4`,legs:`#2f6fb4`,hat:`#2f6fb4`}))}),[t(-.02,-.12,0),t(.2,-.1,0),t(.42,-.07,0),t(.62,0,0)],{speed:.018,pingPong:!0,dwell:3});for(let[t,n,r,i]of[[-.68,.24,1,`#3a2c28`],[-.5,.2,.85,`#7a3a2c`],[-.74,.42,.9,`#3a2c28`]])_d(e,t,n,r,i);for(let[t,n,r,i]of[[-.55,.36,`#b8322c`,`#f0b02c`],[-.4,.27,`#2b5fa4`,`#f4efe2`]]){e.add(I(),r,V(t,q+.003,n,[.12,.003,.075],[0,.2,0])),e.add(I(),i,V(t,q+.004,n,[.095,.003,.05],[0,.2,0])),e.add(I(),r,V(t,q+.005,n,[.06,.003,.025],[0,.2,0])),e.add(F(1,1,12),`#d8b24a`,V(t,q+.012,n,[.013,.003,.013])),e.add(X(),`#dfe3e6`,V(t,q+.019,n,[.0055,.0065,.0055]));for(let r=0;r<4;r++)e.add(X(),[`#e2542c`,`#3cc9b7`,`#f0b02c`][r%3],V(t+Math.cos(r*1.57+.6)*.043,q+.009,n+Math.sin(r*1.57+.6)*.025,[.012,.005,.009]))}Q(e,q+.002,[[-.5,.39,3,`#ffffff`],[-.6,.33,.3,`#e2345f`],[-.36,.3,3,`#2f6fb4`]],1.1);for(let[t,n,r,i,a]of[[-.62,.54,.3,`#e2345f`,`#ffffff`],[-.46,.6,-.1,`#ffd23f`,`#2b78c4`],[-.3,.66,.15,`#3cc9b7`,`#ff7aa8`],[-.44,.73,0,`#f47a2c`,`#ffffff`],[-.25,.79,.1,`#8a4fc0`,`#ffd23f`]])ud(e,t,q+.002,n,r,i,a,.95);for(let t=0;t<5;t++)e.add(X(),[`#f05a3c`,`#fffaf0`,`#3cc0c9`,`#ffd23f`,`#e2345f`][t],V(-.36+t*.022,q+.03,.45+t*.01,[.009,.034,.003],[-.2,.2,0]));Q(e,q,[[-.38,.55,.4,`#26313c`],[-.53,.66,1,`#26313c`],[-.3,.52,0,`#f47a2c`],[.42,.7,2,`#ffffff`],[.46,.7,2.6,`#e2345f`]],1.2),fd(e,H(-.07,q+.012,.38),.13,.05,[`#e2345f`,`#ffffff`],0),e.group(V(-.03,q,.115,1,[0,.4,0]),()=>{e.add(X(),`#c99a5a`,V(0,.016,0,[.014,.007,.0065])),e.add(X(),`#c99a5a`,V(.015,.0245,0,[.0075,.006,.0055]));for(let t of[-.008,.009])for(let n of[-.003,.003])e.add(F(1,1,4),`#b5854a`,V(t,.006,n,[.0016,.013,.0016]));e.add(F(1,1,4),`#b5854a`,V(-.016,.022,0,[.0014,.014,.0014],[0,0,.6]))}),iu(e,120,[-.9,.9,-.1,.9],(t,n,r)=>{if(r%2)for(let i=0;i<3;i++)e.add(R(4),`#9a9a56`,V(t+(i-1)*.008,q,n,[.005,.022+Y(r,i)*.01,.005],[0,i,(i-1)*-.4]));else e.add(X(),`#cfa565`,V(t,q+.003,n,[.012,.007,.009]))},{gap:.1,coast:.06,keep:(e,t)=>$(a,.07)(e,t)&&Math.hypot((e-.12)/.56,(t-.38)/.28)>1&&!(e<-.18&&t>.12)&&$([H(.12,0,.5),H(.06,0,.95)],.12)(e,t)}),hs(e,-.15,1.3,.4),ps(e,G.model(e=>e.group(V(0,.018,0),()=>{Zl(e,`#2b6fb4`,`#f4efe2`),e.add(Z(.022,.024,.024,.002),`#ffffff`,V(-.026,.032,0)),Q(e,.02,[[.014,0,0,`#f0b02c`]],.95)})),.92,0,.72,{ry:.6,amp:.004,roll:.03,s:1.2,sea:!0})}function fd(e,t,n,r,i,a,o=1){let s=G.model(e=>{e.add(I(),`#fffaf0`,V(0,.003,0,[.044,.003,.012])),e.group(V(0,.004,0,1.15,[0,0,.2]),()=>jl(e,{jacket:`#26313c`,legs:`#26313c`,hat:`#e8c26a`}))}),c=G.model(e=>ud(e,0,0,0,0,i[0],i[1],1.25));e.part(()=>{let e=new Kt,t=s.clone(),i=c.clone(),l=new v(F(1,1,3),new Zt({color:`#4a4a50`}));e.add(t,i,l),e.scale.setScalar(o);let u=new P,d=new P,f=new P(0,1,0);return{object:e,update:e=>{let o=e*.3+a,s=Math.cos(o)<0?-1:1,c=Math.max(0,Math.sin(e*.42+a*2)-.93)*1.3;t.position.set(Math.sin(o)*n,c,Math.cos(o*.7)*r),t.rotation.y=s>0?0:Math.PI,i.position.set(t.position.x+s*.09,.27+Math.sin(e*1.1+a)*.015+c*.5,t.position.z-.07),i.rotation.set(.5,0,-s*.35),u.copy(t.position).setY(.035+c),d.copy(i.position),l.position.copy(u).add(d).multiplyScalar(.5),l.scale.set(.0011,u.distanceTo(d),.0011),l.quaternion.setFromUnitVectors(f,d.sub(u).normalize())}}},V(t.x,t.y,t.z))}function pd(e,t,n,r,i,a,o,s){let c=Math.round(a/.05),l=a/c,u=[`#2b78a4`,`#2f8f6a`,`#8a4a2c`][s%3];e.footprint(`structure`,()=>e.group(V(t,q,n,1,[0,(Y(s,2)-.5)*.12,0]),()=>{e.add(Z(r,a,i,.003),o,V(0,a/2,0));for(let t=0;t<c;t++)for(let[n,a,o]of[[V(0,0,i/2),3,!0],[V(r/2,0,0,1,[0,Math.PI/2,0]),2,!1],[V(-r/2,0,0,1,[0,-Math.PI/2,0]),2,!1],[V(0,0,-i/2,1,[0,Math.PI,0]),3,!1]])e.group(n,()=>{for(let n=0;n<a;n++){let r=(n-(a-1)/2)*.037,i=t*l+l*.55;o&&t===0&&n===s%3?e.add(I(),u,V(r,.019,0,[.019,.038,.004])):(e.add(I(),u,V(r,i,0,[.018,.024,.003])),e.add(I(),K.windowBlue,V(r,i,.001,[.013,.019,.004]),`glass`))}});for(let t of[-1,1])e.add(I(),o,V(0,a+.006,t*i/2-t*.003,[r,.014,.006])),e.add(I(),o,V(t*r/2-t*.003,a+.006,0,[.006,.014,i]));if(s%2)for(let t of[-1,1])for(let n of[-1,1])for(let o of[-.003,.003])e.add(F(1,1,3),`#8a5a44`,V(t*r*.42+o,a+.018,n*i*.4+o,[9e-4,.036,9e-4]));else{e.add(F(1,1,8),`#3f6fa4`,V(r*.25,a+.016,-i*.2,[.011,.024,.011])),e.add(F(1,.4,10),`#eceae4`,V(-r*.28,a+.02,0,[.011,.004,.011],[1,.4,0]));for(let t=0;t<4;t++)e.add(I(),[`#e2345f`,`#ffffff`,`#3cc9b7`,`#ffd23f`][t],V(-.02+t*.012,a+.018,i*.22,[.009,.013,.001]))}}))}function md(e,t,n,r,i,a,o){let s=[`#b9b5ab`,`#aeaaa0`,`#c2beb4`][o%3],c=.048;e.footprint(`structure`,()=>e.group(V(t,q,n),()=>{for(let t=0;t<=a;t++){t&&e.add(I(),s,V(0,t*c,0,[r,.007,i]));let n=t===a?.03:c;for(let o of[-1,0,1])for(let l of[-1,1])if(t<a)e.add(I(),s,V(o*r*.43,t*c+n/2,l*i*.42,[.008,n,.008]));else for(let n of[-.0025,.0025])e.add(F(1,1,3),`#8a5a44`,V(o*r*.43+n,t*c+.018,l*i*.42,[9e-4,.034,9e-4]))}e.add(I(),`#c98f6a`,V(-r*.22,c*.5,i*.42,[r*.4,c*.8,.005]));for(let t=0;t<5;t++)e.add(I(),s,V(r*.1+t*.007,.006+t*.009,0,[.008,.005,.022]));for(let t=0;t<4;t++)e.add(F(1,1,3),`#b98a5a`,V(-r*.3+t*r*.2,c*(a-.5),i*.1,[.0014,c,.0014]));Q(e,a*c+.0035,[[r*.16,0,1,`#f0b02c`],[-r*.2,i*.1,0,`#e2542c`]],1)}))}function hd(e,t,n){let r=.42;e.footprint(`structure`,()=>{for(let i of[-1,1])for(let a of[-1,1])e.add(I(),`#f0b02c`,V(t+i*.007,q+r/2,n+a*.007,[.0025,r,.0025]));for(let i=0;i<14;i++)e.add(I(),`#f0b02c`,V(t,q+(i+.5)*(r/14),n+(i%2?.007:-.007),[.02,.0018,.0018],[0,0,i%2?.9:-.9]));e.add(Z(.045,.014,.045,.002),`#a9a59c`,V(t,q+.007,n))});let i=G.model(e=>{e.add(Z(.018,.022,.018,.002),`#f4efe2`,V(.006,.006,.012)),e.add(I(),`#f0b02c`,V(.1,.02,0,[.28,.003,.009])),e.add(I(),`#f0b02c`,V(.1,.031,0,[.26,.002,.002]));for(let t=0;t<14;t++)e.add(I(),`#f0b02c`,V(-.02+t*.0185,.0255,0,[.0135,.0015,.0015],[0,0,t%2?.8:-.8]));e.add(Z(.022,.02,.014,.002),`#a9a59c`,V(-.045,.014,0)),e.add(F(1,1,4),`#f0b02c`,V(0,.04,0,[.002,.05,.002])),e.add(F(1,1,3),`#3a3f48`,U(H(0,.064,0),H(.19,.031,0),9e-4)),e.add(F(1,1,3),`#3a3f48`,U(H(0,.064,0),H(-.045,.02,0),9e-4)),e.add(F(1,1,3),`#3a3f48`,V(.16,-.04,0,[8e-4,.12,8e-4])),e.add(I(),`#a9a59c`,V(.16,-.103,0,[.024,.01,.016]))});e.part(()=>{let e=i.clone();return{object:e,update:t=>void(e.rotation.y=.2+Math.sin(t*.13)*.9)}},V(t,q+r,n))}function gd(e,t,n){let r=`#fff6e4`,i=`#2f8f6a`;e.footprint(`structure`,()=>e.group(V(t,q,n),()=>{e.add(Z(.14,.08,.11,.003),r,V(.01,.04,0)),e.add(I(),i,V(.01,.083,0,[.146,.006,.116])),e.add(F(1,1,14),r,V(.025,.092,0,[.036,.014,.036])),e.add(jt(),i,V(.025,.098,0,[.035,.036,.035])),e.add(F(1,1,4),`#e8b83a`,V(.025,.142,0,[.0012,.02,.0012]));for(let t of[-.012,.022,.056])e.add(I(),t===.022?`#7a4a2c`:i,V(t,.024,.055,[.02,.046,.004])),e.add(F(1,1,12),t===.022?`#7a4a2c`:i,V(t,.047,.055,[.0115,.004,.0115],[Math.PI/2,0,0]));let t=-.055,n=.03;e.add(Z(.042,.24,.042,.002),`#f3d6a8`,V(t,.12,n));for(let r of[.07,.13,.19])for(let a of[0,Math.PI/2])e.group(V(t,r,n,1,[0,a,0]),()=>{e.add(I(),i,V(0,0,0,[.024,.03,.044])),e.add(I(),K.windowBlue,V(0,-.001,0,[.008,.018,.0455]),`glass`)});e.add(I(),i,V(t,.232,n,[.0445,.012,.0445]));for(let i of[-1,0,1])for(let a of[-1,0,1])(i||a)&&e.add(R(4),r,V(t+i*.0165,.24,n+a*.0165,[.0065,.012,.0065],[0,Math.PI/4,0]));e.add(Z(.02,.045,.02,.002),`#f3d6a8`,V(t,.26,n)),e.add(R(4),i,V(t,.282,n,[.018,.018,.018],[0,Math.PI/4,0])),e.add(F(1,1,4),`#e8b83a`,V(t,.31,n,[.0012,.026,.0012]));for(let r of[.306,.314])e.add(X(),`#e8b83a`,V(t,r,n,.0032))}))}function _d(e,t,n,r,i){e.footprint(`structure`,()=>e.group(V(t,q,n,r,[0,.15,0]),()=>{e.add(F(.12,1,4),i,V(0,.055,-.005,[.1,.05,.085],[0,Math.PI/4,0])),e.add(Z(.128,.034,.1,.003),i,V(0,.016,-.007)),e.add(I(),`#f4dfb0`,V(0,.015,.0445,[.066,.028,.003]),`glass`);for(let t of[-1,1])e.add(I(),`#f0e2c4`,V(t*.045,.017,.0445,[.006,.032,.004]));e.add(I(),`#f0e2c4`,V(0,.034,.0445,[.13,.004,.004])),e.add(F(1,1,4),`#8a6a44`,V(0,.085,-.005,[.0018,.03,.0018]));for(let t of[-1,1])for(let n of[-1,1])e.add(F(1,1,3),`#d8c8a8`,U(H(t*.06,.034,n*.045),H(t*.095,0,n*.07),9e-4))}))}function vd(e,t,n){let r=`#c9955a`,i=`#a87843`;for(let t of[-.024,.02])for(let n of[-.008,.008])e.add(F(.8,1.05,5),i,V(t+n*.5,.024,n,[.0034,.048,.0034]));e.add(X(),r,V(-.002,.056,0,[.034,.0155,.0145])),e.add(X(),r,V(-.004,.07,0,[.0135,.0145,.0105])),e.add(F(.75,1,6),r,U(H(.026,.056,0),H(.045,.078,0),.0058)),e.add(X(),r,V(.0505,.082,0,[.0115,.0062,.006])),e.add(F(1,1,3),i,V(-.036,.05,0,[.0012,.022,.0012],[0,0,-.2])),e.add(X(),t,V(-.004,.068,0,[.016,.013,.0155])),n&&e.group(V(-.004,.071,0,.95),()=>{e.add(X(),[`#ffffff`,`#2f6fb4`][t===`#2b78c4`?0:1],V(0,.013,0,[.0085,.0125,.0085])),e.add(X(),`#b07a50`,V(0,.03,0,.0066)),e.add(X(),t,V(0,.0345,0,[.0078,.005,.0078]))})}var yd=`#d99a62`,bd=`#b8583a`;function xd(e){vs(e,{radius:.97,top:`#a3c75a`,side:K.ochre,sideDark:K.sandDark});let t=q;Dl(e,{ridges:[[[-.66,-.6,.2],[-.4,-.72,.42],[-.12,-.74,.5],[.14,-.72,.58],[.4,-.68,.42],[.64,-.56,.22]]],bounds:[-.95,.95,-.98,-.2],slope:1.75,snow:.27,grass:.1,foot:.08,rough:[.12,.05],cell:.034,rock:[`#a48a74`,`#94796a`,`#b39a82`],grassPaint:[`#8fb552`,`#7fa84a`,`#9cbc5c`]});let n=Tl(e,-.02,-.26,.72,.34,1.1,60),r=Tl(e,0,-.31,.62,.25,2.4,60),i=t+.075,a=t+.15;Ol(e,n,t,i,`#7fae49`,`#b98a5c`,!0),Ol(e,r,i,a,`#c9b27a`,`#b07c4e`,!0);for(let n=0;n<44;n++){let r=Math.PI*(.02+n/43*.96),i=H(Math.cos(r)*.69,0,-.26+Math.sin(r)*.325),a=.022+Y(n,1)*.018;Math.abs(i.x-.28)<.06||e.textured(W.rock,()=>e.add(rt(),n%2?`#c4915f`:`#b27f50`,V(i.x,t+.02+Y(n,2)*.025,i.z,[a,a*1.3,a],[0,n,0])))}let o=[[-.57,-.33],[-.5,-.2],[-.3,-.115],[0,-.09],[.2,-.1]].map(([e,t])=>H(e,a,t));e.footprint(`structure`,()=>Rl(e,o,.05,.022,yd,!0)),Sd(e,-.55,a,-.31,.07,.17),Sd(e,-.47,a,-.18,.055,.12),Sd(e,-.42,a,-.33,.09,.27,!0),Sd(e,-.3,a,-.1,.05,.11),Sd(e,.21,a,-.1,.05,.12),Sd(e,-.05,a,-.4,.12,.27),e.footprint(`structure`,()=>{Hl(e,Vl(-.05,-.245,.17,.2),a,`#efe3c6`),e.add(I(),K.pool,V(-.05,a+.0085,-.245,[.04,.002,.14]),`water`);for(let t of[-1,1])e.add(I(),`#3f8a3a`,V(-.05+t*.031,a+.012,-.245,[.01,.013,.14]));Cd(e,-.155,-.24,.05,.22,.065),Cd(e,.055,-.24,.05,.22,.065),ou(e,-.05,a,-.332,{w:.16,h:.068,d:.02,n:7,wall:`#f3e0b8`,dark:`#6b4a34`}),ou(e,-.05,a,-.148,{w:.16,h:.04,d:.016,n:5,wall:`#f3e0b8`,dark:`#6b4a34`})}),e.footprint(`structure`,()=>{Hl(e,Vl(.17,-.27,.17,.17),a,`#f3ead2`),ou(e,.17,a,-.35,{w:.18,h:.058,d:.02,n:8,wall:`#f6e6c2`,dark:`#7a563c`});for(let t of[-1,1])ou(e,.17+t*.085,a,-.268,{w:.15,h:.055,d:.018,n:7,ry:-t*Math.PI/2,wall:`#f6e6c2`,dark:`#7a563c`});for(let t of[-1,1])e.add(Al(.055,.17,.02),bd,V(.17+t*.108,a+.058,-.268));e.add(Al(.25,.055,.028),bd,V(.17,a+.06,-.372));for(let t=0;t<8;t++){let n=t*.785;e.add(X(),`#fffaf0`,V(.17+Math.cos(n)*.026,a+.012,-.265+Math.sin(n)*.026,.0065))}}),ss(e,.17,a+.006,-.265,.024,`#fffaf0`),e.footprint(`structure`,()=>{let t=-.24,n=-.255,r=.05,i=Array.from({length:24},(e,i)=>new z(t+Math.cos(-(i/24)*Math.PI*2)*r,n+Math.sin(-(i/24)*Math.PI*2)*r));e.add(j(Vl(t,n,.15,.15),a,a+.085,.002,0,[i]),`#e0b780`),e.add(F(1,1,24),`#f0e0bc`,V(t,a+.004,n,[r,.008,r]));for(let r=0;r<16;r++){let i=r/16*Math.PI*2;e.add(F(1,1,5),`#fffaf0`,V(t+Math.cos(i)*.044000000000000004,a+.04,n+Math.sin(i)*.044000000000000004,[.003,.08,.003]))}for(let t=0;t<7;t++)for(let n of[.026,.062])e.add(I(),n>.05?K.windowBlue:`#6b4a34`,V(-.302+t*.0207,a+n,-.1795,[.01,.02,.002]),n>.05?`glass`:`solid`);e.add(I(),`#f0d3a0`,V(t,a+.044,-.1795,[.152,.004,.004]))}),e.footprint(`structure`,()=>{let t=.41;Hl(e,Vl(t,-.25,.17,.2),a,`#dcc99a`),e.add(I(),K.pool,V(t,a+.008,-.24,[.022,.003,.17]),`water`);for(let n of[-1,1])for(let r=0;r<9;r++)e.add(X(),[`#e2345f`,`#ffd23f`,`#ff9ec4`,`#b98cff`][r%4],V(t+n*.028,a+.012,-.315+r*.019,.0085)),e.add(X(),`#4f9a3a`,V(t+n*.043,a+.012,-.315+r*.019,[.009,.012,.01])),r%2&&e.add(X(),`#e8f7ff`,V(t+n*.008,a+.02,-.315+r*.019,[.0022,.009,.0022]));ou(e,t,a,-.37,{w:.15,h:.07,d:.045,n:5,wall:`#fffaf0`,dark:`#6b4a34`}),e.add(Al(.17,.065,.026),bd,V(t,a+.073,-.37))});for(let t of[.335,.485])for(let n=0;n<4;n++)nu(e,t,a,-.32+n*.055,.13);Q(e,a+.006,[[-.085,-.2,.4,`#e2345f`],[.14,-.22,.8,`#ffffff`],[.21,-.23,2.4,`#3cc9b7`],[.38,-.16,1.4,`#ffd23f`],[-.13,-.13,-1.4,`#2b78c4`]],1.1),J(e,[H(.3,t+.006,.17),H(.29,t+.006,.1)],.05,`#e0cda0`,{fit:!1});for(let n=0;n<16;n++)e.add(Z(.052,.012,.018,.002),`#d8c08e`,V(.285,t+.004+n*.0094,.105-n*.0142));let s=[H(-.98,t+.006,.17),H(-.5,t+.006,.2),H(.1,t+.006,.23),H(.55,t+.006,.2),H(.98,t+.006,.13)];As(e,s,.085,K.river,1,`#c9a878`),Sc(e,H(.29,t+.01,.14),H(.29,t+.01,.31),.06,.035,`#d8b98a`),Sc(e,H(-.36,t+.01,.12),H(-.36,t+.01,.3),.055,.035,`#d8b98a`);let c=t+.035,l=t+.07;Ol(e,Tl(e,-.5,.5,.33,.19,.4,40),t,c,`#e2d2a8`,`#cdb48a`),Ol(e,Tl(e,-.55,.42,.22,.1,1.9,36),c,l,`#e2d2a8`,`#cdb48a`);let u=[`#ffffff`,`#fbf4e6`,`#fffaf0`,`#f6ead4`];[[-.7,l,.39,.12,2,.15,`gable`],[-.56,l,.38,.12,3,.05,`hip`],[-.42,l,.41,.11,2,-.05,`gable`],[-.68,c,.54,.11,2,.2,`hip`],[-.53,c,.555,.12,1,.05,`gable`],[-.385,c,.54,.12,2,-.1,`gable`],[-.24,c,.47,.1,2,-.15,`hip`]].forEach(([t,n,r,i,a,o,s],c)=>kl(e,t,n,r,{w:i,d:.09,floors:a,h:a*.056,ry:o,kind:s,pitch:.42,wall:u[c%4],roof:[`#c4623c`,`#b8583a`,`#d07048`][c%3],boxes:c%2==0,shutters:c%3?void 0:`#4f7a5a`,door:[`#3a6a9a`,`#6b4a34`,`#3f7a5a`][c%3]})),e.footprint(`structure`,()=>e.group(V(-.3,l-.035,.35),()=>{e.add(Z(.045,.17,.045,.002),`#e8c08a`,V(0,.085,0));for(let[t,n,r]of[[0,.023,0],[.023,0,1.57]])e.add(I(),`#5a4638`,V(t,.142,n,[.017,.028,.002],[0,r,0]));e.add(Al(.056,.056,.03),bd,V(0,.17,0))}));for(let[t,n,r]of[[-.63,l,.45],[-.49,l,.46],[-.61,c,.6],[-.45,c,.61],[-.31,c,.55]])nu(e,t,n,r,.12);for(let t=0;t<13;t++){let n=.35+t/12*2.4;e.add(X(),t%3?`#e0559a`:`#5cab42`,V(-.5+Math.cos(n)*.33,c-.003,.5+Math.sin(n)*.19,[.022,.014,.014]))}Hl(e,Tl(e,.33,.52,.36,.2,2.9,50),t,`#ead9b2`),Dc(e,.55,t+.004,.42,-.25),e.group(V(.535,t+.006,.5,1,[0,-.25,0]),()=>{for(let t of[-1,1])e.add(Z(.11,.013,.07,.004),t>0?`#2b78c4`:`#e2542c`,V(t*.058,.007,0))}),e.part(()=>{let e=G.model(e=>e.group(V(0,0,0,1.3,[0,1.57,0]),()=>jl(e,{jacket:`#ffd23f`,hat:`#e2345f`})));return{object:e,update:n=>{let r=(Math.sin(n*.35)+1)/2;e.position.set(.52+Math.sin(n*.7)*.03,t+.04+r*.16,.468),e.rotation.set(-.05,-.25,Math.sin(n*2.2)*.12)}}}),Q(e,t+.006,[[.42,.56,.6,`#e2345f`],[.62,.58,1.9,`#2b78c4`],[.66,.54,2.2,`#ffffff`]],1.25),e.add(F(1,1,20),`#a8703f`,V(.13,t+.012,.5,[.075,.014,.06]));for(let[n,r,i]of[[0,.1,`#e0412f`],[1,.155,`#ffffff`]])e.part(()=>{let e=G.model(e=>{e.add(F(.25,1,10),i,V(0,.014,0,[.016,.028,.016])),e.add(X(),n?`#e0412f`:`#26262b`,V(0,.034,0,[.008,.012,.007])),e.add(X(),`#c98f66`,V(0,.052,0,.0075)),e.add(X(),`#2a2018`,V(-.002,.056,0,.0075));for(let t of[-1,1])e.add(F(1,1,4),`#c98f66`,V(0,.052,t*.012,[.0022,.024,.0022],[t*.5,0,0]))});return{object:e,update:i=>{e.position.set(r,t+.019,.5),e.rotation.y=i*1.6*(n?-1:1)}}});Q(e,t+.006,[[.04,.44,0,`#26262b`],[.06,.58,1.2,`#ffd23f`],[.12,.6,1.5,`#3cc9b7`],[.18,.595,1.8,`#f47a2c`],[.23,.55,2.4,`#8a4fc0`]],1.25);let d=[[.02,.4],[.24,.4],[.3,.62],[.06,.68]];for(let[n,r]of d)e.add(F(1,1,5),`#5a4638`,V(n,t+.075,r,[.003,.15,.003]));d.forEach(([n,r],i)=>{let[a,o]=d[(i+1)%4];Fl(e,H(n,t+.15,r),H(a,t+.15,o),{n:10,sag:.025})});for(let[n,r,i]of[[.36,.63,`#c4322a`],[.45,.66,`#fffaf0`],[.4,.44,`#c4322a`]])Nl(e,n,t+.005,r,i,1.1);$l(e,.24,t+.005,.69,.1);for(let[n,r]of[[-.06,.34],[.36,.34],[-.12,.62]])Ml(e,n,t,r,.1);let f=[H(-.1,t+.007,.325),H(.2,t+.007,.335),H(.5,t+.007,.31),H(.84,t+.007,.25)];J(e,f,.05,`#c2ae88`,{fit:!1}),us(e,G.model(e=>e.group(V(0,0,0,.85),()=>Wl(e,`#c4322a`,{kind:`van`}))),f.map(e=>e.clone().setY(e.y+.002)),{speed:.06});let p=$(s,.075),m=$(f,.05);iu(e,500,[-.72,.72,-.2,.09],(n,r,a)=>{let o=Math.hypot((n+.02)/.72,(r+.26)/.34)<.93?i:t;a%4==0?nu(e,n,o,r,.12+Y(a,3)*.03):eu(e,n,o,r,.085+Y(a,3)*.03,a,[`#4f8f3c`,`#5f9f42`,`#6fae48`])},{gap:.055,clear:.012,keep:(e,t)=>{let n=Math.hypot((e+.02)/.72,(t+.26)/.34);return Math.hypot(e/.62,(t+.31)/.25)>1.13&&(n<.92||n>1.09)&&Math.abs(e-.285)>.05&&p(e,t)}});for(let n=0;n<9;n++)for(let r=0;r<9;r++)for(let i of[-1,1]){let a=i*(.72+n*.062)+.02,o=-.42+r*.062+n*.02;Math.hypot((a+.02)/.78,(o+.26)/.4)<1||Ns(e.shore,a,o)<.06||!p(a,o)||(e.add(F(1,1,5),`#7a6248`,V(a,t+.012,o,[.004,.024,.004])),e.add(X(),(n+r)%2?`#8ea567`:`#9bb074`,V(a,t+.036,o,[.022,.019,.022],[0,n+r,0])))}iu(e,160,[-.9,.92,.25,.85],(n,r,i)=>{eu(e,n,t,r,.09,i);for(let a=0;a<5;a++)e.add(X(),`#f7931a`,V(n+Math.cos(a*2.4)*.024,t+.058+Y(a,i)*.02,r+Math.sin(a*2.4)*.024,.0045))},{gap:.08,clear:.02,keep:(e,t)=>p(e,t)&&m(e,t)&&Math.hypot((e+.5)/.37,(t-.5)/.23)>1&&Math.hypot((e-.33)/.38,(t-.52)/.22)>1})}function Sd(e,t,n,r,i,a,o=!1){e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{e.textured(W.rock,()=>e.add(Z(i,a,i,.002),yd,V(0,a/2,0)));let t=Math.max(3,Math.round(i/.021));for(let n=0;n<t;n++)for(let r of[-1,1]){let o=-i/2+(n+.5)*i/t;e.add(I(),`#e6b07a`,V(o,a+.008,r*(i/2-.004),[i/t*.6,.018,.008])),e.add(I(),`#e6b07a`,V(r*(i/2-.004),a+.008,o,[.008,.018,i/t*.6]))}let n=i>.08?3:1;for(let t of[0,Math.PI/2,-Math.PI/2])e.group(V(0,0,0,1,[0,t,0]),()=>{for(let t=0;t<n;t++)for(let r of i>.08?[.45,.72]:[.62]){let o=(t-(n-1)/2)*i*.28;e.add(I(),`#ffcf7a`,V(o,a*r,i/2,[.011,.02,.003]),`glass`),e.add(F(1,1,10),`#ffcf7a`,V(o,a*r+.01,i/2,[.0055,.003,.0055],[Math.PI/2,0,0]),`glass`)}});o&&(e.add(F(1,1,5),`#e4dfd4`,V(0,a+.05,0,[.002,.1,.002])),[`#d8342c`,`#ffd23f`,`#d8342c`].forEach((t,n)=>e.add(I(),t,V(.027,a+.094-n*.011,0,[.052,.011,.002]))))}))}function Cd(e,t,n,r,i,a){let o=q+.15;e.add(Z(r,a,i,.002),`#e6b880`,V(t,o+a/2,n)),e.group(V(t,o+a,n,1,[0,Math.PI/2,0]),()=>e.add(Al(i+.014,r+.014,.024),bd))}function wd(e){vs(e,{radius:.97,top:`#86b84e`});let t=(e,t,n=0)=>H(e,q+n,t),n=Dl(e,{ridges:[[[-.58,-.42,.16],[-.36,-.56,.36],[-.12,-.62,.44],[.14,-.6,.5],[.36,-.54,.34],[.58,-.38,.14]]],bounds:[-.92,.92,-.95,-.08],slope:1.35,foot:.15,grass:2,rough:[.08,.04],grassPaint:[`#4a8a3a`,`#569a40`,`#63a647`]}),r=-.6,i=q+n(0,r)-.015;e.footprint(`structure`,()=>{e.add(F(1,1,18),`#cfc8b8`,V(0,i-.02,r,[.075,.06,.055]));for(let t of[-1,1])e.add(Z(.022,.09,.05,.002),`#eef0f0`,V(0+t*.032,i+.05,r));e.add(I(),`#7fb8d8`,V(0,i+.045,r,[.05,.06,.036]),`glass`),e.add(F(1,.55,20),`#f4f6f6`,V(0,i+.112,r,[.098,.036,.046])),e.add(F(1,1,20),`#7fb8d8`,V(0,i+.128,r,[.099,.009,.047]),`glass`),e.add(F(1,1,20),`#dfe4e6`,V(0,i+.135,r,[.1,.006,.048]))});let a=Array.from({length:11},(e,t)=>{let r=t/10,i=-.52+r*.44,a=-.13-r*.41;return H(i,Math.max(q,q+n(i,a))+.02,a)});for(let e=1;e<10;e++)a[e].y=(a[e-1].y+a[e].y+a[e+1].y)/3+.006;for(let t=0;t<10;t++){e.add(F(1,1,5),`#c9c2b2`,U(a[t],a[t+1],.012));let n=a[t+1].clone().sub(a[t]).setY(0).normalize();for(let r of[-1,1]){let i=H(-n.z*.008*r,.012,n.x*.008*r);e.add(F(1,1,4),`#6a5a50`,U(a[t].clone().add(i),a[t+1].clone().add(i),.0022))}}us(e,((e,t)=>G.model(n=>{n.add(Z(t,.026,.026,.003),e,V(0,.018,0)),n.add(I(),`#cfe8f4`,V(0,.023,0,[t*.9,.011,.0272]),`glass`),n.add(I(),`#f4ead6`,V(0,.032,0,[t,.003,.027]))}))(`#a8322a`,.066),a.map(e=>e.clone().add(H(0,.013,0))),{speed:.06,pingPong:!0,dwell:2}),Hl(e,Bl([[-.8,.12],[-.66,-.1],[-.3,-.3],[.3,-.32],[.68,-.14],[.84,.06],[.3,.16],[-.3,.18]]),q,`#bdbab2`,.004),Td(e,.17,q,-.2),e.footprint(`structure`,()=>e.group(V(-.12,q,-.16),()=>{let t=0;[[.118,.34],[.106,.24],[.092,.14],[.078,.07]].forEach(([n,r])=>{e.add(Z(n,r,n,.014),`#9fc6da`,V(0,t+r/2,0),`glass`);for(let i=1;i<r/.024;i++)e.add(Z(n+.002,.004,n+.002,.001),`#e8eef0`,V(0,t+i*.024,0));t+=r});for(let n=0;n<16;n++){let r=n/16*Math.PI*2,i=.04/Math.max(Math.abs(Math.cos(r)),Math.abs(Math.sin(r)),.78);e.add(I(),`#f4f7f8`,V(Math.cos(r)*i,t+.018,Math.sin(r)*i,[.006,.05,.006]))}}));for(let[t,n,r,i,a,o,s,c,l]of[[-.56,-.06,.1,.36,.1,`bands`,`#e8dcc8`,`#5b8fae`,`plant`],[-.42,-.15,.1,.52,.08,`curtain`,`#dfe8ec`,`#4f8fb0`,`pad`],[-.27,-.24,.1,.58,.04,`bands`,`#c9d2d8`,`#4c86a8`,`plant`],[.03,-.27,.1,.6,0,`curtain`,`#cfe0ea`,`#3f7fa8`,`plant`],[.31,-.25,.1,.46,-.05,`bands`,`#f0e6d4`,`#5f9cb8`,`garden`],[.45,-.17,.1,.54,-.1,`curtain`,`#ffffff`,`#58a0a8`,`pad`],[.6,-.08,.1,.34,-.15,`bands`,`#e0b89a`,`#6d9ab0`,`tank`],[-.68,.06,.09,.2,.1,`grid`,`#d98f7a`,`#7fb0c8`,`tank`],[-.3,-.05,.09,.3,.05,`grid`,`#f0e2c4`,`#5b88a8`,`garden`],[.3,-.06,.09,.3,-.03,`bands`,`#7a8a98`,`#9fd0e4`,`plant`],[.71,.02,.09,.2,-.15,`grid`,`#e8e2d4`,`#5b88a8`,`tank`]])Ul(e,t,q,n,{w:r,d:.085,h:i,ry:a,skin:o,wall:s,glass:c,top:l});e.footprint(`structure`,()=>e.group(V(.03,q,-.07,1),()=>{for(let[t,n]of[[-.028,.3],[0,.25],[.028,.19]]){e.add(I(),`#8fb4c8`,V(0,n/2+.012,t,[.1,n-.024,.026]),`glass`);for(let r of[-1,1])e.add(I(),`#8b949c`,V(r*.053,n/2,t,[.008,n,.028]));for(let r=.05;r<n;r+=.055)if(e.add(I(),`#8b949c`,V(0,r,t,[.106,.006,.028])),t>0)for(let n of[-1,1])e.add(I(),`#dfe4e6`,V(n*.026,r+.012,t+.0142,[.058,.005,.003],[0,0,n*.42]));e.add(I(),`#c4322a`,V(0,n-.012,t+.0142,[.03,.012,.002]),`glass`)}})),e.footprint(`structure`,()=>Od(e,-.5,q+.004,.08,.1));let o=[t(-.9,.13,.0065),t(-.45,.19,.0065),t(.05,.2,.0065),t(.5,.15,.0065),t(.9,.03,.0065)];Kl(e,o,.095);let s=e=>G.model(t=>t.group(V(0,0,0,.78),()=>Gl(t,e,2,`#fff3c0`))),c=(e,t=0,n=5)=>o.slice(t,n).map((t,n,r)=>{let i=t.clone().add(H(0,.002,e));return n===0&&(i.x+=.12),n===r.length-1&&(i.x-=.12),i});Jl(e,s(`#2f7f4f`),c(.021),{speed:.075}),Jl(e,s(`#c4322a`),c(-.021).reverse(),{speed:.06}),e.group(V(-.26,q+.008,.218,.85),()=>Wl(e,`#d8342c`,{kind:`taxi`})),e.group(V(.2,q+.008,.168,.85,[0,Math.PI,0]),()=>Wl(e,`#d8342c`,{kind:`taxi`})),J(e,[t(-.7,.24,.005),t(-.3,.285,.005),t(.1,.29,.005),t(.6,.21,.005)],.055,`#d9d4c8`,{reach:0}),Dd(e,.36,.265);for(let t of[-.16,-.02])e.footprint(`structure`,()=>e.group(V(t,q,.33),()=>{e.add(Z(.09,.012,.09,.002),`#cfc8b8`,V(0,.012,0)),e.add(Z(.074,.032,.07,.002),`#f4f1e6`,V(0,.034,0));for(let t=0;t<4;t++)e.add(I(),`#ffe3a8`,V(-.026+t*.0173,.034,.036,[.011,.018,.002]),`glass`);e.add(I(),`#2f7f5a`,V(0,.053,0,[.088,.006,.086])),e.add(Z(.022,.028,.022,.002),`#f4f1e6`,V(0,.07,.012)),e.add(R(4),`#2f7f5a`,V(0,.083,.012,[.019,.016,.019],[0,Math.PI/4,0]))}));Q(e,q+.005,[[-.5,.27,1.5,`#e2345f`],[-.4,.275,0,`#2b78c4`],[-.28,.285,1.5,`#ffd23f`],[.12,.29,0,`#ffffff`],[.18,.28,3,`#3cc9b7`],[.5,.24,1.5,`#e2345f`]],1.15);let l=[...kd(e,Math.PI-.42).reverse(),t(-.1,.495,.008),t(.36,.465,.008),...kd(e,.27)];As(e,l,.24,`#2f8fb8`,.6,`#b3ada0`),Fc(e,l.map(e=>e.clone().add(H(0,0,.02))),G.model(e=>e.group(V(0,0,0,.62),()=>Ic(e)),`hk-junk`),{speed:.045,from:.16,to:.84});let u=G.model(e=>{e.add(Z(.13,.018,.04,.007),`#2f7f5a`,V(0,.012,0)),e.add(Z(.108,.015,.037,.003),`#fffaf0`,V(0,.028,0)),e.add(I(),`#cfe8f4`,V(0,.029,0,[.096,.007,.0385]),`glass`),e.add(Z(.09,.014,.033,.003),`#fffaf0`,V(0,.043,0)),e.add(I(),`#cfe8f4`,V(0,.044,0,[.08,.007,.0345]),`glass`),e.add(I(),`#2f7f5a`,V(0,.0515,0,[.1,.003,.037])),e.add(F(1,1,8),`#2a2a2e`,V(0,.063,0,[.006,.022,.006]))});Fc(e,l.map(e=>e.clone().add(H(0,0,-.06))).reverse(),u,{speed:.06,from:.2,to:.78}),Hl(e,Bl([[-.62,.6],[-.1,.64],[.36,.61],[.6,.5],[.62,.58],[.4,.7],[-.1,.735],[-.6,.7]]),q,`#d3ccbc`,.004),xc(e,.1,q,.655,{w:.045,h:.17,paint:`#b8553c`}),e.group(V(.1,q,.655),()=>{for(let t of[.05,.11,.165])e.add(I(),`#f4ead6`,V(0,t,0,[.05,.007,.05]));e.add(F(1,1,14),`#fffaf0`,V(0,.14,.0235,[.015,.003,.015],[Math.PI/2,0,0]),`glass`),e.add(I(),`#2a2a2e`,V(0,.144,.0258,[.002,.011,.002])),e.add(I(),`#2a2a2e`,V(.004,.14,.0258,[.009,.002,.002])),e.add(F(1,1,8),`#f4ead6`,V(0,.182,0,[.016,.03,.016])),e.add(X(),`#8fa89a`,V(0,.198,0,[.017,.014,.017])),e.add(R(6),`#8fa89a`,V(0,.21,0,[.004,.026,.004]))});let d=(t,n,r,i,a,o,s)=>{Ul(e,t,q,n,{w:i,d:.075,h:a,ry:r,wall:o,glass:`#6f94a8`,balconies:`#d8d2c4`,top:`tank`}),e.group(V(t,q,n,1,[0,r,0]),()=>s.forEach((t,n)=>{let r=-i/2+(n+.5)*i/s.length,a=.05+n%2*.035;e.add(I(),`#2a2a2e`,V(r,a,.056,[.0035,.042,.032])),e.add(I(),t,V(r,a,.057,[.005,.036,.025]),`glass`),e.add(I(),t,V(r,a,.0735,[.006,.036,.0015]),`glass`)}))};d(-.5,.645,.2,.11,.12,`#dfa58a`,[`#ff3f6f`,`#3fd0ff`,`#ffd23f`]),d(-.37,.675,.12,.11,.135,`#a8c4b4`,[`#ffd23f`,`#ff5fa8`,`#5ff08a`]),d(-.24,.69,.05,.11,.105,`#f0dcae`,[`#3fd0ff`,`#ff6a3c`,`#c98aff`]),d(.34,.645,-.2,.11,.13,`#c9b4d0`,[`#ff3f6f`,`#ffd23f`,`#3fd0ff`]),d(.47,.6,-.35,.11,.105,`#e8c890`,[`#5ff08a`,`#ff5fa8`,`#ffd23f`]),J(e,[t(-.56,.735,.0055),t(-.2,.79,.0055),t(.15,.785,.0055),t(.52,.69,.0055)],.062,`#8d8f94`,{reach:0});for(let[t,n,r,i]of[[-.4,.822,3.35,`#e0412f`],[-.28,.843,3.25,`#2f86b8`],[-.16,.853,3.17,`#f0a02c`],[-.04,.853,3.14,`#3ca06a`],[.08,.85,3.1,`#e0412f`],[.2,.832,2.98,`#8a4fc0`]])Ql(e,t,q,n,i,{ry:r,s:1.15});Q(e,q+.006,Array.from({length:17},(e,t)=>{let n=-.46+t*.056;return[n,.785-Math.abs(n+.02)**2*.32+(Y(t,2)-.5)*.03,Y(t,3)*6,[`#2b78c4`,`#ffffff`,`#e2345f`,`#ffd23f`,`#3cc9b7`,`#4a4a55`][t%6]]}),1.1);let f=[[-.46,.8],[-.14,.875],[.16,.868],[.44,.77]];for(let[t,n]of f)e.add(F(1,1,5),`#4a4038`,V(t,q+.06,n,[.0028,.12,.0028]));for(let n=0;n<3;n++)Fl(e,t(f[n][0],f[n][1],.12),t(f[n+1][0],f[n+1][1],.12),{n:11,colors:[`#ff5a3c`,`#ffd86a`],size:.0085,sag:.025});for(let[t,n]of[[-.05,.63],[.2,.63],[.03,.715],[.24,.7]])Ml(e,t,q,n,.085);let p=$(a,.035),m=$(l,.18),h=$(o,.09),g=$([t(-.56,.735),t(-.2,.79),t(.15,.785),t(.52,.69)],.05);iu(e,1500,[-.92,.92,-.95,0],(t,r,i)=>Ad(e,t,q+Math.max(0,n(t,r))-.006,r,.08+Y(i,8)*.03,i,[`#3f7f34`,`#4f9340`,`#5ca347`]),{gap:.066,coast:.05,clear:.02,keep:(e,t)=>p(e,t)&&Math.hypot(e/.12,(t-r)/.09)>1}),iu(e,1500,[-.95,.95,0,.95],(t,n,r)=>Ad(e,t,q,n,.085,r),{gap:.07,coast:.04,clear:.035,seed:5,keep:(e,t)=>m(e,t)&&h(e,t)&&g(e,t)&&!(t<.33&&Math.abs(e)<.7)&&!(t>.58&&t<.76&&Math.abs(e)<.55)})}function Td(e,t,n,r){let i=.056,a=[.78,.6,.42,.56],o=[[-.056,i],[i,i],[i,-.056],[-.056,-.056]];e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,.25,0]),()=>{let t=(t,n,r,i)=>e.add(F(1,1,4),`#f4f7f8`,U(H(t[0],r,t[1]),H(n[0],i,n[1]),.0028));a.forEach((n,r)=>{let i=o[r],s=o[(r+1)%4];Ed(e,i,s,n,n+.075),t(i,s,n,n),t(i,[0,0],n,n+.075),t(s,[0,0],n,n+.075);let c=Math.round(n/.13),l=n/c;for(let e=0;e<c;e++)t(i,s,e*l,(e+1)*l),t(s,i,e*l,(e+1)*l),t(i,s,e*l+l,e*l+l);t(i,i,0,Math.max(n,a[(r+3)%4]))});for(let t of[-1,1])e.add(F(1,1,5),`#f4f7f8`,V(t*.011,.94,0,[.0022,.2,.0022]))}))}function Ed(e,t,n,r,i){let a=[t[0],0,t[1]],o=[n[0],0,n[1]],s=[t[0],r,t[1]],c=[n[0],r,n[1]],l=[0,0,0],u=[0,i,0],d=[a,o,c,a,c,s,s,c,u,o,l,u,o,u,c,l,a,s,l,s,u].flat(),f=new x;f.setAttribute(`position`,new ke(new Float32Array(d),3)),f.computeVertexNormals(),e.add(f,`#4f8fb4`,void 0,`glass`)}function Dd(e,t,n){let r=.085,i=q+r+.022;e.footprint(`structure`,()=>{for(let r of[-1,1])for(let a of[-1,1])e.add(F(1,1,5),`#eef2f4`,U(H(t+r*.045,q,n+a*.018),H(t,i,n+a*.009),.003))});let a=G.model(e=>{for(let t=0;t<20;t++){let n=t/20*Math.PI*2,i=(t+1)/20*Math.PI*2;e.add(F(1,1,4),`#f6f8f9`,U(H(Math.cos(n)*r,Math.sin(n)*r,0),H(Math.cos(i)*r,Math.sin(i)*r,0),.0028)),t%2||(e.add(F(1,1,3),`#dfe6ea`,U(H(0,0,0),H(Math.cos(n)*r,Math.sin(n)*r,0),.0012)),e.add(X(),`#ffe6b0`,V(Math.cos(n)*.09100000000000001,Math.sin(n)*.09100000000000001,0,.0085),`glass`))}});e.part(()=>{let e=a.clone();return{object:e,update:t=>void(e.rotation.z=t*.12)}},V(t,i,n))}function Od(e,t,n,r,i){e.group(V(t,n,r,1,[0,i,0]),()=>{e.textured(W.rock,()=>e.add(I(),`#c9bfa8`,V(0,.006,0,[.12,.012,.085]))),e.add(I(),`#b8342a`,V(0,.034,-.004,[.092,.046,.055]));for(let t=0;t<4;t++)e.add(F(1,1,5),`#e8b83a`,V(-.042+t*.028,.034,.03,[.003,.046,.003]));e.add(I(),`#ffdf9a`,V(0,.03,.0245,[.022,.034,.002]),`glass`),e.add(Pl(.125,.09,.034,.014),`#3f8f6a`,V(0,.057,0)),e.add(I(),`#e8b83a`,V(0,.092,0,[.06,.005,.005]))})}function kd(e,t){let n=Ls(e.shore,t),r=Ds(e.shore,n.x,n.y);return[H(n.x-r.x*.24,q+.008,n.y-r.z*.24),H(n.x,q+.008,n.y)]}function Ad(e,t,n,r,i,a,o=[`#5f9f3c`,`#74b548`,`#549238`]){e.add(F(.7,1,4),`#7a5840`,V(t,n+i*.22,r,[i*.05,i*.44,i*.05])),e.add(X(),o[a%3],V(t,n+i*.66,r,[i*.32,i*.34,i*.32],[0,a,0])),e.add(X(),o[(a+1)%3],V(t+Math.cos(a)*i*.2,n+i*.52,r+Math.sin(a)*i*.2,i*.21))}function jd(e){vs(e,{radius:.97,top:`#7f9a58`,side:`#5f5a58`,sideDark:`#3f3c3e`});let t=(e,t,n=0)=>H(e,q+n,t),n=-.44,r=-.5,i=Dl(e,{ridges:[[[-.84,-.22,.08],[-.66,-.42,.24],[n,r,.6],[-.2,-.6,.3]],[[-.2,-.6,.3],[.02,-.64,.42],[.22,-.64,.6],[.42,-.62,.56],[.62,-.5,.48],[.78,-.32,.24],[.86,-.16,.06]],[[.22,-.64,.58],[.16,-.42,.2]]],ice:[[.33,-.68,.6,.1],[.38,-.5,.4,.12],[.42,-.32,.2,.15],[.42,-.16,.08,.19]],bounds:[-.97,.97,-.95,.06],slope:1.55,foot:.09,rim:3,snow:.27,grass:.16,rock:[`#4d494e`,`#5a555a`,`#434046`],grassPaint:[`#6f8c48`,`#7f9a50`,`#5f7f44`],drifts:[`#8a9a4a`,`#5a5a4c`]}),a=(e,t)=>Math.max(0,i(e,t)),o=q+a(n,r);e.textured(W.rock,()=>{for(let t=0;t<16;t++){let i=t/16*Math.PI*2;e.add(We(0),t%2?`#454146`:`#524d52`,V(n+Math.cos(i)*.062,o-.012,r+Math.sin(i)*.056,[.028,.04,.026],[t,t,0]))}}),e.add(F(1,1,14),`#ff7a1c`,V(n,o-.004,r,[.054,.016,.048]),`glass`);let s=(n,r)=>{let i=[];for(let e=0;e<n.length-1;e++)for(let r=0;r<7;r++){let o=r/7,s=n[e][0]+(n[e+1][0]-n[e][0])*o,c=n[e][1]+(n[e+1][1]-n[e][1])*o;i.push(t(s,c,a(s,c)+.004))}e.add(N(i,r*1.7,6),`#3a3034`),e.add(N(i.map(e=>e.clone().add(H(0,r*.95,r*.5))),r,6),`#ff6a1a`,void 0,`glass`)};s([[n,-.45],[-.42,-.4],[-.48,-.3],[-.44,-.2],[-.5,-.1]],.011),s([[-.48,-.3],[-.56,-.22],[-.6,-.14]],.007),is(e,H(n,o+.02,r),{count:8,height:.42,size:.035,period:6,spread:.12});let c=-.12;e.textured(W.rock,()=>{for(let t=0;t<46;t++){let n=t/45,r=-.32+n*.4,i=Math.abs(r-c)<.062,a=(i?.145:.165)*Math.min(1,Math.min(n,1-n)*5+.25)+Y(t,2)*.016;e.add(F(1,1,6),[`#4b474c`,`#5c575c`,`#403d42`][t%3],V(r,q+a/2,-.23+(i?0:.03)+Y(t,3)*.02-(n-.5)**2*.2,[.013,a,.013]))}e.add(j(Tl(e,c,-.30000000000000004,.17,.085,2,28),q,q+.152,.02),`#6f8c48`)});for(let t=0;t<20;t++)(t<5||t>13)&&e.add(X(),t%2?`#7f9a50`:`#6f8c48`,V(-.29000000000000004+t*.018,q+.155*Math.min(1,Math.min(t,19-t)*.25+.3),-.24000000000000002,[.022,.012,.03]));As(e,[t(-.09999999999999999,-.37,.166),t(c,-.29000000000000004,.166),t(c,-.22,.165),t(c,-.18200000000000002,.152),t(c,-.17600000000000002,.08),t(c,-.17400000000000002,.01)],.105,`#d5f0f8`,2.2,null,!1);let l=[t(c,-.17,.0085),t(-.14,0,.0085),t(-.05,.2,.0085),t(-.12,.45,.0085),t(-.04,.68,.0085),t(-.06,.95,.0085)];As(e,l,.085,`#4aa9d0`,1.3,`#4a4a48`,`tail`),Mu(e,Tl(e,c,-.15500000000000003,.1,.05,2),`#4aa9d0`,`#4a4a48`,1.18),is(e,t(c,-.18000000000000002,.01),{count:7,height:.08,size:.022,spread:.09,steam:!0});let u=Tl(e,.44,.09,.26,.14,4,44);Mu(e,u,`#58b7d6`,`#55534f`,1.1);for(let t=0;t<26;t++){let n=t/25-.5,r=.05+Y(t,1)*.035-n*n*.09;e.add(F(.8,1,5),[`#bfe6f5`,`#e8f6fc`,`#93d0ea`][t%3],V(.42+n*.36,q+r/2,-.055+n*n*.12+Y(t,6)*.018,[.017,r,.02],[.05,t,Y(t,5)*.2-.1]))}let d=e=>G.model(t=>{t.add(We(0),`#e6f5fb`,V(0,e*.3,0,[e,e*.75,e*.8],[.2,.4,.1])),t.add(We(0),`#9fd6ec`,V(e*.6,e*.16,e*.3,[e*.6,e*.42,e*.5],[.3,1,0]))});for(let[t,n,r]of[[.3,.08,.026],[.4,.14,.034],[.52,.06,.03],[.6,.12,.022],[.48,.19,.02],[.35,.02,.018]])ps(e,d(r),t,q+.008,n,{amp:.003,roll:.03,spin:.05,ry:t*9});Q(e,q,[[.24,.22,-1.2,`#f05a3c`],[.29,.245,-1.4,`#ffd23f`]],1.2);let f=[t(-.95,.1,.006),t(-.65,.12,.006),t(-.38,.2,.006),t(-.17,.3,.006)],p=[t(0,.33,.006),t(.24,.35,.006),t(.55,.32,.006),t(.95,.18,.006)];Kl(e,f,.07,{paint:`#53565c`,reach:.12}),Kl(e,p,.07,{paint:`#53565c`,reach:.12}),e.footprint(`structure`,()=>e.group(V(-.085,q,.32,1,[0,-.17,0]),()=>{e.add(Z(.21,.012,.074,.002),`#8f9296`,V(0,.017,0));for(let t of[-1,1]){e.add(I(),`#e9c23c`,V(0,.036,t*.035,[.21,.004,.003]));for(let n=0;n<7;n++)e.add(I(),`#e9c23c`,V(-.09+n*.03,.028,t*.035,[.003,.018,.003]))}})),us(e,G.model(e=>e.group(V(0,0,0,1.15),()=>{Wl(e,`#f6f3ea`,{kind:`van`}),e.add(Z(.05,.012,.032,.003),`#5aa8c8`,V(-.012,.055,0))})),[t(-.8,.11,.009),t(-.65,.12,.009),t(-.38,.2,.009),t(-.2,.285,.012),t(-.16,.305,.024),t(-.01,.333,.024),t(.03,.34,.012),t(.24,.35,.009),t(.55,.32,.009),t(.78,.24,.009)],{speed:.08}),Nd(e,-.56,.36),[[-.8,.27,.35,`#d8483c`,`#e9e6de`],[-.78,.4,.3,`#f2c34a`,`#3f5a70`],[-.71,.53,.25,`#3f86b8`,`#d8483c`],[-.58,.63,.12,`#f4f1e8`,`#3f7f5a`],[-.44,.69,.05,`#4fa38a`,`#4a4f58`],[-.36,.42,-.2,`#e8884a`,`#3f4a58`],[-.31,.56,-.15,`#8f6fb0`,`#e9e6de`],[-.28,.72,-.1,`#d8483c`,`#4a4f58`]].forEach(([t,n,r,i,a],o)=>{kl(e,t,q,n,{w:.09,d:.085,h:.075,floors:2,bays:2,ry:r,kind:o%3?`front`:`gable`,pitch:.72,wall:i,roof:a,trim:`#ffffff`,door:`#3a4450`,chimney:o%2==0})});for(let[t,n]of[[-.66,.44],[-.45,.5],[-.4,.62],[-.68,.3]])Ml(e,t,q,n,.085);Q(e,q+.004,[[-.55,.52,1.5,`#f05a3c`],[-.52,.53,-1.6,`#ffd23f`],[-.6,.54,.4,`#2b78c4`],[-.38,.52,2.4,`#ffffff`],[-.48,.61,.6,`#e2345f`]],1.2);let m=.22,h=.62;e.add(j(Tl(e,m,h,.115,.085,3),q-.01,q+.004,.002),`#b98a62`),e.add(j(Tl(e,m,h,.08,.058,5),q-.01,q+.0055,.002),`#d9b28c`),e.group(V(m,q+.002,h,.5),()=>as(e,0,0,0,.9)),Q(e,q,Array.from({length:7},(e,t)=>{let n=.2+t*.42;return[m+Math.cos(n)*.15,h+Math.sin(n)*.125,Math.PI-n,[`#e2345f`,`#ffd23f`,`#2b78c4`,`#f05a3c`,`#3cc9b7`][t%5]]}),1.2);for(let[n,r,i]of[[.06,.54,.028],[.08,.74,.022]])e.add(j(Tl(e,n,r,i*1.3,i,1,20),q-.01,q+.004,.001),`#c9a27a`),e.add(j(Tl(e,n,r,i,i*.75,1,20),q-.01,q+.0055,.001),`#59c4d8`,void 0,`water`),is(e,t(n,r,.01),{count:3,height:.09,size:.011,steam:!0});for(let[t,n,r,i,a]of[[.5,.46,.3,`#8a5232`,`#e8d0a0`],[.58,.51,2.7,`#e8dcc8`,`#c9b08a`],[.45,.55,-.5,`#3f3230`,`#2a2224`]])e.group(V(t,q,n,1.2,[0,r,0]),()=>Pd(e,i,a));Iu(e,[t(.4,.42),t(.6,.405),t(.74,.36)]);for(let[t,n,r]of[[-.75,0,.4],[-.68,.04,2.6],[-.8,.05,1.4],[.75,0,2],[.8,.06,.4],[-.32,.08,.6],[-.27,.13,3]])e.group(V(t,q+a(t,n),n,.55,[0,r,0]),()=>Fd(e));e.footprint(`structure`,()=>e.group(V(.73,q,.45,1,[0,-.5,0]),()=>{for(let t of[-.05,0,.05])e.add(I(),`#f4f1e8`,V(t,.022,0,[.044,.044,.07])),e.add(qe(),`#f4f1e8`,V(t,.044,0,[.044,.032,.07])),e.add(qe(),`#6f9a44`,V(t,.049,-.004,[.058,.038,.072])),e.add(I(),t?K.windowBlue:`#c4322a`,V(t,t?.026:.018,.0355,[.016,t?.016:.034,.002]),t?`glass`:`solid`);e.textured(W.rock,()=>{for(let t of[-1,1])e.add(Z(.018,.05,.08,.004),`#6a6660`,V(t*.082,.025,-.004))})}));let g=Tl(e,.52,.72,.17,.085,1);e.textured(W.ground,()=>e.add(j(g,q-.02,q+.004,.002),`#3e3c40`)),e.textured(W.rock,()=>{for(let t=0;t<34;t++){let n=Y(t,1)*6.28,r=Math.sqrt(Y(t,2))*.055,i=.03+(1-r/.055)*.1;e.add(F(1,1,6),[`#4a464b`,`#59545a`,`#3d3a3f`][t%3],V(.62+Math.cos(n)*r,q+i/2,.66+Math.sin(n)*r*.8,[.0105,i,.0105]))}for(let[t,n,r,i]of[[.86,.86,.05,.42],[.98,.78,.035,.28],[.76,.96,.03,.2]])for(let a=0;a<9;a++){let o=a*.9,s=a?r*.55:0,c=i*(a?.45+Y(a,t*9)*.4:1);e.add(F(.5,1,6),[`#454147`,`#56515a`,`#38353a`][a%3],V(t+Math.cos(o)*s,c/2-.05,n+Math.sin(o)*s,[r*.55,c,r*.5],[0,a,0]))}}),Q(e,q+.004,[[.47,.72,.5,`#ffd23f`],[.5,.735,.7,`#e2345f`]],1.2);let _=[$(f,.055),$(p,.055),$(l,.075)],v=ju(u,1.15);iu(e,420,[-.92,.92,-.2,.88],(t,n,r)=>{let i=q+a(t,n),o=r%3;if(o===0)e.textured(W.rock,()=>e.add(rt(),r%2?`#4f4b50`:`#645f62`,V(t,i+.004,n,[.018,.014,.016],[0,r,0])));else if(o===1)for(let r=0;r<3;r++)e.add(X(),[`#93ad55`,`#6f8f45`,`#a4b65c`][r],V(t+(r-1)*.013,i+.001,n+r%2*.01,[.016,.0095,.014]));else for(let a=0;a<6;a++)e.add(R(4),[`#7a5fc4`,`#9a82dc`,`#5f8f45`][a%3],V(t+(Y(r,a)-.5)*.035,i,n+(Y(a,r)-.5)*.028,[.0032,.021,.0032]))},{seed:3,gap:.06,clear:.02,coast:.06,clump:.42,keep:(e,t)=>_.every(n=>n(e,t))&&!Md(v,e,t)&&Math.hypot(e-m,t-h)>.17&&!(e>.38&&e<.66&&t>.42&&t<.8)}),Cl(e,q+.55,.8)}var Md=(e,t,n)=>t>Math.min(...e.map(e=>e.x))&&t<Math.max(...e.map(e=>e.x))&&n>Math.min(...e.map(e=>e.y))-.08&&n<Math.max(...e.map(e=>e.y));function Nd(e,t,n){let r=`#e9e6dd`,i=`#d2cec4`;e.footprint(`structure`,()=>e.group(V(t,q,n,1.05,[0,.12,0]),()=>{e.add(j(Array.from({length:24},(e,t)=>new z(Math.cos(t/24*6.283)*.12,.03+Math.sin(t/24*6.283)*.13)),-.01,.005,.002),`#b9b6ae`),e.add(Z(.075,.09,.15,.003),r,V(0,.045,-.075)),e.add(qe(),`#8f959b`,V(0,.09,-.075,[.085,.05,.152]));for(let t of[-1,1])for(let n=0;n<5;n++)e.add(I(),K.windowBlue,V(t*.038,.05,-.13+n*.027,[.003,.055,.008]),`glass`),e.add(I(),i,V(t*.04,.045,-.117+n*.027,[.008,.09,.005]));for(let t of[-1,1])for(let n=0;n<9;n++){let a=.25*(1-n/9.6)**1.9+.02;e.add(I(),n%2?r:i,V(t*(.027+n*.0088),a/2,.012-n*.0012,[.0085,a,.026-n*.001]))}e.add(Z(.048,.31,.044,.002),r,V(0,.155,.01));for(let t of[-1,0,1])e.add(I(),i,V(t*.0165,.16,.034,[.006,.3-Math.abs(t)*.03,.006]));for(let t of[-1,1])for(let n=0;n<3;n++)e.add(I(),K.windowBlue,V(t*.0085,.13+n*.055,.0325,[.006,.036,.003]),`glass`);e.add(I(),K.windowBlue,V(0,.275,.034,[.03,.02,.003]),`glass`),e.add(R(4),r,V(0,.308,.01,[.034,.085,.031],[0,Math.PI/4,0])),e.add(I(),`#6b7076`,V(0,.4,.01,[.002,.026,.002])),e.add(I(),`#6b7076`,V(0,.404,.01,[.012,.002,.002])),e.add(I(),`#5a4638`,V(0,.02,.034,[.018,.04,.005])),e.add(Z(.018,.022,.018,.002),`#a59f94`,V(0,.012,.12)),e.group(V(0,.022,.12,.85,[0,-1.57,0]),()=>jl(e,{jacket:`#5f7f72`,legs:`#4f6f62`,skin:`#6a8a7c`}))}))}function Pd(e,t,n){for(let n of[-.015,.014])for(let r of[-.005,.005])e.add(F(1,1,5),t,V(n,.012,r,[.0028,.024,.0028]));e.add(X(),t,V(0,.031,0,[.0245,.0125,.011])),e.add(F(.75,1,6),t,V(.023,.042,0,[.0065,.024,.006],[0,0,-.65])),e.add(X(),t,V(.035,.049,0,[.0115,.0062,.0056],[0,0,-.45])),e.add(X(),n,V(.019,.047,0,[.0065,.0125,.0045],[0,0,-.65])),e.add(X(),n,V(.029,.055,0,[.0055,.004,.0045])),e.add(X(),n,V(-.025,.027,0,[.0042,.014,.0042],[0,0,-.2]))}function Fd(e){for(let t of[-.016,.016])for(let n of[-.008,.008])e.add(F(1,1,4),`#3a3432`,V(t,.012,n,[.004,.024,.004]));e.add(X(),`#fbf7ee`,V(0,.034,0,[.036,.024,.024])),e.add(X(),`#fffdf6`,V(-.008,.044,0,[.024,.018,.019])),e.add(X(),`#3a3432`,V(.036,.042,0,[.013,.01,.009]))}function Id(e){vs(e,{radius:.97,top:`#ecd3a0`,side:K.ochre,sideDark:K.sandDark});let t=(e,t,n=0)=>H(e,q+n,t),n=[`#d8a878`,`#e2b686`,`#cc9a6c`,`#ecc496`],r=(t,r,i,a,o,s,c,l=0)=>e.textured(W.rock,()=>e.add(rt(),n[Math.floor(Y(c,3)*4)],V(t,q+r,i,[a,o,s],[l,Y(c,1)*6,(Y(c,2)-.5)*.35]))),i=(t,n,i,a,o,s)=>e.footprint(`structure`,()=>{for(let e=0;e<46;e++){let c=Y(e,s)*Math.PI*2,l=Math.sqrt(Y(e,s+5)),u=o*(1-l)**.75*Y(e,s+9),d=.045+Y(e,s+2)*.055+(1-l)*.025;r(t+Math.cos(c)*l*i,u+d*.35,n+Math.sin(c)*l*a,d*1.15,d,d,e+s)}for(let e=0;e<14;e++){let c=e/13;r(t+(Y(e,s+7)-.5)*i*.7*(1-c),c*o*.68,n-.03+(Y(e,s+8)-.5)*a*.5,.125-c*.04,.105-c*.03,.105-c*.03,e+s*3)}});i(-.36,-.56,.3,.2,.5,1),i(.18,-.68,.24,.15,.36,20),i(.6,-.44,.17,.15,.3,40),r(-.42,.45,-.56,.085,.055,.07,77),e.footprint(`structure`,()=>e.textured(W.rock,()=>{let r=[[-.1,-.02],[-.095,.07],[-.055,.135],[.01,.155],[.07,.12],[.1,.05],[.11,-.02]].map(([e,n])=>t(.2+e*1.25,-.37-e*.2,n*1.25));e.add(N(r,.034,9),`#dcae7e`);for(let t=0;t<9;t++){let i=r[Math.floor(t*.75)];e.add(rt(),n[t%4],V(i.x,i.y,i.z,[.044,.038,.042],[t,t*2,0]))}}));let a=t(-.31,-.355,.17);e.group(V(a.x,a.y,a.z+.02,1.25,[0,1.57,.25]),()=>jl(e,{jacket:`#e2345f`,hat:`#ffd23f`})),e.add(F(1,1,4),`#3cc9b7`,U(t(-.32,-.42,.42),a.clone().add(H(0,.03,.025)),.0016)),e.add(F(1,1,4),`#3cc9b7`,U(a.clone().add(H(0,.03,.025)),t(-.27,-.26,.03),.0016)),Q(e,q,[[-.27,-.255,1.7,`#2b78c4`],[-.22,-.25,2.2,`#f0b02c`]],1.25),e.footprint(`structure`,()=>e.group(V(-.12,q,-.03),()=>{let t=.5,n=.17,r=.092;e.add(Z(.59,.016,.33,.003),`#d9d3c8`,V(.01,.006,.05)),e.add(Z(t,r,.012,.002),`#f7f3ea`,V(0,.06,-.17/2)),e.add(Z(.014,r,n,.002),`#b98a5a`,V(-.5/2,.06,0)),e.add(Z(.012,r,n,.002),`#f7f3ea`,V(t*.18,.06,0)),e.add(Z(t*.98,.088,n*.9,.001),`#4f8fb4`,V(0,.06,-.004),`glass`);for(let i=0;i<=11;i++)e.add(I(),`#3a3f48`,V(-.5/2+i*t/11,.06,n*.45,[.004,r,.006]));e.add(I(),`#3a3f48`,V(0,.08023999999999999,n*.45,[t,.003,.006])),e.add(Z(.1,r*1.35,n*.8,.002),`#a8573a`,V(.28500000000000003,.0761,-.015));for(let i=0;i<6;i++)e.add(I(),`#8a452e`,V(t/2-.008+i*.017,.0761,n*.4-.0145,[.002,r*1.33,.003]));e.add(I(),`#4f8fb4`,V(.28500000000000003,.083,n*.4-.0135,[.045,.034,.004]),`glass`),e.add(Z(.55,.013,.245,.002),`#8a5c3a`,V(-.012,.112,.02)),e.add(Z(.544,.006,.23900000000000002,.002),`#f2ede2`,V(-.012,.121,.02));for(let t=0;t<6;t++)e.add(I(),`#26385a`,V(-.2+t*.044,.133,-.03,[.039,.003,.06],[.32,0,0]));e.add(Z(.05,.012,.04,.002),`#4f8fb4`,V(.14,.128,0),`glass`);for(let n of[-.24,-.06,t*.28])e.add(I(),`#3a3f48`,V(n,.06,.128,[.005,r,.005]));for(let n=0;n<9;n++)e.add(I(),n%2?`#b07c4c`:`#a06e42`,V(0,.0148,.09100000000000001+n*.0078,[t,.002,.007]));e.add(Z(.06,.004,.024,.001),`#8a5c3a`,V(-.13,.035,.117));for(let t of[-1,1])e.add(I(),`#3a3f48`,V(-.13+t*.024,.025,.117,[.003,.02,.018])),e.add(I(),`#c49c6e`,V(-.13,.024,.117+t*.022,[.056,.004,.009]))})),Q(e,q+.016,[[-.13999999999999999,.095,-1.2,`#ffffff`],[-.06999999999999999,.09,2.6,`#e2542c`]],1.2),e.footprint(`structure`,()=>{e.add(Z(.27,.014,.15,.003),`#f0ebdf`,V(0,q+.006,.235)),e.add(I(),`#38b9d0`,V(0,q+.0135,.235,[.22,.002,.1]),`water`)}),e.group(V(.03,q-.018,.225,1.1,[0,.5,0]),()=>jl(e,{jacket:`#c98f66`})),e.add(F(1,1,18),`#aab4ba`,V(.21,q+.016,.21,[.038,.034,.038])),e.add(F(1,1,18),`#38b9d0`,V(.21,q+.034,.21,[.034,.002,.034]),`water`),is(e,t(.21,.21,.035),{count:4,height:.07,size:.009,steam:!0});for(let[t,n]of[[-.19,.2],[-.25,.3]])e.group(V(t,q,.25,.68,[0,n,0]),()=>Ec(e,0,0,0,0,`#f7f3ea`));e.group(V(-.25,q+.024,.255,1,[0,.3,0]),()=>e.add(X(),`#e2345f`,V(0,.004,.005,[.0085,.006,.022])));let o=-.52,s=.27;e.textured(W.ground,()=>e.add(j(Tl(e,o,s,.135,.115,2),q-.01,q+.003,.001),`#dcbc84`));for(let t=0;t<10;t++)e.add(rt(),n[t%4],V(o+Math.cos(t*.628)*.032,q+.007,s+Math.sin(t*.628)*.032,.0115));e.group(V(o,q+.005,s,.6),()=>ls(e,0,0,0)),[.3,1.5,2.7,3.9,5.1].forEach((t,n)=>{let r=o+Math.cos(t)*.09,i=s+Math.sin(t)*.08;e.group(V(r,q+.003,i,.6,[0,Math.PI*1.5-t,0]),()=>Bu(e,[`#e2654a`,`#3cc0b0`,`#f0b44c`][n%3])),n%2==0&&Q(e,q+.01,[[r,i,Math.PI-t,[`#2b78c4`,`#ffd23f`,`#8a4fc0`][n/2]]],1.15)});let c=[t(-.68,.2,.12),t(-.62,.39,.12),t(-.41,.38,.12),t(-.4,.17,.12)];c.forEach((t,n)=>{e.add(F(1,1,5),`#7a5638`,V(t.x,t.y-.06,t.z,[.003,.12,.003])),Fl(e,t,c[(n+1)%4],{n:10,sag:.025,colors:[`#ffe39a`],size:.0065})}),e.group(V(-.35,q,.33,1.1,[0,.7,0]),()=>{for(let t=0;t<3;t++)e.add(F(1,1,4),`#4a4f58`,U(new P(0,.036,0),new P(Math.cos(t*2.1)*.016,0,Math.sin(t*2.1)*.016),.0014));e.add(F(1,1,10),`#f7f3ea`,V(.004,.046,0,[.006,.044,.006],[0,0,-.7]))}),Q(e,q,[[-.375,.345,.7,`#3f4f8a`]],1.2);let l=[t(-.95,.5,.006),t(-.55,.53,.006),t(-.1,.47,.006),t(.35,.5,.006),t(.95,.36,.006)];Kl(e,l,.085,{paint:`#74706e`,dash:`#ffd76a`,reach:.12});let u=[t(.32,.48,.005),t(.33,.32,.005),t(.27,.12,.005)];J(e,u,.06,`#d8b680`,{fit:!1}),Jl(e,G.model(e=>e.group(V(0,0,0,1.2),()=>{e.add(Z(.1,.015,.038,.005),`#3cc0b0`,V(0,.017,0)),e.add(I(),`#fffaf0`,V(0,.013,0,[.101,.003,.0385])),e.add(I(),`#7a3a2c`,V(-.008,.0252,0,[.036,.002,.029])),e.add(I(),`#cfe8f4`,V(.014,.031,0,[.002,.012,.031],[0,0,.35]),`glass`);for(let t of[-1,1])e.add(I(),`#3cc0b0`,V(-.044,.0275,t*.016,[.022,.008,.002])),e.add(X(),`#fff6d2`,V(.05,.019,t*.013,.0035),`glass`),e.add(X(),`#d8342c`,V(-.051,.021,t*.014,.003),`glass`),e.group(V(-.008,.004,t*.008,.85),()=>jl(e,{jacket:t>0?`#e2345f`:`#fffaf0`,hat:t>0?`#d8b25a`:`#4a2f20`}));for(let t of[-.031,.032])e.add(F(1,1,10),`#26262b`,V(t,.009,0,[.009,.04,.009],[Math.PI/2,0,0]))})),l.map((e,t)=>e.clone().add(H(t===0?.14:t===4?-.14:0,.004,t===4?.06:.017))),{speed:.09}),e.group(V(.34,q+.006,.24,1.1,[0,1.6,0]),()=>Wl(e,`#e8dcc0`,{kind:`pickup`})),e.footprint(`structure`,()=>e.group(V(.62,q,.13,1.1,[0,-.35,0]),()=>{e.add(zt(),`#cfd6da`,V(0,.05,0,[.088,.036,.036])),e.add(Z(.12,.05,.066,.016),`#dce2e6`,V(0,.046,0));for(let t of[-.035,.036])e.add(I(),K.windowBlue,V(t,.055,.0335,[.024,.016,.003]),`glass`);e.add(I(),`#a9b3b9`,V(.002,.044,.0335,[.02,.042,.003])),e.add(I(),`#e2654a`,V(0,.031,.0332,[.12,.003,.003]));for(let t of[-1,1])e.add(F(1,1,10),`#26262b`,V(t*.012,.0115,.028,[.0115,.01,.0115],[Math.PI/2,0,0]));for(let t=0;t<8;t++)e.add(I(),t%2?`#fffaf0`:`#e2654a`,V(-.044+t*.0126,.07,.064,[.0126,.002,.062],[.22,0,0]));for(let t of[-1,1])e.add(F(1,1,4),`#8d949a`,V(t*.046,.031,.091,[.0014,.062,.0014]))})),Q(e,q,[[.62,.235,.3,`#3cc9b7`],[.67,.25,2.9,`#f0b02c`]],1.2);let d=.75,f=-.12,p=.27;e.footprint(`structure`,()=>{for(let n of[-1,1])for(let r of[-1,1])e.add(F(1,1,4),`#8a6a50`,U(t(d+n*.032,f+r*.032),t(d+n*.006,f+r*.006,p),.0028));for(let t of[.25,.5,.75])for(let[n,r,i]of[[0,1,0],[0,-1,0],[1,0,1.57],[-1,0,1.57]]){let a=.032-.026*t;e.add(I(),`#8a6a50`,V(d+n*a,q+p*t,f+r*a,[a*2,.0025,.0025],[0,i,0]))}e.add(F(1,1,14),`#9a8f84`,V(.67,q+.022,-.09999999999999999,[.034,.044,.034])),e.add(F(1,1,14),`#38a9c0`,V(.67,q+.0445,-.09999999999999999,[.031,.002,.031]),`water`),e.add(I(),`#e2654a`,V(d,q+p+.006,-.16499999999999998,[.002,.026,.034])),e.add(I(),`#8d949a`,V(d,q+p+.006,-.134,[.003,.003,.05]))});let m=G.model(e=>{for(let t=0;t<14;t++)e.group(V(0,0,0,1,[0,0,t/14*Math.PI*2]),()=>e.add(I(),t%2?`#dfe4e6`:`#c4ccd0`,V(0,.031,0,[.0095,.036,.0015],[0,.5,0])));e.add(F(1,1,8),`#6b7278`,V(0,0,0,[.007,.012,.007],[Math.PI/2,0,0]))});e.part(()=>{let e=m.clone();return{object:e,update:t=>void(e.rotation.z=t*.9)}},V(d,q+p+.006,-.104));for(let[t,n,r,i]of[[-.76,-.12,.34,1],[.44,-.2,.36,2],[-.66,.68,.3,3],[.55,.62,.33,4],[-.45,-.17,.26,5],[.76,.5,.24,6],[.12,.66,.27,7],[-.82,.32,.25,8],[.45,.02,.22,9],[-.3,.72,.2,10],[.83,.15,.22,11]])Ld(e,t,n,r,i);for(let[t,n,r]of[[-.66,0,.17],[.3,.72,.16],[-.12,.62,.13],[.67,.35,.14]])gc(e,t,q,n,r);let h=[$(l,.07),$(u,.05)];iu(e,420,[-.92,.92,-.5,.88],(r,i,a)=>{let o=a%6;if(o===0)for(let t=0;t<7;t++)e.add(R(4),t%2?`#8fae5a`:`#7a9a4c`,V(r,q,i,[.0035,.038,.0035],[Math.cos(t)*.7,0,Math.sin(t)*.7]));else if(o===1)for(let t=0;t<5;t++)e.add(X(),t%2?`#f0e6a4`:`#d8cf84`,V(r+(Y(t,a)-.5)*.028,q+.012+t*.006,i+(Y(a,t)-.5)*.02,[.0068,.0125,.0068],[0,0,(Y(t,a)-.5)*1.2]));else if(o===2)for(let n=0;n<7;n++){let a=n*.9,o=t(r+Math.cos(a)*.026,i+Math.sin(a)*.022,.085);e.add(F(1,1,3),`#7f8a50`,U(t(r,i),o,.0016)),e.add(X(),`#e2442c`,V(o.x,o.y,o.z,[.003,.008,.003]))}else if(o===3){let t=.012+Y(a,4)*.022;e.textured(W.rock,()=>{e.add(rt(),n[a%4],V(r,q+t*.4,i,t,[0,a,0])),e.add(rt(),n[(a+1)%4],V(r+t*1.2,q+t*.2,i+t*.4,t*.6,[0,a,0]))})}else for(let t=0;t<4;t++)e.add(X(),[`#a9b06a`,`#8f9a58`,`#bdbb78`,`#e8c84c`][o===5?t:t%3],V(r+(Y(t,a)-.5)*.034,q+.007,i+(Y(a,t)-.5)*.028,t===3?.006:[.013,.011,.013]))},{seed:6,gap:.062,clear:.03,coast:.055,clump:.32,keep:(e,t)=>h.every(n=>n(e,t))&&Math.hypot(e-o,t-s)>.17&&!(e>-.36&&e<.27&&t>.05&&t<.34)&&!(e>.5&&e<.76&&t>.02&&t<.29)}),us(e,G.model(e=>e.group(V(0,0,0,1.2),()=>{for(let t of[-.011,.011])for(let n of[-.003,.003])e.add(F(1,1,4),`#b08a5c`,V(t,.007,n,[.0015,.014,.0015]));e.add(X(),`#c49a68`,V(0,.018,0,[.0165,.0068,.0058])),e.add(X(),`#c49a68`,V(.0185,.0255,0,[.007,.0048,.0044])),e.add(R(4),`#8a6844`,V(.024,.0245,0,[.0024,.008,.0024],[0,0,-1.6]));for(let t of[-1,1])e.add(R(3),`#8a6844`,V(.0165,.0285,t*.0025,[.0017,.007,.0017]));e.add(X(),`#a87f52`,V(-.02,.0165,0,[.0095,.003,.003],[0,0,.5]))})),[t(-.4,.63),t(-.18,.72),t(.02,.76),t(.22,.6),t(.42,.7),t(.6,.54)],{speed:.06,pingPong:!0,dwell:3})}function Ld(e,t,n,r,i){e.footprint(`prop`,()=>{let a=(t,n,r)=>{e.add(X(),`#7f9a44`,V(t.x,t.y,t.z,n*.55));for(let i=0;i<14;i++){let a=1-i/13*1.55,o=Math.sqrt(Math.max(0,1-a*a)),s=i*2.4+r,c=H(Math.cos(s)*o,a,Math.sin(s)*o);e.add(F(0,1,3),[`#8fb24c`,`#a4c25a`,`#6f9040`][i%3],U(t,t.clone().addScaledVector(c,n),n*.16))}},o=(t,n,s,c,l,u)=>{let d=t.clone().addScaledVector(n,s);if(e.add(F(.8,1,6),l?`#a07a54`:`#8f6a48`,U(t,d,c)),l===2)return a(d,r*.125,u);let f=l?2:3;for(let e=0;e<f;e++){let t=e/f*Math.PI*2+Y(u+e,i)*2+i,a=H(n.x*.3+Math.cos(t)*.8,.75+Y(e,u+i)*.35,n.z*.3+Math.sin(t)*.8).normalize();o(d,a,r*(l?.17:.24),c*.75,l+1,u*3+e+1)}};o(Rd(t,n),H((Y(i,1)-.5)*.2,1,0).normalize(),r*.42,r*.05,0,i)})}var Rd=(e,t)=>H(e,q-.004,t),zd=`#f7931a`,Bd=null;function Vd(){if(Bd)return Bd;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.fillStyle=zd,t.beginPath(),t.arc(64,64,64,0,Math.PI*2),t.fill(),t.translate(64,64),t.rotate(.24),t.fillStyle=`#fff`,t.font=`bold 84px Arial, Helvetica, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`B`,2,4);for(let e of[-8,8])t.fillRect(e-4,-44,8,14),t.fillRect(e-4,32,8,14);return Bd=new y(e),Bd.colorSpace=Et,Bd}function Hd(e,t,n,r,i,a=0,o=8){let s=a*2.4,c=i*(.18+Y(a,4)*.22),l=e=>H(t+Math.cos(s)*c*e*e,n+i*e,r+Math.sin(s)*c*e*e);for(let t=0;t<4;t++)e.add(F(.88,1,5),t%2?`#a98258`:`#97724a`,U(l(t/4),l((t+1)/4),.0075-t*9e-4));let u=l(1),d=.05+i*.12;for(let t=0;t<o;t++){let n=t/o*Math.PI*2+a,r=.35+t%2*.25,i=[`#5fb544`,`#4a9c3a`,`#73c24e`][(t+a)%3],s=H(Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r));e.add(F(1,.35,4),i,V(u.x+s.x*d*.35,u.y+s.y*d*.35,u.z+s.z*d*.35,[.012,d*.72,.003],[Math.PI/2-r,n,0])),e.add(R(3),i,V(u.x+s.x*d*.68,u.y+s.y*d*.68,u.z+s.z*d*.68,[.0145,d*.85,.003],[Math.PI/2+.55,n,0]))}for(let t=0;t<3;t++)e.add(X(),`#7a5230`,V(u.x+Math.cos(t*2.1)*.008,u.y-.005,u.z+Math.sin(t*2.1)*.008,.0065))}function Ud(e,t,n,r,i=.07,a={}){e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,a.ry??0,0]),()=>{let t=.066;for(let n of[-1,1])for(let r of[-1,1])e.add(F(1,1,5),`#8a5f3c`,V(n*i*.62,t/2,r*i*.62,[.0042,t,.0042]));if(a.walls){e.add(Z(i*1.2,t*.94,i*1.2,.003),a.walls,V(0,t*.47,0));for(let n of[-1,1])e.add(I(),`#ffe9a8`,V(n*i*.36,t*.5,i*.6,[i*.26,t*.4,.006]),`glass`);e.add(I(),`#6b4428`,V(0,t*.33,i*.6,[i*.26,t*.66,.005])),e.add(I(),K.windowBlue,V(i*.6,t*.52,0,[.004,t*.34,i*.4]),`glass`)}if(a.bar){e.add(Z(i*1.3,.03,i*.26,.002),`#b07440`,V(0,.017,i*.5)),e.add(I(),`#e8c898`,V(0,.033,i*.5,[i*1.42,.004,i*.36]));for(let t=0;t<4;t++)e.add(F(1,1,6),`#8a5530`,V((t-1.5)*i*.34,.011,i*.88,[.0055,.022,.0055]));for(let t=0;t<6;t++)e.add(F(1,1,5),[`#ffd23f`,`#7cc04a`,`#f47a2c`][t%3],V((t-2.5)*i*.18,.04,i*.5,[.003,.011,.003]));e.add(I(),`#ffe0a0`,V(0,.062,0,[i,.003,i]),`glass`)}for(let t=0;t<3;t++)e.add(R(12),[`#c99b52`,`#d8ae66`,`#e2bd78`][t],V(0,.060000000000000005+t*i*.2,0,[i*(1.2-t*.33),i*.42,i*(1.2-t*.33)],[0,t*.3,0]))}))}function Wd(e){let t=.19,n=.36;vs(e,{radius:.97,top:`#fbecc8`,side:`#e6c787`,sideDark:K.sandDark,topY:t});let r=e.shore,i=_s(Pt(e.rand,.8,.07,56,[1.08,.74]),1,0,-.28);ys(e,i,.17,n,`#79c04c`,`#b88a52`),e.shore=i;let a=(e,t,r=.006)=>H(e,n+r,t);e.topY=n;let o=Dl(e,{ridges:[[[-.7,-.5,.12],[-.42,-.62,.34],[-.12,-.6,.25],[.14,-.66,.42],[.42,-.6,.22],[.66,-.48,.1]]],bounds:[-.92,.92,-.95,-.12],slope:1.25,foot:.16,grass:2,rough:[.07,.04],rim:3,grassPaint:[`#3f8f3a`,`#4a9e40`,`#57ab48`]}),s=(e,t)=>n+Math.max(0,o(e,t))-.006;e.topY=t;let c=[a(-.95,-.12),a(-.5,-.06),a(-.1,-.12),a(.4,-.1),a(.95,-.16)];Kl(e,c,.07);let l=[[.3,.05,.07],[.46,.02,.055],[.4,.14,.05]];Hl(e,_s(Pt(e.rand,.2,.05,30,[1.15,.72]),1,.37,.07),n,`#ecd9ae`,.004);for(let[t,r,i]of l)e.footprint(`structure`,()=>{e.add(jt(),`#f7fbfb`,V(t,.364,r,[i,i*.95,i]));for(let n=0;n<9;n++){let a=n/9*Math.PI*2;for(let[o,s,c]of[[.3,0,.19],[.72,.35,.16]]){let l=Math.cos(a+s)*Math.cos(o),u=Math.sin(a+s)*Math.cos(o),d=Math.sin(o);e.add(F(1,1,3),n%3?`#a9dbe8`:`#6fc0d4`,U(H(t+l*i*.99,.364+d*i*.95,r+u*i*.99),H(t+l*i*1.02,.364+d*i*.98,r+u*i*1.02),c*i),`glass`)}}e.add(Z(i*.5,i*.55,.016,.003),`#e8642c`,V(t,n+i*.27,r+i*.97)),e.add(I(),`#3a2c28`,V(t,n+i*.24,r+i*.97+.0085,[i*.32,i*.42,.002]))});e.footprint(`structure`,()=>e.group(V(.62,n,.05,1,[0,-.25,0]),()=>{Hl(e,Vl(0,0,.13,.08),0,`#c08a55`,.008);for(let t of[-1,1])for(let n of[-1,1])e.add(F(1,1,5),`#8a5f3c`,U(H(t*.056,0,n*.034),H(t*.05,.1,0),.003));e.add(I(),`#8a5f3c`,V(0,.1,0,[.112,.005,.005])),[`#e2345f`,`#8a4fc0`,`#3cc9b7`].forEach((t,n)=>{let r=(n-1)*.033;for(let n of[-1,1])e.add(F(1,1,4),t,U(H(r,.1,0),H(r+n*.007,.045,0),.0022));e.add(X(),t,V(r,.044,0,[.0125,.007,.007])),e.add(X(),`#c98f66`,V(r+.013,.047,0,.006))})})),kl(e,-.62,n,.03,{w:.12,d:.09,floors:1,h:.07,wall:`#ffd23f`,roof:`#c8452f`,kind:`gable`,pitch:.4,awning:`#e2345f`,shop:!0,ry:.1}),kl(e,-.44,n,.06,{w:.11,d:.09,floors:2,wall:`#7fd6d0`,roof:`#d9dfe2`,kind:`front`,pitch:.5,shutters:`#ffffff`,ry:.05}),kl(e,-.66,s(-.66,-.25),-.25,{w:.11,d:.09,floors:1,wall:`#ff9d7a`,roof:`#d9dfe2`,pitch:.45,shutters:`#ffffff`}),Ud(e,-.12,n,.08,.1,{bar:!0}),Q(e,.364,[[.31,.17,0,`#8a4fc0`],[.33,.21,-2,`#ffffff`],[.29,.21,-.8,`#f47a2c`],[-.16,.2,1.57,`#e2345f`],[-.11,.2,1.57,`#2b78c4`],[-.58,.12,1.6,`#ffffff`],[-.33,.12,0,`#3cc9b7`]],1.2),Jl(e,G.model(e=>Wl(e,`#ffffff`,{kind:`taxi`})),c.map(e=>e.clone().add(H(0,.003,.016))),{speed:.09}),Jl(e,G.model(e=>Wl(e,`#e2542c`,{kind:`pickup`})),c.map(e=>e.clone().add(H(0,.003,-.016))).reverse(),{speed:.07});let u=H(.16,s(.16,-.6)+.1,-.6),d=H(-.3,.43,0);e.footprint(`structure`,()=>{e.add(F(1,1,6),`#7a5638`,V(u.x,u.y-.06,u.z,[.009,.16,.009])),e.add(Z(.06,.007,.06,.002),`#c08a55`,V(u.x,u.y-.04,u.z)),e.add(R(8),`#c99b52`,V(u.x,u.y+.015,u.z,[.045,.035,.045])),e.add(F(1,1,6),`#7a5638`,V(d.x,d.y-.03,d.z,[.006,.09,.006])),e.add(F(1,1,4),`#4a4038`,U(u,d,.0013))});let f=G.model(e=>{e.add(F(1,1,4),`#4a4038`,V(0,-.012,0,[.001,.024,.001])),e.group(V(0,-.078,0,1.2),()=>jl(e,{jacket:`#f47a2c`,hat:`#ffd23f`}))});e.part(()=>{let e=f.clone();return{object:e,update:t=>{let n=Math.min(1,t%7/4);e.visible=n<1,e.position.lerpVectors(u,d,n*n*.4+n*.6)}}}),iu(e,700,[-.9,.9,-.95,.2],(t,n,r)=>{let i=s(t,n);r%5<2&&i<.56?Hd(e,t,i,n,.13+Y(r,6)*.09,r,6):eu(e,t,i-.004,n,.08+Y(r,7)*.045,r,[`#3f8f3a`,`#5cab42`,`#2f7a34`])},{gap:.062,clear:.02,coast:.05,clump:.12,keep:(e,t)=>$(c,.06)(e,t)&&(t<-.17||Math.abs(e)>.68||e<-.2&&t<.02)&&Math.hypot(e-u.x,t-u.z)>.06}),e.shore=r,e.add(j(_s(r,.985),.17,.191,.002),`#ecd9a8`),e.add(j(_s(r,.92),.17,.1925,.002),`#fdf1d2`);for(let t=0;t<8;t++)e.add(Z(.08,.012,.028,.002),`#c08a55`,V(-.12,.348-t*.021,.255+t*.025));[[-.78,.2,.2],[-.66,.42,.23],[-.46,.52,.2],[-.38,.4,.18],[.12,.42,.22],[.5,.45,.2],[.66,.36,.24],[.8,.14,.2],[.4,.4,.17]].forEach(([n,r,i],a)=>Hd(e,n,t,r,i,a+3,9)),[`#e2345f`,`#3cc9b7`,`#ffd23f`].forEach((n,r)=>{let i=-.52+r*.12,a=.63+r*.045;Nl(e,i,t,a,n,1.2),e.add(I(),`#fff1c0`,V(i+.05,.195,a+.02,[.022,.004,.056],[0,.2,0]))});for(let n=0;n<7;n++){let r=n/7*Math.PI*2;Q(e,t,[[.27+Math.cos(r)*.075,.77+Math.sin(r)*.06,Math.PI-r,[`#e2345f`,`#2b78c4`,`#ffd23f`,`#3cc9b7`,`#ffffff`,`#f47a2c`,`#8a4fc0`][n]]],1.15)}e.add(F(1,1,10),`#c9a26a`,V(.27,.194,.77,[.03,.004,.026]));for(let t=0;t<6;t++)e.add(X(),t%2?`#7cc04a`:`#ffd23f`,V(.27+Math.cos(t)*.012,.2,.77+Math.sin(t)*.01,.006));for(let t of[-.7,-.6])e.add(F(1,1,5),`#97724a`,V(t,.225,.52,[.005,.07,.005]));e.add(X(),`#e2542c`,V(-.65,.224,.52,[.04,.009,.014])),Q(e,t,[[-.38,.77,1.4,`#2b78c4`],[-.2,.62,1,`#ff7aa8`],[.06,.56,2.6,`#ffd23f`],[.52,.62,1.2,`#3cc9b7`]],1.2),Js(e,`pirate/chest.glb`,.62,t,.52,.035,-.6,{footprint:!1}),Js(e,`pirate/boat-row-small.glb`,.72,.187,.34,.045,2.2,{footprint:!1,tilt:[0,.12]});let p=(t,n,r,i)=>{let a=H(t[0],i,t[1]),o=H(n[0],i,n[1]),s=a.distanceTo(o),c=Math.round(s/.024),l=-Math.atan2(o.z-a.z,o.x-a.x);for(let t=0;t<c;t++){let n=a.clone().lerp(o,(t+.5)/c);if(e.add(I(),[`#c08a55`,`#b07c4a`,`#cc9862`][t%3],V(n.x,n.y,n.z,[s/c-.002,.009,r],[0,l,0])),t%5==0)for(let t of[-1,1])e.add(F(1,1,5),`#7a5638`,V(n.x-Math.sin(-l)*t*r*.42,.07,n.z+Math.cos(l)*t*r*.42,[.0055,.3,.0055]))}};e.footprint(`structure`,()=>{p([-.06,.72],[-.06,1.18],.07,.202),p([-.16,1.16],[.04,1.16],.07,.2025)});for(let t of[.78,.95,1.1])Ml(e,-.022,.20400000000000001,t,.07,`#7a5638`);for(let t=0;t<5;t++)e.add(F(1,1,7),t%2?`#ffd23f`:`#c8ccd4`,V(-.14+t*.014,.218,1.145,[.0055,.026,.0055]));Q(e,.20700000000000002,[[-.07,1,1.57,`#26313c`],[0,1.17,0,`#26313c`],[-.05,.86,-1.5,`#f47a2c`]],1.2),e.footprint(`structure`,()=>p([.74,.44],[1.02,.6],.045,.202));for(let[t,n,r]of[[.95,.46,`#7fd6d0`],[1.08,.66,`#ff9d7a`]]){for(let r of[-1,1])for(let i of[-1,1])e.add(F(1,1,5),`#7a5638`,V(t+r*.05,.05,n+i*.05,[.006,.32,.006]));e.add(Z(.15,.01,.15,.002),`#c08a55`,V(t,.202,n)),Ud(e,t,.20700000000000002,n,.07,{walls:r})}ps(e,G.model(e=>e.group(V(0,.024,0),()=>{Zl(e,`#ffffff`,`#c9955c`),e.add(I(),`#2f9fd0`,V(-.012,.055,0,[.06,.003,.036]));for(let t of[-.038,.014])for(let n of[-1,1])e.add(F(1,1,4),`#c8ccd4`,V(t,.035,n*.015,[.0013,.042,.0013]));e.add(Z(.012,.02,.01,.002),`#3a3f48`,V(-.057,.016,0)),Q(e,.012,[[-.03,0,0,`#26313c`],[.005,0,0,`#f47a2c`]],.85)})),.2,0,1.08,{ry:.2,amp:.004,roll:.03,s:1.6,sea:!0});let m=.26,h=.105;e.footprint(`structure`,()=>e.add(F(1,1,8),K.woodDark,V(m,.29000000000000004,.58,[.011,.2,.011]))),e.group(V(m,.39,.6,1,[-.3,0,0]),()=>{e.add(F(1,1,32),zd,V(0,0,0,[h*1.06,.022,h*1.06],[Math.PI/2,0,0])),e.part(()=>({object:new v(new ee(1,40),new Zt({map:Vd(),emissiveMap:Vd(),emissive:`#ffffff`,emissiveIntensity:.25,roughness:.6}))}),V(0,0,.0118,h))}),rs(e,.02,n,.16,{poleHeight:.2,width:.09,height:.055,stripes:[`#0073cf`,`#fff`,`#0073cf`],horizontal:!0})}function Gd(e){let t=.17,n=.33;vs(e,{radius:1,top:`#fbe7bd`,side:`#e3bd7c`,sideDark:K.sandDark,topY:t});let r=e.shore;e.add(j(_s(r,.985),.15000000000000002,.171,.002),`#e9cd95`),e.add(j(_s(r,.92),.15000000000000002,.17250000000000001,.002),`#fcecc8`);let i=_s(Pt(e.rand,.85,.06,56,[1.08,.72]),1,0,-.32);ys(e,i,.15000000000000002,n,`#e8c07c`,`#c98f58`),e.shore=i,e.topY=n;let a=Dl(e,{ridges:[[[-.78,-.36,.14],[-.6,-.52,.36],[-.36,-.66,.6],[-.1,-.7,.44],[.14,-.74,.54],[.4,-.7,.3],[.66,-.58,.12]],[[-.36,-.66,.58],[-.34,-.42,.2]],[[.14,-.74,.5],[.1,-.5,.18]],[[-.6,-.52,.32],[-.6,-.34,.1]]],bounds:[-.94,.94,-1,-.12],slope:1.55,foot:.1,grass:.2,rough:[.12,.06],rim:3.4,rock:[`#cf8a55`,`#db9a62`,`#c07a48`,`#e2a870`],grassPaint:[`#c9ae66`,`#b9a75c`,`#d6b56e`]});e.topY=t;let o=(e,t)=>n+Math.max(0,a(e,t))-.005,s=(e,t,r=.0065)=>H(e,n+r,t),c=[s(-.8,0),s(-.4,.04),s(0,.02),s(.4,.03),s(.8,-.06)];Kl(e,c,.075,{paint:`#cda06a`,dash:null});let l=[s(.42,0),s(.5,-.14),s(.38,-.24),s(.52,-.33),s(.44,-.42)];J(e,l,.024,`#d9b07a`,{fit:!1}),Jl(e,G.model(e=>{Wl(e,`#3cc0c9`,{kind:`van`}),e.add(X(),`#ffd23f`,V(-.005,.053,0,[.036,.0025,.009]))}),c.map(e=>e.clone().add(new P(0,.002,.014))),{speed:.05}),us(e,G.model(e=>{for(let t of[-.012,.012])e.add(F(1,1,10),`#26262b`,V(t,.0085,0,[.0085,.002,.0085],[Math.PI/2,0,0]));e.add(I(),`#e2542c`,V(0,.015,0,[.022,.002,.002])),e.add(X(),`#3cc9b7`,V(-.001,.03,0,[.008,.0125,.0075],[0,0,-.5])),e.add(X(),`#c98f66`,V(.007,.045,0,.0065)),e.add(X(),`#ffffff`,V(.007,.049,0,[.0078,.0045,.0072]))}),l.map(e=>e.clone().setY(o(e.x,e.z)+.012)),{speed:.05});let u=[`#cc6238`,`#d9744a`,`#bd5530`],d=[[-.62,-.1,.14,1,`#ffffff`,`flat`,`#2f86b8`],[-.42,-.085,.13,2,`#ffd9b8`,`flat`,`#e2542c`],[-.22,-.1,.14,1,`#ffffff`,`gable`,`#3cc9b7`],[-.02,-.11,.14,2,`#fff3dc`,`hip`,`#c4432c`],[.2,-.1,.13,1,`#f7b8a0`,`flat`,`#2b78c4`],[.64,-.16,.14,2,`#ffffff`,`gable`,`#2f8f6a`],[.26,-.27,.13,1,`#ffffff`,`hip`,`#2f86b8`]];d.forEach(([t,r,i,a,o,s,c],l)=>{kl(e,t,n,r,{w:i,d:.1,floors:a,h:a*.058,bays:3,kind:s,pitch:.36,wall:o,roof:s===`flat`?o:u[l%3],trim:`#ffffff`,door:c,ry:(Y(l,1)-.5)*.14}),e.group(V(t,n,r+.066),()=>{for(let t of[-1,1])e.add(F(1,1,5),`#8a5f3c`,V(t*i*.42,.024,.02,[.0028,.048,.0028]));e.add(I(),`#d8ae66`,V(0,.05,.004,[i*.94,.005,.044],[.12,0,0])),l%2==0&&e.add(X(),[`#e2345f`,`#3cc9b7`,`#ffd23f`][l%3],V(i*.18,.017,.02,[.022,.005,.008]))})});let f=(t,r,i,a,o)=>e.footprint(`structure`,()=>e.group(V(t,n,r,1.1,[0,i,0]),()=>{Wl(e,a,{kind:`van`}),e.add(X(),o,V(-.005,.053,.006,[.036,.0025,.008])),e.add(I(),o,V(-.004,.047,.037,[.066,.002,.038],[.12,0,0]));for(let t of[-1,1])e.add(F(1,1,4),`#dfe3e6`,V(-.004+t*.031,.022,.055,[.0011,.044,.0011]));for(let t of[-1,1])e.add(Z(.011,.012,.011,.002),`#e2542c`,V(t*.016,.006,.052))}));f(-.66,.1,.12,`#ffffff`,`#ffd23f`),f(-.5,.135,.06,`#f0803c`,`#fffaf0`),f(-.34,.15,0,`#7fc46a`,`#fffaf0`),f(.62,.075,-.2,`#e8e2d2`,`#3cc9b7`),Ud(e,.06,n,.155,.095,{bar:!0});for(let[t,r,i]of[[.2,.13,`#e2542c`],[.28,.17,`#3cc9b7`],[-.09,.17,`#f0b02c`]])Nl(e,t,n,r,i,1.05);Ql(e,.4,n,.12,`#2f8f6a`,{s:1.1,goods:[`#ffd23f`,`#e2542c`,`#7cc04a`]});for(let t of[-.12,.34])e.add(F(1,1,5),`#8a5f3c`,V(t,.385,.2,[.0028,.11,.0028]));Fl(e,H(-.12,.44,.2),H(.34,.44,.2),{n:16,sag:.03,colors:[`#ffe39a`,`#ff7aa8`,`#7fe0ff`],size:.006}),Ll(e,.5,n,.12,[`#2f8f4a`,`#ffffff`,`#d8342c`],.17,.065),e.group(V(-.2,n,.16,.6),()=>{for(let t=0;t<9;t++)e.add(rt(),`#b9a890`,V(Math.cos(t*.7)*.05,.01,Math.sin(t*.7)*.05,.016));ls(e,0,.004,0)}),$l(e,-.2,n,.1),Q(e,n,[[-.15,.17,3,`#e2345f`],[-.245,.155,0,`#2b78c4`],[.02,.255,1.57,`#ffffff`],[.1,.255,1.57,`#f47a2c`],[.4,.16,1.57,`#3cc9b7`],[.45,.155,2,`#ffd23f`],[-.5,.18,1,`#26313c`],[-.3,.035,0,`#ffffff`],[.52,0,2,`#e2542c`]],1.2),iu(e,420,[-.92,.92,-.62,.2],(t,n,r)=>{let i=o(t,n);if(!(i>.53)){if(r%3==0)Kd(e,t,i,n,.09+Y(r,7)*.08,r);else if(r%3==1)for(let a=0;a<4;a++)e.add(X(),[`#8a9a4a`,`#a3a854`,`#76893f`][(r+a)%3],V(t+Math.cos(a*1.6)*.011,i+.007,n+Math.sin(a*1.6)*.011,.0095+Y(r,a)*.005));else for(let r=0;r<7;r++)e.add(R(4),`#7a9a68`,V(t,i,n,[.0045,.034,.0025],[.7,r*.9,0]))}},{gap:.066,clear:.02,coast:.045,keep:(e,t)=>$(c,.055)(e,t)&&$(l,.03)(e,t)&&!(t>.04&&e<.55&&e>-.75)&&!d.some(([n,r])=>Math.abs(n-e)<.1&&t>r&&t<r+.14)}),[[-.74,.04,.2],[-.42,.2,.2],[-.26,.21,.17],[.32,-.03,.19],[.72,0,.22],[-.12,-.03,.18],[.55,.15,.18]].forEach(([t,r,i],a)=>Hd(e,t,n,r,i,a+1)),e.shore=r;for(let t=0;t<30;t++){let n=Ls(i,Math.PI*(.03+t/29*.94)),r=.02+Y(t,1)*.024;e.textured(W.rock,()=>e.add(rt(),[`#c98f58`,`#d9a26a`,`#b87e4c`][t%3],V(n.x*1.025,.18200000000000002+Y(t,2)*.05,n.y+.012,[r,r*1.5,r*.8],[0,t,0])))}for(let t=0;t<8;t++)e.add(Z(.06,.012,.026,.002),`#b98a5a`,V(-.06,.318-t*.02,.285+t*.022));let p=[[`#e2345f`,`#ffffff`],[`#ffd23f`,`#2b78c4`],[`#3cc9b7`,`#ff7aa8`],[`#f47a2c`,`#ffffff`],[`#8a4fc0`,`#ffd23f`],[`#2b78c4`,`#ffffff`],[`#7cc04a`,`#26313c`]];[[-.62,.42],[-.44,.47],[-.26,.53],[-.56,.56],[-.36,.63],[-.18,.7],[.12,.54],[.28,.6],[.44,.52],[.18,.7],[.36,.72],[.56,.62],[.6,.42]].forEach(([t,n],r)=>ud(e,t,.17200000000000001,n,.15+(Y(r,3)-.5)*.35,...p[r%7],1.05)),Q(e,t,[[-.52,.51,1,`#26313c`],[-.3,.58,0,`#26313c`],[-.08,.66,1.2,`#f47a2c`],[.02,.6,2,`#26313c`],[.22,.65,2.6,`#3cc9b7`],[.5,.58,1,`#26313c`],[.05,.8,1.5,`#e2345f`],[.3,.8,1.6,`#26313c`],[-.66,.48,0,`#ffd23f`]],1.2),e.add(F(1,1,5),`#f4efe2`,V(-.02,.26,.5,[.003,.18,.003]));for(let t=0;t<4;t++)e.add(F(.85,1,8),t%2?`#ffffff`:`#f05a3c`,V(.01+t*.019,.34199999999999997-t*.002,.5,[.0125-t*.0017,.019,.0125-t*.0017],[0,0,-Math.PI/2-.1]));for(let[t,n,r,i]of[[.72,.3,-.5,`#2f86b8`],[.8,.18,-.4,`#e2542c`],[-.8,.26,2.2,`#3cc9b7`]])e.group(V(t,.18200000000000002,n,1.2,[0,r,0]),()=>Zl(e,`#ffffff`,i));fd(e,H(-.62,.05,1.12),.18,.05,[`#ffd23f`,`#2b78c4`],1,1.25),fd(e,H(.3,.05,1.25),.24,.05,[`#e2345f`,`#ffffff`],3.4,1.25),hs(e,1.36,.3,.2),ps(e,G.model(e=>e.group(V(0,.014,0),()=>{Zl(e,`#ffffff`,`#3cc9b7`),e.add(Z(.012,.02,.01,.002),`#3a3f48`,V(-.055,.016,0)),Q(e,.012,[[-.034,0,0,`#f0b02c`],[.02,0,0,`#ffffff`]],.9)})),-1.05,0,.55,{ry:.8,amp:.004,roll:.03,s:1.3,sea:!0})}function Kd(e,t,n,r,i,a){let o=[`#5f9a4c`,`#6ba854`,`#548a44`][a%3],s=.0075+i*.02;e.add(F(.9,1,7),o,V(t,n+i/2,r,[s,i,s])),e.add(X(),o,V(t,n+i,r,[s*.92,s,s*.92]));let c=2+a%3;for(let l=0;l<c;l++){let u=a+l/c*Math.PI*2,d=s*2.3,f=i*(.38+Y(a,l)*.25),p=n+i*(.28+Y(l,a)*.16);e.add(F(1,1,5),o,V(t+Math.cos(u)*d*.5,p,r+Math.sin(u)*d*.5,[s*.62,d,s*.62],[0,-u,Math.PI/2])),e.add(F(.9,1,6),o,V(t+Math.cos(u)*d,p+f/2-s*.4,r+Math.sin(u)*d,[s*.68,f,s*.68])),e.add(X(),o,V(t+Math.cos(u)*d,p+f-s*.4,r+Math.sin(u)*d,s*.64))}}var qd=`#d2603a`;function Jd(e){let t=-.72,n=Pt(e.rand,.97,.05,56).map(e=>{let n=Math.atan2(e.y,e.x),r=Math.atan2(Math.sin(n-t),Math.cos(n-t)),i=Math.abs(r)<.62?.5*(1+Math.cos(r/.62*Math.PI)):0;return e.clone().multiplyScalar(1-.42*i)}),r=vs(e,{top:`#a5c862`,side:K.ochre,sideDark:K.sandDark,outline:n}),i=q,a=Ls(r,-Math.PI/2-.55,.2),o=a.x,s=a.y,c=xs(e,[{x:o,z:s,sx:.6,sz:.52,h:.34},{x:o+.08,z:s+.42,sx:.54,sz:.5,h:.15}],`#a5c862`,i,r),l=Ls(r,-1.4,.1),u=Ls(r,-.05999999999999994,.1);Cc(e,H(l.x,0,l.y),H(u.x,0,u.y),{deckY:i+.03,towerH:i+.4,width:.085,paint:`#d8432c`});let d=H(l.x,i+.041,l.y),f=H(u.x,i+.041,u.y);for(let[t,n]of[[`#ffffff`,.018],[`#2b78c4`,-.018]]){let r=G.model(e=>{e.add(Z(.05,.014,.022,.004),t,V(0,.012,0)),e.add(Z(.026,.011,.02,.003),`#26384a`,V(-.003,.023,0),`glass`)}),i=H(-(f.z-d.z),0,f.x-d.x).normalize().multiplyScalar(n),a=[d.clone().lerp(f,.06).add(i),d.clone().lerp(f,.94).add(i)];us(e,r,n>0?a:a.reverse(),{speed:.07})}Kl(e,[H(u.x+.01,i+.007,u.y-.01),H(u.x-.05,i+.007,u.y+.12),H(u.x-.03,i+.007,u.y+.3)],.07,{fit:!1});let p=c(o,s)-.03;e.footprint(`structure`,()=>e.group(V(o,p,s,1,[0,.25,0]),()=>{let t=`#d9b98a`;e.textured(W.rock,()=>e.add(Z(.34,.075,.25,.003),`#c9a878`,V(0,.02,0))),e.add(I(),`#c9bf8a`,V(0,.0585,0,[.3,.002,.21]));let n=(n,r,i,a)=>{e.textured(W.rock,()=>e.add(I(),t,V(n,.09,r,a?[.018,.075,i]:[i,.075,.018])));let o=Math.round(i/.026);for(let t=0;t<o;t++){let s=-i/2+(t+.5)*i/o;e.add(I(),`#ecd2a4`,V(n+(a?0:s),.135,r+(a?s:0),[.013,.016,.013]))}};n(0,.115,.32,!1),n(0,-.115,.32,!1),n(-.16,0,.23,!0),n(.16,0,.23,!0);for(let[n,r,i]of[[-.16,.115,.17],[.16,.115,.17],[-.16,-.115,.2],[.16,-.115,.23],[.03,-.09,.27],[-.05,.12,.15]]){e.textured(W.rock,()=>e.add(Z(.06,i,.06,.002),t,V(n,.02+i/2,r)));for(let t of[-1,0,1])for(let a of[-1,1])e.add(I(),`#ecd2a4`,V(n+t*.022,i+.028,r+a*.026,[.013,.017,.008])),t&&e.add(I(),`#ecd2a4`,V(n+t*.026,i+.028,r+a*.009,[.008,.017,.01]));e.add(I(),`#ffcf7a`,V(n,i*.72+.02,r+.0305,[.008,.022,.002]),`glass`)}e.add(I(),`#5a4638`,V(.06,.075,.1245,[.028,.045,.002])),Ll(e,.03,.29,-.09,[`#3a8a4a`,`#d8342c`,`#d8342c`],.12,.06);for(let[t,n]of[[-.09,-.02],[-.02,.05],[.1,.02]])ru(e,t,.058,n,.14)}));let m=[[o+.27,s+.12],[o+.17,s+.32],[o-.04,s+.46],[o+.02,s+.68],[o+.22,s+.79],[-.02,.3],[.2,.32],[.46,.3]],h=new Tt(m.map(([e,t])=>H(e,0,t)),!1,`centripetal`).getSpacedPoints(70).map(e=>e.setY(c(e.x,e.z)));for(let e=0;e<6;e++)for(let e=1;e<h.length-1;e++)h[e].y=Math.max(c(h[e].x,h[e].z),(h[e-1].y+h[e+1].y)/2);h.forEach(e=>e.y+=.012),e.textured(W.ground,()=>J(e,h,.075,`#b9ab92`,{fit:!1})),Oc(e,h,.03),us(e,G.model(e=>e.group(V(0,0,0,.4),()=>Wc(e))),h.map(e=>e.clone().setY(e.y+.006)),{speed:.055,pingPong:!0,dwell:2});let g=$(h,.085),_=[`#f6c9a0`,`#fff6e4`,`#f2a8a0`,`#ffe08a`,`#a9cfe0`,`#ffffff`,`#f4b87a`,`#c9e0b8`],v=[],y=(t,n,r,i,a)=>{v.push([t,n]);let o=.1+Y(i,4)*.025,s=Math.min(...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([e,r])=>c(t+e*o*.5,n+r*.045)));e.add(Z(o+.004,.05,.094,.002),`#cbb894`,V(t,s+.014,n,1,[0,r,0])),kl(e,t,s+.038,n,{w:o,d:.09,floors:a,h:a*.053,bays:2+i%2,ry:r,pitch:.5,kind:i%4==1?`hip`:i%5==2?`front`:`gable`,wall:_[i%8],roof:[`#d2603a`,`#c4532f`,`#dc7446`][i%3],shutters:i%3==0?`#3f7a5a`:void 0,boxes:i%3==1,door:[`#2f6a9a`,`#3f7a5a`,`#a8402c`][i%3],chimney:i%4==0})},b=0;for(let[e,t]of[[.31,7],[.47,9],[.62,10]])for(let n=0;n<t;n++){let i=0+(n+.3)/t*Math.PI*1.02,a=o+Math.cos(i)*e*1.05,c=s+Math.sin(i)*e;b++,!bs(r,a*1.13,c*1.13)||!g(a,c)||Math.hypot(a-l.x,c-l.y)<.17||v.some(([e,t])=>Math.hypot(e-a,t-c)<.128)||y(a,c,(Math.PI/2-i)*.4,b,1+b%2+ +(e>.55))}J(e,[H(.36,i+.005,.27),H(.35,i+.005,.1),H(.31,i+.005,-.08)],.07,`#eadfc4`,{fit:!1}),[[.24,.19,3],[.46,.18,2],[.22,.06,2],[.45,.05,3],[.59,.15,3],[.2,-.07,3],[.43,-.08,2]].forEach(([t,n,r],a)=>kl(e,t,i,n,{w:.115,d:.085,floors:r,h:r*.053,bays:2,kind:a%3==1?`hip`:`gable`,wall:_[(a*3+1)%8],roof:[`#d2603a`,`#c4532f`,`#dc7446`][a%3],shutters:a%3==0?`#3f7a5a`:void 0,awning:a%2?[`#d8342c`,`#2f6a9a`][(a>>1)%2]:void 0,shop:a%2==1})),Q(e,i+.006,[[.34,.17,1.5,`#e2345f`],[.36,.05,-1.4,`#ffd23f`],[.33,-.02,1.6,`#3cc9b7`],[.37,.24,1.2,`#ffffff`]],1.2);let x=.36;Hl(e,Vl(x,.52,.5,.26),i,`#f6efdd`);for(let t=0;t<5;t++)for(let n=0;n<20;n++){let r=.12999999999999998+n*.024;e.add(I(),`#5a5650`,V(r,i+.0068,.605-t*.02+Math.sin(n*1.05)*.006,[.0265,8e-4,.0045],[0,-Math.cos(n*1.05)*.26,0]))}let S=`#f4c542`;e.footprint(`structure`,()=>{for(let t of[-1,1])ou(e,x+t*.155,i,.4,{w:.19,h:.055,d:.07,n:7,wall:S,dark:`#6b5230`}),Yd(e,x+t*.155,i+.058,.4,.19,.07,7,S),e.group(V(x+t*.255,0,.52,1,[0,-t*Math.PI/2,0]),()=>{ou(e,0,i,0,{w:.18,h:.055,d:.06,n:6,wall:S,dark:`#6b5230`}),Yd(e,0,i+.058,0,.18,.06,6,S)});Xd(e,x,i,.405),e.add(Z(.045,.05,.03,.003),`#efe5cc`,V(x,i+.03,.505)),e.add(X(),`#5f8f7a`,V(x,i+.078,.505,[.02,.01,.008]));for(let[t,n]of[[-.012,.004],[-.012,-.004],[.011,.004],[.014,-.004]])e.add(F(1,1,4),`#5f8f7a`,V(x+t,i+.063,.505+n,[.002,.018,.002]));e.add(X(),`#5f8f7a`,V(.38,i+.09,.505,[.0065,.01,.005],[0,0,-.5])),e.group(V(.358,i+.075,.505,.85),()=>jl(e,{jacket:`#5f8f7a`,legs:`#5f8f7a`,skin:`#5f8f7a`,hat:`#5f8f7a`}))}),Q(e,i+.007,[[.22,.55,.4,`#e2345f`],[.25,.55,2.8,`#2b78c4`],[.44,.52,-1.2,`#ffffff`],[.5,.58,2,`#3cc9b7`],[.3,.6,1.5,`#ffd23f`],[.41,.61,1.2,`#8a4fc0`],[.36,.45,-1.57,`#f47a2c`]],1.2);for(let t of[.17,.36,.55])Ml(e,t,i,.655,.1);let C=Tl(e,-.18,.62,.24,.15,1.4,44);Hl(e,C,i,`#eadfc4`);for(let[t,n,r]of[[-.3,.62,`#d8342c`],[-.22,.7,`#fffaf0`],[-.08,.7,`#3a8a4a`],[-.05,.6,`#d8342c`]])Nl(e,t,i+.005,n,r,1.1);Q(e,i+.006,[[-.26,.58,.3,`#3cc9b7`],[-.17,.62,-1.5,`#e2345f`],[-.13,.66,2.3,`#ffd23f`],[-.27,.68,1,`#ffffff`],[-.12,.56,1.2,`#2b78c4`]],1.2);let w=[[-.38,.54],[-.18,.47],[.03,.55],[0,.74],[-.2,.79],[-.38,.54]];w.forEach(([t,n],r)=>{r!==5&&(e.add(F(1,1,5),`#5a4638`,V(t,i+.07,n,[.003,.14,.003])),Fl(e,H(t,i+.14,n),H(w[r+1][0],i+.14,w[r+1][1]),{n:9,sag:.025,colors:[`#ffd23f`,`#e2345f`,`#3cc9b7`,`#ff9a3c`],size:.0075}))}),J(e,[H(-.36,i+.005,.64),H(-.48,i+.005,.6),H(-.6,i+.005,.62)],.05,`#eadfc4`,{fit:!1});let T=Ls(r,2.35,-.09);Zd(e,T.x,T.y);let E=H((l.x+u.x)/2,0,(l.y+u.y)/2),ee=E.clone().normalize();ps(e,G.model(e=>Xl(e,`#ffffff`,`#ffffff`,`#d8342c`)),E.x+ee.x*.34-.06,0,E.z+ee.z*.34,{ry:.5,amp:.004,roll:.03,s:1.2,sea:!0}),ps(e,G.model(e=>Xl(e,`#2f6a9a`,`#fff1c0`,`#ffd23f`)),E.x-ee.x*.16,0,E.z-ee.z*.12,{ry:2.6,amp:.004,roll:.03,s:.9,sea:!0}),ps(e,G.model(Gc,`lisbon-yacht`),.98,0,.72,{ry:.9,amp:.004,roll:.02,s:.62,sea:!0});let D=$([H(l.x,0,l.y),H(u.x,0,u.y)],.1);iu(e,420,[-.95,.95,-.9,.9],(t,n,r)=>{let i=c(t,n)-.004;r%5==0?ru(e,t,i,n,.13):eu(e,t,i,n,.09+Y(r,2)*.03,r,r%5==1?[`#b48ad8`,`#c49ee4`,`#a478cc`]:void 0)},{gap:.11,clear:.03,coast:.08,clump:.25,keep:(e,t)=>g(e,t)&&D(e,t)&&!(e>.08&&e<.64&&t>.55)&&!(Math.abs(e-.34)<.06&&t>-.15&&t<.3)&&!bs(C,e,t)&&!(Math.abs(e-x)<.29&&Math.abs(t-.5)<.19)&&Math.hypot(e-u.x+.03,t-u.y-.1)>.17&&Math.hypot(e-l.x,t-l.y)>.1})}function Yd(e,t,n,r,i,a,o,s){e.add(Z(i,.05,a,.002),s,V(t,n+.025,r));for(let s=0;s<o;s++)e.add(I(),`#fffaf0`,V(t-i/2+(s+.5)*i/o,n+.027,r+a/2,[.0155,.03,.003])),e.add(I(),K.windowBlue,V(t-i/2+(s+.5)*i/o,n+.027,r+a/2+.001,[.0105,.024,.003]),`glass`);e.add(I(),`#fffaf0`,V(t,n+.052,r,[i+.006,.006,a+.006])),e.add(Al(i+.008,a+.008,.026),qd,V(t,n+.054,r))}function Xd(e,t,n,r){let i=`#fbf6ea`;e.group(V(t,n,r),()=>{let t=.03,n=Array.from({length:13},(e,n)=>new z(Math.cos(n/12*Math.PI)*t,-(.085+Math.sin(n/12*Math.PI)*t))).concat([new z(-.03,-.001),new z(t,-.001)]);e.add(j([[-.062,0],[.062,0],[.062,.145],[-.062,.145]].map(([e,t])=>new z(e,-t)),-.035,.035,0,0,[n]).rotateX(Math.PI/2),i);for(let t of[-.054,-.04,.04,.054])e.add(F(.9,1,7),`#ffffff`,V(t,.06,.04,[.005,.12,.005]));e.add(I(),`#ffffff`,V(0,.125,0,[.138,.009,.088])),e.add(I(),`#e8b83a`,V(0,.139,.0355,[.07,.007,.002])),e.add(Z(.09,.03,.05,.002),i,V(0,.158,0)),e.add(X(),`#ffffff`,V(0,.195,0,[.009,.025,.008]));for(let t of[-1,1])e.add(X(),`#ffffff`,V(t*.024,.185,0,[.009,.016,.008]))})}function Zd(e,t,n){let r=`#f3e8cf`,i=`#fffaf0`,a=(t,n,a,o=.011)=>{e.add(F(1,.7,8),r,V(t,n,a,[o,.03,o])),e.add(jt(),i,V(t,n+.015,a,[o*1.1,o*1.5,o*1.1]))};e.footprint(`structure`,()=>e.group(V(t,0,n,1.15,[0,.35,0]),()=>{e.textured(W.rock,()=>e.add(F(1,1.1,10),`#b7a27a`,V(.02,-.02,.03,[.15,.1,.13]))),e.add(j([[-.08,-.06],[-.08,.05],[-.03,.105],[.03,.105],[.08,.05],[.08,-.06]].map(([e,t])=>new z(e,t)),.02,.09,.003),r);for(let[t,n,r,a]of[[0,.106,.06,0],[-.056,.079,.075,-.83],[.056,.079,.075,.83],[-.081,-.005,.11,Math.PI/2],[.081,-.005,.11,Math.PI/2]]){let o=Math.round(r/.018);for(let s=0;s<o;s++){let c=-r/2+(s+.5)*r/o;e.add(I(),i,V(t+Math.cos(a)*c,.097,n-Math.sin(a)*c,[.012,.015,.006],[0,a,0]))}}for(let[e,t]of[[-.08,.05],[.08,.05],[-.03,.105],[.03,.105]])a(e,.095,t);for(let t of[-.015,.015])e.add(I(),`#5a4638`,V(t,.05,.1055,[.009,.014,.002]));e.add(Z(.09,.19,.075,.002),r,V(0,.18,-.02)),e.add(I(),i,V(0,.185,.02,[.075,.006,.022]));for(let t=0;t<5;t++)e.add(F(1,1,5),i,V(-.03+t*.015,.2,.029,[.0018,.028,.0018]));e.add(I(),i,V(0,.216,.02,[.075,.006,.024]));for(let[t,n]of[[-.02,.2],[0,.2],[.02,.2],[-.02,.145],[.02,.145],[0,.248]])e.add(I(),`#ffcf7a`,V(t,n,.0185,[.009,.018,.002]),`glass`);e.add(I(),i,V(0,.276,-.02,[.1,.007,.085]));for(let e of[-1,1])for(let t of[-1,1])a(e*.046,.285,-.02+t*.038,.012);for(let t=0;t<4;t++)e.add(I(),i,V(-.024+t*.016,.287,.018,[.01,.015,.005]));e.add(Z(.055,.045,.045,.002),r,V(0,.3,-.025));for(let e of[-1,1])for(let t of[-1,1])a(e*.027,.325,-.025+t*.022,.008);Ll(e,0,.32,-.025,[`#3a8a4a`,`#d8342c`,`#d8342c`],.08,.045)}))}var Qd=`#e2bd84`,$d=`#f4e2bc`,ef=`#434a5c`,tf=`#e8b83a`;function nf(e){vs(e,{radius:.98,top:`#86c452`});let t=q,n=[H(-.98,t+.006,.29),H(-.4,t+.006,.32),H(.15,t+.006,.35),H(.6,t+.006,.31),H(.98,t+.006,.2)];As(e,n,.21,`#4f98bf`,.8,`#b9b2a4`);let r=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1].x;)n++;return e[n].z+(t-e[n].x)/(e[n+1].x-e[n].x)*(e[n+1].z-e[n].z)},i=.03;Sc(e,H(i,t+.012,r(n,i)-.155),H(i,t+.012,r(n,i)+.155),.085,.04,`#6fae8a`);for(let a of[-1,1])for(let o=0;o<6;o++){let s=(o+.5)/6;Ml(e,i+a*.039,t+.016+Math.sin(s*Math.PI)*.04,r(n,i)-.15+s*.3,.045,`#3f7a5a`)}sf(e,.6,t,r(n,.6)),af(e,-.27,t,.085),of(e,0,t,.075);let a=[H(-.92,t+.007,.56),H(-.4,t+.007,.605),H(.1,t+.007,.625),H(.55,t+.007,.58),H(.9,t+.007,.46)];Kl(e,a,.095),J(e,[H(i,t+.0065,r(n,i)+.15),H(i,t+.0065,.6)],.07,`#5f646d`,{fit:!1});let o=e=>a.map(t=>t.clone().add(H(0,.002,e)));Jl(e,G.model(e=>Gl(e,K.red,2)),o(.021).reverse(),{speed:.055}),Jl(e,G.model(e=>e.group(V(0,0,0,.9),()=>Wl(e,`#1d1f26`,{kind:`taxi`}))),o(-.024),{speed:.07}),Mc(e,-.52,.475,.2,{ry:0,rim:`#eef2f6`,pods:`capsule`,gondolas:[`#dce9f2`],count:20,speed:.12,frame:`back`,frameColor:`#eef2f6`}),ff(e,.2,t,.705),kl(e,-.18,t,.74,{w:.15,d:.095,floors:2,h:.125,wall:`#2f4a3f`,roof:`#7a4030`,trim:`#e8b83a`,door:`#8a2a2a`,boxes:!0,chimney:!0,shop:!0,bays:4}),Hl(e,Tl(e,.13,.76,.18,.07,2,36),t,`#cfc8ba`);for(let[n,r,i]of[[.08,.79,`#2b5fb4`],[0,.76,`#c4322a`]])Nl(e,n,t+.005,r,i,1);Ql(e,.29,t+.004,.74,`#2b5fb4`,{ry:-.15,s:1.15}),Q(e,t+.006,[[.14,.76,0,`#e2345f`],[.05,.74,2,`#ffffff`],[.27,.79,1.4,`#ffd23f`],[.33,.78,1.8,`#2b78c4`]],1.25);for(let n of[-.72,-.28,.32,.75])Ml(e,n,t,r(a,n)-.062,.095);let s=G.model(e=>{e.add(j([[.09,0],[.06,.02],[-.08,.023],[-.08,-.023],[.06,-.02]].map(([e,t])=>new z(e,t)),-.004,.014,.002,.15),`#23405c`),e.add(Z(.11,.018,.036,.004),`#fffaf0`,V(-.012,.023,0)),e.add(I(),`#bfe0f0`,V(-.012,.025,0,[.1,.008,.037]),`glass`),e.add(Z(.03,.012,.024,.003),`#fffaf0`,V(.015,.038,0)),e.add(I(),`#d8342c`,V(-.04,.034,0,[.03,.004,.03]))}),c=n.map(e=>e.clone().setY(t+.008).setZ(e.z+.01));us(e,s,[c[0].clone().lerp(c[1],.3),c[1],c[2],c[2].clone().lerp(c[3],.72)],{speed:.05,pingPong:!0,dwell:1.5}),cf(e,.27,t,-.12),lf(e,.5,t,-.38),uf(e,.72,t,-.24),Ul(e,.37,t,-.47,{w:.09,d:.085,h:.4,wall:`#dfe6ea`,glass:`#7fb4d0`,skin:`curtain`,top:`plant`}),Ul(e,.6,t,-.55,{w:.1,d:.08,h:.3,wall:`#8e9aa4`,glass:`#a9d2e8`,skin:`bands`,tiers:[[.07,.7]],ry:-.2}),Ul(e,.61,t,-.05,{w:.1,d:.09,h:.14,wall:`#c98a6a`,glass:`#4f7a94`,top:`garden`,ry:-.1}),Ul(e,.76,t,-.03,{w:.09,d:.09,h:.18,wall:`#efe5cc`,glass:`#4f7a94`,ry:-.25}),df(e,-.36,t,-.54);let l=[H(-.36,t+.006,-.36),H(-.32,t+.006,-.2),H(-.16,t+.006,-.1),H(.06,t+.006,-.1),H(.12,t+.006,.06)];Hl(e,Tl(e,-.36,-.36,.2,.09,1.6,40),t,`#dcae98`),J(e,l,.06,`#d9a08a`,{fit:!1}),e.footprint(`structure`,()=>{e.add(F(1,1,20),$d,V(-.36,t+.012,-.345,[.045,.014,.045])),e.add(F(.7,1,10),`#ffffff`,V(-.36,t+.045,-.345,[.016,.06,.016])),e.add(X(),tf,V(-.36,t+.088,-.345,[.007,.016,.007]));for(let n of[-1,1])e.add(X(),tf,V(-.36+n*.01,t+.096,-.345,[.01,.004,.003],[0,0,n*.6]))}),us(e,G.model(e=>{for(let t=0;t<4;t++)for(let n of[-1,1])e.group(V(-t*.03,0,n*.012,1.15),()=>{jl(e,{jacket:`#d8242c`,legs:`#1d2330`}),e.add(X(),`#1a1a1e`,V(0,.054,0,[.0075,.012,.0075]))})}),[H(-.5,t+.007,-.4),H(-.36,t+.007,-.41),H(-.2,t+.007,-.39)],{speed:.035,pingPong:!0}),Q(e,t+.006,[[-.45,-.31,1.4,`#2b78c4`],[-.41,-.295,1.7,`#ffd23f`],[-.27,-.31,1.9,`#ffffff`],[-.22,-.13,.4,`#3cc9b7`],[.02,-.1,3,`#8a4fc0`]],1.2);for(let[n,r,i]of[[-.79,-.18,.3],[-.8,-.03,.25]])for(let a=0;a<1;a++)kl(e,n,t,r,{w:.2,d:.09,floors:3,h:.15,bays:5,kind:`flat`,wall:`#fffaf0`,roof:`#efe5cc`,door:`#1d2330`,ry:Math.PI/2-.1+i*.2});for(let[n,r,i]of[[-.55,-.12,.5],[-.22,-.2,-.6]])$l(e,n,t,r,i);let u=[$(n,.15),$(a,.075),$(l,.05)];iu(e,700,[-.95,.95,-.92,.9],(n,r,i)=>eu(e,n,t,r,.1+Y(i,8)*.045,i),{gap:.088,clear:.035,clump:.25,coast:.08,keep:(e,t)=>u.every(n=>n(e,t))&&!(e>-.6&&e<.1&&t>0&&t<.2)&&Math.hypot((e+.36)/.23,(t+.37)/.12)>1&&!(t>.66&&e>-.3&&e<.38)&&Math.hypot(e+.52,t-.47)>.16})}function rf(e,t,n,r,i,a,o){e.add(Z(r,a,i,.002),Qd,V(t,a/2,n));for(let s=0;s<=o;s++){let c=t-r/2+s/o*r;if(e.add(I(),$d,V(c,a/2+.004,n+i/2+.003,[.006,a+.008,.009])),e.add(R(4),$d,V(c,a+.008,n+i/2+.003,[.0055,.024,.0055],[0,Math.PI/4,0])),s===o)break;let l=c+r/o/2,u=r/o*.44;for(let[t,r]of[[a*.22,a*.24],[a*.52,a*.24],[a*.81,a*.18]])e.add(I(),K.windowBlue,V(l,t,n+i/2+.001,[u,r,.003]),`glass`)}for(let o of[.37,.68,1])e.add(I(),$d,V(t,a*o,n+i/2+.002,[r,.004,.006]))}function af(e,t,n,r){e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,-.035,0]),()=>{e.add(Z(.54,.012,.18,.002),`#c9bfa8`,V(0,.004,.005)),rf(e,.025,.02,.38,.09,.115,16);for(let t of[-1,1])rf(e,.025+t*.165,.027,.06,.096,.145,3);rf(e,.025,.026,.07,.094,.14,3),((t,n,r,i,a)=>{for(let n of[-1,1])e.add(Z(t,.005,i*.72,.001),ef,V(r,.13375,a+n*i*.25,1,[n*.8,0,0]));e.add(j([[-.075/2,0],[i/2,0],[0,i*.5]].map(([e,t])=>new z(e,-t)),-.182,t/2-.003,0).rotateX(Math.PI/2),Qd,V(r,n,a,1,[0,Math.PI/2,0]))})(.37,.115,.025,.075,.015),e.add(F(.9,1,8),Qd,V(.025,.19,-.01,[.026,.1,.026]));for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.add(R(4),$d,V(.025+Math.cos(n)*.024,.235,-.01+Math.sin(n)*.024,[.004,.03,.004])),e.add(I(),`#ffcf7a`,V(.025+Math.cos(n)*.0245,.2,-.01+Math.sin(n)*.0245,[.002,.05,.008],[0,-n,0]),`glass`)}e.add(R(8),ef,V(.025,.24,-.01,[.021,.1,.021])),e.group(V(-.225,0,0),()=>{e.add(Z(.09,.33,.09,.002),Qd,V(0,.165,0));for(let t of[0,Math.PI/2,-Math.PI/2,Math.PI])e.group(V(0,0,0,1,[0,t,0]),()=>{for(let[t,n]of[[.13,.06],[.215,.07],[.29,.04]])for(let r of[-1,0,1])e.add(I(),K.windowBlue,V(r*.022,t,.0455,[.013,n,.003]),`glass`);for(let t of[.085,.17,.26,.33])e.add(I(),$d,V(0,t,.046,[.092,.005,.005]));for(let t=0;t<5;t++)e.add(I(),$d,V(-.032+t*.016,.34,.043,[.008,.014,.004]))});e.add(I(),`#5a4638`,V(0,.034,.0465,[.034,.066,.003]));for(let t of[-1,1])for(let n of[-1,1])e.add(F(1,1,8),$d,V(t*.045,.185,n*.045,[.011,.37,.011])),e.add(R(8),ef,V(t*.045,.37,n*.045,[.013,.035,.013])),e.add(X(),tf,V(t*.045,.407,n*.045,.0038));e.add(F(1,1,5),`#4a4a50`,V(0,.39,0,[.0022,.12,.0022])),e.add(I(),`#23408a`,V(.026,.433,0,[.05,.03,.002])),e.add(I(),`#ffffff`,V(.026,.433,0,[.05,.009,.0026])),e.add(I(),`#ffffff`,V(.026,.433,0,[.01,.03,.0026])),e.add(I(),`#d8242c`,V(.026,.433,0,[.05,.005,.0032])),e.add(I(),`#d8242c`,V(.026,.433,0,[.0055,.03,.0032]))}),e.add(I(),`#c9bfa8`,V(.025,.008,.088,[.4,.016,.03]));for(let t=0;t<8;t++)e.add(I(),t%2?`#d8342c`:`#fffaf0`,V(-.13+t*.044,.034,.09,[.036,.003,.022],[.2,0,0]))}))}function of(e,t,n,r){e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{let t=.066,n=.36;e.add(Z(.08,.05,.08,.002),Qd,V(0,.025,0)),e.add(Z(t,n,t,.002),Qd,V(0,n/2,0)),e.add(Z(.08,.082,.08,.002),$d,V(0,.39,0));for(let n of[0,Math.PI/2,-Math.PI/2,Math.PI])e.group(V(0,0,0,1,[0,n,0]),()=>{for(let t of[-1.5,-.5,.5,1.5]){e.add(I(),$d,V(t*.0155+(t>0?.0075:-.0075),.2,.034,[.0035,.28,.004]));for(let n=0;n<5;n++)e.add(I(),K.windowBlue,V(t*.0148,.09+n*.056,.0335,[.0052,.036,.003]),`glass`)}for(let n=0;n<5;n++)e.add(I(),$d,V(0,.063+n*.056,.034,[t,.004,.005]));let n=.39;e.add(I(),tf,V(0,n,.0405,[.068,.068,.002])),e.add(F(1,1,24),`#2b3a5c`,V(0,n,.0415,[.0325,.003,.0325],[Math.PI/2,0,0])),e.add(F(1,1,24),`#fff6dc`,V(0,n,.0425,[.0285,.003,.0285],[Math.PI/2,0,0]),`glass`);for(let t=0;t<12;t++){let r=t/12*Math.PI*2;e.add(I(),`#1d2330`,V(Math.sin(r)*.0245,n+Math.cos(r)*.0245,.0441,[.0022,.005,.001],[0,0,-r]))}for(let[t,r,i]of[[1.05,.016,.0036],[5.24,.023,.0024]])e.add(I(),`#1d2330`,V(Math.sin(t)*r/2,n+Math.cos(t)*r/2,.044700000000000004,[i,r,.001],[0,0,-t]));for(let t=0;t<5;t++)e.add(I(),`#ffcf7a`,V(-.025+t*.0125,.44999999999999996,.0325,[.0065,.024,.002]),`glass`)});e.add(Z(.064,.036,.064,.002),Qd,V(0,.44899999999999995,0)),e.add(I(),tf,V(0,.46799999999999997,0,[.078,.004,.078])),e.add(F(.5,1,4),ef,V(0,.49,0,[.054,.04,.054],[0,Math.PI/4,0])),e.add(Z(.034,.022,.034,.002),tf,V(0,.52,0)),e.add(R(4),ef,V(0,.53,0,[.031,.085,.031],[0,Math.PI/4,0])),e.add(X(),tf,V(0,.618,0,.0055));for(let t of[-1,1])for(let n of[-1,1])e.add(R(6),tf,V(t*.037,.43,n*.037,[.0055,.04,.0055]))}))}function sf(e,t,n,r){e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,.12,0]),()=>{let t=`#e6d6b4`,n=`#5fa8d0`;e.add(Z(.062,.01,.42,.002),`#5f646d`,V(0,.045,0));for(let r of[-1,1])e.add(I(),n,V(r*.032,.054,0,[.003,.014,.42])),e.add(I(),`#ffffff`,V(r*.0325,.061,0,[.004,.002,.42])),e.add(Z(.075,.05,.05,.002),`#b9b2a4`,V(0,.02,r*.18)),e.add(Z(.062,.01,.075,.002),`#5f646d`,V(0,.0245,r*.234,1,[r*.62,0,0])),e.group(V(0,0,r*.072),()=>{e.add(Z(.1,.045,.062,.004),`#a9a294`,V(0,.015,0)),e.add(Z(.078,.235,.05,.002),t,V(0,.1575,0));for(let t of[-1,1]){e.add(I(),`#3a2f2a`,V(0,.072,t*.0252,[.042,.05,.002])),e.add(F(1,1,12),`#3a2f2a`,V(0,.097,t*.0252,[.021,.002,.021],[Math.PI/2,0,0]));for(let n of[.145,.19,.235])for(let r of[-1,0,1])e.add(I(),`#ffcf7a`,V(r*.019,n,t*.0255,[.0095,.024,.002]),`glass`);for(let n of[.11,.165,.225])e.add(I(),`#ffcf7a`,V(t*.0395,n,0,[.002,.026,.014]),`glass`)}for(let t of[.125,.168,.213,.275])e.add(I(),`#fff6e4`,V(0,t,0,[.082,.004,.054]));for(let n of[-1,1])for(let r of[-1,1])e.add(F(1,1,8),t,V(n*.039,.165,r*.025,[.0095,.25,.0095])),e.add(R(8),ef,V(n*.039,.29,r*.025,[.0115,.042,.0115])),e.add(X(),tf,V(n*.039,.334,r*.025,.0035));e.add(R(4),ef,V(0,.276,0,[.043,.082,.032],[0,Math.PI/4,0])),e.add(X(),tf,V(0,.362,0,[.004,.009,.004]));for(let t of[-1,1])for(let i=0;i<6;i++){let a=e=>({z:r*(.026+e*.09),y:.2-.145*(1-(1-e)*(1-e))}),o=a(i/6),s=a((i+1)/6),c=Math.hypot(s.z-o.z,s.y-o.y);e.add(I(),n,V(t*.032,(o.y+s.y)/2,(o.z+s.z)/2,[.0045,.006,c+.002],[-Math.atan2(s.y-o.y,s.z-o.z),0,0])),e.add(I(),`#ffffff`,V(t*.032,(o.y+.05)/2,o.z,[.0018,Math.max(.002,o.y-.05),.0018]))}});for(let t of[-1,1]){e.add(I(),n,V(t*.024,.222,0,[.009,.007,.1])),e.add(I(),`#ffffff`,V(t*.024,.236,0,[.009,.02,.1]));for(let n=0;n<6;n++)e.add(I(),`#a9d2e8`,V(t*.024,.236,-.0375+n*.015,[.0105,.012,.009]),`glass`);e.add(I(),n,V(t*.024,.248,0,[.011,.004,.1]))}}))}function cf(e,t,n,r){let i=`#f0ebe0`,a=`#8fa3ae`;e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{e.add(Z(.17,.1,.24,.002),i,V(0,.05,-.02)),e.add(Z(.25,.1,.08,.002),i,V(0,.05,-.04));for(let t=0;t<6;t++)for(let n of[-1,1])e.add(I(),K.windowBlue,V(n*.0855,.06,-.12+t*.043,[.003,.04,.014]),`glass`);for(let[t,n]of[[.24,.176],[.08,.256]])e.add(I(),`#ffffff`,V(0,.102,t===.24?-.02:-.04,[n,.006,t+.006]));for(let t=0;t<5;t++)e.add(I(),`#d9d2c4`,V(0,.013-t*.0025,.12+t*.006,[.1,.005,.007]));for(let t=0;t<6;t++){let n=-.04+t*.016;e.add(F(.9,1,7),`#ffffff`,V(n,.038,.11199999999999999,[.0036,.052,.0036])),t&&t<5&&e.add(F(.9,1,7),`#ffffff`,V(n,.088,.111,[.0032,.04,.0032]))}for(let t of[.066,.11])e.add(I(),`#ffffff`,V(0,t,.11,[.096,.005,.018]));e.add(j([[-.045,0],[.045,0],[0,.024]].map(([e,t])=>new z(e,-t)),0,.016,0).rotateX(Math.PI/2),`#ffffff`,V(0,.112,.102)),e.add(I(),`#5a4638`,V(0,.034,.1025,[.016,.04,.003]));for(let t of[-1,1])e.group(V(t*.068,0,.086),()=>{e.add(Z(.04,.14,.04,.002),i,V(0,.07,0)),e.add(F(1,1,16),`#fff6dc`,V(0,.12,.0205,[.011,.002,.011],[Math.PI/2,0,0]),`glass`),e.add(I(),K.windowBlue,V(0,.06,.0205,[.013,.034,.002]),`glass`),e.add(F(.9,1,8),i,V(0,.155,0,[.015,.032,.015]));for(let t=0;t<6;t++)e.add(F(1,1,5),`#ffffff`,V(Math.cos(t*1.047)*.0165,.155,Math.sin(t*1.047)*.0165,[.0024,.03,.0024]));e.add(X(),a,V(0,.174,0,[.014,.017,.014])),e.add(X(),tf,V(0,.194,0,.0042))});e.add(F(1,1,24),i,V(0,.115,-.04,[.068,.035,.068]));for(let t=0;t<20;t++){let n=t/20*Math.PI*2;e.add(F(1,1,5),`#ffffff`,V(Math.cos(n)*.063,.153,-.04+Math.sin(n)*.063,[.003,.044,.003]))}su(e,0,.13,-.04,.058,a,{drum:i,drumH:.05,tall:1.1,finial:tf})})),Hl(e,Vl(t,r+.15,.2,.07),n,`#cfc8ba`,.004),Q(e,n+.005,[[t-.05,r+.16,1.2,`#e2345f`],[t+.04,r+.165,2,`#ffd23f`]],1.15)}function lf(e,t,n,r){e.footprint(`structure`,()=>{let i=.4,a=e=>.05*(.82+.36*Math.sin(Math.min(1,e*1.15+.08)*Math.PI*.72))*Math.sqrt(Math.max(0,1-e**5));for(let o=0;o<14;o++){let s=a(o/14),c=Math.max(.004,a((o+1)/14));e.add(F(c/s,1,18),o%2?`#6fa8c4`:`#86bcd4`,V(t,n+(o+.5)/14*i,r,[s,i/14,s]),`glass`);for(let a=0;a<6;a++)for(let l of[-1,1]){let u=a*1.047+l*o*.2,d=Math.cos(u),f=Math.sin(u),p=(s+c)/2;o<13&&e.add(I(),l>0?`#2f4a5c`:`#e6eef2`,V(t+d*p,n+(o+.5)/14*i,r+f*p,[.003,.03157142857142858,.0055],[l*.32,-u,Math.atan2(s-c,i/14)]))}}})}function uf(e,t,n,r){e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,.35,0]),()=>{let t=.66;e.add(F(.12,1,4),`#a9cfe0`,V(0,t*.47,0,[.078,t*.94,.078],[0,Math.PI/4,0]),`glass`);for(let n=1;n<19;n++){let r=n/20,i=.078*(1-.88*r)*Math.SQRT2+.002;e.add(I(),`#e9f3f7`,V(0,r*t*.94,0,[i,.0025,i]))}for(let n=0;n<4;n++)e.group(V(0,0,0,1,[0,n*Math.PI/2,0]),()=>{let r=t*(.97+n%3*.04),i=j([[-.044,0],[.044,0],[.007,r],[-.004,r*.97]].map(([e,t])=>new z(e,-t)),0,.0025,0).rotateX(Math.PI/2);e.add(i,`#d3e8f0`,V(0,0,.058,1,[-.078,0,0]))})}))}function df(e,t,n,r){kl(e,t,n,r,{w:.42,d:.1,h:.125,floors:3,bays:13,kind:`flat`,wall:`#efe4cc`,roof:`#fffaf0`,door:`#3a2f2a`}),e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{for(let t of[-.18,0,.18]){e.add(Z(.074,.13,.02,.002),`#f6eedb`,V(t,.065,.052));for(let n=0;n<4;n++)e.add(F(1,1,6),`#fffaf0`,V(t-.027+n*.018,.08,.064,[.0036,.08,.0036]));for(let n=0;n<3;n++)e.add(I(),K.windowBlue,V(t-.018+n*.018,.085,.0625,[.009,.03,.002]),`glass`);e.add(j([[-.04,0],[.04,0],[0,.018]].map(([e,t])=>new z(e,-t)),0,.024,0).rotateX(Math.PI/2),`#fffaf0`,V(t,.128,.046)),e.add(I(),`#3a2f2a`,V(t,.018,.0625,[.018,.036,.002]))}Ll(e,0,.13,0,[`#d8242c`,`#e8b83a`],.11,.05);for(let t=0;t<25;t++){let n=-.2+.4/24*t;Math.abs(n)<.02||(e.add(I(),`#1d2330`,V(n,.018,.105,[.002,.036,.002])),t%6==0&&(e.add(I(),`#efe4cc`,V(n,.02,.105,[.01,.04,.01])),e.add(X(),`#ffe9a8`,V(n,.045,.105,.006),`glass`)))}for(let t of[-1,1])e.add(I(),tf,V(t*.11,.035,.105,[.18,.002,.002]))}))}function ff(e,t,n,r){e.group(V(t,n,r,.42),()=>Vc(e,0,0,0)),e.add(F(1,1,10),`#d8242c`,V(t+.06,n+.022,r,[.009,.044,.009])),e.add(F(1,1,10),`#b01c24`,V(t+.06,n+.046,r,[.0105,.005,.0105])),e.add(I(),`#1d2330`,V(t+.06,n+.035,r+.009,[.009,.0022,.002]))}var pf=`#f7f2e6`,mf=`#5b7aa6`;function hf(e){vs(e,{stretch:[1.08,.96],top:`#93cb55`});let t=q,n=-.52,r=Vl(0,-.34,.5,.3);Ol(e,Vl(0,-.4,1.02,.54),t,t+.03,`#e6dcc4`,`#c9bc9e`);let i=t+.03;gf(e,0,i,n,.62,.17,.19,15);for(let t of[-1,1])gf(e,t*.35,i,-.37,.15,.38,.17,3),gf(e,t*.35,i,-.2,.18,.12,.21,3),gf(e,t*.4,i,n,.17,.19,.22,3);e.footprint(`structure`,()=>{e.add(Z(.22,.2,.05,.003),pf,V(0,i+.1,-.42500000000000004));for(let t=0;t<6;t++)e.add(F(.85,1,8),`#ffffff`,V(-.09+t*.036,i+.12,-.392,[.0065,.13,.0065]));e.add(I(),`#efe5cc`,V(0,i+.05,-.395,[.23,.012,.03])),e.add(I(),`#efe5cc`,V(0,i+.19,-.395,[.23,.012,.034])),e.add(qe(),pf,V(0,i+.215,-.402,[.24,.045,.045]));for(let t of[-.072,-.036,0,.036,.072])e.add(I(),K.windowBlue,V(t,i+.12,-.3985,[.016,.05,.002]),`glass`);for(let t of[-.036,0,.036])e.add(I(),`#5a4638`,V(t,i+.018,-.3985,[.02,.036,.002])),e.add(F(1,1,10),`#5a4638`,V(t,i+.034,-.3985,[.01,.002,.01],[Math.PI/2,0,0]));su(e,0,i+.2,n,.075,mf,{drum:pf,drumH:.055,tall:1.05})}),Hl(e,r,i,`#d8ccb0`);for(let t=0;t<6;t++)e.add(I(),`#c5b795`,V(0,i+.0068,-.45+t*.05,[.5,.001,.003]));for(let t=0;t<27;t++){let n=-.26+t*.02;Math.abs(n)<.035||(e.add(I(),`#2f3a48`,V(n,i+.02,-.165,[.002,.04,.002])),t%5==0&&e.add(I(),pf,V(n,i+.024,-.165,[.013,.048,.013])),t%5==0&&e.add(X(),`#ffe9a8`,V(n,i+.054,-.165,.007),`glass`))}for(let t of[-1,1])e.add(I(),`#2f3a48`,V(t*.147,i+.035,-.165,[.225,.002,.002]));us(e,G.model(e=>{for(let t=0;t<4;t++)for(let n of[-1,1])e.group(V(-t*.03,0,n*.012,1.15),()=>jl(e,{jacket:`#23366e`,legs:`#c4322a`,hat:`#1d2330`,pole:!0}))}),[H(-.17,i+.007,-.3),H(0,i+.007,-.33),H(.2,i+.007,-.3)],{speed:.035,pingPong:!0}),Q(e,i+.006,[[-.15,-.2,1.4,`#ffd23f`],[-.12,-.2,1.7,`#e2345f`],[.1,-.2,1.5,`#ffffff`],[.14,-.21,1.8,`#3cc9b7`]],1.15),Hl(e,Vl(0,.015,.84,.24),t,`#e8dcbc`);for(let n of[-1,1])for(let[r,i]of[[.17,.13],[.33,.13]])for(let a of[-.042,.072])_f(e,n*r,t+.006,a,i,.088,Math.round(r*100)+ +(a>0));ss(e,0,t+.004,.015,.07,`#efe5cc`);for(let n=0;n<8;n++){let r=-.42+n*.12;Math.abs(r)<.05||(e.add(Z(.014,.024,.014,.002),`#d9ceb4`,V(r,t+.016,.128)),e.group(V(r,t+.028,.128,.75,[0,-1.57,0]),()=>jl(e,{jacket:pf,legs:pf,skin:pf})))}let a=[H(-.98,t+.007,.14),H(-.62,t+.007,.21),H(0,t+.007,.245),H(.6,t+.007,.2),H(.98,t+.007,.1)];Kl(e,a,.105);let o=e=>a.map(t=>t.clone().add(H(0,.002,e)));Jl(e,G.model(e=>{e.group(V(0,0,0,.95),()=>Wl(e,`#ffffff`,{kind:`taxi`}));for(let t of[-1,1])e.add(I(),`#d8342c`,V(.004,.017,t*.0174,[.012,.014,.001],[0,0,-.5]))}),o(.025),{speed:.085}),Jl(e,G.model(e=>Wl(e,`#2b78c4`)),o(-.025).reverse(),{speed:.07});for(let n of[-.5,-.17,.17,.5])Ml(e,n,t,n*n*-.12+.317,.1);let s=.02,c=.55;Hl(e,Tl(e,s,c,.23,.17,.5,48),t,`#dccfae`),e.add(F(1,1,40),`#7fbf4a`,V(s,t+.007,c,[.18,.008,.115]));for(let n=0;n<40;n++){let r=n/40*Math.PI*2;e.add(X(),[`#e2345f`,`#ffd23f`,`#ffffff`,`#f47a2c`][Math.floor(n/5)%4],V(s+Math.cos(r)*.165,t+.014,c+Math.sin(r)*.101,.009))}vf(e,s,t+.01,.54);for(let n of[-1,1])Q(e,t+.006,[[s+n*.2,.6200000000000001,1+n,n>0?`#e2345f`:`#2b78c4`],[s+n*.21,.49000000000000005,2,`#ffffff`]],1.2);Hl(e,Tl(e,-.52,.5,.3,.19,2.2,44),t,`#d9ccb0`),yf(e,-.46,t+.004,.44),kl(e,-.655,t,.375,{w:.13,d:.12,h:.22,floors:4,bays:3,kind:`flat`,wall:`#e7c08c`,roof:`#d8ab72`,shutters:`#4f7a5a`,shop:!0,awning:`#c4322a`,ry:.2}),kl(e,-.79,t,.32,{w:.12,d:.11,h:.165,floors:3,bays:3,wall:`#f0d3b0`,ry:.3,shop:!0,awning:`#3c7a5a`});for(let[n,r,i]of[[-.68,.53,`#c4322a`],[-.6,.6,`#ffffff`],[-.5,.64,`#f0b02c`],[-.38,.62,`#c4322a`]])Nl(e,n,t+.004,r,i,1.05);Q(e,t+.005,[[-.64,.57,.6,`#3cc9b7`],[-.55,.56,-1.4,`#e2345f`],[-.44,.58,2.6,`#ffd23f`],[-.34,.55,-.4,`#2b78c4`],[-.72,.46,.3,`#ffffff`]],1.2),e.group(V(-.27,t+.004,.71,1.1),()=>{e.add(Z(.07,.03,.045,.003),`#b9ac92`,V(0,.015,0)),e.add(X(),`#5c4a3a`,V(-.012,.055,0,[.0135,.025,.0125],[0,0,-.3])),e.add(X(),`#5c4a3a`,V(-.003,.083,0,[.012,.0095,.0095])),e.add(F(1,1,5),`#5c4a3a`,V(.005,.066,0,[.004,.026,.004],[0,0,-1.1])),eu(e,.02,.028,0,.1,2);for(let t=0;t<7;t++)e.add(X(),`#e0412f`,V(.02+Math.cos(t*2.4)*.022,.09+Y(t,2)*.022,Math.sin(t*2.4)*.022+.008,.0048))});let l=Tl(e,.58,.5,.2,.12,1.3,40);Cs(e,l,t,K.water,{paint:`#e2d6b6`,width:.03}),e.footprint(`structure`,()=>{let n=.6,r=.44;for(let i=0;i<13;i++){let a=Math.PI+i/12*Math.PI,o=n+Math.cos(a)*.15,s=r+Math.sin(a)*.105;if(e.add(F(.9,1,7),pf,V(o,t+.035,s,[.0052,.065,.0052])),i<12){let a=Math.PI+(i+.5)/12*Math.PI;e.add(I(),`#efe5cc`,V(n+Math.cos(a)*.15,t+.071,r+Math.sin(a)*.105,[.045,.009,.014],[0,-Math.atan2(Math.cos(a)*.105,-Math.sin(a)*.15),0]))}}e.add(Z(.05,.08,.05,.003),pf,V(n,t+.04,.35)),e.add(F(.8,1,10),pf,V(n,t+.12,.35,[.012,.09,.012])),e.add(X(),`#6f8f5a`,V(n,t+.175,.35,[.02,.01,.007])),e.add(X(),`#6f8f5a`,V(.602,t+.19,.35,[.005,.012,.005]))}),[[.5,.52,`#2f86b8`,.4],[.64,.55,`#d8432c`,2.4],[.6,.47,`#ffffff`,-.5]].forEach(([n,r,i,a])=>ps(e,G.model(e=>{e.group(V(0,0,0,.62),()=>Zl(e,i)),e.group(V(-.006,.006,0,.75),()=>jl(e,{jacket:i===`#ffffff`?`#e2345f`:`#ffd23f`}))}),n,t+.012,r,{ry:a,amp:.0015,roll:.02,spin:.05})),$l(e,.42,t,.66,.2),$l(e,.6,t,.69,-.2),Q(e,t,[[.46,.69,-.8,`#8a4fc0`],[.53,.68,1.5,`#f47a2c`]],1.2),Ql(e,.36,t,.66,`#c4322a`,{ry:.1}),kl(e,-.71,t,-.32,{w:.14,floors:3,h:.16,wall:`#f0c9a0`,shutters:`#5a7a4c`,boxes:!0,ry:.15}),kl(e,-.79,t,-.12,{w:.13,floors:2,h:.125,wall:`#fbf0d8`,shutters:`#8a4a3a`,ry:.25,chimney:!0}),kl(e,-.62,t,-.04,{w:.13,floors:3,h:.17,wall:`#e8a888`,shutters:`#fff6e4`,ry:.1,shop:!0,awning:`#3c6a9a`}),kl(e,.63,t,-.05,{w:.14,floors:3,h:.165,wall:`#f3d9a6`,shutters:`#5a7a4c`,ry:-.12,boxes:!0}),kl(e,.79,t,-.12,{w:.13,floors:2,h:.125,wall:`#f0bfa4`,ry:-.25,chimney:!0});for(let n of[-1,1])for(let r=0;r<4;r++)nu(e,n*.55,t,-.6+r*.12,.15);let u=[H(-.42,t+.004,.62),H(-.2,t+.004,.76),H(.08,t+.004,.79),H(.36,t+.004,.73),H(.6,t+.004,.68)];J(e,u,.045,`#dccfae`,{fit:!1});let d=$(u,.05),f=$(a,.1),p=au(l,.045);iu(e,900,[-.95,.95,-.85,.85],(n,r,i)=>eu(e,n,t,r,.1+Y(i,8)*.045,i),{gap:.082,clump:.27,clear:.045,coast:.09,keep:(e,t)=>f(e,t)&&d(e,t)&&p(e,t)&&Math.hypot((e-s)/.28,(t-c)/.24)>1&&Math.hypot((e+.5)/.37,(t-.5)/.26)>1&&!(Math.abs(e)<.56&&t>-.68&&t<.16)&&!(Math.abs(e-.45)<.2&&t>.62)})}function gf(e,t,n,r,i,a,o,s){kl(e,t,n,r,{w:i,d:a,h:o,floors:3,bays:s,kind:`flat`,wall:pf,roof:`#e9dfc8`,trim:`#d8c9a4`,door:`#6b5a4c`}),e.add(Al(i-.025,a-.025,Math.min(i,a)*.28),mf,V(t,n+o+.002,r,1,[0,0,0])),e.add(I(),`#e2d5b4`,V(t,n+o/3,r,[i+.006,.005,a+.006]));let c=Math.max(1,Math.round(i/.055));for(let s=0;s<=c;s++)e.add(R(5),pf,V(t-i/2+s/c*i,n+o+.012,r+a/2,[.0055,.026,.0055]))}function _f(e,t,n,r,i,a,o){e.add(I(),`#8fcb58`,V(t,n+.002,r,[i,.004,a]));let s=(i,a,o,s)=>e.add(I(),`#3f8a3a`,V(t+i,n+.007,r+a,[o,.014,s]));for(let e of[-1,1])s(0,e*a/2,i+.008,.008),s(e*i/2,0,.008,a);s(0,0,i*.6,.006),s(0,0,.006,a*.7);let c=[`#e2345f`,`#ffd23f`,`#ff9ec4`,`#ffffff`];for(let s of[-1,1])for(let l of[-1,1]){for(let u=0;u<3;u++)e.add(X(),c[(o+(s+1)/2)%4],V(t+s*i*(.16+u*.08),n+.007,r+l*a*.24,.0068));e.add(R(7),`#357a36`,V(t+s*i/2,n+.01,r+l*a/2,[.0085,.032,.0085]))}}function vf(e,t,n,r){let i=`#e9dfca`;e.footprint(`structure`,()=>e.group(V(t,n,r,1.15),()=>{let t=(e,t,n)=>Array.from({length:11},(r,i)=>new z(e+Math.cos(i/10*Math.PI)*t,-(n+Math.sin(i/10*Math.PI)*t))).concat([new z(e-t,-.001),new z(e+t,-.001)]),n=[[-.125,0],[.125,0],[.125,.088],[-.125,.088]].map(([e,t])=>new z(e,-t));e.add(j(n,-.02,.02,0,0,[t(0,.0155,.05),t(-.05,.0145,.048),t(.05,.0145,.048)]).rotateX(Math.PI/2),i);for(let t of[-1,1])e.add(I(),`#8d8069`,V(t*.098,.022,.0205,[.017,.044,.001]));for(let t of[-.119,-.076,-.025,.025,.076,.119])for(let n of[-1,1])e.add(F(.9,1,8),`#fffaf0`,V(t,.043,n*.024,[.005,.082,.005]));e.add(I(),`#fffaf0`,V(0,.09,0,[.262,.009,.056])),e.add(Z(.085,.036,.036,.002),i,V(0,.112,0)),e.add(qe(),`#fffaf0`,V(0,.139,0,[.095,.02,.04]));for(let t of[-1,1])for(let n of[.06,.09,.118])e.add(R(6),`#fffaf0`,V(t*n,.094,.006,[.007,.026,.007]));e.add(X(),`#fffaf0`,V(0,.158,0,[.013,.011,.006]))}))}function yf(e,t,n,r){let i=`#f6ecd4`,a=`#e8b83a`;for(let a of[-1,1])kl(e,t+a*.082,n,r-.035,{w:.12,d:.09,h:.2,floors:4,bays:3,kind:`flat`,wall:i,roof:`#e9dcba`,ry:a*.45,trim:`#fffaf0`,shop:!0});e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{e.add(F(1,1,24),i,V(0,.115,0,[.055,.23,.055]));for(let t of[.055,.105,.155,.205])for(let n=0;n<7;n++){let r=n/6*Math.PI*.9+.157;e.add(I(),K.windowBlue,V(Math.cos(r)*.055,t-.02,Math.sin(r)*.055,[.003,.03,.013],[0,-r,0]),`glass`)}for(let t=0;t<6;t++){let n=(t+.5)/6*Math.PI*.9+.157;e.add(F(1,1,6),`#fffaf0`,V(Math.cos(n)*.0585,.155,Math.sin(n)*.0585,[.0042,.11,.0042]))}for(let t of[.095,.213,.232])e.add(F(1,1,24),`#fffaf0`,V(0,t,0,[.063,.007,.063]));let t=su(e,0,.234,0,.05,`#3a4352`,{drum:i,drumH:.03,tall:1.15,finial:a});for(let t=0;t<10;t++){let n=t/10*Math.PI*2;e.add(X(),a,V(Math.cos(n)*.044,.288,Math.sin(n)*.044,.006))}e.add(X(),a,V(0,t+.008,0,[.006,.014,.006]));for(let n of[-1,1])e.add(X(),a,V(n*.011,t+.015,0,[.012,.004,.003],[0,0,n*.6]))}))}function bf(e){let t=.17,n=.36;vs(e,{radius:.98,top:`#f8e8c4`,side:`#e6c787`,sideDark:K.sandDark,topY:t});let r=_s(Pt(e.rand,.84,.05,56,[1.08,.74]),1,0,-.3);ys(e,r,.15000000000000002,n,`#8fcf5a`,`#e2c892`);let i=e.shore;e.shore=r;let a=(e,t,r=.006)=>H(e,n+r,t),o=[a(-.95,-.02),a(-.5,.07),a(0,.1),a(.5,.06),a(.95,-.05)],s=[a(-.95,-.42),a(-.4,-.38),a(.1,-.37),a(.5,-.4),a(.95,-.45)];for(let t=0;t<15;t++){let r=-.7+t*.1;Hl(e,Vl(r,Sf(o,r)-.085,.104,.075,-(Sf(o,r+.05)-Sf(o,r-.05))*10*.99),n,t%2?`#f3d9cf`:`#efe0d2`,.004)}Kl(e,s,.075),Kl(e,o,.095),J(e,[-.5,-.25,0,.25,.48].map(e=>a(e,Sf(o,e)+.158)),.034,`#f3d9cf`,{fit:!1});let c=[a(.2,.08),a(.2,-.38)];Kl(e,c,.06,{fit:!1,dash:null});let l=[[-.65,3,`#ffd3dc`,`#f0769a`,`#ff5fa2`,0],[-.46,4,`#bfeae2`,`#3fb8ac`,`#4ff0e0`,1],[-.25,3,`#fff3c9`,`#f2b33c`,`#ffb03b`,2],[-.03,4,`#ffffff`,`#6fb3e6`,`#5fc8ff`,0],[.4,4,`#ffc9b0`,`#f0764a`,`#ff7a4a`,1],[.6,3,`#d8ccf5`,`#9a78d8`,`#c58cff`,2]];l.forEach(([t,r,i,a,s,c])=>wf(e,t,n,Sf(o,t)-.19,r,i,a,s,c)),l.forEach(([t,,,,,n],r)=>{for(let i of[-.05,.05])Nl(e,t+i,.364,Sf(o,t)-.085,[`#e2542c`,`#3cc9b7`,`#f0b02c`][(n+r)%3],.85)}),Ul(e,-.62,n,-.58,{w:.13,d:.1,h:.4,skin:`bands`,wall:`#fbf7ee`,glass:K.windowTeal,balconies:`#ffffff`,top:`garden`}),Ul(e,-.42,n,-.68,{w:.12,d:.11,h:.62,skin:`curtain`,wall:`#eaf6f8`,glass:`#6fc0d4`,tiers:[[.07,.72]],top:`pad`});let u=Ul(e,-.17,n,-.6,{w:.17,d:.13,h:.8,skin:`bands`,wall:K.cream,glass:K.windowTeal,balconies:K.teal,tiers:[[.08,.72],[.05,.45]],top:`none`});e.add(R(4),K.teal,V(-.17,u,-.6,[.05,.06,.04],[0,Math.PI/4,0])),e.add(F(1,1,5),K.metal,V(-.17,u+.1,-.6,[.002,.1,.002])),e.add(X(),`#ff5f5f`,V(-.17,u+.15,-.6,.006),`glass`),Ul(e,.08,n,-.7,{w:.12,d:.1,h:.52,skin:`curtain`,wall:`#ffffff`,glass:`#4f9fc8`,top:`plant`});for(let[t,r,i]of[[.3,-.63,.66],[.47,-.66,.54]])Tf(e,t,n,r,i);Ul(e,.66,n,-.56,{w:.12,d:.1,h:.36,skin:`bands`,wall:`#ffe9de`,glass:`#5f9cc4`,balconies:`#ffffff`,top:`garden`});for(let[t,r,i,a]of[[-.17,-.5,.22,.09],[.385,-.55,.26,.08],[.08,-.62,.16,.08],[-.62,-.5,.15,.07],[.66,-.49,.14,.06]])Hl(e,Vl(t,r,i,a),n,`#efe3d6`,.005);e.footprint(`structure`,()=>{Hl(e,Vl(-.4,-.5,.2,.1),n,`#dff2f4`,.008),e.add(I(),K.pool,V(-.4,.3695,-.5,[.13,.002,.05]),`water`);for(let t=0;t<5;t++)e.add(I(),`#ffffff`,V(-.45+t*.026,.373,-.46,[.012,.004,.024]))});let d=(e,t)=>e.map(e=>e.clone().add(new P(0,.003,t)));Jl(e,G.model(e=>e.group(V(0,0,0,1.25),()=>Wl(e,`#e0201c`,{kind:`sport`})),`miami-911`),d([-.66,-.33,0,.33,.66].map(e=>a(e,Sf(o,e))),.024),{speed:.26}),Jl(e,G.model(e=>e.group(V(0,0,0,1.1),()=>Wl(e,`#3cc9b7`,{kind:`pickup`}))),d([-.66,-.33,0,.33,.66].map(e=>a(e,Sf(o,e))),-.022).reverse(),{speed:.08}),Jl(e,G.model(e=>Gl(e,`#ffffff`,1,`#3cc9b7`)),d(s,.018),{speed:.07}),e.group(V(-.13,.366,Sf(o,-.13)+.062,1.1,[0,-.06,0]),()=>Wl(e,`#ffd23f`)),e.group(V(.33,.366,Sf(o,.33)+.062,1.1,[0,.1,0]),()=>Wl(e,`#f49ac1`,{kind:`pickup`}));for(let t=0;t<16;t++){let r=-.72+t*.096,i=Sf(o,r);t%3?zl(e,r,n,i+.082,.24+Y(t,2)*.1,t):Hd(e,r,n,i+.12,.2,t),t%4==1&&Ml(e,r+.04,n,i+.066,.09,`#f4efe2`),t%5==2&&$l(e,r+.045,n,i+.115)}Q(e,n,[[-.58,.13,0,`#ff7aa8`],[-.36,.19,3.1,`#ffffff`],[-.34,.2,3.1,`#3cc9b7`],[.06,.21,.2,`#ffd23f`],[.44,.16,3,`#2b78c4`],[-.2,0,1,`#e2345f`],[.13,.01,2,`#ffffff`],[.5,-.02,0,`#f47a2c`]],1.2),iu(e,260,[-.9,.9,-.92,0],(t,r,i)=>i%3?eu(e,t,n,r,.075+Y(i,8)*.03,i):zl(e,t,n,r,.15+Y(i,9)*.07,i),{gap:.065,clear:.012,coast:.05,keep:(e,t)=>$(o,.125)(e,t)&&$(s,.062)(e,t)&&$(c,.05)(e,t)}),e.shore=i,e.add(j(_s(i,.985),.15000000000000002,.171,.002),`#ead5a4`),e.add(j(_s(i,.91),.15000000000000002,.17250000000000001,.002),`#faecca`);for(let n=0;n<40;n++){let i=Ls(r,Math.PI*(.05+n/39*.9));e.add(R(5),n%2?`#9fbf5a`:`#86ad4c`,V(i.x*1.03,t,i.y+.028+Y(n,6)*.02,[.018,.035+Y(n,7)*.02,.018]))}for(let t of[-.42,.24])for(let n=0;n<9;n++)e.add(Z(.07,.012,.03,.002),`#d9b888`,V(t,.348-n*.021,Cf(r,t)-.02+n*.027));Ef(e,-.18,t,.52,`#ff8fb8`,`#ffe14d`,`#3cc9d9`),Ef(e,.52,t,.44,`#4fd0c4`,`#ff8a4c`,`#ffffff`);let f=[`#ff7aa8`,`#3cc9b7`,`#ffd23f`,`#f47a2c`];for(let n=0;n<2;n++)for(let r=0;r<9;r++){let i=-.6+r*.15+n*.05,a=.62+n*.12-i*i*.32;Math.hypot(i+.18,a-.52)<.1||Math.hypot(i-.52,a-.44)<.1||e.group(V(i,t,a),()=>{e.add(F(1,1,5),`#f4ead6`,V(0,.04,0,[.0025,.08,.0025])),e.add(F(.06,1,8),f[(r+n)%4],V(0,.08,0,[.042,.02,.042]));for(let t of[-1,1])e.add(I(),`#ffffff`,V(t*.026,.008,.012,[.018,.005,.05]))})}e.group(V(-.12,.17300000000000001,.855,1,[0,.12,0]),()=>{for(let t of[-1,1])e.add(I(),`#ff5fa2`,V(0,0,t*.055,[.21,.002,.003])),e.add(I(),`#ff5fa2`,V(t*.105,0,0,[.003,.002,.113])),e.add(F(1,1,5),`#ffffff`,V(0,.034,t*.064,[.003,.07,.003]));for(let t=0;t<5;t++)e.add(I(),`#ffffff`,V(0,.042+t*.006,0,[.0012,.0012,.128]));for(let t=0;t<11;t++)e.add(I(),`#ffffff`,V(0,.054,-.064+t*.0128,[.0012,.026,.0012]));Q(e,0,[[-.06,.02,0,`#f05a3c`],[-.075,-.03,0,`#ffd23f`],[.055,.025,3.14,`#3cc9b7`],[.07,-.025,3.14,`#e2345f`]],1.3)}),Q(e,t,[[-.5,.66,1,`#e2345f`],[-.32,.72,2,`#f1c29a`],[.12,.84,1.6,`#3cc9b7`],[.15,.85,1.4,`#ffd23f`],[.32,.78,1,`#ff7aa8`],[.68,.5,2,`#2b78c4`],[-.72,.42,1,`#ffffff`],[.4,.55,0,`#f1c29a`]],1.2),ps(e,G.model(e=>e.group(V(0,.024,0),()=>{e.add(j([[.1,0],[.05,.034],[-.09,.034],[-.09,-.034],[.05,-.034]].map(([e,t])=>H(e,0,t)).map(e=>xf(e)),-.02,.028,.004,.2),`#ffffff`),e.add(I(),`#3cc9d9`,V(-.01,.014,0,[.16,.005,.0705])),e.add(Z(.045,.035,.046,.004),`#ffffff`,V(.02,.046,0)),e.add(I(),`#1d2c3c`,V(.02,.05,0,[.046,.013,.047]),`glass`),e.add(I(),`#ffffff`,V(-.02,.074,0,[.12,.004,.056]));for(let t of[-1,1]){e.add(F(1,1,4),`#c8ccd4`,V(-.07,.05,t*.024,[.0016,.046,.0016]));for(let n=0;n<3;n++)e.add(F(1,1,6),`#f0b02c`,V(-.03-n*.016,.037,t*.026,[.0045,.022,.0045]))}e.add(F(1,1,4),`#c8ccd4`,V(-.03,.1,0,[.0015,.055,.0015])),e.add(I(),`#e0302c`,V(-.049,.115,0,[.038,.025,.002])),e.add(I(),`#ffffff`,V(-.049,.115,0,[.0455,.005,.0026],[0,0,-.58])),Q(e,.028,[[-.06,.004,0,`#26313c`],[.07,0,0,`#26313c`]],1)})),-.94,0,.72,{ry:.35,amp:.004,roll:.03,s:1.25,sea:!0}),hs(e,1.36,.35,.2)}var xf=e=>Vl(e.x,e.z,0,0)[0];function Sf(e,t){for(let n=0;n<e.length-1;n++)if(t<=e[n+1].x){let r=Math.max(0,(t-e[n].x)/(e[n+1].x-e[n].x)),i=r*r*(3-2*r);return e[n].z+(e[n+1].z-e[n].z)*(.5*r+.5*i)}return e[e.length-1].z}function Cf(e,t){let n=-9;for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length];(i.x-t)*(a.x-t)>0||i.x===a.x||(n=Math.max(n,i.y+(t-i.x)/(a.x-i.x)*(a.y-i.y)))}return n}function wf(e,t,n,r,i,a,o,s,c){let l=.17,u=.13,d=.05,f=i*d+.012;e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{e.add(Z(l,f,u,.008),a,V(0,f/2,0)),e.add(Z(.18000000000000002,.01,.14,.002),`#ffffff`,V(0,.005,0));for(let t=0;t<i;t++){let n=t*d+.03;for(let r of[-1,1])if(t===0)e.add(I(),K.windowBlue,V(r*.053,.026,u/2,[.048,.03,.004]),`glass`);else{for(let t of[.036,.066])e.add(I(),K.windowBlue,V(r*t,n,u/2,[.02,.024,.004]),`glass`);e.add(I(),K.windowBlue,V(r*l/2,n,u/2-.022,[.004,.024,.03]),`glass`),e.add(I(),K.windowBlue,V(r*l/2,n,-.02,[.004,.024,.03]),`glass`),e.add(I(),o,V(r*.055,n+.016,.069,[.066,.004,.014])),e.add(I(),o,V(r*l/2+r*.003,n+.016,.02,[.012,.004,.1]))}}let t=c===1?.075:.05;if(e.add(Z(.036,f+t,.03,.004),o,V(0,(f+t)/2,u/2-.004)),c===0)for(let n of[-1,1])e.add(Z(.016,f+t*.55,.024,.003),`#ffffff`,V(n*.026,(f+t*.55)/2,u/2-.004));c===1&&(e.add(F(1,1,14),`#ffffff`,V(0,f+t,u/2-.004,[.018,.034,.018])),e.add(R(14),o,V(0,f+t+.017,u/2-.004,[.019,.022,.019]))),c===2&&e.add(F(1,1,16),o,V(0,f+t,u/2-.004,[.018,.03,.018],[Math.PI/2,0,0]));for(let n of[-1,0,1])e.add(I(),s,V(n*.01,f*.66+t/2,.077,[.003,f*.62+t*.6,.003]),`glass`);for(let t of[-1,1])e.add(I(),s,V(t*.052,f-.006,.068,[.06,.003,.004]),`glass`);e.add(I(),`#26384a`,V(0,.02,.077,[.024,.034,.003]),`glass`),e.add(Z(l*.94,.007,.038,.003),o,V(0,.048,.083)),e.add(I(),s,V(0,.048,.10300000000000001,[l*.9,.003,.002]),`glass`);for(let t of[-1,1])e.add(I(),`#ffffff`,V(0,f+.004,t*u/2*.97,[l*.95,.01,.005])),e.add(I(),`#ffffff`,V(t*l/2*.97,f+.004,0,[.005,.01,u*.95]));e.add(Z(.04,.02,.035,.002),`#d9dcdc`,V(-.045,f+.01,-.03)),e.add(I(),c===2?K.pool:`#e9d3b0`,V(.04,f+.001,-.015,[.06,.003,.05]),c===2?`water`:`solid`)}))}function Tf(e,t,n,r,i){e.footprint(`structure`,()=>{let a=Math.round(i/.034),o=i/a;e.add(F(1,1,18),`#5fb0c8`,V(t,n+i/2,r,[.056,i,.05]),`glass`);for(let i=0;i<=a;i++)e.add(F(1,1,18),`#ffffff`,V(t,n+i*o,r,[.064+i%2*.002,.008,.058]));e.add(F(1,1,14),`#e8edef`,V(t,n+i+.018,r,[.03,.03,.028])),e.add(F(1,1,5),K.metal,V(t,n+i+.06,r,[.0015,.06,.0015]))})}function Ef(e,t,n,r,i,a,o){e.footprint(`structure`,()=>e.group(V(t,n,r,1.3),()=>{for(let t of[-.032,.032])for(let n of[-.026,.03])e.add(F(1,1,5),`#ffffff`,V(t,.02,n,[.0035,.04,.0035]));e.add(I(),`#ffffff`,V(0,.041,.004,[.092,.005,.086])),e.add(F(1,1,8),i,V(0,.068,-.008,[.036,.05,.034],[0,Math.PI/8,0])),e.add(F(1,1,8),o,V(0,.052,-.008,[.037,.006,.035],[0,Math.PI/8,0])),e.add(I(),`#1f3f5c`,V(0,.074,.0235,[.024,.018,.002]),`glass`),e.add(R(8),a,V(0,.093,-.008,[.052,.03,.05],[0,Math.PI/8,0])),e.add(F(1,1,4),`#ffffff`,V(0,.135,-.008,[.0015,.035,.0015])),e.add(I(),`#e0302c`,V(.011,.146,-.008,[.022,.013,.002])),e.add(I(),o,V(0,.056,.046,[.092,.003,.003]));for(let t=0;t<6;t++)e.add(I(),`#ffffff`,V(.052+t*.01,.036-t*.0066,.01,[.011,.004,.026]))}))}function Df(e){vs(e,{radius:.97,top:`#94c255`,side:`#d08a48`,sideDark:`#a8683a`});let t=(e,t,n=0)=>H(e,q+n,t),n=Dl(e,{ridges:[[[-.84,-.22,.1],[-.68,-.42,.36],[-.5,-.56,.76],[-.3,-.62,.5],[-.12,-.6,.3]],[[.12,-.6,.3],[.3,-.62,.58],[.46,-.58,.42],[.62,-.5,.68],[.78,-.34,.26],[.86,-.18,.08]],[[-.3,-.7,.4],[0,-.74,.3],[.3,-.7,.44]],[[-.5,-.56,.6],[-.44,-.36,.22]],[[.62,-.5,.54],[.56,-.32,.18]]],bounds:[-.97,.97,-.95,0],slope:1.85,foot:.08,rim:3,snow:.36,grass:.19,rock:[`#8f8b93`,`#a09aa0`,`#807b85`],grassPaint:[`#5f9a40`,`#6dab48`,`#86b84e`]}),r=(e,t)=>Math.max(0,n(e,t)),i=.012,a=[t(0,-.4,i),t(-.05,-.24,i),t(.03,-.06,i),t(-.03,.14,i),t(.04,.36,i),t(-.04,.6,i),t(0,.95,i)];As(e,a,.1,K.river,1.2,`#a89878`,`tail`),Mu(e,Tl(e,0,-.42,.1,.06,3),K.river,`#9c9488`,1.2),e.textured(W.rock,()=>{for(let t=0;t<34;t++){let n=t%2?1:-1,r=Y(t,1),i=n*(.045+r*.13),a=.17*(1-r*.75)*(.55+Y(t,2)*.55),o=-.5+r*.07+Y(t,3)*.03;e.add(We(0),[`#928c94`,`#a39da3`,`#837d88`][t%3],V(i,q+a*.5,o,[.03+Y(t,4)*.02,a*.62,.032],[0,t,0]))}for(let t=0;t<9;t++)e.add(We(0),t%2?`#8a848e`:`#98929a`,V(-.06+t*.015,q+.09,-.525+t%3*.012,[.032,.1,.035],[0,t,0]))}),As(e,[t(0,-.49,.185),t(0,-.462,.182),t(0,-.447,.1),t(0,-.44,.012)],.06,`#bfe6f5`,2,null,!1),is(e,t(0,-.42,.02),{count:5,height:.07,size:.018,spread:.05,steam:!0});let o=[t(-.96,.2,.006),t(-.6,.17,.006),t(-.3,.14,.006),t(-.13,.13,.006)],s=[t(.09,.13,.006),t(.3,.15,.006),t(.62,.1,.006),t(.96,.02,.006)];Kl(e,o,.075,{reach:.12}),Kl(e,s,.075,{reach:.12}),e.footprint(`structure`,()=>{e.add(Z(.27,.016,.092,.003),`#a87848`,V(-.02,q+.018,.13));for(let t=0;t<16;t++)e.add(I(),t%2?`#c08c58`:`#b07c4a`,V(-.146+t*.0168,q+.0268,.13,[.015,.002,.09]));for(let t of[-1,1]){for(let n of[.045,.06])e.add(I(),`#8a5c36`,V(-.02,q+n,.13+t*.044,[.27,.005,.005]));for(let n=0;n<6;n++)e.add(I(),`#7a4e2c`,V(-.15+n*.052,q+.04,.13+t*.044,[.007,.055,.007]))}}),us(e,G.model(e=>e.group(V(0,0,0,1.1),()=>{Wl(e,`#3f7fa8`,{kind:`pickup`}),e.add(Z(.03,.01,.026,.003),`#b07440`,V(-.026,.03,0))})),(e=>[t(-.8,.185,.009),t(-.6,.17,.009),t(-.3,.14,.009),t(-.17,.13,.012),t(-.13,.13,.028),t(.09,.13,.028),t(.13,.13,.012),t(.3,.15,.009),t(.62,.1,.009),t(.8,.06,.009)])(0),{speed:.08}),is(e,Pu(e,-.36,q,-.12,{w:.19,d:.13,h:.085,ry:.2,roof:`#9a4a34`}),{count:6,height:.24,size:.016}),Fu(e,-.2,q,-.11,.3),e.group(V(-.19,q,-.035,1),()=>{e.add(F(1,1,8),`#c08a55`,V(0,.009,0,[.013,.018,.013])),e.add(I(),`#8a5a34`,V(.006,.03,0,[.0025,.034,.0025],[0,0,.5])),e.add(I(),`#b9c2c8`,V(-.002,.018,0,[.011,.007,.003],[0,0,.5]))}),Q(e,q,[[-.155,-.03,3.1,`#c4322a`]],1.2),J(e,[t(-.33,-.01,.0055),t(-.31,.06,.0055),t(-.31,.12,.0055)],.036,`#c9b48a`,{fit:!1});for(let[t,n,r,i]of[[-.6,.36,.3,.1],[-.42,.33,2.7,.1],[-.5,.47,.1,.11],[-.3,.42,.7,.09],[-.68,.48,-.4,.075],[-.36,.55,2.4,.07]])Js(e,`sketchfab/bison.glb`,t,.36,n,i,r,{footprint:!1})||ms(e,Xc,Zc,H(.08,.1,0),t,q,n,{ry:r,s:i*7,dip:.55});Iu(e,[t(-.84,.29),t(-.6,.255),t(-.34,.225),t(-.16,.215)]);for(let[t,n,r]of[[-.62,-.02,.4],[-.69,.02,2.4],[-.56,.05,1.2]])e.group(V(t,q,n,1.05,[0,r,0]),()=>zu(e,t<-.65,`#d39a5c`));e.group(V(-.3,q,.74),()=>{e.textured(W.earth,()=>{e.add(F(.8,1,14),`#c49a62`,V(0,.007,0,[.085,.016,.062])),e.add(F(1,1,14),`#8a5f38`,V(0,.0155,0,[.055,.002,.038]));for(let[t,n,r]of[[-.09,-.02,.03],[.095,.02,.026]])e.add(rt(),`#d3a970`,V(t,.008,n,[r,r*.7,r]))});for(let t=0;t<8;t++)e.add(F(.2,1,6),[`#f2fbff`,`#d9c8f4`,`#cfe8f6`,`#8d8792`][t%4],V(.075+(Y(t,1)-.5)*.05,.02,.028+Y(t,2)*.03,[.0055,.026,.0055],[Y(t,3)-.5,0,(Y(t,4)-.5)*1.4]),t%4==3?`solid`:`glass`);Q(e,.014,[[-.03,.004,.3,`#2b78c4`],[.03,-.012,2.8,`#e2542c`]],1.2),e.add(I(),`#8a5a34`,V(-.012,.045,.004,[.0025,.036,.0025],[0,0,-.8])),e.add(I(),`#6b747c`,V(.002,.058,.004,[.024,.003,.003],[0,0,-.8]))});let c=.4,l=-.13;e.add(bt(_s(Pt(e.rand,.15,.08,28,[1.15,.8]),1,c,l),q+.003),`#e6dcc4`),e.add(bt(_s(Pt(e.rand,.105,.08,28,[1.15,.8]),1,c,l),q+.0045),`#d6c7a4`),e.group(V(c,q,l,.62),()=>as(e,0,0,0,.85)),Of(e,Array.from({length:13},(e,n)=>{let r=-.15+n/12*3.45;return t(c+Math.cos(r)*.215,l+Math.sin(r)*.17)})),Q(e,q+.017,Array.from({length:11},(e,t)=>{let n=.2+t*.27;return[c+Math.cos(n)*.215,l+Math.sin(n)*.17,Math.PI+n,[`#e2345f`,`#ffd23f`,`#2b78c4`,`#ffffff`,`#3cc9b7`,`#f05a3c`][t%6]]}),1.15);let u=.45,d=.48,f=(e,t)=>Array.from({length:64},(n,r)=>{let i=r/64*Math.PI*2,a=1+.05*Math.sin(i*3+1)+(e>.12?.075*Math.sin(i*13+t)*Math.sin(i*5+t):.015*Math.sin(i*7));return new z(u+Math.cos(i)*e*1.28*a,d+Math.sin(i)*e*.86*a)});[[.262,`#e9dcc0`,1],[.24,`#b5532a`,2],[.215,`#ee7b2c`,2.4],[.186,`#ffb733`,3],[.158,`#f3e04e`,3.6],[.138,`#6fc66a`,4],[.12,`#35b9b4`,5]].forEach(([t,n,r],i)=>e.add(bt(f(t,r),q+.003+i*.0013),n)),e.add(Wt(f(.103,6),q+.0135),`#1f78d1`,void 0,`water`),is(e,t(u,d,.02),{count:7,height:.17,size:.026,period:4.5,spread:.12,steam:!0}),Of(e,[t(.14,.62),t(.22,.73),t(.38,.775),t(.55,.76),t(.68,.66)]),Q(e,q+.017,[[.25,.745,-1.5,`#e2345f`],[.36,.775,-1.5,`#2b78c4`],[.39,.775,-1.7,`#ffd23f`],[.54,.762,-1.9,`#ffffff`],[.62,.71,-2.2,`#3cc9b7`]],1.15);for(let[t,n,r,i,a]of[[.27,.225,1.4,`#e8e2d4`,`van`],[.35,.228,1.5,`#e2542c`,`hatch`]])e.group(V(t,q+.002,n,1,[0,r,0]),()=>Wl(e,i,{kind:a}));e.group(V(.76,q,.24,1),()=>{Js(e,`pirate/chest.glb`,0,0,0,.042,-.4,{footprint:!1})||e.add(Z(.05,.034,.034,.004),`#9a5a2c`,V(0,.017,0));for(let t=0;t<5;t++)e.add(X(),`#ffcf3a`,V(.02+t*.006,.004,.026+t%2*.007,[.005,.0025,.005]),`glass`)}),e.group(V(.67,q,.25,1.2,[0,1.2,0]),()=>jl(e,{jacket:`#c9803a`,hat:`#d8b25a`,pack:`pack`}));let p=[$(a,.09),$(o,.07),$(s,.07)];iu(e,430,[-.92,.92,-.42,.88],(t,n,i)=>{let a=r(t,n);a>.22||(n>.2&&i%5==0?eu(e,t,q+a,n,.115,i,[`#d8c23c`,`#a9c24a`,`#7dbb4c`]):tu(e,t,q+a-.006,n,.11+Y(i,8)*.085,i,!1,i%3?`#3f7f42`:`#4d8a44`))},{seed:4,gap:.058,clear:.02,coast:.055,clump:.38,keep:(e,t)=>p.every(n=>n(e,t))&&Math.hypot((e-c)/1.2,t-l)>.215&&!(Math.hypot((e-u)/1.25,t-d)<.27)&&!(t>.58&&e>.1&&e<.72)&&!(e>-.76&&e<-.2&&t>.2&&t<.62)&&Math.hypot(e+.3,t-.74)>.13&&Math.hypot(e-.72,t-.27)>.13&&Math.hypot(e+.62,t-.02)>.12&&Math.hypot(e+.3,t+.02)>.12});for(let[t,n,r]of[[-.12,.3,.02],[.13,.32,.024],[-.13,.62,.022],[.11,.02,.02],[-.14,-.2,.024],[.07,-.26,.022]])e.textured(W.rock,()=>e.add(rt(),`#a59d98`,V(t,q+r*.3,n,r,[0,t*30,0])))}function Of(e,t){for(let n=0;n<t.length-1;n++){let r=t[n],i=t[n+1],a=r.distanceTo(i),o=Math.max(1,Math.round(a/.017)),s=-Math.atan2(i.z-r.z,i.x-r.x);for(let t=0;t<o;t++){let n=r.clone().lerp(i,(t+.5)/o);e.add(I(),[`#b98f62`,`#a87f54`,`#c49c6e`][t%3],V(n.x,n.y+.0135,n.z,[a/o-.001,.006,.042],[0,s,0]))}e.add(I(),`#6e4e34`,V((r.x+i.x)/2,r.y+.006,(r.z+i.z)/2,[a,.01,.03],[0,s,0]))}}var kf=e=>F(e,1,4).clone().rotateY(Math.PI/4);function Af(e){vs(e,{radius:.98,top:`#93c255`});let t=[`#d8402c`,`#e8742c`,`#f0b030`,`#c4302c`,`#ee8f34`],n=Dl(e,{ridges:[[[-.7,-.4,.14],[-.48,-.56,.32],[-.2,-.6,.42],[.06,-.62,.3],[.3,-.62,.16]]],bounds:[-.97,.66,-.96,.04],slope:.95,foot:.18,grass:2,rough:[.05,.03],grassPaint:[`#8fae48`,`#a8b04a`,`#b8a848`]}),r=(e,t)=>q+Math.max(0,n(e,t)),[i,a]=[-.2,-.56],o=r(i,a);e.footprint(`structure`,()=>{for(let t of[-1,1])e.add(F(1,1,4),`#e8ecf0`,U(H(i+t*.02,o-.02,a),H(i+t*.009,o+.3,a),.004));for(let t=0;t<11;t++)e.add(F(1,1,3),`#e8ecf0`,U(H(i-.018+t*8e-4,o+t*.026,a),H(i+.018-t*8e-4,o+.026+t*.026,a),.002));e.add(I(),`#e8ecf0`,V(i,o+.225,a,[.15,.018,.014])),e.add(I(),`#e8ecf0`,V(i,o+.3,a,[.022,.012,.014]));for(let t=0;t<12;t++)e.add(X(),`#fffbe8`,V(i,o+.03+t*.024,a+.011,.0055),`glass`);for(let t=0;t<9;t++)e.add(X(),`#fffbe8`,V(i-.068+t*.017,o+.225,a+.011,.0055),`glass`)});let[s,c]=[-.36,-.36],l=r(s,c)+.015;e.footprint(`structure`,()=>{e.textured(W.rock,()=>e.add(F(1,1.1,20),`#cfc4ae`,V(s,l-.035,c,[.1,.075,.075])));for(let t=0;t<12;t++){let n=t/11*Math.PI;e.add(I(),`#e6dcc8`,V(s+Math.cos(n)*.095,l+.011,c+Math.sin(n)*.07,[.005,.018,.005]))}}),kl(e,s,l,c-.03,{w:.12,d:.05,floors:1,h:.05,bays:5,wall:`#d8c8a8`,roof:`#4f7a6a`,pitch:.7,stone:!0}),Q(e,l+.002,[[s-.04,c+.045,-1.57,`#2b78c4`],[s+.03,c+.05,-1.4,`#ffd23f`]],1.15);let u=q+.008,d=[H(-.98,u,.02),H(-.5,u,.06),H(0,u,.06),H(.5,u,-.02),H(.98,u,-.12)],f=[H(-.12,u-.001,.07),H(-.14,u-.001,.4),H(-.1,u-.001,.98)],p=[H(-.12,u-.001,.62),H(.3,u-.001,.63),H(.7,u-.001,.5)];Hl(e,Vl(.2,-.15,.62,.22,.08),q,`#c8c4bc`,.004),Hl(e,Vl(.14,.44,.34,.2),q,`#d8ccb4`,.005),J(e,p,.06,`#c4b8a4`),Kl(e,f,.06),Kl(e,d,.075);for(let[t,n,r,i,a,o,s,c]of[[-.02,-.14,.1,.34,`#dfe5ea`,`curtain`,`plant`,.05],[.1,-.2,.1,.42,`#8f9aa6`,`bands`,`pad`,.05],[.22,-.13,.1,.3,`#e8dcc4`,`grid`,`tank`,.05],[.33,-.21,.1,.37,`#c9d8e2`,`curtain`,`plant`,.1],[.44,-.14,.1,.26,`#b7604a`,`grid`,`garden`,.12]])Ul(e,t,q,n,{w:r,d:.09,h:i,wall:a,skin:o,top:s,ry:c});e.group(V(.22,q,-.3),()=>{Ul(e,0,0,0,{w:.13,d:.05,h:.46,wall:`#dfe3e6`,skin:`bands`,top:`none`}),Ul(e,0,0,0,{w:.05,d:.13,h:.462,wall:`#dfe3e6`,skin:`bands`,top:`none`})}),e.footprint(`structure`,()=>e.group(V(.14,q,.29,1.12),()=>{let t=`#d9cdb2`;e.add(Z(.15,.11,.17,.003),t,V(0,.055,-.045));for(let t of[-1,1])e.add(Z(.092,.006,.175,.002),`#5f7f78`,V(t*.037,.134,-.045,1,[0,0,-t*.6]));for(let n of[-1,1]){e.add(Z(.05,.24,.05,.002),t,V(n*.062,.12,.05));for(let t of[.075,.14,.2])e.add(I(),t>.18?`#4a4038`:K.windowBlue,V(n*.062,t,.0755,[.016,.036,.002]),t>.18?`solid`:`glass`),e.add(I(),`#efe6d0`,V(n*.062,t-.028,.076,[.052,.004,.003]));for(let t of[-1,1])for(let r of[-1,1])e.add(R(4),`#efe6d0`,V(n*.062+t*.021,.24,.05+r*.021,[.006,.026,.006]))}e.add(Z(.078,.15,.03,.002),t,V(0,.075,.052));for(let t=0;t<3;t++){let n=(t-1)*.025;e.add(I(),`#4a3a30`,V(n,.022,.068,[.016,.044,.002])),e.add(R(3),`#4a3a30`,V(n,.044,.068,[.0092,.014,.001])),e.add(I(),`#5f8fd0`,V(n,.09,.068,[.013,.036,.002]),`glass`)}for(let t=0;t<6;t++)e.add(R(4),`#efe6d0`,V(-.032+t*.0128,.15,.052,[.005,.014,.005]));for(let t=0;t<5;t++)for(let n of[-1,1])e.add(I(),`#5f8fd0`,V(n*.0755,.06,-.115+t*.032,[.002,.05,.012]),`glass`)})),e.add(F(1,1,14),`#c4b89c`,V(.14,q+.01,.48,[.028,.012,.028])),e.add(F(.7,1,8),`#d9d0ba`,V(.14,q+.04,.48,[.012,.055,.012])),e.add(X(),`#5f8a78`,V(.14,q+.078,.48,[.007,.015,.007])),Q(e,q+.005,[[.05,.46,0,`#e2345f`],[.07,.5,1.2,`#ffd23f`],[.21,.46,3,`#2b78c4`],[.24,.5,2,`#ffffff`],[.17,.52,1.6,`#3cc9b7`],[.1,.425,-1.5,`#8a4fc0`],[.02,.51,-.5,`#f47a2c`]],1.2),Ql(e,.02,q+.005,.42,`#c4302c`,{goods:[`#e8742c`,`#f0b030`,`#e8742c`],ry:.3}),Ql(e,.27,q+.005,.42,`#2f6fb0`,{goods:[`#c4302c`,`#7cc04a`],ry:-.3});let m=[`#c4513c`,`#5f8fb8`,`#e0b04a`,`#6f9f6a`,`#b7604a`,`#8a6aa8`,`#e8d8b8`,`#d87a5a`],h=(t,n,r,i)=>{kl(e,t,q,n,{w:.098,d:.095,floors:3,h:.15,bays:2,ry:i,kind:`flat`,wall:m[r%8],roof:`#4a4f58`,trim:`#fff8e8`,door:m[(r+3)%8]}),e.group(V(t,q,n,1,[0,i,0]),()=>{e.add(kf(.8),[`#5f7f78`,`#4a5568`,`#7a4a4a`][r%3],V(0,.168,.022,[.066,.036,.034])),e.add(I(),`#fff8e8`,V(0,.0505,.058,[.096,.004,.024])),e.add(I(),`#2f343c`,V(0,.068,.0695,[.096,.002,.002]));for(let t=0;t<7;t++)e.add(I(),`#2f343c`,V(-.045+t*.015,.06,.0695,[.0015,.016,.0015]));let t=r%2?1:-1;for(let n=0;n<8;n++)e.add(I(),`#5a616b`,V(t*(.034-n*.0035),.0465-n*.0062,.074+n*.0062,[.02,.002,.007],[0,t*.5,0]));for(let n of[-1,1])e.add(F(1,1,3),`#2f343c`,U(H(t*.034+n*.011,.066,.072),H(t*.0095+n*.011,.02,.119),.0013))})};for(let e=0;e<6;e++)h(-.8+e*.1,.185+Math.sin(e*.5)*.004,e,0);for(let e=0;e<5;e++)h(-.72+e*.1,.44,e+3,0);for(let[n,r]of[[-.7,.33],[-.5,.325],[-.32,.33],[-.64,.585],[-.44,.585],[-.26,.58]])eu(e,n,q,r,.11,Math.round(n*50)+60,t);Q(e,q,[[-.6,.33,0,`#ffd23f`],[-.42,.34,3,`#2b78c4`],[-.54,.6,.3,`#e2345f`],[-.35,.61,2.4,`#ffffff`]],1.2),J(e,[H(-.86,u-.002,.3),H(-.5,u-.002,.305),H(-.15,u-.002,.305)],.032,`#d4c8b0`,{reach:.1});for(let t=0;t<12;t++)e.add(X(),t%3?`#ee7a22`:`#f29a3a`,V(-.5+Y(t,1)*.2,q+.007,.68+Y(t,2)*.09,[.011,.0085,.011]));kl(e,-.27,q,.7,{w:.11,d:.09,floors:1,h:.062,bays:3,wall:`#b7503c`,roof:`#5a4a48`,pitch:.6,awning:`#f0b030`,shop:!0,chimney:!0,ry:.1}),is(e,H(-.24,q+.13,.69),{height:.18,size:.012,count:5});let g=Ls(e.shore,1.02,.13);e.footprint(`structure`,()=>e.group(V(g.x,q,g.y,1),()=>{let t=`#f6f1e6`;Ol(e,Vl(0,0,.12,.1),0,.014,`#ddd2be`,`#a89c88`),e.add(Z(.056,.3,.056,.003),t,V(0,.16,0));for(let t=0;t<4;t++)e.add(I(),K.windowBlue,V(0,.06+t*.05,.0285,[.012,.026,.002]),`glass`);e.add(Z(.068,.056,.068,.003),t,V(0,.335,0));for(let t=0;t<4;t++)e.group(V(0,.335,0,1,[0,t*Math.PI/2,0]),()=>{e.add(F(1,1,16),`#3d4a63`,V(0,0,.0345,[.025,.002,.025],[Math.PI/2,0,0])),e.add(F(1,1,16),`#fffbe8`,V(0,0,.0355,[.022,.002,.022],[Math.PI/2,0,0]),`glass`),e.add(I(),`#26262b`,V(0,.007,.0372,[.002,.016,.001])),e.add(I(),`#26262b`,V(.005,0,.0372,[.011,.002,.001]))});e.add(F(.7,1,12),t,V(0,.378,0,[.026,.034,.026])),e.add(jt(),`#5f8a78`,V(0,.394,0,[.02,.024,.02])),e.add(R(6),`#5f8a78`,V(0,.414,0,[.004,.04,.004]))})),ps(e,G.model(e=>Xl(e,`#ffffff`,`#ffffff`,`#2f74c8`)),.5,0,1.08,{ry:.3,amp:.004,roll:.03,s:1.2,sea:!0});for(let[t,n,r,i]of[[0,.73,.12,`#b9b0a0`],[.14,.735,.12,`#c8b898`],[.32,.72,.11,`#a8a090`]])kl(e,t,q,n,{w:r,d:.08,floors:3,h:.12,bays:4,wall:i,stone:!0,roof:`#4a5568`,pitch:.75,chimney:!0,shop:!0,awning:t>.1&&t<.2?`#2f6fb0`:void 0,trim:`#efe8d8`});Fl(e,H(-.05,q+.11,.66),H(.2,q+.11,.665),{n:12}),Fl(e,H(.2,q+.11,.665),H(.4,q+.11,.63),{n:10});let[_,v,y]=[.52,.27,.125];e.footprint(`structure`,()=>{let t=We(2).attributes.position,n=new Set,r=(e,n)=>[e,n].map(e=>[t.getX(e),t.getY(e),t.getZ(e)].map(e=>e.toFixed(2)).join()).sort().join(`|`);for(let i=0;i<t.count;i+=3)for(let[a,o]of[[i,i+1],[i+1,i+2],[i+2,i]]){let i=r(a,o);if(n.has(i))continue;n.add(i);let s=H(t.getX(a),t.getY(a),t.getZ(a)),c=H(t.getX(o),t.getY(o),t.getZ(o));if(!(s.y<-.62&&c.y<-.62)){for(let e of[s,c])e.multiplyScalar(y/e.length()).add(H(_,q+y*.66,v));e.add(F(1,1,3),`#eef2f4`,U(s,c,.0021))}}e.add(Z(.09,.07,.09,.003),`#8fb8d0`,V(_,q+.045,v),`glass`),e.add(Z(.06,.05,.12,.003),`#dfe6ea`,V(_,q+.1,v)),e.add(F(1,1,24),`#c8bfac`,V(_,q+.004,v,[.11,.008,.11]))});let[b,x]=[.7,0];e.footprint(`structure`,()=>e.group(V(b+.02,q,x-.32,1),()=>{e.add(F(.72,1,32),`#e8e6e0`,V(0,.035,0,[.17,.07,.125]));for(let t=0;t<24;t++){let n=t/24*Math.PI*2;e.add(F(1,1,4),`#cfcdc6`,U(H(Math.cos(n)*.172,0,Math.sin(n)*.127),H(Math.cos(n)*.118,.077,Math.sin(n)*.087),.0045))}e.add(F(1,1,32),`#f8f8f4`,V(0,.07,0,[.118,.01,.086]));let t=H(-.03,.34,0),n=H(.19,0,0),r=[];for(let e=0;e<=10;e++){let t=e/10;r.push(new z(n.x+.035-t*t*.21,-t*.345))}for(let e=10;e>=0;e--){let t=e/10;r.push(new z(n.x-.04-t*.02-t*t*.17,-t*.32))}e.add(j(r,-.022,.022,.004).rotateX(Math.PI/2),`#f3f1ea`),e.add(I(),K.windowBlue,V(.012,.315,0,[.05,.016,.05],[0,0,-.7]),`glass`);for(let n=0;n<9;n++){let r=Math.PI*.55+n/8*Math.PI*.9;e.add(F(1,1,3),`#d8dade`,U(H(t.x+.02,t.y-.03,0),H(Math.cos(r)*.075,.076,Math.sin(r)*.055),.0012))}})),Jl(e,G.model(e=>Gl(e,`#2f74c8`)),d.map(e=>H(e.x*.9,u+.002,e.z+.018)),{speed:.09}),Jl(e,G.model(e=>Wl(e,`#d8402c`)),d.map(e=>H(e.x*.88,u+.002,e.z-.018)).reverse(),{speed:.12});let S=e=>G.model(t=>{for(let e of[-.013,.013])t.add(F(1,1,10),`#26262b`,V(e,.009,0,[.009,.0022,.009],[Math.PI/2,0,0]));t.add(I(),e,V(0,.017,0,[.026,.003,.003])),t.add(X(),e,V(-.002,.036,0,[.0085,.013,.008],[0,0,-.3])),t.add(X(),`#d9a27a`,V(.004,.054,0,.007)),t.add(X(),`#ffffff`,V(.003,.058,0,[.008,.005,.008])),t.add(F(1,1,4),`#3a4152`,V(.001,.02,0,[.003,.02,.006]))});us(e,S(`#f0b030`),[H(-.14,u,.14),H(-.158,u,.4),H(-.12,u,.86)],{speed:.09}),us(e,S(`#3cc9b7`),[H(-.08,u,.63),H(.3,u,.64),H(.6,u,.55)],{speed:.07});for(let[t,n]of[[-.19,.12],[-.08,.2],[-.2,.52],[-.06,.58],[.3,.58],[.46,.54],[.03,.14],[.35,.1],[-.4,.12]])Ml(e,t,q,n,.09);$l(e,.42,q,.42,-.3),$l(e,.6,q,.43,.2),Ll(e,.33,q,.35,[`#d8202f`,`#ffffff`,`#ffffff`,`#d8202f`],.17,.075),e.add(X(),`#d8202f`,V(.3675,q+.147,.352,[.01,.011,.002])),iu(e,700,[-.94,.5,-.92,0],(n,i,a)=>{let o=r(n,i)-.006,s=a%7==0?`#6f9f45`:t[(a+Math.floor(n*6+9))%5],c=.075+Y(a,3)*.035;e.add(F(1,1,4),`#7a5638`,V(n,o+c*.25,i,[.0035,c*.5,.0035])),e.add(X(),s,V(n,o+c*.68,i,[c*.32,c*.36,c*.32],[0,a,0])),e.add(X(),s,V(n+c*.16,o+c*.52,i+c*.12,c*.22))},{gap:.052,clear:.012,keep:(e,t)=>n(e,t)>.012});let C=[$(d,.065),$(f,.055),$(p,.05)];iu(e,260,[-.92,.94,-.6,.94],(n,r,i)=>eu(e,n,q,r,.085+Y(i,5)*.03,i,i%4?t:void 0),{seed:6,gap:.082,clear:.02,keep:(e,t)=>C.every(n=>n(e,t))&&n(e,t)<.01&&!(e>-.04&&e<.34&&t>.36&&t<.56)&&!(e>-.52&&e<-.18&&t>.6&&t<.8)&&!(e<-.12&&t>.24&&t<.4)})}function jf(e){let t=.16,n=.38;vs(e,{radius:.99,top:`#f2dba4`,side:`#dfba70`,sideDark:K.sandDark,topY:t});let r=_s(Pt(e.rand,.84,.05,56,[1.08,.82]),1,0,-.2);ys(e,r,.13,n,`#93c455`,`#c9a06a`);let i=(e,t,r=0)=>H(e,n+r,t),a=.384;Ol(e,Bl([[-.27,.262],[.27,.262],[.27,.58],[.2,.66],[-.2,.66],[-.27,.58]]),t,.384,`#e2d5b8`,`#b9a684`);for(let t=0;t<9;t++)e.add(I(),`#cdbb98`,V(0,.38480000000000003,.29+t*.042,[.5,.0012,.0025]));e.footprint(`structure`,()=>Mf(e,0,a,.45));for(let t=0;t<7;t++)e.add(I(),t%2?`#d8c8a4`:`#cbb98f`,V(0,.36-t*.03,.672+t*.016,[.16,.034,.018]));Q(e,a,[[-.17,.38,.6,`#e2345f`],[-.15,.4,.4,`#ffd23f`],[.15,.39,2.4,`#2b78c4`],[.19,.42,2.8,`#ff9e2c`],[-.05,.56,1.5,`#3cc9b7`],[-.02,.57,1.7,`#e2345f`],[.05,.6,1.2,`#ffffff`],[.12,.56,1.8,`#c94fb0`],[-.13,.58,1.4,`#ff9e2c`],[-.18,.54,0,`#ffffff`],[.2,.55,3,`#4fa83a`]],1.2);for(let[t,n]of[[-.24,.36],[.24,.36],[-.24,.56],[.24,.56]])Ml(e,t,a,n,.1);e.group(V(.17,a,.5,1),()=>{e.add(F(1,1,5),`#8a8f96`,V(0,.04,0,[.0015,.08,.0015])),[`#e2345f`,`#ffd23f`,`#3cc9b7`,`#ff9e2c`,`#8a4fc0`,`#2b78c4`].forEach((t,n)=>e.add(X(),t,V(Math.cos(n*1.05)*.013,.085+n%3*.011,Math.sin(n*1.05)*.013,[.009,.011,.009])))}),Hl(e,Bl([[-.52,0],[-.09,-.05],[-.08,.13],[-.25,.14],[-.5,.075]]),n,`#e2d5b8`,.004),e.footprint(`structure`,()=>Nf(e,-.3,a,-.09,.12)),e.footprint(`structure`,()=>Pf(e,.3,a,-.42,-.1));let o=[i(-.78,-.55,.008),i(-.3,-.66,.008),i(.2,-.66,.008),i(.62,-.58,.008)],s=e.shore;e.shore=r,J(e,o,.05,`#9a8f82`,{reach:0});for(let t=0;t<3;t++)for(let n=0;n<12;n++){let r=o[t].clone().lerp(o[t+1],(n+.5)/12);e.add(I(),`#6b4d3a`,V(r.x,.3905,r.z+(t===1?-.004:0),[.008,.003,.036]))}let c=G.model(e=>{for(let t of[0]){e.add(Z(.088,.036,.03,.004),`#f2ead8`,V(t*.092,.024,0)),e.add(I(),`#6a3f9a`,V(t*.092,.015,0,[.0882,.012,.0306])),e.add(I(),`#2f4a68`,V(t*.092,.03,0,[.08,.01,.0308]),`glass`);for(let n of[-.026,.026])e.add(I(),`#2a2a30`,V(t*.092+n,.022,0,[.012,.024,.0312]));e.add(F(1,1,4),`#8a8f96`,V(t*.092,.05,0,[.0012,.016,.0012]))}});ds(e,[0,1,2].map(()=>({model:c,length:.092})),[i(-.52,-.62,.012),i(-.2,-.675,.012),i(.15,-.67,.012),i(.4,-.63,.012)],{speed:.09});for(let[t,n,r,i,o]of[[.52,-.12,-.12,`#f7ecd0`,`#3fb0a8`],[.66,-.17,-.2,`#f6cdb8`,`#e07a5c`],[.79,-.24,-.35,`#cfe6dc`,`#4f8fb0`]])Ff(e,t,a,n,r,i,o);Ul(e,.64,a,-.4,{w:.1,d:.09,h:.5,wall:`#ffffff`,glass:`#5fa8b0`,balconies:`#3fb0a8`,ry:-.2,top:`garden`,tiers:[[.05,.7]]}),Ul(e,0,a,-.52,{w:.09,d:.09,h:.44,skin:`bands`,wall:`#e8dcc8`,glass:`#5b8fae`,top:`pad`}),Ul(e,-.16,a,-.46,{w:.1,d:.09,h:.3,skin:`bands`,wall:`#d9a07a`,glass:`#7fb0c8`,ry:.1,top:`tank`}),Ul(e,-.33,a,-.46,{w:.1,d:.09,h:.52,skin:`curtain`,wall:`#dfe8ec`,glass:`#4f8fb0`,ry:.12,top:`plant`}),Ul(e,-.5,a,-.4,{w:.1,d:.09,h:.26,skin:`bands`,wall:`#f0e2c4`,glass:`#6d9ab0`,ry:.2,top:`tank`});let l=[i(-.95,.02,.007),i(-.62,.13,.007),i(-.25,.215,.007),i(.25,.215,.007),i(.62,.1,.007),i(.95,-.03,.007)];Kl(e,l,.1),e.shore=s;let u=e=>l.map(t=>t.clone().add(H(0,.002,e)));Jl(e,G.model(e=>e.group(V(0,0,0,.44),()=>Kc(e)),`mumbai-tuktuk`),u(.024),{speed:.085}),Jl(e,G.model(e=>Gl(e,`#d8342c`,2,`#ffe08a`)),u(-.022).reverse(),{speed:.06}),Jl(e,G.model(e=>e.group(V(0,0,0,.95),()=>Wl(e,`#26262b`,{kind:`taxi`}))),u(.024),{speed:.085}),e.add(j(_s(Pt(()=>.5,.115,0,40,[1.25,.95]),1,.2,.06),.37,.387,.002),`#b4e06a`),e.add(I(),`#dcc08a`,V(.2,.3878,.06,[.075,.002,.018]));for(let t of[-1,1])for(let n=-1;n<=1;n++)e.add(I(),`#fff6e0`,V(.2+t*.033,.394,.06+n*.003,[.0015,.02,.0015]));Q(e,.387,[[.172,.063,0,`#ffffff`],[.232,.055,3.14,`#ffffff`],[.12,.08,.3,`#ffffff`],[.16,.12,-1,`#ffffff`],[.25,.115,-2,`#ffffff`],[.3,.05,3,`#ffffff`],[.24,0,2,`#ffffff`],[.14,.01,1,`#ffffff`]],1.1),e.add(j(_s(e.shore,.985),.14,.161,.002),`#e4c98c`),e.add(j(_s(e.shore,.93),.14,.1625,.002),`#f4dfac`);for(let[n,r,i]of[[-.62,.62,K.red],[-.48,.74,K.yellow],[-.34,.82,K.teal],[.36,.8,K.red],[.5,.7,K.yellow],[.66,.56,K.teal]])Nl(e,n,t,r,i,1.25),e.add(I(),[`#ff9ab8`,`#8fd8ee`,`#fff1c0`][Math.round(Math.abs(n)*100)%3],V(n+.052,.165,r+.02,[.026,.003,.055],[0,n*3,0]));for(let[t,n,r,i]of[[-.52,.535,.35,`#e0412f`],[-.4,.61,.25,`#ff9e2c`],[.38,.625,-.25,`#3ca06a`],[.5,.55,-.35,`#c94fb0`]])Ql(e,t,.162,n,i,{ry:r,s:1.25,goods:[`#ffb13b`,`#e0412f`,`#fff1c0`,`#7cc04a`]});Q(e,.162,[[-.5,.6,-1.3,`#e2345f`],[-.47,.6,-1.5,`#ffffff`],[-.37,.67,-1.4,`#2b78c4`],[-.56,.72,1.3,`#ffd23f`],[-.27,.77,1.5,`#ff9e2c`],[-.24,.785,1.7,`#c94fb0`],[.27,.78,1.5,`#3cc9b7`],[.4,.69,-1.6,`#ffd23f`],[.44,.67,-1.8,`#e2345f`],[.6,.65,.8,`#ffffff`],[-.7,.55,2,`#2b78c4`],[.72,.47,.5,`#e2345f`]],1.2);let d=[[-.6,.55],[-.36,.68],[.34,.69],[.58,.55]];for(let[t,n]of d)e.add(F(1,1,5),`#5a4030`,V(t,.225,n,[.0028,.13,.0028]));for(let t of[0,2])Fl(e,H(d[t][0],.29000000000000004,d[t][1]),H(d[t+1][0],.29000000000000004,d[t+1][1]),{n:12,colors:[`#ffd86a`,`#ff7aa8`,`#7fe0ff`],size:.008,sag:.025});[[-.7,.55,`#e2345f`],[.72,.47,`#ffd23f`]].forEach(([t,n,r],i)=>{let a=G.model(e=>{e.add(R(4),r,V(0,0,0,[.024,.03,.003])),e.add(R(4),r,V(0,0,0,[.024,.02,.003],[Math.PI,0,0]));for(let t=1;t<5;t++)e.add(X(),t%2?`#ffffff`:r,V(Math.sin(t)*.004,-.02-t*.009,0,.0035))});e.part(()=>{let e=a.clone();return{object:e,update:r=>{e.position.set(t+Math.sin(r*.5+i*2)*.09,.92+Math.sin(r*.8+i)*.05,n+.02),e.rotation.z=Math.cos(r*.5+i*2)*.35}}})});let f=e=>G.model(t=>{Zl(t,e),t.add(F(1,1,4),`#8a5a36`,V(.01,.055,0,[.0018,.085,.0018])),t.add(I(),`#ff9e2c`,V(.022,.09,0,[.022,.013,.0015])),t.group(V(-.03,.014,0),()=>jl(t,{jacket:`#ffffff`}))});[[-.32,1.12,.2,`#2f86b8`],[.42,1.1,-.3,`#d8542c`],[1.08,.4,.9,`#3ca06a`]].forEach(([t,n,r,i])=>ps(e,f(i),t,.03,n,{ry:r,amp:.003,roll:.03,s:1.5,sea:!0})),e.group(V(.78,.17200000000000001,.32,1.4,[.15,.9,0]),()=>Zl(e,`#2f86b8`)),e.group(V(-.8,.17200000000000001,.42,1.4,[.15,2.2,0]),()=>Zl(e,`#e0a02c`));for(let t=0;t<9;t++){let r=-.74+t/8*1.48;Math.abs(r)<.2||zl(e,r,n,.285-Math.abs(r)*.3,.22+Y(t,3)*.06,t)}for(let[n,r]of[[-.66,.46],[.6,.45],[-.26,.7],[.27,.7]])zl(e,n,t,r,.24,n*9);e.shore=r;let p=$(l,.085),m=$(o,.055);iu(e,1100,[-.92,.92,-.92,.25],(t,r,i)=>If(e,t,n,r,.085+Y(i,4)*.03,i),{gap:.095,coast:.05,clear:.035,keep:(e,t)=>p(e,t)&&m(e,t)&&Math.hypot((e-.2)/.17,(t-.06)/.13)>1&&!(t>0&&Math.abs(e+.3)<.25)}),e.shore=s}function Mf(e,t,n,r){let i=`#e8c88c`,a=`#f4ddac`,o=`#8a6238`;e.group(V(t,n,r,1.12),()=>{e.add(Z(.3,.012,.13,.002),a,V(0,.006,0));for(let t of[-1,1]){e.add(Z(.042,.19,.095,.002),i,V(t*.066,.1,0)),e.add(Z(.02,.125,.085,.002),i,V(t*.133,.07,0)),e.add(Z(.055,.032,.085,.002),i,V(t*.109,.119,0)),e.add(I(),a,V(t*.112,.138,0,[.068,.006,.095]));for(let n=0;n<4;n++)e.add(I(),a,V(t*(.09+n*.015),.146,.042,[.007,.01,.005]));for(let n of[-1,1]){e.add(F(1,1,8),i,V(t*.085,.125,n*.047,[.0125,.25,.0125])),e.add(F(1,1,8),a,V(t*.085,.215,n*.047,[.0165,.006,.0165])),e.add(F(1,1,8),o,V(t*.085,.262,n*.047,[.008,.024,.008]));for(let r=0;r<6;r++)e.add(F(1,1,4),a,V(t*.085+Math.cos(r*1.047)*.0115,.262,n*.047+Math.sin(r*1.047)*.0115,[.002,.026,.002]));e.add(jt(),a,V(t*.085,.275,n*.047,[.0155,.018,.0155])),e.add(R(5),`#e8b83a`,V(t*.085,.29,n*.047,[.0025,.018,.0025]))}for(let n=0;n<3;n++)e.add(I(),o,V(t*.066,.05+n*.045,.0482,[.018,.028,.002]))}for(let t=0;t<=10;t++){let n=t/10*Math.PI;e.add(I(),a,V(Math.cos(n)*.044,.13+Math.sin(n)*.05,0,[.012,.018,.099],[0,0,n]))}e.add(Z(.14,.034,.093,.002),i,V(0,.2,0));for(let t of[-1,1])e.add(I(),i,V(t*.036,.176,0,[.026,.022,.092]));e.add(I(),a,V(0,.219,0,[.156,.007,.104]));for(let t=0;t<9;t++)for(let n of[-1,1])e.add(I(),a,V(-.06+t*.015,.2275,n*.045,[.008,.012,.005]));e.add(jt(),a,V(0,.222,0,[.034,.024,.034])),e.add(I(),`#ffd98a`,V(0,.0125,0,[.075,.002,.08]),`glass`)})}function Nf(e,t,n,r,i){let a=`#e9dcc4`,o=`#fff6e4`,s=`#c9503a`;e.group(V(t,n,r,1,[0,i,0]),()=>{let t=(t,n,r,i,c=0)=>{e.add(Z(n,i,r,.003),a,V(t,i/2,c));let l=i/5;for(let[i,a,s]of[[n,r/2,0],[r,n/2,Math.PI/2],[r,n/2,-Math.PI/2],[n,r/2,Math.PI]])e.group(V(t,0,c,1,[0,s,0]),()=>{let t=Math.max(2,Math.round(i/.026));for(let n=0;n<5;n++){e.add(I(),o,V(0,(n+1)*l,a,[i+.006,.0045,.009]));for(let r=0;r<t;r++)e.add(I(),`#5f8fae`,V(-i/2+(r+.5)*i/t,(n+.48)*l,a,[.012,l*.62,.004]),`glass`),n%2&&e.add(I(),o,V(-i/2+(r+.5)*i/t,(n+.12)*l,a+.004,[.018,.007,.009]))}});e.add(I(),s,V(t,i+.006,c,[n-.01,.01,r-.01]))};t(-.115,.15,.1,.17),t(.115,.15,.1,.17),t(0,.1,.12,.195,.006),su(e,0,.2,0,.05,s,{drum:o,drumH:.032,tall:1.15});for(let t of[-1,1]){e.add(R(4),s,V(t*.115,.178,0,[.09,.03,.06],[0,Math.PI/4,0]));for(let[n,r,i,c]of[[.19,.05,.2,.021],[.19,-.05,.2,.021],[.052,.066,.215,.014]]){e.add(F(1,1,10),a,V(t*n,i/2,r,[c,i,c]));for(let i=1;i<6;i++)e.add(F(1,1,10),o,V(t*n,i*.034,r,[c+.003,.004,c+.003]));e.add(F(1,1,10),`#5f8fae`,V(t*n,i-.014,r,[c+8e-4,.016,c+8e-4]),`glass`),e.add(jt(),s,V(t*n,i,r,[c*1.12,c*1.35,c*1.12])),e.add(R(5),`#e8b83a`,V(t*n,i+c*1.3,r,[.002,.02,.002]))}}ou(e,0,0,.085,{w:.1,h:.04,d:.04,n:3,wall:o,dark:`#ffd98a`,lit:!0})})}function Pf(e,t,n,r,i){let a=`#d9a868`,o=`#f0d6a4`,s=`#6f7f86`;e.group(V(t,n,r,1,[0,i,0]),()=>{for(let t of[-1,1]){e.add(Z(.16,.13,.11,.003),a,V(t*.13,.065,0));for(let n of[.045,.09,.13])e.add(I(),o,V(t*.13,n,0,[.165,.006,.116]));for(let n=0;n<3;n++)for(let r=0;r<5;r++)e.add(I(),`#ffdc9a`,V(t*.13+(r-2)*.03,.02+n*.045,.0555,[.015,.024,.003]),`glass`),e.add(F(1,1,8),o,V(t*.13+(r-2)*.03,.033+n*.045,.0552,[.0095,.003,.0095],[Math.PI/2,0,0]));e.add(I(),s,V(t*.13,.148,.028,[.166,.005,.075],[.62,0,0])),e.add(I(),s,V(t*.13,.148,-.028,[.166,.005,.075],[-.62,0,0])),e.add(Z(.05,.16,.135,.002),a,V(t*.215,.08,0)),e.add(R(4),s,V(t*.215,.158,0,[.04,.07,.095],[0,Math.PI/4,0])),e.add(F(1,1,12),o,V(t*.215,.115,.068,[.016,.004,.016],[Math.PI/2,0,0])),e.add(F(1,1,12),`#5f8fae`,V(t*.215,.115,.07,[.012,.004,.012],[Math.PI/2,0,0]),`glass`);for(let n of[.192,.238])for(let r of[-1,1])e.add(F(1,1,6),o,V(t*n,.09,r*.066,[.007,.19,.007])),e.add(R(6),s,V(t*n,.183,r*.066,[.0095,.034,.0095]))}e.add(Z(.115,.19,.14,.003),a,V(0,.095,.008));for(let t of[.05,.1,.15,.19])e.add(I(),o,V(0,t,.008,[.12,.006,.145]));for(let t=0;t<2;t++)for(let n=-1;n<=1;n++)e.add(I(),`#ffdc9a`,V(n*.032,.076+t*.05,.079,[.015,.028,.003]),`glass`);ou(e,0,0,.085,{w:.11,h:.045,d:.03,n:3,wall:o,dark:`#5a3a28`}),e.add(F(1,1,16),`#fffaf0`,V(0,.172,.0795,[.014,.003,.014],[Math.PI/2,0,0]),`glass`);for(let t of[-1,1])for(let n of[-1,1])e.add(F(1,1,8),o,V(t*.056,.115,.008+n*.068,[.011,.23,.011])),e.add(R(8),s,V(t*.056,.23,.008+n*.068,[.014,.046,.014]));let t=su(e,0,.192,.004,.05,s,{drum:a,drumH:.045,tall:1.5});e.add(X(),`#f0e6d0`,V(0,t,.004,[.005,.011,.005]))})}function Ff(e,t,n,r,i,a,o){e.footprint(`structure`,()=>e.group(V(t,n,r,1,[0,i,0]),()=>{let t=.17;e.add(Z(.105,t,.085,.004),a,V(0,t/2,0)),e.add(Z(.032,.21500000000000002,.09,.004),a,V(0,.10700000000000001,.001));for(let n=0;n<3;n++)e.add(I(),o,V((n-1)*.008,t*.6,.047,[.003,t*.85,.003]));e.add(Z(.02,.022,.05,.002),o,V(0,.225,0));for(let t=0;t<4;t++){let n=.012+t*.041;for(let t of[-1,1])e.add(I(),`#5f9cb8`,V(t*.035,n+.018,.043,[.028,.02,.003]),`glass`),e.add(F(1,1,14),o,V(t*.038,n+.001,.04,[.021,.006,.018])),e.add(F(1,1,14),a,V(t*.038,n+.006,.04,[.02,.006,.017])),e.add(I(),`#5f9cb8`,V(t*.053,n+.018,-.008,[.002,.018,.05]),`glass`)}e.add(I(),o,V(0,.17300000000000001,0,[.109,.007,.089]))}))}function If(e,t,n,r,i,a,o=[`#4f9a3a`,`#6cb046`,`#418a3a`]){e.add(F(.7,1,4),`#7a5840`,V(t,n+i*.22,r,[i*.05,i*.44,i*.05])),e.add(X(),o[a%3],V(t,n+i*.66,r,[i*.32,i*.34,i*.32],[0,a,0])),e.add(X(),o[(a+1)%3],V(t+Math.cos(a)*i*.2,n+i*.52,r+Math.sin(a)*i*.2,i*.21))}var Lf=`#2f74c8`,Rf=`#f4f6fa`,zf=`#d9ccb0`;function Bf(e){let t=_s(vs(e,{radius:.98}),.83).map(e=>(e.y=Math.max(e.y,-.265),e));e.add(bt(t,q+.002),zf),Ol(e,Vl(-.05,-.36,.86,.2),q-.02,q+.008,`#cfc6b4`,`#a89c88`),Vf(e,-.5,-.56),Hf(e,.06,-.52);let n=[`#f6cf6a`,`#f2a78a`,`#a8c8a0`,`#f5ead2`,`#9cbcd8`,`#efb8a8`,`#f0d8a0`];[[-.8,-.3,.7],[-.72,-.43,.6],[.4,-.58,-.15],[.52,-.55,-.25],[.635,-.49,-.4],[.735,-.41,-.55],[-.25,-.62,0],[.31,-.7,0]].forEach(([t,r,i],a)=>kl(e,t,q,r,{w:.108,d:.1,floors:3,h:.16+Y(a,1)*.03,bays:2,ry:i,kind:a%2?`front`:`gable`,pitch:.85,wall:n[a%7],roof:[`#b5583a`,`#a04a34`,`#c0643f`][a%3],boxes:a%2==0,shutters:a%3==0?`#4a7a5a`:void 0,shop:!0,door:`#5a3a28`})),e.footprint(`prop`,()=>{e.add(Z(.032,.02,.032,.002),`#d9d0ba`,V(.06,q+.018,-.33)),e.add(F(.8,1,8),`#c98a78`,V(.06,q+.075,-.33,[.007,.1,.007])),e.add(R(8),`#f0b92c`,V(.06,q+.125,-.33,[.008,.026,.008])),e.add(X(),`#f0b92c`,V(.06,q+.151,-.33,.005))}),Q(e,q+.008,[[-.08,-.35,.5,`#2b78c4`],[-.05,-.33,2.8,`#ffd23f`],[.13,-.36,2,`#e2345f`],[.18,-.32,1,`#ffffff`],[.25,-.35,3,`#3cc9b7`],[-.2,-.37,0,`#f47a2c`],[-.3,-.33,1.4,`#8a4fc0`]],1.2);for(let t of[-.36,-.14,.2,.34])Ml(e,t,q+.008,-.285,.09);Gf(e,-.52,-.05,.4,.23,.12),Gf(e,-.06,-.08,.38,.22,0),Mc(e,.52,-.14,.26),Nc(e,.44,.22,.24),Uf(e,.67,.12),Kf(e,-.12,.27,.6),Wf(e,-.5,.26,3,2);for(let[t,n,r,i,a]of[[.08,.17,`#e2542c`,-.1,[`#8a4a2a`,`#e2345f`]],[.2,.2,`#2f74c8`,-.2,[`#f2c12e`,`#c98a4a`]],[.3,.36,`#e8b923`,-.7,[`#e2345f`,`#ffffff`]],[-.74,.3,`#e2542c`,1,[`#c98a4a`,`#8a4a2a`]],[-.7,.42,`#2f74c8`,.9,[`#ff7aa8`,`#ffffff`]]])Ql(e,t,q,n,r,{ry:i,goods:a,s:1.35});e.group(V(.08,q,.17,1.35,[0,-.1,0]),()=>{for(let t=0;t<6;t++)e.add(X(),`#8a4a26`,V(-.028+t*.011,.05,.022,[.0052,.0052,.002])),e.add(X(),t%2?`#ffffff`:`#e2345f`,V(-.028+t*.011,.05,.0236,[.0026,.0026,.001]))});let r={sag:.04,flag:.022,post:.2,colors:[Lf,Rf]};yl(e,H(-.7,q,.2),H(-.28,q,.15),r),yl(e,H(-.28,q,.15),H(.16,q,.11),r);for(let[t,n]of[[[-.12,.27],[-.7,.2]],[[-.12,.27],[.26,.5]],[[-.12,.27],[-.42,.6]]])e.add(F(1,1,5),`#5a4a3c`,V(n[0],q+.08,n[1],[.003,.16,.003])),Fl(e,H(t[0],q+.2,t[1]),H(n[0],q+.16,n[1]),{n:18,sag:.035,size:.0065});let i=[],a=[`#e2345f`,`#2b78c4`,`#ffffff`,`#4fa83a`,`#f47a2c`,`#8a5a36`,`#3cc9b7`,`#ffd23f`];for(let e=0;e<30;e++){let t=-.3+Y(e,1)*.66,n=.1+Y(e,2)*.42;Math.hypot(t+.12,n-.27)<.04||t>.3&&n<.34||t>0&&n>.12&&n<.24||i.push([t,n,Y(e,3)*6.28,a[e%8]])}Q(e,q+.002,i,1.25),e.footprint(`structure`,()=>{e.add(F(1,1,8),`#8a5a36`,V(-.06,q+.012,.46,[.075,.024,.075]));for(let t=0;t<6;t++){let n=t/6*6.283+.52;e.add(F(1,1,5),Rf,V(-.06+Math.cos(n)*.066,q+.075,.46+Math.sin(n)*.066,[.003,.11,.003]))}});for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.group(V(-.06,q+.128,.46,1,[0,n,0]),()=>e.add(qe(),t%2?Lf:Rf,V(0,0,.04,[.062,.004,.08],[.35,0,0])))}e.add(R(8),Lf,V(-.06,q+.13,.46,[.05,.045,.05])),e.part(()=>{let e=G.model(e=>[[-.03,.01],[0,.03],[.03,.01],[0,-.02]].forEach(([t,n],r)=>e.group(V(t,0,n,1.25,[0,-1.57,0]),()=>{jl(e,{jacket:`#c4322a`,legs:`#6b4a30`,hat:`#3f7a3a`}),e.add(R(8),`#f0b92c`,V(.022,.032+r%2*.006,0,[.008,.02,.008],[0,0,1.2]))})));return{object:e,update:t=>{e.position.y=Math.abs(Math.sin(t*3))*.004,e.rotation.z=Math.sin(t*3)*.04}}},V(-.06,q+.024,.46)),rs(e,-.3,q,.1,{poleHeight:.24,width:.1,height:.065,stripes:[Rf,Lf],horizontal:!0}),rs(e,.2,q,.04,{poleHeight:.24,width:.1,height:.065,stripes:[Rf,Lf],horizontal:!0});let o=q+.012,s=[H(.98,o,.4),H(.6,o,.56),H(.2,o,.69),H(-.2,o,.72),H(-.42,o,.98)];As(e,s,.12,`#4fb3a6`,1.4,`#b0a692`);let c=.4,l=.625;e.group(V(c,o,l,1,[0,.3,0]),()=>{e.add(F(1,1,10),`#79d0c4`,V(0,-.012,0,[.022,.105,.022],[Math.PI/2,0,0]));for(let t=0;t<16;t++)e.add(X(),`#ffffff`,V(-.016-Y(t,1)*.026,.004+Y(t,2)*.006,-.05+t*.0066,.006+Y(t,3)*.004))}),e.part(()=>{let e=G.model(e=>{e.add(X(),`#ffd23f`,V(0,.004,0,[.038,.003,.0105])),e.group(V(0,.005,0,1.3),()=>jl(e,{jacket:`#24313f`,legs:`#24313f`,hat:`#e8c26a`}));for(let t of[-1,1])e.add(F(1,1,5),`#24313f`,V(0,.043,t*.017,[.003,.024,.003],[t*1.2,0,0]))});return{object:e,update:t=>{let n=Math.sin(t*.9);e.position.set(c+n*.012,o+.012+Math.sin(t*4)*.002,l+n*.034),e.rotation.set(Math.cos(t*.9)*-.3,Math.cos(t*.9)*.5,0)}}}),Q(e,q,[[.34,.545,-1.2,`#e2345f`],[.38,.535,-1.4,`#2b78c4`],[.43,.52,-1.6,`#ffffff`],[.45,.72,1.6,`#24313f`],[.39,.74,1.4,`#24313f`]],1.25),e.group(V(.485,q,.715,1,[0,.4,0]),()=>e.add(X(),`#f05a3c`,V(0,.034,0,[.0095,.038,.003],[-.1,0,.1]))),e.footprint(`structure`,()=>e.group(V(.02,q,.715),()=>{for(let t=0;t<7;t++){let n=t/6;e.add(Z(.06,.014,.032,.002),`#cfc4ae`,V(0,.012+Math.sin(n*Math.PI)*.026,-.095+n*.19,1,[-Math.cos(n*Math.PI)*.35,0,0]))}for(let t of[-1,1])for(let n=0;n<7;n++){let r=n/6;e.add(I(),`#b5a98f`,V(t*.028,.026+Math.sin(r*Math.PI)*.026,-.095+r*.19,[.006,.02,.033],[-Math.cos(r*Math.PI)*.35,0,0]))}}));let u=[H(.02,q+.006,.82),H(.12,q+.006,.86),H(.36,q+.006,.8)];J(e,u,.035,`#d8c49c`,{reach:.02});for(let[t,n]of[[-.44,.56],[-.2,.6],[.14,.58],[.56,.44],[.74,.24]])Ml(e,t,q,n,.1);let d=[`#e0a83a`,`#c98a2e`,`#8fae48`],f=[$(s,.09),$(u,.035)];iu(e,420,[-.94,.94,-.92,.94],(t,n,r)=>eu(e,t,q,n,.095+Y(r,4)*.04,r,r%3==0?d:void 0),{seed:3,gap:.085,clear:.018,keep:(e,n)=>f.every(t=>t(e,n))&&!bs(t,e,n)&&!(n<-.2&&n>-.47&&e>-.5&&e<.42)&&!(e>.3&&n>.44&&n<.78)})}function Vf(e,t,n){let r=`#b86a4c`;e.footprint(`structure`,()=>e.group(V(t,q,n,1.1,[0,.12,0]),()=>{e.add(Z(.15,.13,.2,.003),r,V(0,.065,-.06)),e.add(qe(),`#c4603c`,V(0,.13,-.06,[.16,.12,.205]));for(let t of[-1,1])for(let n=0;n<5;n++)e.add(I(),K.windowBlue,V(t*.0755,.07,-.14+n*.038,[.002,.07,.012]),`glass`);for(let t of[-1,1]){let n=t*.052;e.add(Z(.058,.36,.058,.002),r,V(n,.18,.06));for(let t=1;t<6;t++)e.add(I(),`#d9a488`,V(n,t*.06,.06,[.0605,.004,.0605]));for(let t of[.09,.15,.21,.27])e.add(I(),K.windowBlue,V(n,t,.0895,[.012,.034,.002]),`glass`);e.add(F(1,1,16),`#fff6dc`,V(n,.328,.09,[.017,.002,.017],[Math.PI/2,0,0]),`glass`),e.add(I(),`#2a2420`,V(n,.333,.0915,[.002,.013,.001])),e.add(F(1,1,8),`#c98066`,V(n,.375,.06,[.026,.034,.026])),e.add(X(),`#5a9a7c`,V(n,.402,.06,[.031,.03,.031])),e.add(R(10),`#5a9a7c`,V(n,.424,.06,[.014,.03,.014])),e.add(F(1,1,4),`#e8b83a`,V(n,.462,.06,[.0015,.024,.0015]))}e.add(Z(.05,.15,.03,.002),r,V(0,.075,.066)),e.add(I(),`#5a3a28`,V(0,.03,.0815,[.022,.06,.002])),e.add(I(),K.windowBlue,V(0,.105,.0815,[.018,.05,.002]),`glass`)}))}function Hf(e,t,n){let r=`#d8c49a`,i=`#a8946c`;e.footprint(`structure`,()=>e.group(V(t,q+.008,n),()=>{e.add(Z(.46,.17,.11,.003),r,V(0,.085,0)),e.add(qe(),`#8a5a48`,V(0,.17,0,[.115,.07,.46],[0,Math.PI/2,0]));for(let t=0;t<13;t++){let n=-.21+t*.035;if(!(Math.abs(n)<.045)){e.add(I(),`#5a4638`,V(n,.024,.056,[.022,.044,.003]));for(let t of[.078,.128])e.add(I(),`#efe2c2`,V(n,t,.0555,[.02,.036,.002])),e.add(I(),K.windowBlue,V(n,t,.0565,[.014,.03,.002]),`glass`);e.add(R(4),i,V(n+.0175,.17,.05,[.005,.04,.005])),e.add(I(),i,V(n+.0175,.085,.0575,[.004,.17,.005])),t%3==1&&(e.add(qe(),r,V(n,.17,.046,[.04,.05,.02])),e.add(X(),`#e2345f`,V(n,.105,.0605,[.012,.004,.004])))}}for(let t of[-1,1])e.add(Z(.045,.21,.05,.002),r,V(t*.225,.105,.036)),e.add(R(4),`#5f8a78`,V(t*.225,.21,.036,[.034,.085,.034],[0,Math.PI/4,0])),e.add(I(),K.windowBlue,V(t*.225,.13,.062,[.014,.04,.002]),`glass`);e.add(Z(.07,.32,.07,.003),r,V(0,.16,.035)),e.add(I(),`#5a4638`,V(0,.035,.071,[.03,.07,.002])),e.add(I(),K.windowBlue,V(0,.115,.071,[.036,.04,.002]),`glass`),e.add(I(),`#3a4a58`,V(0,.19,.071,[.048,.052,.002])),e.add(I(),`#e8b83a`,V(0,.162,.078,[.056,.005,.016]));for(let t=0;t<4;t++)e.group(V(0,.285,.035,1,[0,t*Math.PI/2,0]),()=>{e.add(F(1,1,16),`#fff6dc`,V(0,0,.0355,[.024,.002,.024],[Math.PI/2,0,0]),`glass`),e.add(I(),`#2a2420`,V(0,.007,.037,[.002,.018,.001]))});for(let t of[-1,1])for(let n of[-1,1])e.add(R(4),i,V(t*.031,.32,.035+n*.031,[.007,.05,.007]));e.add(F(.8,1,8),r,V(0,.35,.035,[.027,.06,.027])),e.add(R(8),`#5f8a78`,V(0,.38,.035,[.025,.12,.025])),e.add(X(),`#e8b83a`,V(0,.503,.035,.005))})),e.part(()=>{let e=G.model(e=>{for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.group(V(Math.cos(n)*.015,0,Math.sin(n)*.006,.55,[0,-n,0]),()=>jl(e,{jacket:[`#e2345f`,`#2f74c8`,`#e8b923`][t%3],legs:`#ffffff`}))}});return{object:e,update:t=>void(e.rotation.y=t*.6)}},V(t,q+.173,n+.08))}function Uf(e,t,n){e.footprint(`structure`,()=>{e.add(F(1,1,20),`#a8603c`,V(t,q+.008,n,[.085,.016,.085])),e.add(F(1,1,10),`#f0d28a`,V(t,q+.06,n,[.018,.1,.018]),`glass`)}),e.part(()=>{let e=G.model(e=>{for(let t=0;t<12;t++){let n=t/12*Math.PI*2;e.group(V(0,.1,0,1,[0,n,0]),()=>e.add(qe(),t%2?`#e2345f`:`#fff6e0`,V(0,.012,.043,[.046,.004,.09],[.32,0,0]))),e.add(X(),`#ffe39a`,V(Math.cos(n)*.086,.098,Math.sin(n)*.086,.005),`glass`)}e.add(R(10),`#e2345f`,V(0,.115,0,[.03,.035,.03])),e.add(X(),`#e8b83a`,V(0,.153,0,.007));for(let t=0;t<7;t++){let n=t/7*Math.PI*2;e.group(V(Math.cos(n)*.058,.03+t%2*.012,Math.sin(n)*.058,1,[0,-n+Math.PI/2,0]),()=>{let n=[`#ffffff`,`#8a5a36`,`#f2c6d0`,`#c8b898`][t%4];e.add(F(1,1,4),`#e8b83a`,V(0,.02,0,[.0015,.1,.0015])),e.add(X(),n,V(0,.004,0,[.017,.008,.007])),e.add(X(),n,V(-.016,.014,0,[.006,.0095,.0045],[0,0,.5]));for(let t of[-1,1])e.add(I(),n,V(t*.011,-.008,0,[.004,.014,.006],[0,0,t*.4]));e.add(X(),[`#e2345f`,`#2f74c8`,`#e8b923`][t%3],V(.001,.0125,0,[.006,.003,.0072]))})}});return{object:e,update:t=>void(e.rotation.y=t*.5)}},V(t,q+.016,n))}function Wf(e,t,n,r,i){for(let a=0;a<r;a++)for(let r=0;r<i;r++){let o=t+(r-(i-1)/2)*.17,s=n+a*.105;e.add(L(.13,.008,.035,.003),`#d9a05c`,V(o,q+.028,s));for(let t of[-1,1])e.add(I(),K.woodDark,V(o+t*.05,q+.013,s,[.004,.026,.026])),e.add(I(),K.woodDark,V(o,q+.017,s+t*.03,[.12,.005,.014]));for(let t of[-.04,0,.038])e.add(X(),`#a8602a`,V(o+t,q+.034,s,[.0075,.003,.006]));for(let t=0;t<5;t++)if(Y(t+a*7,r+2)>.3){let n=t%2?1:-1;Q(e,q+.004,[[o-.05+t*.025,s+n*.03,n*1.57,[`#e2345f`,`#2b78c4`,`#ffffff`,`#4fa83a`,`#f47a2c`][(t+a)%5]]],1.1)}}}function Gf(e,t,n,r,i,a=0){e.footprint(`structure`,()=>{e.group(V(t,q,n,1,[0,a,0]),()=>{let t=.1;e.add(L(r,t,i,.006),`#f3ead6`,V(0,t/2,0)),e.add(L(r+.004,.012,i+.004,.003),`#8a5a36`,V(0,.094,0)),e.add(L(r*.22,t*.75,.01,.004),`#5a3a22`,V(0,t*.375,i/2+.002));for(let n of[-.34,-.2,.2,.34])e.add(L(r*.08,t*.3,.008,.003),K.windowBlue,V(n*r,t*.58,i/2+.002),`glass`);let n=i*.42;for(let a=0;a<11;a++){let o=-r/2+r/11*(a+.5);e.add(qe(),a%2?Rf:Lf,V(o,t,0,[i*1.08,n,r/11*1.001],[0,Math.PI/2,0]))}for(let a of[-1,1])e.add(qe(),Rf,V(a*r/2,t,0,[i*1.1,n*1.02,.006],[0,Math.PI/2,0]));e.add(qe(),Rf,V(0,t*.86,i/2+.018,[r*.34,.05,.04])),e.add(qe(),Lf,V(0,.09000000000000001,i/2+.0385,[r*.24,.034,.003]));for(let t=0;t<16;t++)Math.abs(t-7.5)>2.6&&e.add(X(),t%4?`#4f9a3a`:`#ffe39a`,V(-r/2+(t+.5)*r/16,.096-t%2*.004,i/2+.012,.0085),t%4?`solid`:`glass`);for(let i of[-.3,0,.3])e.add(F(1,1,5),K.woodDark,V(i*r,t+n+.03,0,[.004,.06,.004])),e.add(I(),i===0?Lf:`#e8b923`,V(i*r+.016,t+n+.05,0,[.03,.018,.002]))})})}function Kf(e,t,n,r){e.footprint(`prop`,()=>{for(let i=0;i<14;i++)e.add(F(1,1,8),i%2?Lf:Rf,V(t,q+r/14*(i+.5),n,[.011,r/14,.011]));for(let i=0;i<3;i++){let a=q+r*(.45+i*.14);e.add(I(),K.woodDark,V(t,a,n,[.1,.004,.004],[0,i*.9,0]));for(let r of[-1,1]){let o=i*.9;e.add(L(.024,.02,.003,.002),Rf,V(t+Math.cos(o)*r*.045,a-.014,n-Math.sin(o)*r*.045,1,[0,o,0]))}}e.add(F(1,1,12),`#3f8a3a`,V(t,q+r*.9,n,[.035,.012,.035])),e.add(R(8),`#3f8a3a`,V(t,q+r,n,[.018,.05,.018]))})}function qf(e){vs(e,{radius:.72});let t=Dl(e,{ridges:[[[-.2,-.2,.3],[.02,-.24,.62],[.2,-.16,.34]]],bounds:[-.6,.6,-.62,.2],slope:1.9,foot:.12,snow:.36,grass:.12,rock:[`#7f8ca4`,`#8e9ab0`,`#727f98`]});e.footprint(`structure`,()=>{for(let t=0;t<5;t++)e.add(F(.92,1,14),t%2?`#e2542c`:`#fffaf0`,V(.44,q+.03+t*.056,.14,[.036-t*.003,.057,.036-t*.003]));e.add(F(1,1,14),`#4a5060`,V(.44,q+.285,.14,[.032,.008,.032])),e.add(F(1,1,10),`#ffe9a8`,V(.44,q+.303,.14,[.017,.028,.017]),`glass`),e.add(jt(),`#e2542c`,V(.44,q+.316,.14,[.022,.02,.022]))}),J(e,[H(.02,q+.005,.64),H(.05,q+.005,.5),H(-.02,q+.005,.38),H(.02,q+.005,.2)],.055,`#dcc79a`),e.group(V(-.075,q,.5,1.5),()=>{e.add(F(1,1,6),`#8a5a36`,V(0,.05,0,[.0035,.1,.0035])),[[`#f0b02c`,.09,.25,1],[`#3cc0c9`,.071,-.2,-1],[`#e2345f`,.052,.5,1]].forEach(([t,n,r,i])=>e.group(V(0,n,0,1,[0,r,0]),()=>{e.add(Z(.05,.014,.005,.001),t,V(i*.022,0,.003)),e.add(R(3),t,V(i*.047,0,.003,[.008,.013,.0025],[0,0,-i*Math.PI/2]))}))});for(let[t,n,r]of[[-.32,.42,.24],[-.42,.32,.2],[.26,.46,.22]])zl(e,t,q,n,r,t*20);for(let n=0;n<26;n++){let r=.2+Y(n,1)*2.8,i=.34+Y(n,2)*.24,a=Math.cos(r)*i,o=Math.sin(r)*i;Math.abs(a)<.12||Math.hypot(a-.44,o-.14)<.08||t(a,o)>.02||tu(e,a,q,o,.09+Y(n,3)*.05,n)}let n=(e,t,n)=>G.model(r=>{r.add(zt(`low`),`#e3eaf4`,V(0,.012,0,[n*.92,.024,n*.42]));for(let i=0;i<t;i++){let a=Math.sqrt((i+.5)/t),o=i*2.4+e,s=n*(.3-a*.16)*(.82+Y(i,e)*.42);r.add(zt(`low`),[`#ffffff`,`#f8fafd`,`#eef3fa`][i%3],V(Math.cos(o)*a*n*.95,s*.62+(1-a)*n*.1,Math.sin(o)*a*n*.4,[s*1.1,s*.95,s]))}}),r=(t,n,r,i,a,o,s=0)=>e.part(()=>{let e=t.clone();return e.rotation.y=s,{object:e,update:t=>e.position.set(n+Math.sin(t*o+n*5)*a,r+Math.sin(t*o*1.7+i*9)*.012,i)}});r(n(1,26,.34),-.14,q+.27,-.02,.05,.22,.1),r(n(5,22,.28),.28,q+.21,-.02,.05,.18,-.2),r(n(9,20,.24),-.42,q+.13,.17,.045,.25,.3),r(n(13,18,.21),.24,q+.09,.33,.06,.2,-.12),r(n(17,18,.22),-.32,q+.36,-.34,.05,.15),r(n(21,16,.19),.36,q+.38,-.3,.06,.17),gs(e,G.model(e=>{e.group(V(.52,0,0),()=>{let t=[`#e2542c`,`#fffaf0`,`#f0b02c`,`#3cc0c9`];for(let n=0;n<8;n++)e.add(zt(`low`),t[n%4],V(Math.cos(n*.785)*.02,.1,Math.sin(n*.785)*.02,[.046,.066,.046],[0,n*.785,0]));e.add(F(1,.5,10),`#e2542c`,V(0,.04,0,[.03,.03,.03])),e.add(X(),`#ffd98a`,V(0,.018,0,.007),`glass`);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.add(I(),`#6b4a30`,V(t*.01,.01,n*.01,[.0015,.034,.0015]));e.add(Z(.026,.02,.026,.002),`#a8703c`,V(0,-.014,0))})}),0,q+.62,0,.13)}function Jf(e){vs(e);let t=(e,t,n=0)=>H(e,q+n,t),n=Dl(e,{ridges:[[[-.86,-.3,.2],[-.7,-.4,.48],[-.58,-.46,.76],[-.43,-.5,.6],[-.29,-.51,.86],[-.17,-.52,1.24],[-.09,-.54,1.02],[-.01,-.54,1.12],[.12,-.54,.74],[.28,-.52,.44],[.4,-.49,.58],[.53,-.45,.82],[.68,-.38,.46],[.85,-.26,.18]],[[-.17,-.52,1.24],[-.24,-.38,.78],[-.33,-.27,.46],[-.36,-.13,.2]],[[-.01,-.54,1.12],[.1,-.4,.68],[.22,-.3,.42],[.31,-.17,.2]],[[-.09,-.54,1.02],[-.08,-.45,.8],[-.06,-.4,.62]],[[-.58,-.46,.76],[-.64,-.3,.44],[-.72,-.14,.2]],[[-.58,-.46,.76],[-.52,-.3,.4],[-.54,-.14,.17]],[[.53,-.45,.82],[.5,-.3,.44],[.5,-.14,.18]],[[.53,-.45,.82],[.66,-.27,.38],[.74,-.12,.18]],[[-.17,-.52,1.24],[-.18,-.72,.4],[-.16,-.86,.1]],[[.53,-.45,.82],[.52,-.68,.24]],[[-.58,-.46,.76],[-.54,-.68,.24]]],ice:[[-.15,-.42,.72,.05],[-.09,-.33,.5,.07],[-.01,-.25,.33,.08],[0,-.16,.19,.085],[.05,-.07,.07,.1]],bounds:[-.95,.94,-.93,.096],snow:.4,grass:.2}),r=(t,n,r,i,a,o=40)=>Tl(e,t,n,r,i,a,o);As(e,[t(.05,.13,.006),t(.03,.25,.006),t(.09,.4,.006),t(.03,.58,.006),t(.1,.74,.006),t(.08,.95,.006)],.085,`#4fc4dc`,1.3,`#b9b0a4`,`tail`),Cs(e,r(.05,.075,.18,.09,1),q+.002,`#2fc0cf`,{paint:`#b9b0a4`,width:.13});for(let[t,n,r]of[[-.04,.07,.02],[.12,.05,.026],[.04,.04,.016]])e.add(rt(),K.ice,V(t,q+.012,n,[r,r*.6,r*.8],[0,t*30,.2]));for(let[t,n,r]of[[-.06,.3,.026],[.13,.27,.02],[.17,.52,.024],[-.05,.55,.02],[0,.7,.026],[.17,.72,.022],[-.16,.13,.03],[.26,.13,.028]])e.textured(W.rock,()=>e.add(rt(),t>.1?`#a39c98`:`#8f8a8c`,V(t,q+r*.3,n,[r,r*.75,r*.9],[0,t*40,0])));let i=.045,a=[[-.53,.35,.345,.31,`#79bf3f`],[-.55,.32,.285,.245,`#a9c93f`],[-.57,.29,.225,.185,`#e0c04a`],[-.59,.265,.16,.125,`#8ccb48`]];a.forEach(([t,n,a,o,s],c)=>{let l=r(t,n,a,o,2+c*.35,48);e.textured(W.rock,()=>e.add(j(_s(l,1),q+i*c-.01,q+i*(c+1)-.012,.004),`#9a8c78`)),e.textured(W.plain,()=>e.add(j(_s(l,1.005),q+i*(c+1)-.014,q+i*(c+1),.004),s))}),a.slice(0,3).forEach(([t,n,a,o],s)=>{for(let c of[.93,.86])r(t,n,a*c,o*c,2+s*.35,52).forEach(t=>{t.y<n-.02||s===0&&t.x>-.27||e.add(R(5),[`#5aa334`,`#8fb436`,`#cfa734`][s],V(t.x,q+i*(s+1)-.002,t.y,[.008,.022,.008]))})});let o=(t,n,r,i,a=.13,o=!0)=>{let s=o?.115:.07,c=.085;e.group(V(t,q+r,n,1,[0,i,0]),()=>{e.textured(W.rock,()=>e.add(Z(a,s,c,.005),`#cfc4b2`,V(0,s/2,0))),e.add(Z(a+.006,.008,.09100000000000001,.002),`#8a5530`,V(0,o?.058:.004,0));for(let t of o?[.03,.086]:[.036])for(let n of[-.33,0,.33])n===0&&t<.05?e.add(Z(.024,.046,.008,.002),`#a83a2a`,V(0,.024,.043500000000000004)):(e.add(Z(.026,.03,.007,.002),`#7a4626`,V(n*a,t,.043500000000000004)),e.add(Z(.017,.02,.009,.001),K.windowBlue,V(n*a,t,.044500000000000005),`glass`));if(o){e.add(Z(a,.005,.03,.001),`#8a5530`,V(0,.06,.0565));for(let t=0;t<7;t++)e.add(I(),`#a86d3d`,V(-a/2+.004+t*(a-.008)/6,.069,.0695,[.003,.018,.003]));e.add(I(),`#a86d3d`,V(0,.079,.0695,[a,.003,.004]))}let t=.5,n=.0585/Math.cos(t);for(let r of[-1,1]){e.add(Z(a+.03,.007,n,.002),r>0?`#2f86d6`:`#2a78c2`,V(0,s+Math.tan(t)*c/4+.004,r*.02525,1,[r*t,0,0]));for(let i=0;i<6;i++)e.add(I(),`#5aa5e6`,V(-a/2-.005+i*(a+.01)/5,s+Math.tan(t)*c/4+.0085,r*.02525,[.003,.003,n],[r*t,0,0]))}for(let n of[-1,1])e.add(j([new z(-.085/2,0),new z(c/2,0),new z(0,-Math.tan(t)*c/2)],-.003,.003,5e-4),`#b9ad9a`,V(n*(a/2-.004),s,0,1,[Math.PI/2,Math.PI/2,0]))})};o(-.6,.23,i*4,.3,.14),o(-.4,.2,i*2,-.25,.11,!1),o(-.66,.47,i,.55,.12),is(e,t(-.63,.2,.35),{height:.2,size:.014,count:5});let s=.53,c=.3,l=.105;[[.265,.235,0,.055],[.235,.205,.05,l]].forEach(([t,n,i,a],o)=>{let l=r(s,c,t,n,4,48);e.textured(W.rock,()=>e.add(j(l,q+i-.01,q+a-.01,.005),`#a5998a`)),e.textured(W.plain,()=>e.add(j(_s(l,1),q+a-.012,q+a,.004),o?`#d8cdb8`:`#76bb41`))}),e.group(V(s,q+l,c,1,[0,-.12,0]),()=>{[[.29,.022],[.24,.044],[.195,.064]].forEach(([t,n])=>{e.add(Z(t,.024,t,.003),`#fbf7ee`,V(0,n-.012,0)),e.add(Z(t+.005,.004,t+.005,.001),`#e4b23c`,V(0,n-.008,0)),e.add(Z(t+.004,.004,t+.004,.001),`#fffaf0`,V(0,n-.003,0))}),e.add(F(1,1,28),`#fbf7ee`,V(0,.071,0,[.092,.016,.092])),e.add(zt(),`#fffdf7`,V(0,.078,0,[.088,.082,.088])),e.add(F(1,1,28),`#e9a92e`,V(0,.092,0,[.0885,.006,.0885])),e.add(Z(.056,.044,.056,.003),`#f0bd3e`,V(0,.178,0)),e.add(Z(.068,.008,.068,.002),`#c98a22`,V(0,.203,0));for(let t=0;t<4;t++)e.group(V(0,.18,0,1,[0,t*Math.PI/2,0]),()=>{for(let t of[-1,1])e.add(zt(`low`),`#ffffff`,V(t*.0135,.002,.0285,[.0095,.0055,.0022])),e.add(zt(`low`),`#1d4f9c`,V(t*.0135,.0015,.0298,[.004,.0045,.002])),e.add(I(),`#25304f`,V(t*.0135,.0105,.0288,[.02,.0028,.002],[0,0,-t*.18]));e.add(I(),`#c4322a`,V(0,-.008,.0288,[.0035,.01,.002]))});for(let t=0;t<11;t++)e.add(F(.93,1,16),t%2?`#d99a28`:`#f6c94d`,V(0,.212+t*.0085,0,[.026-t*.0019,.0085,.026-t*.0019]));e.add(F(.6,1,16),`#e9a92e`,V(0,.309,0,[.018,.008,.018])),e.add(R(10),`#f6c94d`,V(0,.312,0,[.006,.03,.006]));for(let t=0;t<4;t++){let n=Math.PI/4+t*Math.PI/2;e.add(zt(`low`),`#fbf7ee`,V(Math.cos(n)*.185,.02,Math.sin(n)*.185,[.018,.02,.018])),e.add(R(8),`#e9a92e`,V(Math.cos(n)*.185,.036,Math.sin(n)*.185,[.007,.024,.007]))}});let u=t(s,c,.42);for(let[n,r,i]of[[.3,.42,.055],[.52,.56,.055],[.78,.42,0],[.79,.16,0],[.31,.13,0]]){let a=t(n,r,i);e.add(F(1,1,6),`#6b4a32`,V(a.x,a.y+.03,a.z,[.005,.06,.005])),yl(e,u,a.clone().setY(a.y+.06),{tiedA:!0,tiedB:!0,sag:.045,flag:.021})}let d=t(-.235,.42,.105),f=t(.325,.36,.115),p=f.clone().sub(d),m=Math.hypot(p.x,p.z),h=-Math.atan2(p.z,p.x),g=new P(-p.z,0,p.x).normalize().multiplyScalar(.024),_=e=>d.clone().lerp(f,e).add(new P(0,-Math.sin(Math.PI*e)*.045,0)),y=(e,t)=>_(e).addScaledVector(g,t).add(new P(0,.034+.02*(2*e-1)**2,0));for(let t=0;t<34;t++){let n=_((t+.5)/34);e.add(I(),t%3?`#a8703f`:`#8f5b31`,V(n.x,n.y,n.z,[m/34*.72,.005,.046],[0,h,0]))}for(let t of[-1,1])for(let n=0;n<20;n++){let r=n/20,i=(n+1)/20;e.add(F(1,1,5),`#5c6168`,U(y(r,t),y(i,t),.0024)),e.add(F(1,1,4),`#8b9097`,U(_(r).addScaledVector(g,t),y(r,t),.0012)),e.add(F(1,1,4),`#5c6168`,U(_(r).addScaledVector(g,t*.9),_(i).addScaledVector(g,t*.9),.002))}for(let[t,n]of[[d,-1],[f,1]]){let r=p.clone().setY(0).normalize().multiplyScalar(n*.02),i=t.y-q;e.textured(W.rock,()=>e.add(Z(.05,i+.012,.085,.004),`#a39786`,V(t.x+r.x,q+i/2-.004,t.z+r.z,1,[0,h,0])));for(let n of[-1,1])e.textured(W.rock,()=>e.add(Z(.024,.075,.018,.003),`#b8ac9a`,V(t.x+g.x*n*1.35,t.y+.034,t.z+g.z*n*1.35,1,[0,h,0])))}yl(e,y(0,1).add(new P(0,.018,0)),y(1,1).add(new P(0,.018,0)),{tiedA:!0,tiedB:!0,sag:.05,flag:.017});let b=(t,n=.034)=>{e.add(ht(t,n,{samples:t.length*8}),`#d9bd8c`),[t[0],t[t.length-1]].forEach(t=>e.add(F(1,1,12),`#d9bd8c`,V(t.x,t.y-.002,t.z,[n/2,.004,n/2])))};b([t(-.2,.86,.004),t(-.24,.76,.004),t(-.17,.66,.004),t(-.12,.52,.004),t(-.135,.4,.004),t(-.15,.22,.004),t(-.2,.08,.004)]),b([t(.27,.8,.004),t(.24,.66,.004),t(.21,.5,.004),t(.24,.25,.004),t(.29,.1,.004),t(.34,0,.004)],.03);for(let t=0;t<4;t++)e.textured(W.rock,()=>e.add(Z(.035,.026*(t+1),.05,.003),`#b5a996`,V(-.165-t*.022,q+.013*(t+1),.47-t*.012,1,[0,.2,0])));e.group(V(-.3,q,.74,1,[0,.35,0]),()=>{e.textured(W.rock,()=>e.add(Z(.17,.02,.04,.004),`#a5998a`,V(0,.01,0)));for(let t of[-.08,.08])e.add(Z(.007,.07,.007,.001),`#8a3a26`,V(t,.053,0));for(let t of[-1,1])e.add(Z(.2,.006,.04,.002),`#b03326`,V(0,.096,t*.016,1,[t*.6,0,0]));e.add(Z(.205,.008,.009,.002),`#f0bd3e`,V(0,.109,0));for(let t of[-1,1])e.add(Z(.206,.004,.005,.001),`#f0bd3e`,V(0,.0845,t*.033))});for(let t=0;t<5;t++){let n=(t-2)*.029;e.part(()=>{let e=new Kt,n=G.model(e=>{e.add(F(1,1,10),`#d8902a`,V(0,0,0,[.0105,.034,.0105])),e.add(F(1,1,10),`#b03326`,V(0,.011,0,[.0112,.005,.0112])),e.add(F(1,1,10),`#b03326`,V(0,-.011,0,[.0112,.005,.0112]));for(let t=0;t<4;t++)e.add(I(),`#fff0b8`,V(Math.cos(t*1.571)*.0106,0,Math.sin(t*1.571)*.0106,[.003,.011,.003],[0,-t*1.571,0]))});return e.add(n),{object:e,update(n){e.rotation.y=n*(.9+t*.13)}}},V(-.3+Math.cos(.35)*n,q+.05,.74-Math.sin(.35)*n))}for(let t=0;t<9;t++)for(let n=0;n<2;n++)e.textured(W.rock,()=>e.add(Z(.024,.02,.03,.003),[`#8e98a3`,`#a7aeb5`,`#77828f`][(t*2+n)%3],V(.36+t*.024,q+.01+n*.019,.7+Math.sin(t*.5)*.006,1,[0,(Y(t,n)-.5)*.3,0])));let S=[t(-.24,.76,.006),t(-.17,.66,.006),t(-.12,.52,.006),t(-.135,.4,.006),t(-.15,.22,.006),t(-.19,.1,.006)],C=G.model(e=>jl(e,{jacket:`#c4322a`,hat:`#c4322a`,pack:`pack`,pole:!0})),w=G.model(e=>jl(e,{jacket:`#2b9c8f`,hat:`#f0b02c`,pack:`big`,pole:!0}));C.scale.setScalar(1.35),w.scale.setScalar(1.35);let T=new Kt;C.position.x=.05,T.add(C,w),Fc(e,S,T,{from:.05,to:.9,speed:.022});let E=(t,n,r,i)=>e.group(V(t,q,n,1.15,[0,r,0]),()=>{e.add(rt(),i,V(0,.034,0,[.033,.02,.017])),e.add(rt(),i,V(.014,.045,0,[.017,.016,.014])),e.add(Z(.056,.022,.03,.006),i,V(0,.021,0));for(let t of[-.018,.018])for(let n of[-.009,.009])e.add(I(),`#2a211d`,V(t,.007,n,[.006,.014,.006]));e.add(Z(.018,.016,.015,.005),i,V(.04,.036,0)),e.add(Z(.006,.009,.011,.002),`#d9cbb8`,V(.05,.032,0));for(let t of[-1,1])e.add(R(5),`#efe6d2`,V(.038,.043,t*.007,[.0028,.02,.0028],[t*.9,0,0]));e.add(Z(.022,.006,.034,.002),`#c4322a`,V(-.002,.055,0)),e.add(F(1,.4,5),i,V(-.034,.026,0,[.004,.026,.004],[0,0,-.25]))});E(.3,.06,.5,`#3b2f2a`),E(.4,.02,2.6,`#5a4334`),E(-.02,.86,-2.7,`#2f2826`);let ee=new x;ee.setAttribute(`position`,new ke(new Float32Array([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1]),3)),ee.setIndex([2,4,0,2,0,5,2,5,1,2,1,4,3,0,4,3,5,0,3,1,5,3,4,1]),ee.computeVertexNormals();let D=[`nature/tree_pineTallA.glb`,`nature/tree_pineTallB.glb`,`nature/tree_pineDefaultA.glb`,`nature/tree_pineRoundA.glb`];for(let[t,r,i]of[[-.8,.06,.21],[-.72,.02,.17],[-.6,.04,.19],[-.48,.03,.15],[-.36,.03,.17],[-.29,-.02,.13],[.78,.04,.2],[.68,.05,.16],[.58,.03,.18],[-.04,.76,.13],[.62,.68,.2],[.7,.61,.15],[.5,.83,.17],[-.62,-.02,.12],[-.52,-.04,.13],[-.42,-.03,.12],[-.24,0,.14],[.35,-.05,.13],[.44,-.03,.15],[.53,-.06,.12],[.63,-.04,.14],[-.7,-.06,.12],[.72,-.05,.12],[-.3,-.08,.1],[.25,-.02,.12],[-.5,.72,.18],[-.42,.78,.13]]){let a=Ps(e.shore,new P(t,0,r),.07);Js(e,D[Math.floor(Y(t,r)*4)],a.x,q+Math.max(0,n(a.x,a.z))-.004,a.z,i,t*20,{footprint:!1})}for(let[t,n,r,i]of[[-.4,.67,.12,`#e2345f`],[.75,.52,.13,`#f0527c`],[.18,.86,.11,`#e2345f`]]){e.add(F(.7,1,6),`#7a4a2c`,V(t,q+r*.25,n,[.01,r*.5,.01]));for(let[i,a,o,s]of[[0,.72,0,.3],[-.24,.58,.08,.24],[.24,.6,-.06,.25],[.03,.56,.22,.22]])e.add(zt(),s>.24?`#4f9a3a`:`#5cab42`,V(t+i*r,q+a*r,n+o*r,r*s));for(let a=0;a<34;a++){let o=a*2.4,s=.5*Math.sqrt((a+.5)/34);e.add(ee,a%4?i:`#ff8fae`,V(t+Math.cos(o)*s*r*1.05,q+r*(1.03-s*s*2),n+Math.sin(o)*s*r*.95+.004,r*.06))}}yl(e,t(.22,-.5,n(.22,-.5)-.01),t(.36,-.48,n(.36,-.48)-.01),{post:.07,sag:.02,flag:.016});let O=(()=>{let e=new Kt;for(let[t,n,r,i]of[[0,0,0,.06],[-.07,-.01,.01,.045],[.07,-.008,0,.048],[.03,.02,.01,.045],[-.035,.015,-.01,.042],[.12,-.015,0,.03],[-.115,-.018,0,.028]]){let a=new v(zt(),$o);a.position.set(t,n,r),a.scale.set(i*1.15,i*.62,i*.85),e.add(a)}return e})();for(let[t,n,r,i,a]of[[-.66,-.16,.56,.8,0],[.7,-.2,.6,.8,2.2],[.3,-.7,.8,1,4]])e.part(()=>{let e=O.clone();return{object:e,update(t){e.position.set(Math.sin(t*.12+a)*.07,Math.sin(t*.4+a)*.008,0)}}},V(t,q+r,n,i));e.part(()=>{let e=new Kt,t=Array.from({length:9},()=>{let t=new v(zt(`low`),es);return e.add(t),t});return{object:e,update(e){t.forEach((t,n)=>{let r=(e*.16+n/9)%1;t.position.set(r*.24,r*.03+Math.sin(r*7+n)*.006,-r*.02);let i=.018*(1-r)*(.5+r*2);t.scale.set(i*1.8,i*.6,i)})}}},V(-.16,q+n(-.17,-.52)-.01,-.52))}var Yf=[253,22,127];function Xf(){let e=document.createElement(`canvas`);e.width=78,e.height=76;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`rgb(${Yf.join(`,`)})`,t.fillRect(0,0,e.width,e.height);let n=new y(e);n.colorSpace=Et;let r=new Image;return r.onload=()=>{t.drawImage(r,241,46,78,76,0,0,78,76);let e=t.getImageData(0,0,78,76),i=e.data;for(let e=0;e<i.length;e+=4){let[t,n,r]=[i[e],i[e+1],i[e+3]];(r<200||t<150||n>t)&&([i[e],i[e+1],i[e+2],i[e+3]]=[...Yf,255])}t.putImageData(e,0,0),n.needsUpdate=!0},r.src=pe(`./images/NY.png`),n}var Zf=.165,Qf=.15;function $f(e){vs(e,{radius:.84,wobble:.03,stretch:[.98,1.02],top:`#bdb9ae`,side:`#8e9196`,sideDark:`#6c6f75`,paved:!0}),e.detail=!1;let t=e.shore;e.add(j(_s(t,.885),q-.02,q+.0012,5e-4),`#575b62`);for(let n=0;n<44;n++){let r=t[Math.floor(n/44*t.length)];n%2?eu(e,r.x*.915,q+.003,r.y*.915,.07+Y(n,1)*.02,n):n%4==0&&$l(e,r.x*.925,q+.004,r.y*.925,Math.atan2(r.x,r.y))}let n=q+.007,r=(t,n,r,i,a=`#c9c5bb`)=>e.add(Z(r,.012,i,.002),a,V(t,q+.002,n)),i=-.15*1.5,a=Ul(e,0,n,i,{w:.15,d:.13,h:.62,skin:`curtain`,wall:`#ffd9ea`,glass:`#7fb2d6`,tiers:[[.17,.82],[.1,.62]],top:`none`});for(let[t,r,a]of[[.62,.156,.136],[.79,.129,.112],[.89,.099,.087]])e.add(I(),`#fd167f`,V(0,n+t+.004,i,[r,.008,a]));rs(e,-.02,a,i,{poleHeight:.34,width:.28,height:.2,texture:Xf(),pole:K.ochre}),np(e,-.33,n,-.15*1.5),rp(e,Zf*2,n,-.15*1.5),ip(e,Zf,n,-.375),ap(e,-.165,n,-.525);let o=(e,t)=>Math.abs(e)<=1&&t>=.5&&t<=2.5||t===-1.5&&(e===0||Math.abs(e)===2)||e===1&&t===-2.5||e===-1&&t===-3.5,s=[`#d9c9ae`,`#b8674c`,`#e6e2d8`,`#9a5a44`,`#c9b08c`,`#8f9aa6`,`#efe8da`,`#a87458`];for(let i=-5;i<=5;i++)for(let a=-5.5;a<=5.5;a++){let c=i*Zf,l=a*Qf,u=(i+7)*13+Math.round(a+5.5);if(Ns(t,c,l)<.125||(r(c,l,.12000000000000001,.10999999999999999),o(i,a)))continue;let d=Math.hypot(c,(l+.2)*1.1),f=Y(u,3),p=Math.max(.11,.6-d*.72)*(.75+f*.5)*(l>.1?.62:1);if(p<.15){for(let t of[-1,1]){let r=.1+Y(u,t+4)*.025,i=s[(u*3+t+1)%8];ep(e,c+t*.029,n,l,.054,.09,[[r,1]],i,`#4f7fa4`,2),e.add(I(),new A(i).multiplyScalar(.7),V(c+t*.029,n+r+.004,l+.045,[.058,.009,.009])),e.add(I(),[`#2f5f4a`,`#7a2430`,`#26384a`][u%3],V(c+t*.029+.013,n+.022,l+.0465,[.013,.026,.003]));for(let r=0;r<3;r++)e.add(I(),`#b9ab98`,V(c+t*.029+.013,n+.0025+r*.004,l+.058-r*.004,[.014,.005,.012]))}f>.5&&tp(e,c+.03,n+.125,l-.015);continue}let m=f>.72,h=.09+Y(u,5)*.02,g=.082+Y(u,6)*.02,_=[[p*.72,1]];p>.24&&_.push([p*.2,.78]),p>.38&&_.push([p*.14,.55]);let v=ep(e,c,n,l,h,g,_,m?`#eef3f6`:s[u%8],m?[`#6fb0cc`,`#5a8fb8`][u%2]:`#4f7fa4`,m?5:4,m?.12:.42);u%2?tp(e,c+.012,v,l-.008):e.add(Z(.032,.018,.026,.002),`#b8bcc0`,V(c-.008,v+.009,l))}let c=Qf*1.5,l=Zf*3-.045,u=Qf*3-.04;e.textured(W.ground,()=>e.add(Z(l,.016,u,.004),`#83c653`,V(0,q+.005,c)));let d=q+.013;Cs(e,_s(Pt(e.rand,.1,.12,30,[1.05,.72]),1,.06,.24499999999999997),d,`#4fb3d4`,{paint:`#d9cba8`,width:.1});let f=G.model(e=>{Zl(e,`#3f8f6a`),Q(e,.012,[[-.01,0,0,`#e2345f`]],.9)});ps(e,f,.03,d+.012,.255,{ry:.5,amp:.001,roll:.03,s:.6}),ps(e,f,.1,d+.012,.235,{ry:2.4,amp:.001,roll:.03,s:.6});for(let t=0;t<90;t++){let n=0+(Y(t,21)-.5)*.41000000000000003,r=c+(Y(t,22)-.5)*.37;Math.min(l/2-Math.abs(n-0),u/2-Math.abs(r-c))>.05+Y(t,23)*.05||Math.hypot((n-0-.06)/1.4,r-c-.02)<.105||eu(e,n,d,r,.075+Y(t,24)*.03,t,t%6==0?[`#e8963a`,`#f0b04a`,`#d9762e`]:void 0)}Q(e,d,[[-.12,.27499999999999997,0,`#e2345f`],[-.1,.27999999999999997,3,`#2b78c4`],[-.14,.175,1,`#ffd23f`],[-.09,.15499999999999997,2,`#ffffff`],[-.05,.345,1,`#3cc9b7`],[0,.12499999999999997,0,`#f47a2c`],[.09,.35,2,`#ffffff`]],1.1);for(let[t,n,r]of[[-.13,.295,`#e2345f`],[-.12,.18999999999999997,`#fff1c0`]])e.add(I(),r,V(t,d+.002,n,[.035,.003,.025],[0,t*9,0]));for(let[t,r]of[[-.03,.44199999999999995],[.185,-.075+.055]])e.add(Z(.03,.018,.018,.002),`#d5dade`,V(t,n+.014,r)),e.add(R(8),`#ffd23f`,V(t,n+.045,r,[.024,.012,.024])),e.add(F(1,1,4),`#8e959b`,V(t,n+.034,r,[.0014,.03,.0014]));Ql(e,-.13,n,.43199999999999994,`#2b78c4`,{s:.75,goods:[`#e8b83a`,`#d98a3c`]});for(let n=-4;n<=4;n++)for(let r=0;r<26;r++){let i=(n+.5)*Zf,a=-.8+r*.064;Ns(t,i,a)<.09||Math.abs(n+.5)<1.2&&a>.02&&a<Qf*3-.02||e.add(I(),`#f0e6c4`,V(i,q+.0015,a,[.0028,.003,.026]))}for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=n*Qf,a=(r+.5)*Zf;if(!(Ns(t,a,i)<.12||Math.abs(r+.5)<1.2&&n>0&&n<3))for(let t=0;t<4;t++)e.add(I(),`#f4f2ec`,V(a-.015+t*.01,q+.0016,i+.026,[.0055,.003,.012]))}let p=(e,t,n,r)=>[H((e+.5)*Zf+r,q+.003,t),H((e+.5)*Zf+r,q+.003,n)],m=G.model(e=>e.group(V(0,0,0,.62),()=>Wl(e,`#ffc91f`,{kind:`taxi`})),`ny-cab`),h=G.model(e=>e.group(V(0,0,0,.62),()=>Wl(e,`#26303a`)),`ny-car`);us(e,m,p(1,-.55,.6,.01),{speed:.09}),us(e,m,p(-2,.6,-.55,-.01),{speed:.075}),us(e,h,p(2,-.45,.45,-.01),{speed:.06}),us(e,G.model(e=>e.group(V(0,0,0,.6),()=>Gl(e,`#3f7fc0`))),[H(-.6,q+.003,.45799999999999996),H(.6,q+.003,.45799999999999996)],{speed:.06}),us(e,m,[H(.62,q+.003,-.008),H(-.62,q+.003,-.008)],{speed:.08});for(let[t,n,r]of[[-1,-.3,.01],[0,-.42,-.01],[0,-.12,.01],[-3,.2,.01],[2,.34,.01],[-2,-.02,.01],[1,.5,-.01]])e.group(V((t+.5)*Zf+r,q+.003,n,.62,[0,Math.PI/2,0]),()=>Wl(e,`#ffc91f`,{kind:`taxi`}));op(e,.93,.78),ps(e,G.model(e=>e.group(V(0,.012,0),()=>{e.add(j([[.12,0],[.09,.034],[-.09,.034],[-.12,0],[-.09,-.034],[.09,-.034]].map(([e,t])=>new z(e,t)),-.02,.028,.003,.12),`#f08a24`),e.add(Z(.18,.026,.058,.003),`#f08a24`,V(0,.041,0)),e.add(Z(.15,.02,.05,.003),`#f59b3a`,V(0,.064,0));for(let[t,n,r]of[[.043,.165,.0595],[.066,.135,.0515]])e.add(I(),`#cfe6f2`,V(0,t,0,[n,.009,r]),`glass`);for(let t of[-1,1])e.add(Z(.02,.016,.03,.002),`#fff4e2`,V(t*.06,.082,0));e.add(F(1,1,8),`#26303a`,V(0,.088,0,[.009,.03,.009]))})),-.86,0,.82,{ry:.5,amp:.003,roll:.015,sea:!0})}function ep(e,t,n,r,i,a,o,s,c,l,u=.42){let d=n;return e.footprint(`structure`,()=>{for(let[n,f]of o){let o=i*f,p=a*f,m=Math.max(2,Math.round(n/.033)),h=n/m,g=o/l;e.add(I(),c,V(t,d+n/2,r,[o-.003,n,p-.003]),`glass`);for(let i=1;i<l;i++)e.add(I(),s,V(t-o/2+i*g,d+n/2,r,[g*u,n,p]));let _=Math.max(2,Math.round(p/g)),v=p/_;for(let i=1;i<_;i++)e.add(I(),s,V(t,d+n/2,r-p/2+i*v,[o,n,v*u]));let y=Math.max(.005,g*u*.6),b=Math.max(.005,v*u*.6);for(let i of[-1,1])for(let a of[-1,1])e.add(I(),s,V(t+i*(o/2-y/2),d+n/2,r+a*(p/2-b/2),[y,n,b]));for(let n=0;n<=m;n++)e.add(I(),s,V(t,d+n*h,r,[o+6e-4,h*(u>.3?.42:.14),p+6e-4]));d+=n,e.add(I(),new A(s).multiplyScalar(.92),V(t,d+.004,r,[o+.005,.009,p+.005]))}}),d+.008}function tp(e,t,n,r){e.add(F(1,1,8),`#8a5f40`,V(t,n+.02,r,[.0095,.018,.0095])),e.add(R(8),`#5a4030`,V(t,n+.029,r,[.011,.009,.011]));for(let i of[-1,1])e.add(I(),`#5a4636`,V(t+i*.006,n+.005,r,[.002,.013,.01]))}function np(e,t,n,r){let i=Ul(e,t,n,r,{w:.12,d:.105,h:.14,wall:`#d8cdb8`,glass:`#5f86a4`,tiers:[[.44,.72],[.06,.56],[.035,.42]],top:`none`});e.add(F(.8,1,10),`#c9d2d8`,V(t,i+.022,r,[.0155,.044,.0155])),e.add(F(1,1,10),`#ffe6b0`,V(t,i+.046,r,[.0135,.007,.0135]),`glass`),e.add(R(8),`#c9d2d8`,V(t,i+.05,r,[.012,.022,.012])),e.add(F(.4,1,5),`#aab4bc`,V(t,i+.11,r,[.003,.09,.003]))}function rp(e,t,n,r){let i=Ul(e,t,n,r,{w:.11,d:.1,h:.12,wall:`#e4ddcf`,glass:`#53687a`,tiers:[[.4,.68]],top:`none`}),a=`#cfd8de`;for(let n=0;n<5;n++){let o=.035-n*.0062,s=i+n*.021;e.add(Z(o*2,.02,o*2,.002),a,V(t,s+.008,r));for(let n of[0,Math.PI/2])e.add(F(1,1,14),a,V(t,s+.016,r,[o,o*2.02,o],[Math.PI/2,n,0]));for(let n=0;n<4;n++)e.group(V(t,s+.02,r,1,[0,n*Math.PI/2,0]),()=>{for(let t=-1;t<=1;t++)e.add(R(3),`#ffe6a8`,V(t*o*.5,.002-Math.abs(t)*.004,o*1.02,[o*.17,.012,.002]),`glass`)})}e.add(R(8),a,V(t,i+.115,r,[.01,.15,.01]))}function ip(e,t,n,r){let i=Ul(e,t,n,r,{w:.056,d:.054,h:.72,wall:`#f4f4f0`,glass:`#6d8ca6`,top:`none`});e.add(I(),`#dfe3e4`,V(t,i+.004,r,[.05,.008,.048]))}function ap(e,t,n,r){e.footprint(`structure`,()=>{e.add(Z(.09,.07,.09,.002),`#c5d4dc`,V(t,n+.035,r)),e.add(F(.7072,1,4),`#79b4d2`,V(t,n+.07+.24,r,[.0636,.48,.0636],[0,Math.PI/4,0]),`glass`),e.add(F(1,.72,4),`#9ccbe2`,V(t,n+.07+.24,r,[.045,.48,.045]),`glass`),e.add(F(1,1,12),`#dfe8ec`,V(t,n+.56,r,[.028,.012,.028])),e.add(F(.3,1,6),`#c5ced4`,V(t,n+.65,r,[.0045,.17,.0045])),e.add(X(),`#ffffff`,V(t,n+.74,r,.004),`glass`)})}function op(e,t,n){let r=`#7fc0a4`;e.add(F(1,.9,20),`#8e9196`,V(t,-.03,n,[.15,.2,.13])),e.textured(W.ground,()=>e.add(F(1,1,20),`#83c653`,V(t,.072,n,[.146,.012,.126]))),e.add(R(5),`#cdbf9f`,V(t,.07,n,[.001,.001,.001]));for(let r of[0,Math.PI/4])e.add(Z(.11,.024,.11,.002),`#cdbf9f`,V(t,.085,n,1,[0,r,0]));e.add(F(.72,1,4),`#e0d3b4`,V(t,.128,n,[.04,.07,.04],[0,Math.PI/4,0])),e.add(Z(.05,.007,.05,.002),`#efe5cb`,V(t,.165,n)),e.add(F(.55,1,10),r,V(t,.212,n,[.021,.09,.018]));for(let r=0;r<7;r++)e.add(F(.5,1,4),`#6cae92`,V(t+Math.cos(r*.9)*.0155,.2,n+Math.sin(r*.9)*.0135,[.0032,.066,.0032]));e.add(X(),r,V(t,.256,n,[.0145,.012,.0105])),e.add(X(),r,V(t,.275,n,[.0078,.0095,.0078]));for(let i=0;i<7;i++)e.add(R(4),r,V(t+(i-3)*.0028,.282,n,[.0013,.015,.0013],[0,0,-(i-3)*.34]));e.add(F(1,1,6),r,V(t-.0165,.282,n,[.0042,.046,.0042],[0,0,.18])),e.add(F(1,.6,8),`#d8b24a`,V(t-.021,.308,n,[.0062,.007,.0062])),e.add(R(6),`#ffcf5a`,V(t-.021,.311,n,[.0055,.015,.0055]),`glass`),e.add(I(),`#6cae92`,V(t+.0165,.247,n+.006,[.011,.02,.004],[0,0,-.2]));for(let r=0;r<9;r++)eu(e,t+Math.cos(r*.7)*.118,.076,n+Math.sin(r*.7)*.1,.045,r)}function sp(e){let t=.16,n=.33;vs(e,{radius:.98,top:`#f9e8c0`,side:`#e6c787`,sideDark:K.sandDark,topY:t});let r=e.shore,i=_s(Pt(e.rand,.84,.05,56,[1.09,.75]),1,0,-.27);ys(e,i,.14,n,`#74c04a`,`#a8683c`),e.shore=i,e.topY=n;let a=(e,t,r=.006)=>H(e,n+r,t),o=[[-.88,-.42,.14],[-.7,-.55,.42],[-.52,-.6,.6],[-.36,-.62,.5],[-.2,-.64,.68],[-.04,-.63,.58],[.12,-.64,.78],[.26,-.62,.6],[.42,-.6,.66],[.58,-.56,.46],[.74,-.48,.34],[.88,-.36,.12]],s=e=>{let t=Math.max(0,Math.min(o.length-2,o.findIndex(t=>t[0]>e)-1)),n=o[t],r=o[t+1],i=(e-n[0])/(r[0]-n[0]);return{z:n[1]+(r[1]-n[1])*i,h:n[2]+(r[2]-n[2])*i}},c=Dl(e,{ridges:[o,...[-.72,-.6,-.48,-.37,-.25,-.12,.01,.12,.24,.35,.46,.58,.7].map((e,t)=>{let n=s(e),r=.2+Y(t,3)*.07,i=(Y(t,5)-.5)*.04;return[[e,n.z,n.h],[e+i*.4,n.z+r*.4,n.h*.7],[e+i,n.z+r,n.h*.27],[e+i*1.4,n.z+r+.08,.05]]})],bounds:[-.96,.96,-.95,-.12],slope:3.6,foot:.05,grass:3,rough:[.035,.012],rim:4,cell:.016,smooth:!0,grassPaint:[`#46a044`,`#54b04c`,`#66bf54`],rock:[`#37883e`,`#419545`,`#4a9a48`]}),l=(e,t)=>n+Math.max(0,c(e,t))-.005;for(let[t,n,r]of[[-.43,-.54,-.34],[.18,-.56,-.35],[.4,-.53,-.33]]){let i=Array.from({length:12},(e,i)=>{let a=n+(r-n)*i/11;return H(t,Math.max(l(t-.007,a),l(t,a),l(t+.007,a))+.011,a)});e.add(ht(i,.024,{speed:1.6,samples:30}),`#d8f3fb`,void 0,`water`);for(let t of[-1,.6])e.add(ht(i.map((e,n)=>H(e.x+t*.005+Math.sin(n*1.3+t)*.002,e.y+.003,e.z+.002)),.005,{samples:24}),`#ffffff`);e.add(F(1,1,14),`#8d8b7c`,V(t,.333,r+.025,[.042,.008,.03])),e.add(F(1,1,14),`#4fc4d6`,V(t,.3365,r+.025,[.035,.004,.024]),`water`);for(let n=0;n<4;n++)e.add(X(),`#ffffff`,V(t+(n-1.5)*.008,.341,r+.008,.007))}fp(e);let u=[a(-.95,-.17),a(-.5,-.07),a(-.1,-.03),a(.3,-.07),a(.6,-.11),a(.95,-.15)];Kl(e,u,.075);let d=[a(-.12,-.05),a(-.15,-.16),a(-.11,-.27),a(-.12,-.42)];Kl(e,d,.06,{fit:!1,dash:null}),e.footprint(`structure`,()=>e.group(V(-.12,n,-.365),()=>{e.textured(W.rock,()=>e.add(Z(.15,.1,.05,.004),`#b7ad98`,V(0,.05,0))),e.add(I(),`#d8cfba`,V(0,.103,.002,[.162,.009,.058])),e.add(I(),`#26282c`,V(0,.028,.0255,[.064,.056,.003])),e.add(F(1,1,16),`#26282c`,V(0,.055,.0255,[.032,.003,.032],[Math.PI/2,0,0]));for(let t of[-1,1])e.add(X(),`#ffe9a8`,V(t*.045,.07,.027,.005),`glass`)}));let f=(e,t,n)=>e.map(e=>e.clone().add(H(t,.003,n)));Jl(e,G.model(e=>Gl(e,`#fffaf0`,1,`#f0a83c`)),f(u,0,.017),{speed:.06}),Jl(e,G.model(e=>{Wl(e,`#e2542c`,{kind:`pickup`});for(let[t,n]of[`#ffd23f`,`#3cc9b7`].entries())e.add(X(),n,V(-.022,.034+t*.005,(t-.5)*.012,[.036,.0025,.008],[0,0,.12]))}),f(u,0,-.017).reverse(),{speed:.085}),Jl(e,G.model(e=>Wl(e,`#3cc0c9`)),f(d,.014,0),{speed:.055});let p=.73,m=-.03;Hl(e,Vl(p,m,.25,.1,.06),n,`#b5552e`,.014);for(let t=0;t<4;t++)for(let n=0;n<10;n++){let r=-.108+n*.024,i=-.036+t*.024,a=p+r+i*.06,o=m-r*.06+i;e.add(X(),`#e8a02c`,V(a,.35100000000000003,o,[.0055,.008,.0055])),e.add(R(5),`#5f9a4c`,V(a,.35700000000000004,o,[.005,.011,.005]));for(let n=0;n<4;n++)e.add(R(3),`#7fae5a`,V(a,.343,o,[.003,.015,.002],[1,n*1.57+t,0]))}for(let[t,r]of[[.08,-.2],[.19,-.205],[.3,-.21],[.12,-.135],[.225,-.14]]){Hl(e,Vl(t,r,.1,.055),n,`#7a5a38`,.007),e.add(I(),`#5fb0b8`,V(t,.3378,r,[.088,.001,.043]),`water`);for(let n=0;n<12;n++)e.add(X(),n%3?`#4fa348`:`#77c050`,V(t-.036+n%6*.0145,.34500000000000003,r+(n<6?-.011:.011),[.0065,.003,.0055],[.4,n,0]))}[[.47,-.235,`#8fd3c8`,`#c8553a`],[.64,-.24,`#ffe08a`,`#e4e8ea`],[.8,-.225,`#ffffff`,`#3f86b0`],[-.78,-.08,`#ffb8a0`,`#4f8f6a`]].forEach(([t,r,i,a],o)=>{kl(e,t,n,r,{w:.12,d:.085,floors:1,h:.055,wall:i,roof:a,kind:`hip`,pitch:.42,trim:`#ffffff`,door:`#7a4626`,boxes:o%2==0}),e.group(V(t,n,r+.055),()=>{e.add(I(),`#c49767`,V(0,.006,0,[.11,.005,.028]));for(let t of[-1,0,1])e.add(I(),`#ffffff`,V(t*.05,.028,.012,[.003,.045,.003]));e.add(I(),a,V(0,.052,.002,[.122,.004,.034],[.22,0,0]))})});let h=[-.7,-.5,-.3,-.1,.1,.2].map(e=>a(e,cp(i,e)-.045));e.add(ht(h,.05,{samples:40}),`#efd9bd`),Ul(e,-.63,n,0,{w:.13,d:.08,h:.24,ry:.12,skin:`bands`,wall:`#ffffff`,glass:`#5fa8c8`,balconies:`#ffffff`,top:`garden`}),Ul(e,-.45,n,.055,{w:.13,d:.09,h:.35,ry:.08,skin:`bands`,wall:`#fbf3e2`,glass:`#4f9fc8`,balconies:`#ffffff`,top:`plant`});let g=.05,_=Ul(e,-.29,n,.08,{w:.11,d:.09,h:.31,ry:g,skin:`grid`,wall:`#f7efe0`,glass:`#5f9cc4`,top:`pad`});[`#e2453c`,`#f49a3c`,`#ffd84a`,`#5cb858`,`#3f8fd0`,`#8a5fc0`].forEach((t,r)=>e.add(I(),t,V(-.23249999999999998,(n+_)/2,.052000000000000005+r*.011,[.004,_-n-.02,.011],[0,g,0]))),lp(e,-.06,n,.115),Ul(e,.16,n,.09,{w:.09,d:.09,h:.2,skin:`bands`,wall:`#ffffff`,glass:`#58b0b8`,balconies:`#d8f0ee`,top:`garden`});for(let[t,n]of[[-.56,`#e2542c`],[-.42,`#3cc9b7`],[-.35,`#f0b02c`],[.13,`#ff7aa8`]])Nl(e,t,.334,cp(i,t)-.085,n,.85);e.group(V(-.23,n,cp(i,-.23)-.03,1.5),()=>{e.add(Z(.026,.012,.022,.002),`#8d8b7c`,V(0,.006,0)),e.add(X(),`#5a4a34`,V(0,.052,-.009,[.0085,.042,.0025]));for(let t of[-1,1])e.add(F(1,1,5),`#7a6242`,V(t*.004,.022,0,[.003,.022,.003])),e.add(F(1,1,5),`#7a6242`,V(t*.014,.043,.002,[.0024,.021,.0024],[0,0,t*1.25]));e.add(X(),`#7a6242`,V(0,.038,0,[.0075,.012,.006])),e.add(X(),`#7a6242`,V(0,.055,0,.0065)),e.add(X(),`#ff5f8f`,V(0,.045,.002,[.0085,.0035,.007])),e.add(X(),`#ffd23f`,V(0,.041,.003,[.007,.003,.0065]))});for(let t=0;t<11;t++){let r=-.76+t*.094;Math.abs(r+.23)>.035&&Math.abs(r+.06)>.1&&Hd(e,r,n,cp(i,r)-.022,.17+Y(t,2)*.07,t)}for(let t of[-.6,-.36,-.13,.08])Ml(e,t,n,cp(i,t)-.07,.08,`#4a4038`);$l(e,-.48,n,cp(i,-.48)-.05),Q(e,.336,[-.64,-.53,-.4,-.2,-.17,.03,.05].map((e,t)=>[e,cp(i,e)-.05,t*2,[`#ff7aa8`,`#ffffff`,`#3cc9b7`,`#ffd23f`,`#e2542c`,`#2b78c4`,`#ffffff`][t]]),1.2);let v=.5,y=.27,b=.2;e.shore=null,e.topY=t;let x=e=>{let t=e/18*Math.PI*2,n=Math.max(0,Math.cos(t-.75));return[v+Math.cos(t)*b*1.12,y+Math.sin(t)*b*.92,.29+n**3*.19+(Y(e%18,8)-.5)*.035]},S=Array.from({length:18},(e,t)=>{let n=x(t),r=1.42;return[n,[v+(n[0]-v)*r,y+(n[1]-y)*r,.13]]}),C=Dl(e,{ridges:[Array.from({length:19},(e,t)=>x(t)),...S],bounds:[.08000000000000002,.9199999999999999,-.08999999999999997,.65],slope:2.3,foot:.02,grass:.17,rough:[.03,.03],cell:.019,grassPaint:[`#8fa650`,`#a3ae58`,`#7d9a48`],rock:[`#b59a62`,`#a88c56`,`#c2a86e`,`#97904e`]});e.textured(W.ground,()=>e.add(F(1,1,28),`#9fb556`,V(v,.31,y,[b*.97,.09,b*.82])));for(let t=0;t<16;t++)e.add(X(),t%2?`#6f9440`:`#86a84c`,V(v+(Y(t,1)-.5)*.2,.36,y+(Y(t,2)-.5)*.15,.011));let w=x(2);e.add(Z(.034,.022,.026,.002),`#cfc8b4`,V(w[0],t+C(w[0],w[1])+.008,w[1])),e.group(V(w[0],t+C(w[0],w[1])+.018,w[1]),()=>Q(e,0,[[-.008,0,1,`#e2345f`],[.009,.003,2,`#ffd23f`]],.9)),e.footprint(`structure`,()=>e.group(V(.4,t,.685,1.25),()=>{e.textured(W.rock,()=>e.add(F(.85,1,9),`#8d7a58`,V(0,.012,0,[.06,.03,.045]))),e.add(F(.72,1,12),`#ffffff`,V(0,.075,0,[.017,.1,.017])),e.add(F(1,1,12),`#ffffff`,V(0,.127,0,[.018,.005,.018])),e.add(F(1,1,10),`#ffe9a8`,V(0,.137,0,[.01,.016,.01]),`glass`),e.add(R(10),`#d8342c`,V(0,.145,0,[.0145,.015,.0145])),e.add(Z(.036,.022,.028,.002),`#ffffff`,V(-.032,.036,.004)),e.add(I(),`#d8342c`,V(-.032,.049,.004,[.042,.005,.034]))})),e.shore=i,e.topY=n,iu(e,800,[-.92,.92,-.5,.2],(t,n,r)=>{let i=l(t,n);i>.45||(r%4==0?Hd(e,t,i,n,.12+Y(r,6)*.06,r,6):r%9==1?eu(e,t,i-.003,n,.075,r,[`#ff9ab0`,`#ffd9a0`,`#ff7f6a`]):eu(e,t,i-.004,n,.065+Y(r,7)*.04,r,[`#3f8f3a`,`#5cab42`,`#2f7a34`]))},{gap:.056,clear:.012,coast:.05,keep:(e,t)=>$(u,.055)(e,t)&&$(d,.045)(e,t)&&$(h,.04)(e,t)&&Math.hypot((e-v)/1.12,t-y)>.32&&!(e>.01&&e<.37&&t>-.26&&t<-.09)&&!(Math.abs(e-p)<.15&&Math.abs(t-m)<.075)&&!(e>-.24&&e<.1&&t>.02)&&![-.43,.18,.4].some(n=>Math.hypot(n-e,t+.32)<.06)}),e.shore=r,e.topY=t,e.add(j(_s(r,.985),.14,.161,.002),`#ead3a0`),e.add(j(_s(r,.92),.14,.1625,.002),`#fbedca`);for(let t of[-.5,.02])for(let n=0;n<8;n++)e.add(Z(.07,.012,.028,.002),`#d9b888`,V(t,.318-n*.02,cp(i,t)-.012+n*.025));for(let t=0;t<26;t++){let n=Ls(r,-.35+t/25*1.35,.03),i=.02+Y(t,1)*.024;e.textured(W.rock,()=>e.add(rt(),[`#4f4a4c`,`#5f5856`,`#423e42`][t%3],V(n.x,.164,n.y,[i,i*.8,i*.85],[0,t,0])))}let T=[`#ff7aa8`,`#ffd23f`,`#3cc9b7`,`#f47a2c`];for(let[n,[r,i]]of[[-.7,.44],[-.56,.5],[-.42,.56],[-.62,.6],[-.46,.68],[-.3,.6],[-.3,.75]].entries())Nl(e,r,t,i,T[n%4],1.2),e.add(I(),[`#fff1c0`,`#8fd8ee`,`#ff9ab8`][n%3],V(r+.05,.165,i+.015,[.024,.003,.054],[0,.2,0]));e.group(V(-.72,t,.3,1.1,[0,.35,0]),()=>{for(let t of[.028,.058])e.add(I(),`#8a5f3c`,V(0,t,-.006,[.17,.004,.004]));for(let t=0;t<7;t++)e.add(X(),[`#ffd23f`,`#e2345f`,`#fffaf0`,`#3cc9b7`,`#f47a2c`,`#2b78c4`,`#ffb8d0`][t],V(-.072+t*.024,.05,.002,[.0105,.052,.0035],[-.15,0,0]))}),Ql(e,-.34,t,.42,`#3f9fe0`,{s:1.3,goods:[`#ff4f6a`,`#ffd23f`,`#4fb0ff`,`#7cd858`]}),e.group(V(-.34,.28500000000000003,.415,1.4),()=>{e.add(R(10),`#fffaf0`,V(0,0,0,[.014,.03,.014],[Math.PI,0,0])),[`#ff4f6a`,`#ffd23f`,`#4fb0ff`].forEach((t,n)=>e.add(X(),t,V((n-1)*.007,.007,0,[.0095,.013,.013])))}),e.footprint(`structure`,()=>{e.add(F(1,1,24),`#a8703f`,V(.03,.168,.62,[.13,.016,.085])),e.add(F(1,1,24),`#c98f55`,V(.03,.1765,.62,[.122,.003,.078]))});for(let[t,n]of[-.05,.03,.11].entries())up(e,n,.178,.63-(t===1?.015:0),t);for(let[t,n]of[[-.12,.6],[.18,.6],[-.09,.73],[.15,.73]])e.add(F(1,.7,5),`#8a5f3c`,V(t,.21000000000000002,n,[.004,.1,.004])),e.add(F(1,.6,7),`#6b4428`,V(t,.263,n,[.008,.014,.008])),e.group(V(t,.265,n,.28),()=>ls(e,0,0,0));Q(e,t,[[-.06,.8,1.4,`#ffd23f`],[0,.82,1.5,`#e2345f`],[.05,.81,1.7,`#ffffff`],[-.33,.51,1.57,`#3cc9b7`],[-.29,.5,1.8,`#ff7aa8`],[-.52,.4,2,`#2b78c4`],[-.2,.68,0,`#f47a2c`],[-.72,.53,1,`#ffffff`],[-.55,.74,2.2,`#e2345f`]],1.2),[[-.82,.22,.2],[-.76,.42,.22],[-.16,.46,.19],[.2,.47,.2],[.24,.78,.21],[-.68,.66,.18]].forEach(([n,r,i],a)=>Hd(e,n,t,r,i,a+5,9)),e.group(V(-.16,.163,.88,1.15,[0,.7,0]),()=>dp(e));for(let t=0;t<7;t++){let n=Math.PI*(1+t/6);e.add(F(1,1,4),`#e2542c`,V(-.16+Math.cos(n)*.075,.17400000000000002,.875+Math.sin(n)*.05,[.002,.028,.002]))}pp(e,-.8,.95);for(let[t,n,r,i]of[[.32,1.12,.1,0],[.62,1.02,.07,2.4]]){let a=G.model(e=>dp(e));e.part(()=>{let e=a.clone();return{object:e,update:a=>{let o=a*.25+i;e.position.set(t+Math.cos(o)*r,.045+Math.sin(a*.8+i)*.006,n+Math.sin(o)*r*.6),e.rotation.set(0,-Math.atan2(Math.cos(o)*.6,-Math.sin(o)),Math.sin(a*.8+i)*.08)}}})}ps(e,G.model(e=>e.group(V(0,.012,0),()=>{e.add(j(Bl([[.11,0],[.07,.011],[-.08,.011],[-.1,0],[-.08,-.011],[.07,-.011]]),-.01,.014,.003,.3),`#c8432c`),e.add(j(Bl([[.09,0],[.06,.007],[-.075,.007],[-.075,-.007],[.06,-.007]]),.012,.0148,0),`#e8c898`),e.add(X(),`#f0b02c`,V(0,.009,.052,[.07,.006,.006]));for(let t of[-.036,.036])e.add(F(1,1,5),`#8a5f3c`,V(t,.014,.026,[.002,.056,.002],[Math.PI/2,0,0]));for(let t=0;t<4;t++){let n=.055-t*.038;e.group(V(n,.004,0),()=>jl(e,{jacket:[`#ffd23f`,`#3cc9b7`,`#ffffff`,`#ff7aa8`][t],skin:`#b07a50`,hat:`#2a2018`})),e.add(F(1,1,4),`#b98a5a`,V(n+.012,.018,t%2?.014:-.014,[.0014,.044,.0014],[t%2?-.3:.3,0,-.3]))}})),1,0,.72,{ry:.55,amp:.004,roll:.03,s:1.3,sea:!0}),e.textured(W.rock,()=>e.add(F(.9,1,12),`#5f5650`,V(1.14,0,-.1,[.15,.12,.11]))),e.textured(W.ground,()=>e.add(ft(e.rand,14,7,.55),`#5a9a48`,V(1.14,.04,-.1,[.14,.26,.105])));for(let t=0;t<9;t++)e.add(X(),[`#3f8f3a`,`#5cab42`][t%2],V(1.14+Math.cos(t*.7)*.115,.07,-.1+Math.sin(t*.7)*.085,[.024,.017,.02]))}function cp(e,t){let n=-9;for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length];(i.x-t)*(a.x-t)>0||i.x===a.x||(n=Math.max(n,i.y+(t-i.x)/(a.x-i.x)*(a.y-i.y)))}return n}function lp(e,t,n,r){let i=`#ff9db4`,a=`#f27f9c`;e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{let t=(t,n,r,a,o)=>{e.add(Z(r,a,o,.003),i,V(t,a/2,n)),e.add(I(),`#ffd0da`,V(t,a+.002,n,[r+.006,.007,o+.006]));let s=Math.round(r/.026),c=Math.round(a/.032);for(let i=0;i<c;i++)for(let a=0;a<s;a++){let c=t-r/2+(a+.5)*r/s,l=.018+i*.032;e.add(I(),i?`#4f86a8`:`#7a4450`,V(c,l,n+o/2,[.012,i?.017:.024,.003]),`glass`),i===0?e.add(F(1,1,10),`#7a4450`,V(c,l+.011,n+o/2,[.006,.003,.006],[Math.PI/2,0,0]),`glass`):e.add(I(),`#fff0f3`,V(c,l-.011,n+o/2+.003,[.016,.003,.007]))}};t(0,-.01,.23,.13,.06),t(-.088,.03,.054,.1,.05),t(.088,.03,.054,.1,.05),t(0,0,.07,.165,.06),e.add(Z(.034,.045,.034,.002),i,V(0,.19,0)),e.add(I(),`#7a4450`,V(0,.192,.0175,[.013,.024,.002]),`glass`),e.add(R(4),a,V(0,.212,0,[.03,.022,.03],[0,Math.PI/4,0])),e.add(F(1,1,4),`#ffffff`,V(0,.25,0,[.0014,.036,.0014])),e.add(I(),a,V(.012,.261,0,[.022,.013,.0016]))}))}function up(e,t,n,r,i){let a=`#b07a50`,o=G.model(e=>{e.add(R(10),`#6fae45`,V(0,.004,0,[.0125,.03,.0125]));for(let t=0;t<9;t++)e.add(R(3),t%2?`#8cc455`:`#4f9238`,V(Math.cos(t*.7)*.0085,.002,Math.sin(t*.7)*.0085,[.003,.025,.003]));e.add(X(),a,V(0,.034,0,[.0065,.011,.0055])),e.add(X(),`#e2345f`,V(0,.037,.001,[.0072,.004,.0062])),e.add(X(),`#fff3c0`,V(0,.043,.001,[.0075,.0025,.0065])),e.add(X(),a,V(0,.051,0,.0065)),e.add(X(),`#2a1c14`,V(0,.052,-.003,[.0074,.0085,.006])),e.add(X(),`#ff5f8f`,V(.006,.055,.002,.0028));for(let t of[0,1])e.add(F(1,1,5),a,V(.0105,.041+t*.003,t*.006,[.0016,.018,.0016],[0,0,-1.45+t*.2]))});o.scale.setScalar(1.45),e.part(()=>{let e=o.clone();return{object:e,update:a=>{let o=a*1.7+i*.35;e.position.set(t+Math.sin(o)*.009,n,r),e.rotation.set(0,Math.sin(o*.5)>0?0:Math.PI*.9,Math.sin(o)*.12)}}})}function dp(e){let t=`#8fa05a`;e.add(X(),`#6b5a34`,V(0,.01,0,[.029,.013,.023]));for(let t=0;t<6;t++)e.add(X(),t%2?`#8a7440`:`#54662f`,V(Math.cos(t*1.05)*.014,.0165,Math.sin(t*1.05)*.011,[.0075,.005,.0065]));e.add(X(),`#8a7440`,V(0,.0195,0,[.009,.005,.007])),e.add(X(),t,V(.036,.009,0,[.01,.0075,.0075]));for(let n of[-1,1])e.add(X(),`#1c1c1c`,V(.04,.0125,n*.0055,.0017)),e.add(X(),t,V(.014,.005,n*.029,[.0075,.0025,.018],[0,n*.6,0])),e.add(X(),t,V(-.025,.004,n*.017,[.006,.0025,.0095],[0,n*-.7,0]))}function fp(e){let t=[`#ff4f4f`,`#ff9f3f`,`#ffe14f`,`#5fd860`,`#4fa8ff`,`#9a6fe0`].map(e=>new Zt({color:e,emissive:e,emissiveIntensity:.18,roughness:1,transparent:!0,opacity:.55,side:2,depthWrite:!1}));e.part(()=>{let e=new Kt;return t.forEach((t,n)=>e.add(new v(new S(.79-n*.019,.809-n*.019,64,1,0,Math.PI),t))),{object:e,update:()=>{}}},V(.06,-.02,-.82,[1.06,1.5,1]))}function pp(e,t,n){let r=[[-.13,-.02],[-.075,.035],[-.035,.085],[0,.122],[.035,.137],[.068,.127],[.088,.098],[.092,.066]],i=[[-.13,-.02],[-.08,.012],[-.04,.03],[0,.038],[.04,.026],[.075,.006],[.1,-.012],[.12,-.02]],a=[[0,-.02],[-.03,.02],[-.03,.06],[-.005,.1],[.03,.124],[.062,.117],[.082,.094],[.092,.066]],o=[[.12,-.02],[.1,-.018],[.08,-.004],[.05,.014],[.03,.022],[.04,.02],[.08,0],[.12,-.02]],s=[],c=[],l=[],u=(e,t,n)=>c.push(e,t,n);[[r,i],[a,o]].forEach(([e,t],n)=>{let r=s.length/3;for(let r=0;r<=40;r++){let i=r/40,a=Math.min(1,i/.22)*Math.min(1,(1-i)/.55),o=a*a*(3-2*a);e.forEach((e,a)=>{s.push((i-.5)*.85,t[a][1]*Math.min(1,o*3)+(e[1]-t[a][1])*o-.05*(1-o)**2,t[a][0]+(e[0]-t[a][0])*o),a>=6||n===0&&a>=5&&r%3==0||i<.2?u(.93,.98,1):n?u(.06+a*.03,.5+a*.05,.6+a*.04):u(.03+a*.015,.33+a*.045,.5+a*.035)})}for(let e=0;e<40;e++)for(let t=0;t<7;t++){let n=r+e*8+t,i=n+8;l.push(n,n+1,i,n+1,i+1,i)}});let d=new x;d.setAttribute(`position`,new ke(new Float32Array(s),3)),d.setAttribute(`color`,new ke(new Float32Array(c),3)),d.setIndex(l),d.computeVertexNormals();let f=new Zt({vertexColors:!0,roughness:.25,side:2}),p=G.model(e=>{for(let t=0;t<46;t++)e.add(X(),t%4?`#ffffff`:`#dff3fa`,V(-.45+Y(t,1)*.2,.004+Y(t,2)*.035,-.03+Y(t,3)*.17,.014+Y(t,4)*.016));for(let t=0;t<30;t++)e.add(X(),`#ffffff`,V(-.3+t*.013,.006,.1+Y(t,5)*.03,.007+Y(t,6)*.008))}),m=G.model(e=>{e.add(X(),`#ffd23f`,V(0,.003,0,[.036,.003,.009])),e.group(V(0,.004,0,1.25,[0,0,-.25]),()=>jl(e,{jacket:`#c98f66`,legs:`#e2345f`,hat:`#e8c26a`}));for(let t of[-1,1])e.add(F(1,1,4),`#c98f66`,V(t*.012+.006,.034,0,[.002,.02,.002],[0,0,t*1.3]))});e.part(()=>{let e=new Kt,t=new v(d.clone(),f),n=p.clone(),r=m.clone();return e.add(t,n,r),{object:e,update:e=>{let i=.93+Math.sin(e*.9)*.07;t.scale.set(1,i,1),n.scale.set(1,.9+Math.sin(e*2.3)*.12,1),n.position.x=Math.sin(e*.9)*.012,r.position.set(.17+Math.sin(e*.55)*.05,.045+Math.sin(e*1.7)*.006,.105),r.rotation.x=-.18+Math.sin(e*1.3)*.08}}},V(t,0,n,.95,[0,-.62,0]))}function mp(e){let t=.14,n=.38;vs(e,{radius:.97,top:`#f4dca2`,side:`#e0b868`,sideDark:K.sandDark,topY:t});let r=_s(Pt(e.rand,.82,.07,56,[1.08,.78]),1,0,-.27);e.textured(W.rock,()=>e.add(j(_s(r,1.015,0,0),.12000000000000001,.33,.02,-.05),`#d9a868`)),ys(e,r,t,n,`#8fca52`,`#d9a868`);for(let t=0;t<34;t++){let n=Ls(r,Math.PI*(.02+t/33*.96)),i=.03+Y(t,1)*.028;e.textured(W.rock,()=>e.add(rt(),[`#dfae6e`,`#cf9c5c`,`#e8bc80`][t%3],V(n.x*1.03,.17+Y(t,2)*.08,n.y+.02,[i,i*(1.5+Y(t,3)),i*.7],[0,t,0]))),t%3==0&&e.add(X(),t%2?`#e0559a`:`#6fae45`,V(n.x,.368,n.y+.005,[.036,.02,.022]))}let i=[`#d2633a`,`#c65630`,`#dc7446`],a=[`#fbf3e2`,`#f6e2bd`,`#ffffff`,`#f3d3b0`,`#eef1ea`],o=[[-.62,-.62,.17,2,.2,`hip`],[-.36,-.72,.17,2,.1,`gable`],[-.1,-.76,.18,1,0,`hip`],[.18,-.75,.17,2,-.05,`gable`],[.45,-.68,.17,2,-.15,`hip`],[.68,-.52,.15,1,-.3,`gable`],[-.72,-.36,.15,1,.15,`gable`],[-.46,-.41,.17,2,.08,`hip`],[.42,-.4,.17,1,-.08,`hip`],[.68,-.29,.15,2,-.12,`gable`]];o.forEach(([t,r,o,s,c,l],u)=>{kl(e,t,n,r,{w:o,d:.12,floors:s,ry:c,bays:3,h:s*.062,kind:l,pitch:.36,wall:a[u%5],roof:i[u%3],shutters:u%2?`#4f8fb0`:void 0,boxes:u%3==0,door:[`#2f86b8`,`#c4532c`,`#3f8f6a`][u%3]}),e.group(V(t,n,r,1,[0,c,0]),()=>{e.add(Z(.07,.05,.08,.003),a[(u+1)%5],V(o/2+.034,.025,.022)),e.add(I(),i[u%3],V(o/2+.034,.053,.022,[.082,.007,.092])),e.add(I(),`#e9e2d2`,V(o/2+.034,.02,.0625,[.052,.036,.003]));for(let t=0;t<3;t++)e.add(I(),`#cfc6b2`,V(o/2+.034,.011+t*.01,.0645,[.052,.0014,.002]));if(e.add(I(),`#dcd4c2`,V(o/2+.034,.002,.09,[.05,.003,.052])),u%2)e.add(Z(.082,.008,.048,.003),`#f7f3ea`,V(-o*.2,.002,.108)),e.add(I(),K.pool,V(-o*.2,.0075,.108,[.07,.001,.036]),`water`);else for(let t=0;t<5;t++)e.add(X(),[`#4f9a3a`,`#e0559a`,`#5cab42`][t%3],V(-o*.45+t*.022,.009,.09,.0125))})}),e.footprint(`structure`,()=>e.group(V(-.03,n,-.45),()=>{e.add(Z(.2,.1,.13,.003),`#fbf6ea`,V(.02,.05,-.03)),e.group(V(.02,.1,-.03),()=>{for(let t of[-1,1])e.add(Z(.21,.007,.082,.002),`#cf5f36`,V(0,.017,t*.036,1,[t*.45,0,0]));e.add(I(),`#a8492a`,V(0,.036,0,[.212,.006,.008]))}),e.add(Z(.075,.2,.05,.003),`#fffaf0`,V(-.09,.1,.02)),e.add(Z(.05,.035,.05,.003),`#fffaf0`,V(-.09,.215,.02)),e.add(R(4),`#cf5f36`,V(-.09,.232,.02,[.045,.035,.045],[0,Math.PI/4,0])),e.add(I(),`#5a4a3c`,V(-.09,.283,.02,[.003,.034,.003])),e.add(I(),`#5a4a3c`,V(-.09,.288,.02,[.017,.003,.003]));for(let t of[.13,.17])e.add(I(),`#3a2c28`,V(-.09,t,.046,[.02,.024,.002])),e.add(X(),`#c98a2e`,V(-.09,t,.048,[.007,.008,.004]));for(let t=0;t<5;t++){let n=-.034+t*.033;e.add(I(),`#6b5a4c`,V(n,.024,.0355,[.021,.048,.003])),e.add(F(1,1,12),`#6b5a4c`,V(n,.048,.0355,[.0105,.003,.0105],[Math.PI/2,0,0]))}}));let s=[H(-.9,.388,-.09),H(-.6,.388,.02),H(-.25,.388,.13),H(.2,.388,.15),H(.58,.388,.06),H(.92,.388,-.08)],c=e.shore;e.shore=r,Kl(e,s,.1,{dash:null});for(let t=0;t<17;t++){let n=-.74+t*.092,r=hp(s,n),i=(hp(s,n+.02)-hp(s,n-.02))/.04;e.add(I(),`#ffe07a`,V(n,.3905,r,[.04,.001,.004],[0,-Math.atan(i),0]))}J(e,[H(-.27,.3875,.09),H(-.25,.3875,-.3),H(-.26,.3875,-.58)],.045,`#d8cfba`,{fit:!1}),J(e,[H(.27,.3875,.11),H(.22,.3875,-.3),H(.31,.3875,-.55)],.045,`#d8cfba`,{fit:!1}),e.shore=c;let l=(e,t,n)=>G.model(r=>{r.add(Z(.092,.024,.04,.006),e,V(0,.022,0)),r.add(Z(.086,.022,.037,.007),t,V(-.002,.043,0)),r.add(I(),`#cfe8f4`,V(-.002,.043,0,[.07,.011,.038]),`glass`),r.add(I(),`#cfe8f4`,V(.0415,.043,0,[.002,.012,.028]),`glass`);for(let e of[-.028,.028])r.add(F(1,1,10),`#26262b`,V(e,.0095,0,[.0095,.041,.0095],[Math.PI/2,0,0]));for(let e of[-1,1])r.add(X(),`#fff6d2`,V(.046,.024,e*.013,[.002,.004,.004]),`glass`);n.forEach((e,t)=>r.add(X(),e,V(0,.0575+t*.004,(t-.5)*.01,[.045,.002,.007])))}),u=e=>s.map(t=>t.clone().add(new P(0,.002,e)));Jl(e,l(`#3cc0c9`,`#fffaf0`,[`#ffd23f`,`#f05a3c`]),u(.024),{speed:.075}),Jl(e,l(`#f0803c`,`#fffaf0`,[`#ffffff`]),u(-.022).reverse(),{speed:.06});for(let t=0;t<13;t++){let r=-.78+t*.13;for(let i of[-1,1]){let a=hp(s,r)+i*.073;i<0&&(Math.abs(r+.26)<.05||Math.abs(r-.26)<.05)||(i>0||t%2)&&zl(e,r+i*.03,n,a,.27+Y(t,i+3)*.1,t+i)}}for(let t of[-.5,-.05,.4])Ml(e,t,n,hp(s,t)+.068,.1);for(let[t,n]of[[-.42,.2],[.02,0],[.46,-.2]])e.group(V(t,.384,hp(s,t)+.105,1,[0,n,0]),()=>{e.add(I(),`#b98a5a`,V(0,.014,0,[.05,.004,.015])),e.add(I(),`#b98a5a`,V(0,.023,-.008,[.05,.012,.003]));for(let t of[-1,1])e.add(I(),`#4a4a50`,V(t*.02,.006,0,[.003,.014,.012]))});e.footprint(`structure`,()=>e.group(V(.2,.384,.265,1.1,[0,.05,0]),()=>{e.add(Z(.1,.05,.045,.005),`#3cc0c9`,V(0,.034,0)),e.add(Z(.026,.034,.043,.005),`#fffaf0`,V(.062,.027,0)),e.add(I(),`#cfe8f4`,V(.075,.034,0,[.002,.014,.034]),`glass`),e.add(I(),`#fff1c0`,V(-.01,.042,.0225,[.058,.019,.002]),`glass`);for(let t=0;t<6;t++)e.add(I(),t%2?`#fffaf0`:`#e2542c`,V(-.035+t*.01,.059,.034,[.01,.003,.025],[.35,0,0]));for(let t of[-.028,.052])e.add(F(1,1,10),`#26262b`,V(t,.0095,0,[.0095,.047,.0095],[Math.PI/2,0,0]))})),Q(e,.384,[[.17,.33,-1.57,`#e2345f`],[.2,.335,-1.3,`#ffd23f`],[.235,.34,-1.8,`#2b78c4`],[-.36,.2,1.57,`#ffffff`],[-.1,.27,1.4,`#3cc9b7`],[-.075,.275,1.7,`#f05a3c`]],1.2);for(let t=0;t<11;t++)e.add(Z(.06,.012,.024,.002),`#c98f55`,V(-.4-t*0,.374-t*.0225,.235+t*.0215));e.add(j(_s(e.shore,.985),.12000000000000001,.14100000000000001,.002),`#e9cc8c`),e.add(j(_s(e.shore,.9),.12000000000000001,.14250000000000002,.002),`#f6e0ab`),e.footprint(`structure`,()=>{let t=.3,n=.18,r=.3;for(let i=0;i<40;i++)e.add(I(),[`#b98a5a`,`#a87a4c`,`#c49767`][i%3],V(t,r,n+(i+.5)*.9200000000000002/40,[.085,.011,.9200000000000002/40-.002]));e.add(Z(.18,.012,.17,.002),`#b98a5a`,V(t,r,1.1400000000000001));for(let r of[-1,1]){e.add(I(),`#f4efe2`,V(t+r*.041,.32999999999999996,1.28/2-.03,[.003,.003,.8600000000000001]));for(let i=0;i<20;i++)e.add(I(),`#f4efe2`,V(t+r*.041,.318,n+i*.9200000000000002/20,[.003,.025,.003]));for(let n=0;n<9;n++)e.add(F(1,1,6),`#7a5638`,V(t+r*.033,.1,.42+n*.085,[.0065,.4,.0065]))}for(let[n,r]of[[-.08,-.03],[.08,-.03],[-.08,.11],[.08,.11]])e.add(F(1,1,6),`#7a5638`,V(t+n,.1,1.1+r,[.0075,.4,.0075]));e.add(F(1,1,8),`#fffaf0`,V(t,.33499999999999996,1.1500000000000001,[.055,.06,.055]));for(let n=0;n<8;n++){let r=n/8*Math.PI*2+Math.PI/16;e.add(I(),K.windowBlue,V(t+Math.cos(r)*.0525,.33799999999999997,1.1500000000000001+Math.sin(r)*.0525,[.004,.026,.024],[0,-r,0]),`glass`)}e.add(R(8),`#d8432c`,V(t,.364,1.1500000000000001,[.074,.048,.074])),e.add(F(1,1,6),`#fffaf0`,V(t,.42,1.1500000000000001,[.0025,.03,.0025]));for(let n of[.45,.64,.83,1])for(let i of[-1,1])Ml(e,t+i*.038,r,n,.075,`#f4efe2`)}),Q(e,.306,[[.29,.6,1.5,`#e2345f`],[.315,.63,1.5,`#2b78c4`],[.285,.92,-1.5,`#ffd23f`],[.33,1.02,.2,`#3cc9b7`]],1.2),e.footprint(`structure`,()=>e.group(V(-.08,t,.56,1.15,[0,.1,0]),()=>{for(let t of[-.032,.032])for(let n of[-.026,.03])e.add(F(1,1,5),`#f4efe2`,V(t,.028,n,[.0035,.056,.0035]));e.add(I(),`#f4efe2`,V(0,.057,.004,[.092,.006,.086])),e.add(Z(.066,.046,.05,.003),`#5fb8dc`,V(0,.083,-.01)),e.add(I(),`#1f3f5c`,V(0,.087,.0155,[.05,.02,.002]),`glass`),e.add(Z(.09,.006,.08,.002),`#fffaf0`,V(0,.11,0,1,[.08,0,0])),e.add(I(),`#5fb8dc`,V(0,.078,.045,[.092,.003,.003])),e.add(I(),`#d8432c`,V(.038,.075,.043,[.008,.02,.006]));for(let t=0;t<8;t++)e.add(I(),`#e4dac4`,V(-.055-t*.0095,.052-t*.0068,.01,[.01,.004,.028]));e.add(F(1,1,5),`#f4efe2`,V(.03,.14,-.02,[.0018,.06,.0018])),e.add(I(),`#ffd23f`,V(.046,.16,-.02,[.03,.018,.002]))})),e.group(V(-.46,.14300000000000002,.6,1,[0,.28,0]),()=>{for(let t of[-1,1])e.add(I(),`#2b78c4`,V(0,0,t*.062,[.21,.002,.003])),e.add(I(),`#2b78c4`,V(t*.105,0,0,[.003,.002,.127])),e.add(F(1,1,5),`#b98a5a`,V(0,.034,t*.074,[.003,.07,.003]));for(let t=0;t<5;t++)e.add(I(),`#ffffff`,V(0,.042+t*.006,0,[.0012,.0012,.148]));for(let t=0;t<13;t++)e.add(I(),`#ffffff`,V(0,.054,-.074+t*.0123,[.0012,.026,.0012]));Q(e,0,[[-.06,.02,0,`#f05a3c`],[-.075,-.03,0,`#ffd23f`],[.055,.025,3.14,`#3cc9b7`],[.07,-.025,3.14,`#e2345f`]],1.3)}),e.part(()=>{let e=G.model(e=>e.add(X(),`#fff3c0`,V(0,0,0,.0085)));return{object:e,update:t=>{let n=t*.55%2,r=n<1?n:2-n,i=n%1;e.position.set(-.46+(r-.5)*.13,.19+Math.sin(i*Math.PI)*.075,.6-(r-.5)*.04)}}});for(let[n,r]of[[.55,.44],[.7,.33]]){e.group(V(n,t,r,.62),()=>{for(let t=0;t<10;t++)e.add(rt(),`#b9b2a6`,V(Math.cos(t*.628)*.05,.01,Math.sin(t*.628)*.05,.016));ls(e,0,.004,0)});for(let i=0;i<4;i++)Q(e,t,[[n+Math.cos(i*1.4+.4)*.062,r+Math.sin(i*1.4+.4)*.055,-(i*1.4+.4)+Math.PI,[`#2b78c4`,`#e2345f`,`#ffffff`,`#4fa83a`][i]]],1.15)}is(e,H(.55,.19,.44),{height:.2,size:.01,count:5});for(let[n,r,i]of[[-.24,.72,`#e2542c`],[-.09,.79,`#2f86b8`],[.06,.66,`#f0b02c`],[.09,.82,`#e2345f`],[.47,.66,`#3cc9b7`],[-.3,.48,`#f0b02c`],[.56,.6,`#e2542c`]])Nl(e,n,t,r,i,1.25),e.add(I(),[`#ff9ab8`,`#8fd8ee`,`#fff1c0`][Math.round(Math.abs(n)*100)%3],V(n+.055,.14500000000000002,r+.02,[.026,.003,.058],[0,n*3,0]));[`#f05a3c`,`#fffaf0`,`#3cc0c9`,`#ffd23f`].forEach((t,n)=>{e.add(X(),t,V(-.62+n*.03,.185,.42+n*.012,[.0125,.056,.004],[-.12,.2,0])),e.add(I(),n%2?`#d8432c`:`#ffffff`,V(-.62+n*.03,.185,.4225+n*.012,[.0022,.1,.005],[-.12,.2,0]))});let d=(e,t)=>G.model(n=>{n.add(X(),e,V(0,.004,0,[.05,.004,.0125])),n.add(X(),t,V(-.004,.032,0,[.0095,.018,.0085],[0,0,-.25]));for(let e of[-1,1])n.add(F(1,1,5),t,V(e*.011,.013,0,[.0042,.022,.0042],[0,0,e*.35])),n.add(F(1,1,5),`#d9a27a`,V(.004,.04,e*.015,[.003,.024,.003],[e*1.25,0,0]));n.add(X(),`#d9a27a`,V(.004,.056,0,.0085)),n.add(X(),`#e8c26a`,V(.002,.0605,0,[.009,.006,.009]))});[[-.36,1.06,.3,`#ffd23f`,`#24313f`],[-.02,1.12,.1,`#f05a3c`,`#24313f`],[-.68,.94,.6,`#fffaf0`,`#7a2440`]].forEach(([t,n,r,i,a])=>{let o=d(i,a);o.scale.setScalar(1.35),e.part(()=>{let e=o.clone(),i=t*9;return{object:e,update:a=>{let o=Math.sin(a*.35+i)*.09;e.position.set(t+o,.05+Math.sin(a*1.4+i)*.012,n),e.rotation.set(Math.sin(a*.9+i)*.12,r+(Math.cos(a*.35+i)<0?Math.PI:0),0)}}})}),ps(e,G.model(e=>Xl(e)),.98,0,.62,{ry:.5,amp:.004,roll:.03,s:1.25,sea:!0});for(let t=0;t<60;t++){let r=-.85+Y(t,11)*1.7,i=-.88+Y(t,12)*.74;o.some(([e,t,n])=>Math.abs(e-r)<n*.95&&i-t>-.09&&i-t<.15)||Math.abs(r)<.16&&i>-.57&&i<-.35||Math.abs(r+.25)<.05||Math.abs(r-.25)<.06||Math.hypot(r/1.08,(i+.27)/.78)>.72||i>hp(s,r)-.1||(wl(t,3)>.45?Js(e,t%2?`nature/tree_default.glb`:`nature/tree_fat.glb`,r,n,i,.1+Y(t,5)*.05,t,{footprint:!1}):e.add(X(),t%3?`#5cab42`:`#e0559a`,V(r,.392,i,.018)))}}function hp(e,t){for(let n=0;n<e.length-1;n++)if(t<=e[n+1].x){let r=Math.max(0,(t-e[n].x)/(e[n+1].x-e[n].x)),i=r*r*(3-2*r);return e[n].z+(e[n+1].z-e[n].z)*(.5*r+.5*i)}return e[e.length-1].z}function gp(e){vs(e,{radius:.97,top:`#b9b25a`,side:`#b98a52`,sideDark:`#8a6238`});let t=(e,t,n=0)=>H(e,q+n,t),n=Dl(e,{ridges:[[[-.84,-.2,.08],[-.7,-.4,.3],[-.52,-.54,.42],[-.3,-.62,.46],[-.08,-.62,.5],[.14,-.62,.44],[.36,-.66,.36],[.56,-.56,.44],[.74,-.38,.28],[.86,-.18,.07]],[[-.52,-.54,.4],[-.44,-.34,.2]],[[.56,-.56,.42],[.66,-.3,.2]]],ice:[[.24,-.7,.34,.1],[.2,-.54,.25,.14],[.14,-.36,.14,.19],[.1,-.2,.1,.27]],bounds:[-.97,.97,-.95,.06],slope:1.75,foot:.08,rim:3,snow:.24,grass:.17,rock:[`#8c8078`,`#9c8f86`,`#7c716b`],grassPaint:[`#7f9a48`,`#93a850`,`#6f8f44`],drifts:[`#c9793a`,`#d8a04a`,`#b85a34`]}),r=(e,t)=>Math.max(0,n(e,t));for(let[t,n,i,a,o]of[[-.2,-.6,.15,.76,.03],[-.35,-.58,.095,.48,.04],[-.46,-.55,.07,.34,.02],[-.06,-.6,.095,.54,-.04],[.03,-.62,.05,.36,-.03],[.6,-.55,.075,.38,.02],[.7,-.46,.05,.24,-.02]]){let s=q+r(t,n)-.14;e.textured(W.rock,()=>{e.add(ft(e.rand,9,8,.4),`#b89a88`,V(t,s,n,[i,a,i*.78],[0,e.rand()*6,o]));for(let r=0;r<5;r++){let c=.2+r*.7,l=.35+Y(r,a)*.4;e.add(ft(e.rand,6,5,.35),r%2?`#a98a7a`:`#c4a694`,V(t+Math.cos(c)*i*.55,s,n+Math.sin(c)*i*.42,[i*.42,a*l,i*.34],[0,r,o]))}})}let i=Tl(e,.12,.16,.43,.2,5,52);Mu(e,i,`#3fb4cc`,`#c9b98c`,1.07);for(let t=0;t<3;t++)for(let n=0;n<40;n++){let r=n/39-.5,i=(.115-r*r*.2)*(1-t*.02)+Y(n,t)*.034,a=.1+r*.56,o=.062-t*.03-r*r*.34+Y(t,n)*.012;e.add(F(.55+Y(n,9)*.35,1,5),[`#8fd0ec`,`#d3eefa`,`#b2e0f3`,`#eef9fd`,`#6fbfe4`][Math.floor(Y(n,t+4)*5)],V(a,q+i/2,o,[.0115,i,.013],[.04,n,(Y(n,3)-.5)*.14]))}let a=e=>G.model(t=>{t.add(We(0),`#e9f7fc`,V(0,e*.3,0,[e,e*.75,e*.8],[.2,.4,.1])),t.add(We(0),`#8fd0ec`,V(e*.6,e*.16,e*.3,[e*.6,e*.42,e*.5],[.3,1,0]))});for(let[t,n,r]of[[-.14,.12,.028],[-.02,.13,.02],[.3,.12,.03],[.4,.18,.02],[.18,.11,.017],[-.22,.2,.018],[.34,.24,.015]])ps(e,a(r),t,q+.009,n,{amp:.003,roll:.03,spin:.05,ry:t*9});e.part(()=>{let e=G.model(e=>{e.add(F(.7,1,5),`#8fd0ec`,V(0,.05,0,[.016,.1,.014])),e.add(F(.7,1,5),`#e9f7fc`,V(.016,.04,.003,[.013,.08,.012]))});return{object:e,update:t=>{let n=t%14/14,r=Math.max(0,Math.min(1,(n-.45)*9)),i=Math.max(0,Math.min(1,(n-.6)*4));e.position.set(.08,q+.004-i*.12,.075+r*.03),e.rotation.x=r*r*1.3}}}),us(e,G.model(e=>e.group(V(0,0,0,.95),()=>{e.add(Z(.1,.018,.036,.004),`#f8f6f0`,V(0,.009,0)),e.add(R(4),`#f8f6f0`,V(.05,.009,0,[.013,.026,.018],[0,0,-Math.PI/2])),e.add(I(),`#d8432c`,V(0,.012,0,[.102,.004,.037])),e.add(Z(.06,.018,.03,.003),`#f8f6f0`,V(-.008,.026,0)),e.add(I(),`#2f5f8a`,V(-.008,.028,0,[.061,.009,.031]),`glass`);for(let t=0;t<5;t++)e.group(V(-.03+t*.011,.035,t%2*.012-.006,.8),()=>jl(e,{jacket:[`#e2345f`,`#ffd23f`,`#f05a3c`][t%3]}))})),[t(-.18,.26,.01),t(.02,.215,.01),t(.2,.2,.01),t(.38,.27,.01)],{speed:.04,pingPong:!0,dwell:3});let o=[t(-.18,.325,.0085),t(-.26,.46,.0085),t(-.16,.62,.0085),t(-.22,.95,.0085)];As(e,o,.08,`#4fbdd2`,1.2,`#b7a67c`,`tail`);let s=[t(-.96,.3,.006),t(-.7,.4,.006),t(-.5,.54,.006),t(-.33,.62,.006)],c=[t(-.05,.63,.006),t(.18,.56,.006),t(.45,.56,.006),t(.95,.38,.006)];for(let t of[s,c])Kl(e,t,.07,{paint:`#c9b48a`,dash:null,reach:.12});e.footprint(`structure`,()=>e.group(V(-.19,q,.63,1,[0,-.03,0]),()=>{e.add(Z(.25,.013,.076,.002),`#9a7048`,V(0,.0185,0));for(let t=0;t<15;t++)e.add(I(),t%2?`#b98a5a`:`#a87848`,V(-.117+t*.0167,.0256,0,[.015,.002,.076]));for(let t of[-1,1]){e.add(I(),`#8a5c36`,V(0,.048,t*.037,[.25,.004,.004]));for(let n=0;n<6;n++)e.add(I(),`#8a5c36`,V(-.12+n*.048,.036,t*.037,[.005,.026,.005]))}})),us(e,G.model(e=>e.group(V(0,0,0,1.1),()=>{Wl(e,`#4f8f6a`,{kind:`pickup`}),e.add(Z(.026,.012,.026,.003),`#d8b25a`,V(-.026,.032,0))})),[t(-.82,.355,.009),t(-.7,.4,.009),t(-.5,.54,.009),t(-.34,.615,.011),t(-.3,.627,.026),t(-.08,.633,.026),t(-.04,.63,.011),t(.18,.56,.009),t(.45,.56,.009),t(.78,.45,.009)],{speed:.07});let l=[t(.02,.45),t(.14,.425),t(.28,.43),t(.42,.4),t(.54,.33)];for(let t=0;t<l.length-1;t++){let n=l[t],r=l[t+1],i=n.distanceTo(r),a=-Math.atan2(r.z-n.z,r.x-n.x),o=Math.round(i/.014);for(let t=0;t<o;t++){let s=n.clone().lerp(r,(t+.5)/o);if(e.add(I(),[`#b98f62`,`#a87f54`,`#c49c6e`][t%3],V(s.x,s.y+.03,s.z,[i/o-.001,.005,.045],[0,a,0])),t%4==0)for(let t of[-1,1])e.add(I(),`#7a5638`,V(s.x+Math.sin(a)*t*.02,s.y+.028,s.z+Math.cos(a)*t*.02,[.004,.056,.004]))}let s=n.clone().lerp(r,.5);for(let t of[-1,1])e.add(I(),`#8a6240`,V(s.x+Math.sin(a)*t*.021,s.y+.055,s.z+Math.cos(a)*t*.021,[i,.003,.003],[0,a,0]));Q(e,q+.032,[.25,.6,.85].map((e,i)=>{let a=n.clone().lerp(r,e);return[a.x,a.z,1.6+i*.3,[`#e2345f`,`#ffd23f`,`#2b78c4`,`#f05a3c`,`#3cc9b7`][(t*3+i)%5]]}),1.15)}kl(e,-.66,q,.13,{w:.18,d:.1,h:.066,floors:1,bays:4,ry:.2,wall:`#fbf6ea`,roof:`#c8402e`,kind:`hip`,pitch:.62,shutters:`#3f7f6a`,chimney:!0,door:`#3f7f6a`}),e.footprint(`structure`,()=>e.group(V(-.47,q,.16,1,[0,-.15,0]),()=>{e.add(Z(.08,.055,.1,.002),`#a8442e`,V(0,.0275,0)),e.add(qe(),`#a8442e`,V(0,.055,0,[.08,.042,.1]));for(let t of[-1,1])e.add(Z(.062,.005,.114,.001),`#8f979d`,V(t*.024,.077,0,1,[0,0,-t*.81]));e.add(I(),`#fbf6ea`,V(0,.021,.051,[.038,.042,.002])),e.add(I(),`#6b3a2a`,V(0,.02,.052,[.032,.038,.002])),e.add(I(),K.windowBlue,V(0,.066,.051,[.014,.012,.003]),`glass`)}));for(let t=0;t<8;t++)_p(e,-.84+t*.062,q+r(-.84+t*.062,.02-t*.004),.02-t*.004,.17+Y(t,2)*.04,t%3?`#e0b83c`:`#c9a030`);Iu(e,[t(-.78,.25),t(-.6,.28),t(-.42,.28),t(-.36,.36),t(-.42,.45)]);for(let[t,n,r,i,a]of[[-.52,.34,.4,`#8a5232`,`#3a2a22`],[-.44,.38,2.5,`#d8c4a0`,`#f4ead6`]])e.group(V(t,q,n,1.25,[0,r,0]),()=>Pd(e,i,a));us(e,G.model(e=>e.group(V(0,0,0,1.3),()=>{Pd(e,`#5a3826`,`#2a1c16`),e.add(R(8),`#b8342c`,V(-.002,.036,0,[.013,.026,.013])),e.add(X(),`#c98f66`,V(-.002,.066,0,.0062)),e.add(F(1,1,10),`#2a2420`,V(-.002,.0705,0,[.0115,.0018,.0115])),e.add(F(1,1,8),`#2a2420`,V(-.002,.0735,0,[.0055,.005,.0055]))})),[t(-.82,.47),t(-.68,.56),t(-.54,.68),t(-.42,.73)],{speed:.04,pingPong:!0,dwell:2}),e.group(V(-.57,q,.245,1),()=>{e.add(Z(.04,.016,.022,.002),`#9a8f86`,V(0,.008,0)),e.add(I(),`#ff7a2c`,V(0,.0165,0,[.032,.002,.015]),`glass`)}),is(e,t(-.57,.245,.02),{count:5,height:.14,size:.009}),Q(e,q,[[-.6,.26,.1,`#ffffff`],[-.53,.255,3,`#3f7f9a`]],1.2);for(let[t,n,r,i]of[[.66,.16,.4,`#f08a3c`],[.76,.22,-.3,`#ffd23f`],[.72,.06,.8,`#3cc9b7`]])e.footprint(`structure`,()=>e.group(V(0,0,0),()=>Lu(e,t,n,r,i)));[[.64,.27],[.68,.285],[.72,.295]].forEach(([t,n],r)=>e.group(V(t,q,n,1.2,[0,.2,0]),()=>jl(e,{jacket:[`#e2345f`,`#2b78c4`,`#f05a3c`][r],pack:`big`,pole:!0,hat:`#26324a`})));for(let[t,n,r]of[[.2,.7,.4],[.29,.74,2.8],[.36,.68,.1],[.12,.76,1.2],[.5,.68,-.4],[.44,.75,3]])e.group(V(t,q,n,1.35,[0,r,0]),()=>vp(e));let u=[$(o,.085),$(s,.06),$(c,.06),$(l,.07)],d=ju(i,1.1),f=(e,t)=>d.some(n=>Math.hypot(n.x-e,n.y-t)<.05)||Math.hypot((e-.12)/.47,(t-.16)/.23)<1;iu(e,520,[-.92,.92,-.35,.88],(t,n,i)=>{let a=r(t,n);if(a>.2||n<.06&&Math.abs(t-.1)<.36)return;let o=n<.12||t>.55;if(o&&i%4)eu(e,t,q+a-.004,n,.1+Y(i,4)*.04,i,[`#c9562c`,`#d8842c`,`#a8402a`,`#8f9a3c`]);else if(o)tu(e,t,q+a-.004,n,.13,i,!1,`#4d7f3c`);else if(i%5==0)for(let r=0;r<4;r++)e.add(X(),[`#5f8f3c`,`#7aa045`,`#4d7f38`,`#e8c23c`][r],V(t+(Y(r,i)-.5)*.03,q+.007,n+(Y(i,r)-.5)*.024,r===3?.006:.013));else for(let r=0;r<5;r++)e.add(R(3),r%2?`#e0c868`:`#cdb04e`,V(t+(r-2)*.0045,q,n+r%2*.006,[.004,.024,.004],[r%2*.25,0,(2-r)*.2]))},{seed:5,gap:.05,clear:.02,coast:.055,clump:.34,keep:(e,t)=>u.every(n=>n(e,t))&&!f(e,t)&&!(e>.6&&e<.8&&t>.02&&t<.32)&&!(e>-.6&&e<-.38&&t>.2&&t<.44)});for(let[t,n,r]of[[.6,.62,.026],[.65,.6,.018],[-.36,.78,.024],[-.05,.5,.02],[-.4,.03,.028],[.05,.8,.02]])e.textured(W.rock,()=>e.add(rt(),`#a59a8c`,V(t,q+r*.3,n,r,[0,t*30,0])))}function _p(e,t,n,r,i,a){e.add(F(1,1,5),`#7a5a40`,V(t,n+i*.08,r,[i*.03,i*.18,i*.03])),e.add(X(),a,V(t,n+i*.55,r,[i*.13,i*.45,i*.13])),e.add(R(7),a,V(t,n+i*.62,r,[i*.105,i*.42,i*.105]))}function vp(e){for(let t of[-.011,.011])for(let n of[-.004,.004])e.add(F(1,1,4),`#f0e2c8`,V(t,.013,n,[.0019,.026,.0019]));e.add(X(),`#c98a50`,V(0,.032,0,[.0185,.0105,.009])),e.add(X(),`#f7ecd8`,V(0,.0275,0,[.0165,.0085,.0082])),e.add(F(.7,1,5),`#c98a50`,V(.0185,.048,0,[.0036,.032,.0036],[0,0,-.22])),e.add(X(),`#8a6a54`,V(.0245,.0655,0,[.0072,.0044,.004]));for(let t of[-1,1])e.add(R(3),`#8a6a54`,V(.0205,.068,t*.0022,[.0013,.008,.0013]))}function yp(e){vs(e,{radius:.98,top:`#9cc460`});let t=Dl(e,{ridges:[[[-.84,-.36,.24],[-.62,-.58,.56],[-.42,-.66,.74],[-.2,-.66,.6],[.04,-.7,.86],[.26,-.66,.62],[.5,-.6,.72],[.7,-.46,.44],[.86,-.26,.2]],[[.04,-.7,.86],[.02,-.46,.4]],[[-.42,-.66,.74],[-.46,-.48,.42]],[[.5,-.6,.72],[.46,-.44,.4]]],bounds:[-.98,.98,-.97,-.08],slope:2.1,foot:.06,snow:.4,grass:.1,rough:[.13,.06],rock:[`#a8765a`,`#96654c`,`#b98a6c`],grassPaint:[`#a9b05a`,`#b8b864`,`#94ab50`]}),[n,r]=[.52,-.16],i=Dl(e,{ridges:[[[n-.16,r-.03,.18],[n,r,.29],[n+.14,r+.03,.16]]],bounds:[.1,.94,-.52,.2],slope:1.15,foot:.12,grass:2,rough:[.05,.03],grassPaint:[`#6aa142`,`#7bb04a`,`#8bb850`]}),a=q+i(n,r);e.footprint(`structure`,()=>{e.add(F(.9,1,14),`#d9cdb4`,V(n,a+.005,r,[.055,.03,.055])),e.add(F(.7,1,10),`#efe9dc`,V(n,a+.045,r,[.022,.06,.022])),e.add(R(12),`#ffffff`,V(n,a+.07,r,[.021,.12,.021])),e.add(X(),`#ffffff`,V(n,a+.152,r,[.013,.021,.011])),e.add(X(),`#ffffff`,V(n,a+.179,r,.0085));for(let t of[-1,1])e.add(F(1,1,5),`#ffffff`,U(H(n,a+.163,r),H(n+t*.034,a+.146,r+.014),.0042))});let o=H(.79,q+.09,.1),s=H(n+.06,a+.08,r+.045);e.footprint(`structure`,()=>{e.add(Z(.07,.07,.06,.004),`#f3ead8`,V(.79,q+.035,.1)),e.add(Z(.084,.01,.074,.002),`#c4532c`,V(.79,q+.074,.1))}),e.add(F(1,1,6),`#7a828a`,V(s.x,s.y-.04,s.z,[.004,.1,.004])),e.add(F(1,1,6),`#7a828a`,V(o.x,o.y-.02,o.z,[.004,.06,.004]));for(let t=0;t<8;t++){let n=e=>o.clone().lerp(s,e).add(H(0,-Math.sin(Math.PI*e)*.025,0));e.add(F(1,1,4),`#4a4f58`,U(n(t/8),n((t+1)/8),.002))}Pc(e,o,s,.025,`#ffb21f`,.05);let c=q+.012,l=[H(-.98,c,.17),H(-.5,c,.2),H(0,c,.24),H(.45,c,.23),H(.98,c,.3)];As(e,l,.11,`#8fae9c`,1,`#b8ae9c`),Sc(e,H(-.02,q+.012,.13),H(-.02,q+.012,.345),.075,.045,`#d9cdb4`),Sc(e,H(.5,q+.012,.13),H(.5,q+.012,.345),.06,.04,`#c4532c`),Hl(e,Vl(-.5,-.05,.62,.32,.06),q,`#c6c3bb`),xp(e,-.46,-.06);for(let[t,n,r,i,a,o,s,c]of[[-.68,-.12,.1,.42,`#dfe5ea`,`#5f9cc4`,`curtain`,`pad`],[-.58,-.17,.09,.32,`#e8dcc8`,`#4f8fb8`,`grid`,`plant`],[-.31,-.13,.1,.5,`#cfd8de`,`#7fb8d6`,`bands`,`plant`],[-.2,-.06,.09,.32,`#b7604a`,`#4a7fa4`,`grid`,`garden`],[-.74,.02,.09,.27,`#f1ece0`,`#5f9cc4`,`bands`,`garden`],[-.6,.05,.09,.2,`#8fa3b0`,`#a4d4ea`,`curtain`,`plant`],[-.32,.04,.09,.2,`#efe6d4`,`#4f8fb8`,`grid`,`plant`]])Ul(e,t,q,n,{w:r,d:r*.9,h:i,wall:a,glass:o,skin:s,top:c,ry:.06});let u=[H(-.98,q+.008,.095),H(-.5,q+.008,.115),H(-.02,q+.008,.11)];Hl(e,Vl(-.05,.6,.5,.36),q,`#e2d4b8`);for(let t=0;t<6;t++)e.add(I(),`#cdbb98`,V(-.05,q+.0068,.47+t*.052,[.48,.001,.003]));e.footprint(`structure`,()=>e.group(V(-.42,q,.57,1.1,[0,Math.PI/2-.15,0]),()=>{e.add(Z(.17,.1,.2,.003),`#e9dcc0`,V(0,.05,-.05));for(let t of[-1,1])e.add(Z(.1,.006,.2,.002),`#b5583a`,V(t*.043,.117,-.05,1,[0,0,-t*.38]));for(let t of[-1,1])e.add(Z(.046,.18,.046,.003),`#f3e8d0`,V(t*.07,.09,.052)),e.add(Z(.036,.04,.036,.002),`#f3e8d0`,V(t*.07,.2,.052)),e.add(I(),`#4a3a34`,V(t*.07,.2,.0705,[.012,.026,.002])),e.add(I(),K.windowBlue,V(t*.07,.12,.0755,[.014,.03,.002]),`glass`),e.add(X(),`#c9b890`,V(t*.07,.224,.052,[.019,.022,.019])),e.add(R(6),`#c9b890`,V(t*.07,.243,.052,[.006,.03,.006]));e.add(Z(.098,.115,.03,.002),`#efe2c6`,V(0,.0575,.058)),e.add(R(4),`#efe2c6`,V(0,.115,.058,[.066,.036,.02],[0,Math.PI/4,0]));for(let[t,n]of[[0,.056],[-.032,.042],[.032,.042]])e.add(I(),`#5a3a28`,V(t,n/2,.074,[.018,n,.002])),e.add(F(1,1,10),`#5a3a28`,V(t,n,.074,[.009,.002,.009],[Math.PI/2,0,0]));e.add(F(1,1,14),K.windowBlue,V(0,.09,.074,[.012,.003,.012],[Math.PI/2,0,0]),`glass`);for(let t=0;t<4;t++)e.add(F(1,1,6),`#fff8e8`,V(-.045+t*.03,.035,.077,[.004,.07,.004]))}));for(let[t,n,r]of[[-.17,.2,`#f2dcb8`],[.09,.24,`#e9a088`]])e.footprint(`structure`,()=>{ou(e,t,q,.44,{w:n,h:.05,d:.09,n:Math.round(n/.03),wall:`#fbf3e2`,lit:!0,dark:`#e8b878`})}),kl(e,t,q+.052,.435,{w:n-.004,d:.085,floors:2,h:.09,bays:Math.round(n/.034),kind:`hip`,wall:r,roof:`#8f4a3a`,door:K.woodDark}),n>.2&&e.footprint(`structure`,()=>{e.add(Z(.04,.09,.04,.002),`#fbf3e2`,V(t,q+.2,.44)),e.add(F(1,1,12),`#ffffff`,V(t,q+.215,.461,[.013,.002,.013],[Math.PI/2,0,0]),`glass`),e.add(I(),`#2a2420`,V(t,q+.219,.4625,[.0016,.01,.001])),e.add(R(4),`#5a7a72`,V(t,q+.245,.44,[.034,.045,.034],[0,Math.PI/4,0]))});ss(e,-.05,q+.006,.63,.05,`#efe4cc`),[[-.2,.56],[-.21,.7],[.1,.56],[.11,.7],[-.05,.75],[-.13,.63],[.03,.63]].forEach(([t,n],r)=>zl(e,t,q,n,.19+Y(r,1)*.05,r*3)),Ql(e,.14,q+.006,.63,`#c4322a`,{ry:-.4}),Ql(e,-.13,q+.006,.745,`#2f86b8`,{ry:.2}),$l(e,-.17,q+.006,.66,1.2),$l(e,.06,q+.006,.74,-.4),Q(e,q+.006,[[-.27,.6,3,`#e2345f`],[-.27,.54,2.6,`#2b78c4`],[-.11,.55,1,`#ffd23f`],[.02,.56,-1,`#ffffff`],[.05,.69,2,`#4fa83a`],[-.09,.71,.4,`#f47a2c`],[.16,.7,1.6,`#8a4fc0`],[-.02,.52,1.6,`#3cc9b7`]],1.25),e.part(()=>{let e=G.model(e=>{Q(e,0,[[-.017,0,0,`#c4322a`],[.017,0,3.14,`#26262b`]],1.4),e.add(R(9),`#c4322a`,V(-.017,0,0,[.017,.032,.017]));for(let t of[-1,1])e.add(I(),`#ffffff`,V(t*.017,.078,.008,[.009,.009,.002],[0,0,.5]))});return{object:e,update:t=>{e.rotation.y=t*1.1,e.position.y=Math.abs(Math.sin(t*5))*.005}}},V(.02,q+.006,.8)),Ll(e,.24,q,.52,[`#ffffff`,`#d52b1e`],.22,.085,!0),e.add(I(),`#1f4fa8`,V(.253,q+.207,.52,[.026,.0264,.0035]));let d=[H(-.98,q+.008,.36),H(-.5,q+.008,.365),H(.2,q+.008,.37),H(.4,q+.008,.42),H(.98,q+.008,.43)],f=[H(.31,q+.0075,.39),H(.3,q+.0075,.6),H(.25,q+.0075,.98)];Kl(e,f,.055),Kl(e,d,.065),Kl(e,u,.045,{fit:!0});let p=[`#f0803c`,`#3ca0b8`,`#f6cf4a`,`#d8486a`,`#7cb85a`,`#8a5fb0`,`#f3e3c0`];[[.4,.54,.1],[.51,.54,.02],[.62,.54,0],[.73,.53,-.05],[.4,.69,.1],[.51,.69,0],[.62,.67,-.1],[-.68,.47,.05],[-.8,.45,.08],[-.6,.63,.3]].forEach(([t,n,r],i)=>kl(e,t,q,n,{w:.1,d:.085,floors:1+(i%2?1:0)+ +(i%5==0),ry:r,kind:i%3==1?`flat`:`gable`,wall:p[i%7],roof:i%3==1?`#fff4dc`:`#b5583a`,pitch:.45,door:`#5a3a28`,awning:i%3==0?`#c4322a`:void 0,shop:i%3==0,boxes:i%2==0,bays:3})),Q(e,q,[[.42,.61,1,`#ffd23f`],[.56,.61,2,`#e2345f`],[.67,.6,.4,`#2b78c4`],[.45,.76,1.6,`#ffffff`],[-.66,.54,1.4,`#f47a2c`]],1.2);let m=(e,t)=>e.slice(0).map((e,n,r)=>(n===0||n===r.length-1?e.clone().setX(e.x*.92):e.clone()).add(H(0,.002,t)));Jl(e,G.model(e=>Gl(e,`#d8342c`)),m(d,.016),{speed:.09}),Jl(e,G.model(e=>Wl(e,`#ffd23f`,{kind:`taxi`})),m(d,-.016).reverse(),{speed:.12});for(let[t,n]of[[-.3,.315],[.12,.32],[.28,.33],[-.55,.31],[.35,.62],[.33,.78],[.68,.48]])Ml(e,t,q,n,.09);for(let t=0;t<5;t++)for(let n=0;n<9;n++){let r=-.66+n*.042+t*.02,i=.74+t*.034-n*.004;Math.hypot(r,i)>.88||r>-.24||(e.add(F(1,1,4),`#7a5638`,V(r,q+.01,i,[.0018,.02,.0018])),e.add(X(),(n+t)%2?`#5f9a3a`:`#74ad46`,V(r,q+.022,i,[.02,.011,.009])),(n+t)%3==0&&e.add(X(),`#6a3a7a`,V(r,q+.017,i+.008,.005)))}iu(e,330,[.12,.92,-.46,.18],(n,r,a)=>a%4?eu(e,n,q+Math.max(i(n,r),t(n,r),0)-.008,r,.07+Y(a,3)*.03,a,[`#5b9a3a`,`#6aa842`,`#4f8a38`]):nu(e,n,q+Math.max(i(n,r),0)-.005,r,.1),{gap:.05,clear:.01,keep:(e,n)=>i(e,n)>.015&&i(e,n)+.01>t(e,n)});let h=[$(l,.085),$(d,.05),$(f,.045),$(u,.04)];iu(e,420,[-.92,.92,-.25,.94],(t,n,r)=>eu(e,t,q,n,.08+Y(r,6)*.03,r),{seed:9,gap:.052,clear:.015,keep:(e,n)=>h.every(t=>t(e,n))&&t(e,n)<.01&&i(e,n)<.01&&!(e>-.31&&e<.21&&n>.4&&n<.86)&&!(e<-.2&&e>-.7&&n>.69&&n<.87)&&!(e<-.18&&n<.12)})}function bp(e,t,n=32){let r=new At(1,1,1,n,1,!1).translate(0,.5,0),i=r.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),a=i.getZ(n),o=Math.hypot(r,a);if(o<1e-6)continue;let s=Math.atan2(a,r),c=(Math.abs(Math.cos(s))**5+Math.abs(Math.sin(s))**5)**(-1/5),l=e+(t-e)*i.getY(n);i.setX(n,Math.cos(s)*c*l*o),i.setZ(n,Math.sin(s)*c*l*o)}return r.computeVertexNormals(),r}function xp(e,t,n){let r=.082,i=.058,a=e=>r+-.024*e;e.footprint(`structure`,()=>{e.group(V(t,q,n,1,[0,.4,0]),()=>{e.add(bp(r,i),`#6f8fac`,V(0,0,0,[1,1,1]));for(let t=1;t<16;t++){let n=t/16,r=a(n)+.003;e.add(bp(r,r,24),`#a9c3d8`,V(0,n*1-.006,0,[1,.012,1]),`glass`)}let t=i*2;e.add(L(t*.6,.06,t*.6,.01),`#4a5058`,V(0,1.03,0));for(let n=0;n<4;n++)e.group(V(0,1,0,1,[0,n*Math.PI/2,0]),()=>{for(let[n,r]of[[-.32,.08],[0,.11],[.32,.07]])e.add(L(t*.28,r,.007,.003),`#8fb0cb`,V(n*t,r/2,t/2-.004,1,[-.1,0,0]))});for(let n=0;n<4;n++){let r=n/4*Math.PI*2+Math.PI/4;e.add(F(1,1,4),`#3a3f47`,V(Math.cos(r)*t*.38,1.055,Math.sin(r)*t*.38,[.004,.11,.004]))}})})}function Sp(e){vs(e,{radius:.98,top:`#86b84a`});let t=(e,t,n=0)=>H(e,q+n,t),n=Dl(e,{ridges:[[[-.88,-.2,.16],[-.7,-.4,.46],[-.5,-.56,.72],[-.32,-.6,.58],[-.12,-.6,.6]],[[-.12,-.6,.6],[.1,-.62,.62],[.24,-.6,.92],[.4,-.58,.66],[.62,-.5,.62],[.82,-.32,.18]],[[-.5,-.56,.72],[-.48,-.42,.56],[-.5,-.32,.52]],[[.24,-.6,.92],[.2,-.44,.44],[.12,-.34,.18]],[[.62,-.5,.62],[.65,-.34,.54]]],bounds:[-.97,.95,-.95,.12],slope:1.6,rim:2.6,foot:.16,snow:.78,grass:.42,rock:[`#7d7a72`,`#8c887d`,`#6e6b66`],grassPaint:[`#6f9a3c`,`#7da343`,`#8bb04c`],drifts:[`#8d6699`,`#a27bab`,`#7b6a58`]});for(let[t,r,i,a,o]of[[-.47,-.27,.36,.05,.06],[-.38,-.3,.22,.042,-.1],[-.57,-.28,.18,.04,.12],[-.31,-.25,.12,.034,-.05]])Il(e,t,q+Math.max(0,n(t,r))-.05,r,a*1.25,i*1.12,t<-.5?`#6b665f`:`#757067`,o);let r=Tl(e,.14,.36,.46,.24,1.2,56);As(e,[t(.36,.5,.012),t(.42,.66,.008),t(.46,.9,.008)],.1,`#3f8fb5`,1.2,`#7c6a4a`,`tail`),Cs(e,r,q+.002,`#2f7fa8`,{paint:`#b5a67c`,width:.09}),Ol(e,Tl(e,.17,.36,.16,.105,3,36),q,q+.03,`#7fae48`,`#7d776c`,!0);let i=q+.03,a=`#a89d8b`,o=(t,n,r,o,s,c)=>{e.textured(W.rock,()=>e.add(Z(r,s,o,.004),a,V(t,i+s/2,n)));for(let a=0;a<4;a++)for(let c of[-1,1])e.add(I(),`#b8ad9b`,V(t-r/2+(a+.5)*r/4,i+s+.004,n+c*(o/2-.003),[r/7,.012,.006]));c&&e.add(Al(r*.82,o*.82,c),`#565a63`,V(t,i+s,n));for(let[a,c]of[[-.25,.4],[.25,.4],[-.25,.75],[.25,.75]])e.add(I(),K.windowBlue,V(t+a*r,i+s*c,n+o/2+.001,[.009,.015,.004]),`glass`)};o(.19,.325,.1,.075,.17,.05),o(.1,.35,.075,.06,.09,.04),o(.27,.35,.055,.055,.075,0);for(let[t,n,r]of[[.142,.365,.2],[.238,.29,.21]])e.textured(W.rock,()=>e.add(F(1,1,12),a,V(t,i+r/2,n,[.016,r,.016]))),e.add(R(12),`#565a63`,V(t,i+r,n,[.021,.04,.021]));e.textured(W.rock,()=>e.add(j(_s(Tl(e,.18,.365,.13,.075,3,28),1),i-.005,i+.028,.002,0,[Tl(e,.18,.365,.122,.067,3,28).reverse()]),`#978c7b`)),e.add(F(1,1,5),`#d8d2c4`,V(.19,i+.255,.325,[.002,.09,.002])),e.add(I(),`#1f5fb0`,V(.217,i+.283,.325,[.05,.03,.002]));for(let t of[-1,1])e.add(I(),`#ffffff`,V(.217,i+.283,.3265,[.056,.005,.002],[0,0,t*.54]));for(let t=0;t<5;t++)Sc(e,H(-.345+t*.08,i+.008,.43-t*.012),H(-.265+t*.08,i+.008,.418-t*.012),.034,.012,`#a0957f`);for(let t of[-1,1])Rl(e,[H(-.345,i+.014,.43+t*.017),H(.055,i+.014,.37+t*.017)],.012,.005,`#b0a58f`);J(e,[t(-.34,.43,.004),t(-.44,.44,.004),t(-.5,.41,.004)],.035,`#c9b48a`,{fit:!1}),J(e,[t(-.44,.44,.004),t(-.36,.22,.004),t(-.3,.13,.004),t(-.36,0,.004)],.026,`#c9b48a`,{fit:!1}),J(e,[t(-.44,.44,.0045),t(-.34,.66,.004),t(-.14,.72,.004),t(.02,.95,.004)],.03,`#c9b48a`,{reach:.06});let s=.17,c=e=>new z(.09+Math.cos(e)*.62,-.26+Math.sin(e)*(Math.sin(e)>0?.25:.32)),l=(e,t)=>{let r=c(e);return n(r.x,r.y)>s+t},u=(e,t)=>{let n=Math.PI/2;for(;Math.abs(n-Math.PI/2)<2.4&&!l(n,t);)n+=e*.01;return n},d=u(1,.035),f=u(-1,.035),p=Array.from({length:121},(e,t)=>c(d+(f-d)*t/120)),m=new Tt(p.map(e=>H(e.x,0,e.y))),h=m.getSpacedPoints(Math.round(m.getLength()/.095)).map(e=>new z(e.x,e.z));for(let t=0;t<h.length-1;t++){let n=h[t],r=h[t+1],i=n.distanceTo(r),a=-Math.atan2(r.y-n.y,r.x-n.x),o=new z((n.x+r.x)/2,(n.y+r.y)/2);e.group(V(o.x,q,o.y,1,[0,a,0]),()=>{e.add(Z(i+.012,.018,.054,.002),`#b9b2a2`,V(0,s,0));for(let t of[-1,1])e.add(I(),`#c6bfae`,V(0,.18400000000000002,t*.026,[i+(t>0?.012:0),.012,.004]));for(let t=0;t<=8;t++){let n=t/8*Math.PI;e.add(I(),`#a69f8f`,V(Math.cos(n)*i*.42,.125+Math.sin(n)*.032,0,[.013,.013,.044],[0,0,n]))}}),t&&e.textured(W.rock,()=>e.add(Z(.018,s,.044,.002),`#aaa292`,V(n.x,q+s/2,n.y,1,[0,a,0])))}for(let[t,n]of[[1,d],[-1,f]]){let r=c(n),i=c(n-t*.03),a=-Math.atan2(i.y-r.y,i.x-r.x);e.group(V(r.x,q+s,r.y,1,[0,a,0]),()=>{e.textured(W.rock,()=>e.add(Z(.024,.15,.13,.003),`#a89f8e`,V(0,.03,0))),e.add(Z(.032,.012,.142,.003),`#c6bfae`,V(0,.109,0)),e.add(I(),`#17171b`,V(.0125,.034,0,[.002,.05,.052])),e.add(F(1,1,20),`#17171b`,V(.0125,.059,0,[.026,.002,.026],[0,0,Math.PI/2]));for(let t=0;t<=8;t++){let n=t/8*Math.PI;e.add(I(),t===4?`#ded6c4`:`#c6bfae`,V(.014,.059+Math.sin(n)*.031,Math.cos(n)*.031,[.006,.011,.011],[Math.PI/2-n,0,0]))}});for(let r=n+t*.04;Math.abs(r-n)<.7&&!l(r,.1);r+=t*.05){let n=c(r),i=c(r+t*.05);e.textured(W.ground,()=>e.add(Z(n.distanceTo(i)+.03,.2,.09,.02),`#7da343`,V(n.x,q+s-.01,n.y,1,[0,-Math.atan2(i.y-n.y,i.x-n.x),0])))}}let g=e.shore;e.shore=null,Oc(e,p.filter((e,t)=>t%3==0).map(e=>t(e.x,e.y,.18000000000000002)),.022),e.shore=g;let _=(e,t)=>{for(let n of t)for(let t of[-1,1])e.add(F(1,1,8),`#1c1c20`,V(n,.005,t*.011,[.005,.003,.005],[Math.PI/2,0,0]))},v=G.model(e=>{e.add(F(1,1,12),`#26262b`,V(.012,.024,0,[.0115,.052,.0115],[0,0,Math.PI/2])),e.add(Z(.026,.034,.026,.003),`#26262b`,V(-.025,.026,0)),e.add(I(),`#c4322a`,V(-.001,.009,0,[.08,.006,.024])),e.add(F(1.2,1,8),`#26262b`,V(.029,.041,0,[.004,.014,.004])),e.add(zt(`low`),`#d8a83a`,V(.012,.036,0,.005)),_(e,[-.03,-.01,.01,.03])}),y=G.model(e=>{e.add(Z(.056,.026,.024,.004),`#7a1f2c`,V(0,.024,0)),e.add(Z(.057,.007,.025,.003),`#e8dcc0`,V(0,.039,0));for(let t=0;t<5;t++)e.add(I(),`#ffe9b0`,V(-.022+t*.011,.028,0,[.006,.008,.025]),`glass`);e.add(I(),`#26262b`,V(0,.012,0,[.066,.004,.006])),_(e,[-.018,.018])});for(let e of[v,y])e.scale.setScalar(1.25);let b=e=>{let t=Math.atan2((e.z+.26)/(e.z>-.26?.25:.32),(e.x-.09)/.62);return t<-Math.PI/2&&(t+=Math.PI*2),t>d+.02||t<f-.02};ds(e,[{model:v,length:.105},...Array.from({length:4},()=>({model:y,length:.08}))],Array.from({length:72},(e,n)=>{let r=c(-n/72*Math.PI*2);return t(r.x,r.y,.18300000000000002)}),{closed:!0,speed:.085,hidden:b,funnel:{x:.036,y:.062}}),kl(e,-.56,q,.34,{w:.17,d:.085,floors:1,h:.062,bays:3,ry:.35,wall:`#fbf8ef`,roof:`#5b5f68`,door:`#b03326`,chimney:!0,trim:`#e8e2d2`}),is(e,t(-.51,.31,.15),{height:.16,size:.011,count:5}),kl(e,-.73,q,.2,{w:.1,d:.075,floors:1,h:.05,bays:2,ry:.7,stone:!0,wall:`#9d9484`,roof:`#6a5a48`}),(n=>{for(let r=0;r<n.length-1;r++){let i=t(...n[r]),a=t(...n[r+1]),o=Math.round(i.distanceTo(a)/.022);for(let t=0;t<o;t++){let n=i.clone().lerp(a,(t+.5)/o),s=.011+Y(n.x*9,n.z*7)*.005;e.add(rt(),[`#8d8778`,`#a09a8a`,`#777264`][Math.floor(Y(t,r)*3)],V(n.x,n.y+.009,n.z,[s*1.1,.013,s*.8],[0,t,0]))}}})([[-.82,.32],[-.72,.52],[-.56,.68],[-.4,.68]]);for(let[t,n,r]of[[-.48,.52,.4],[-.6,.48,2.4],[-.4,.55,-.6]])e.group(V(t,q,n,.62),()=>Qc(e,0,0,0,r));let x=(t,n,r,i)=>e.group(V(t,q,n,1.35,[0,r,0]),()=>{e.add(rt(),i,V(0,.034,0,[.034,.019,.018])),e.add(Z(.056,.022,.03,.006),i,V(0,.022,0));for(let t of[-.02,.02])for(let n of[-.01,.01])e.add(I(),`#6e3416`,V(t,.008,n,[.007,.016,.007]));e.add(rt(),i,V(.04,.043,0,[.014,.014,.012])),e.add(I(),`#e8a566`,V(.049,.046,0,[.006,.014,.015])),e.add(I(),`#e6c8b0`,V(.052,.036,0,[.006,.007,.01]));for(let t of[-1,1])e.add(F(.7,1,5),`#efe6d2`,U(H(.038,.052,t*.008),H(.04,.053,t*.028),.0026)),e.add(F(.3,1,5),`#efe6d2`,U(H(.04,.053,t*.028),H(.043,.067,t*.034),.0022))});x(-.2,.84,.3,`#b8652a`),x(.14,.8,2.7,`#a4521f`),x(.68,.36,-2.4,`#c4752f`),Q(e,q,[[-.32,.12,2.4,`#d8432c`],[-.29,.15,2.4,`#2b78c4`]],1.25),ps(e,G.model(e=>void Js(e,`pirate/boat-row-small.glb`,0,0,0,.035,Math.PI/2,{footprint:!1})),.42,q+.01,.34,{amp:.002,roll:.03,ry:.5});for(let t=0;t<260;t++){let n=-.85+Y(t,1)*1.7,r=.05+Y(t,2)*.85;if(wl(n*5+4,r*5)<.56||((n-.14)/.56)**2+((r-.36)/.34)**2<1||Math.hypot(n,r)>.84||n<-.3&&r>.18&&r<.62||Math.abs(n-.42)<.13&&r>.4)continue;let i=.009+Y(t,3)*.01;e.add(rt(),[`#9a5fa8`,`#b474bd`,`#7f4b92`,`#8a9a48`][t%4],V(n,q+i*.35,r,[i*1.5,i*.75,i*1.2],[0,t,0]))}for(let[t,n,r]of[[.74,.12,.22],[.82,.02,.17],[.66,0,.18],[-.84,.05,.2],[-.76,0,.16],[.66,.56,.2],[.58,.66,.15],[-.18,.02,.13],[-.08,.05,.1]])Js(e,r>.17?`nature/tree_pineTallA.glb`:`nature/tree_pineRoundA.glb`,t,q,n,r,t*20,{footprint:!1})}function Cp(e){vs(e,{radius:.97,top:`#8cc152`});let t=(e,t,n=0)=>H(e,q+n,t),n=Dl(e,{ridges:[[[-.62,-.5,.14],[-.36,-.56,.3],[-.08,-.52,.46],[.08,-.5,.44],[.3,-.52,.2]]],bounds:[-.92,.7,-.92,.02],slope:1.15,foot:.2,grass:2,rough:[.06,.03],grassPaint:[`#5f9f3c`,`#6cab43`,`#78b64b`]}),r=-.5,i=q+n(0,r)-.02;e.footprint(`structure`,()=>{e.add(F(1,1,24),`#d9d4c8`,V(0,i+.012,r,[.095,.03,.095])),e.add(F(.8,1,20),`#eceef0`,V(0,i+.05,r,[.05,.05,.05])),e.add(F(.62,1,18),`#f6f7f8`,V(0,i+.24,r,[.026,.36,.026])),e.add(F(1,.45,24),`#e4e8ec`,V(0,i+.42,r,[.062,.03,.062])),e.add(F(1,1,24),K.glassBlue,V(0,i+.447,r,[.061,.024,.061]),`glass`),e.add(F(.9,1,24),`#f6f7f8`,V(0,i+.466,r,[.066,.014,.066])),e.add(F(1,1,24),K.glassBlue,V(0,i+.484,r,[.044,.022,.044]),`glass`),e.add(F(.7,1,20),`#e4e8ec`,V(0,i+.502,r,[.046,.014,.046]));for(let t=0;t<6;t++)e.add(F(1,1,8),t%2?`#ffffff`:`#e0412f`,V(0,i+.525+t*.034,r,[.0095-t*.0012,.034,.0095-t*.0012]));e.add(R(6),`#e0412f`,V(0,i+.71,r,[.0025,.04,.0025]))});for(let t=0;t<26;t++){let n=t/26*Math.PI*2;e.add(I(),[`#e2345f`,`#ffd23f`,`#3cc9b7`,`#8a4fc0`][t%4],V(0+Math.cos(n)*.092,i+.034,r+Math.sin(n)*.092,[.007,.014,.007],[0,-n,0]))}e.footprint(`structure`,()=>{e.add(Z(.09,.07,.075,.003),`#e9e4da`,V(-.6,q+.035,-.13,1,[0,.55,0])),e.add(Z(.105,.008,.09,.002),`#e0412f`,V(-.6,q+.074,-.13,1,[0,.55,0])),e.add(I(),K.windowBlue,V(-.575,q+.04,-.1,[.06,.026,.02],[0,.55,0]),`glass`)});for(let t of[-.006,.006])for(let n=0;n<10;n++){let r=e=>H(-.58,q+.13,-.12+t).lerp(H(-.08,i+.07,-.46+t),e).add(H(0,-Math.sin(Math.PI*e)*.03,0));e.add(F(1,1,4),`#3f444c`,U(r(n/10),r((n+1)/10),.0022))}e.add(F(.7,1,6),`#8b9097`,V(-.58,q+.1,-.12,[.005,.09,.005])),Pc(e,H(-.58,q+.13,-.12),H(-.08,i+.07,-.46),.03,`#e0412f`,.05);let a=[`nature/tree_default.glb`,`nature/tree_oak.glb`,`nature/tree_fat.glb`,`nature/tree_detailed.glb`];for(let t=0;t<420;t++){let i=-.85+Y(t,1)*1.45,o=-.8+Y(t,2)*.68,s=n(i,o);if(s<.05||Math.hypot(i-0,o-r)<.115)continue;let c=.08+Y(t,3)*.045;Y(t,7)>.8?kp(e,i,q+s-.008,o,c):Js(e,a[t%4],i,q+s-.008,o,c,t,{footprint:!1})}e.add(j([[.36,-.08],[.36,-.68],[.6,-.7],[.76,-.52],[.87,-.2],[.87,.04],[.68,.06]].map(([e,t])=>new z(e,t)),q-.01,q+.007,.003),`#c9c6bd`);for(let[t,n]of[[.53,-.1],[.68,-.1],[.36,-.22],[.54,-.52],[.84,-.12]])for(let r=0;r<2;r++)Js(e,`nature/tree_default.glb`,t+r*.03,q,n+r*.035,.09,r,{footprint:!1});e.footprint(`structure`,()=>{let t=.62,n=-.42,r=.98;for(let i=0;i<26;i++){let a=i/26,o=.078*(1-a**2.2*.62);e.add(F(.99,1,18),i%2?`#8fc4e0`:`#7ab4d6`,V(t,q+r*(a+.5/26),n,[o,r/26-.003,o]),`glass`),e.add(F(1,1,18),`#e9f2f7`,V(t,q+r*a,n,[o+.0012,.0085,o+.0012]))}for(let i of[-1,1])e.add(R(4),`#dbe9f1`,V(t+i*.018,q+r-.01,n,[.014,.1,.024]))});for(let[t,n,r,i,a,o]of[[.78,-.22,.11,.42,`#d7dde2`,`#4f8fb8`],[.45,-.34,.1,.5,`#56697c`,`#8cc6e0`],[.62,-.2,.1,.34,`#e8dcc8`,`#3f7fa8`],[.76,-.04,.1,.26,`#6a7a8c`,`#9bd0e6`],[.44,-.6,.1,.4,`#dfe4e8`,`#4f8fb8`],[.47,-.17,.09,.22,`#b7604a`,`#3f6f94`]])Op(e,t,n,r,i,a,o);let o=-.12;e.add(Z(.5,.01,.42,.003),`#d9d1bd`,V(o,q+.004,.08));for(let t=0;t<7;t++)e.add(I(),`#c4bba5`,V(o,q+.0095,-.08000000000000002+t*.055,[.48,.0015,.003]));e.add(I(),`#ece6d6`,V(o,q+.0105,.13,[.055,.002,.28])),e.footprint(`structure`,()=>{Ol(e,wp(o,-.010000000000000009,.36,.2),q,q+.03,`#ded6c4`,`#b9b09c`),Ol(e,wp(o,-.015,.31,.165),q+.03,q+.058,`#e6dfce`,`#c4bba7`);for(let[t,n]of[[.36,.03],[.31,.058]])for(let r of[-1,1])for(let i=0;i<8;i++)Math.abs(i-3.5)>1&&e.add(I(),`#f3eee0`,V(o-t/2+(i+.5)*t/8,q+n+.007,-.011999999999999997+r*(t===.36?.095:.078),[.004,.015,.004]));for(let t=0;t<5;t++)e.add(I(),`#efe9da`,V(o,q+.052-t*.012,.078+t*.013,[.07,.012,.014]));Ep(e,o,q+.058,-.018000000000000002,.23,.115,2)});for(let t of[-1,1])e.footprint(`structure`,()=>e.group(V(o+t*.265,q+.008,.08,1,[0,Math.PI/2,0]),()=>Dp(e,.36,.045)));e.footprint(`structure`,()=>{let t=.295;e.textured(W.rock,()=>e.add(Z(.24,.062,.07,.003),`#cbc1ab`,V(o,q+.031,t)));for(let[n,r,i]of[[0,.034,.046],[-.066,.026,.038],[.066,.026,.038]])e.add(I(),`#3a2c28`,V(o+n,q+i*.36,t,[r,i*.72,.073])),e.add(F(1,1,14),`#3a2c28`,V(o+n,q+i*.7,t,[r/2,.073,r/2],[Math.PI/2,0,0]));e.add(I(),`#e6dfce`,V(o,q+.066,t,[.246,.009,.076])),Ep(e,o,q+.066,t,.17,.05,2,.72);for(let n of[-1,1])e.group(V(o+n*.196,q+.004,t,1),()=>Dp(e,.15,.03))}),Q(e,q,[[-.156,.36,1.57,`#c4322a`],[-.08399999999999999,.36,1.57,`#c4322a`],[-.22,.36,1.57,`#2b5fb4`],[-.01999999999999999,.36,1.57,`#2b5fb4`]],1.15);for(let[t,n,r,i]of[[-.17,.17,`#ff9ec4`,`#fff3f8`],[-.14,.18,`#7fc4e8`,`#f3f8ff`],[-.03,.13,`#b98cff`,`#ffe39a`],[-.05,.4,`#ffd23f`,`#e2345f`],[-.21,.42,`#3cc9b7`,`#ff9ec4`]])e.group(V(t,q+.01,n,1.25),()=>{e.add(R(10),r,V(0,0,0,[.0145,.034,.0145])),e.add(X(),i,V(0,.029,0,[.008,.008,.007])),e.add(X(),`#f1c9a5`,V(0,.041,0,.006)),e.add(X(),`#241a18`,V(0,.0435,-.0015,[.0066,.005,.0062]))});[[-.78,.2,.25],[-.62,.24,.15],[-.8,.05,.35],[-.64,.09,.2],[-.77,-.1,.4],[-.62,-.05,.25],[-.68,.38,.15],[-.52,.38,.05]].forEach(([t,n,r],i)=>e.footprint(`structure`,()=>e.group(V(t,q+(n<0?.03:n<.15?.015:0),n,1,[0,r,0]),()=>{e.textured(W.rock,()=>e.add(Z(.135,.03,.1,.002),`#b9ae9c`,V(0,0,0))),e.add(Z(.115,.036,.074,.002),`#f7f1e2`,V(0,.032,0));for(let t=0;t<5;t++)e.add(I(),`#7a4626`,V(-.056+t*.028,.032,.0375,[.004,.036,.004]));for(let t of[0,1,3])e.add(I(),`#ffe9b8`,V(-.042+t*.028,.032,.0372,[.019,.024,.002]),`glass`);e.add(I(),i%2?`#2f6f5a`:`#8a3a26`,V(.014,.03,.0375,[.02,.032,.003])),Tp(e,.155,.112,.036,.05,.012,`#5a606a`)}))),As(e,[t(-.96,.56,.01),t(-.5,.56,.01),t(-.1,.55,.01),t(.35,.5,.01),t(.94,.3,.01)],.085,`#3fb2d8`,.9,`#b9b2a4`);for(let n of[-.32,.1])Sc(e,t(n,.475,.012),t(n,.625,.012),.055,.02,`#cfc7b6`);for(let t=0;t<7;t++)e.add(F(1,1,9),`#d5cdbc`,V(-.62,q+.014,.51+t*.016,[.012,.012,.009]));let s=(t,n,r,i,a)=>e.footprint(`structure`,()=>e.group(V(t,q,n,1.2,[0,r,0]),()=>{e.add(Z(.09,.03,.035,.003),`#b07440`,V(0,.019,.004)),e.add(I(),`#e9e4da`,V(0,.0355,.004,[.094,.004,.04]));for(let t=0;t<6;t++)e.add(X(),[`#e0412f`,`#f47a2c`,`#ffd23f`,`#7cc04a`][(t+a.length)%4],V(-.036+t*.0145,.041,.006,[.0062,.005,.009]));for(let t of[-1,1])for(let n of[-1,1])e.add(F(1,1,5),`#e4dfd4`,V(t*.044,.045,n*.022,[.0018,.09,.0018]));for(let t=0;t<8;t++)e.add(I(),t%2?`#fff8ec`:i,V(-.045+t*.0129,.092,.006,[.0129,.003,.068],[.28,0,0]));for(let t of[-1,0,1])e.add(X(),`#ff5a3c`,V(t*.034,.073,.034,[.007,.008,.007]),`glass`)}));[[-.38,.76,.12,`#e0412f`],[-.23,.79,.06,`#f0a02c`],[-.08,.8,0,`#3ca06a`],[.07,.79,-.06,`#e0412f`],[.21,.76,-.14,`#2f86b8`],[.34,.71,-.22,`#f0a02c`]].forEach(([e,t,n,r],i)=>s(e,t,n,r,`x`.repeat(i))),Q(e,q,Array.from({length:14},(e,t)=>[-.4+t*.056+Y(t,1)*.02,.86-Math.abs(t-6)*.009+Y(t,2)*.02,-1.4+Y(t,3)*.6,[`#2b78c4`,`#ffffff`,`#e2345f`,`#4a4a55`,`#ffd23f`][t%5]]).filter(([e,t])=>Math.hypot(e,t)<.91),1.15);let c=[[-.46,.69],[-.16,.7],[.14,.7],[.42,.62]];for(let[t,n]of c)e.add(F(1,1,5),`#4a4038`,V(t,q+.08,n,[.003,.16,.003]));for(let n=0;n<3;n++)Fl(e,t(c[n][0],c[n][1],.16),t(c[n+1][0],c[n+1][1],.16),{n:11,colors:[`#ff6a4c`,`#ffd86a`],size:.0085,sag:.03});J(e,[t(.33,-.02,.004),t(.38,.14,.004),t(.56,.2,.004),t(.9,.12,.004)],.07,`#5b606a`),J(e,[t(o,.47,.004),t(o,.36,.004)],.05,`#e0d8c4`,{fit:!1,verge:!1}),us(e,G.model(e=>{e.add(Z(.07,.03,.024,.004),`#2b6fc4`,V(0,.021,0)),e.add(I(),`#dff0f8`,V(0,.027,0,[.064,.011,.0245]),`glass`);for(let t of[-.022,.022])e.add(F(1,1,8),`#1c1c20`,V(t,.006,0,[.006,.025,.006],[Math.PI/2,0,0]))}),[t(.4,.13,.006),t(.56,.185,.006),t(.8,.13,.006)],{speed:.05});for(let[t,n,r]of[[-.44,.2,.17],[-.43,-.02,.15],[.2,.16,.17],[.21,-.04,.16],[.24,.34,.18],[-.5,.66,.16],[-.62,.68,.18],[.5,.58,.18],[.62,.48,.16],[.7,.34,.17],[.42,.36,.15],[-.86,.38,.15],[-.36,.42,.14]])kp(e,t,q,n,r);for(let[t,n]of[[-.2,.45],[-.04,.45],[.3,.4],[-.42,.62],[.58,.3],[.46,.1]])Ml(e,t,q,n,.075)}var wp=(e,t,n,r)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>new z(e+i*n/2,t+a*r/2));function Tp(e,t,n,r,i,a,o){e.add(Pl(t,n,r,a),o,V(0,i,0)),e.add(Z(t-n*.9,.007,.007,.002),`#e8e4d8`,V(0,i+r,0));for(let a of[-1,1])e.add(I(),`#3f444c`,V(a*(t-n*.92)*.5,i+r+.004,0,[.006,.013,.009]))}function Ep(e,t,n,r,i,a,o,s=1){e.group(V(t,n,r),()=>{let t=0,n=i,r=a;for(let i=0;i<o;i++){let a=(i?.03:.052)*s;e.add(Z(n*.92,a,r*.8,.002),`#8f3426`,V(0,t+a/2,0));let c=i?6:8;for(let i=0;i<c;i++)for(let o of[-1,1])e.add(F(1,1,6),`#c23a28`,V(-n/2+i*n/(c-1),t+a/2,o*r/2,[.0036,a,.0036]));for(let i=0;i<c-1;i++)e.add(I(),`#ffdf9a`,V(-n/2+(i+.5)*n/(c-1),t+a*.45,r*.4+.001,[n/c*.55,a*.55,.002]),`glass`);e.add(I(),`#2f8f78`,V(0,t+a,0,[n+.012,.007,r+.012])),e.add(I(),`#e07a3c`,V(0,t+a+.005,0,[n+.02,.004,r+.02])),e.group(V(0,t+a+.006,0),()=>Tp(e,n+.075*s,r+.075*s,(i===o-1?.058:.03)*s,0,.02*s,`#4d545f`)),t+=a+.024*s,n*=.8,r*=.74}})}function Dp(e,t,n){e.add(Z(t,.028,n*.8,.002),`#a5402e`,V(0,.014,0));for(let r=0;r<t/.03;r++)for(let i of[-1,1])e.add(I(),`#f0e6cf`,V(-t/2+.015+r*.03,.015,i*n*.4,[.019,.017,.003]));e.add(I(),`#2f8f78`,V(0,.029,0,[t+.004,.004,n*.9])),e.group(V(0,.031,0),()=>Tp(e,t+.02,n+.02,.02,0,.006,`#4d545f`))}function Op(e,t,n,r,i,a,o){e.footprint(`structure`,()=>e.group(V(t,q,n),()=>{e.add(Z(r,i,r,.004),o,V(0,i/2,0),`glass`);let t=Math.round(i/.026);for(let n=0;n<=t;n++)e.add(I(),a,V(0,n*i/t,0,[r+.004,.0075,r+.004]));for(let t=0;t<5;t++)for(let n of[-1,1]){let o=-r/2+t*r/4;e.add(I(),a,V(o,i/2,n*r/2,[.005,i,.006])),e.add(I(),a,V(n*r/2,i/2,o,[.006,i,.005]))}e.add(Z(r*.5,.022,r*.5,.003),`#aab2b9`,V(0,i+.012,0))}))}function kp(e,t,n,r,i){e.add(F(.6,1,5),`#6d4533`,V(t,n+i*.25,r,[i*.045,i*.5,i*.045]));let a=Y(t*40,r*40)*6;[[0,.68,0,.3],[.24,.56,.1,.22],[-.23,.58,.06,.23],[.04,.56,-.24,.22],[-.06,.55,.24,.2],[.1,.84,.05,.18]].forEach(([o,s,c,l],u)=>e.add(X(),[`#f7b6cf`,`#fcd3e1`,`#f3a2c1`][u%3],V(t+(o*Math.cos(a)-c*Math.sin(a))*i,n+s*i,r+(o*Math.sin(a)+c*Math.cos(a))*i,l*i)))}function Ap(){let e=document.createElement(`canvas`);e.width=64,e.height=40;let t=e.getContext(`2d`);t.fillStyle=`#e31c23`,t.fillRect(0,0,64,40),t.fillStyle=`#fff`,t.fillRect(28,8,8,24),t.fillRect(20,16,24,8);let n=new y(e);return n.colorSpace=Et,n}function jp(e){vs(e,{radius:.97,top:K.snow,side:`#b98a58`,sideDark:`#8a6642`});let t=(e,t,n=0)=>H(e,q+n,t),n=-.14,r=Dl(e,{ridges:[[[-.8,-.24,.1],[-.52,-.42,.3],[-.30000000000000004,-.46,.34],[n,-.47000000000000003,.36],[.01999999999999999,-.4,.3],[.07999999999999999,-.6,.4]],[[-.020000000000000018,-.38,.28],[.06,-.24,.1]],[[.07999999999999999,-.6,.5],[.24,-.66,.46],[.44,-.6,.6],[.62,-.48,.42],[.66,-.3,.36]],[[.62,-.42,.38],[.6,-.24,.36],[.72,-.1,.18],[.76,.06,.05]],[[-.6,-.5,.32],[-.44,-.47000000000000003,.36]]],ice:[[.24,-.6,.42,.07],[.26,-.44,.27,.085],[.24,-.28,.13,.085],[.2,-.15,.03,.07]],bounds:[-.97,.97,-.95,.16],slope:2.5,foot:.07,rim:3.4,snow:.2,grass:.16,rough:[.1,.05],rock:[`#7d7f8a`,`#8d8f99`,`#6f717c`],grassPaint:[`#f4f8fc`,`#e9f0f8`,`#ffffff`]}),i=(e,n,i=0)=>t(e,n,Math.max(0,r(e,n))+i);Mp(e,n,-.52);let a=.61,o=-.285,s=q+r(a,o)-.035;e.footprint(`structure`,()=>e.group(V(a,s,o,1.05,[0,-.12,0]),()=>{let t=`#cdbfa8`;e.textured(W.rock,()=>{e.add(Z(.3,.06,.14,.006),`#9a9690`,V(0,0,0)),e.add(Z(.2,.12,.085,.003),t,V(0,.085,0));for(let n of[-1,1])e.add(Z(.062,.155,.1,.003),t,V(n*.112,.1,0))}),e.add(qe(),`#6a5f5c`,V(0,.145,0,[.094,.036,.17],[0,Math.PI/2,0])),e.add(qe(),`#f8fbff`,V(0,.15,0,[.086,.036,.166],[0,Math.PI/2,0]));for(let t of[-1,1]){e.add(I(),`#efe6d4`,V(t*.112,.179,0,[.07,.007,.108])),e.add(F(1,1,16),`#e4e8ec`,V(t*.112,.192,0,[.033,.022,.033])),e.add(jt(),`#c9d1d9`,V(t*.112,.203,0,.035)),e.add(I(),`#5a6470`,V(t*.112,.222,.021,[.009,.03,.022],[-.6,0,0]));for(let n=0;n<4;n++)for(let r of[-1,1])Pp(e,t*.112+r*.015,.05+n*.035,.0505)}for(let t=0;t<3;t++)for(let n=0;n<6;n++)Pp(e,-.0675+n*.027,.05+t*.035,.043);e.add(Z(.2,.005,.045,.002),`#b98a5a`,V(0,.031,.075))})),Q(e,s+.034,[[.5599999999999999,-.19499999999999998,2.4,`#e2345f`],[.63,-.18999999999999997,2.2,`#ffd23f`],[.6699999999999999,-.18499999999999997,1.9,`#2b78c4`]],1.15);let c=[t(.1,.26,.012),t(.3,.27,.014),t(.52,.24,.03),t(.71,.13,.085),t(.79,-.02,.17),t(.79,-.15,.27),H(.755,s+.036,-.26499999999999996)],l=Array(41).fill(0).map((e,t)=>{let n=t/40*(c.length-1),r=Math.min(c.length-2,Math.floor(n));return Np(c,r,n-r)});for(let t=0;t<40;t++){let n=l[t],i=l[t+1],a=n.clone().lerp(i,.5),o=q+Math.max(0,r(a.x,a.z));e.add(I(),`#8d8a88`,U(n.clone().add(H(0,-.006,0)),i.clone().add(H(0,-.006,0)),1).multiply(V(0,0,0,[.042,1.04,.008]))),a.y-o>.02&&t%2==0&&e.textured(W.rock,()=>e.add(I(),`#a19c94`,V(a.x,(a.y+o)/2-.02,a.z,[.022,a.y-o+.02,.022],[0,t*.12,0])))}e.shore&&Oc(e,l,.024);let u=G.model(e=>{for(let t of[0]){e.add(Z(.09,.036,.036,.005),`#a8302a`,V(t,.026,0)),e.add(Z(.09,.018,.0355,.003),`#f3ead6`,V(t,.035,0));for(let n=0;n<4;n++)e.add(I(),`#bfe0f0`,V(t-.031+n*.0205,.035,0,[.015,.012,.0375]),`glass`);e.add(Z(.086,.005,.034,.002),`#5a5f66`,V(t,.046,0))}for(let t of[-1,1])e.add(I(),`#fff3c0`,V(t*.0455,.022,0,[.002,.005,.02]),`glass`)});ds(e,[0,1].map(()=>({model:u,length:.094})),l.slice(4,37).map(e=>e.clone().add(H(0,.004,0))),{speed:.055,pingPong:!0,dwell:3});let d=t(.33,.12,.11),f=i(.36,-.56,.09);e.footprint(`structure`,()=>{e.add(Z(.085,.07,.08,.004),`#8f959c`,V(.33,q+.035,.135)),e.add(I(),K.windowBlue,V(.33,q+.04,.1755,[.065,.032,.003]),`glass`),e.add(Z(.095,.012,.09,.004),`#f8fbff`,V(.33,q+.076,.135))});for(let t of[-.009,.009])for(let n=0;n<12;n++){let r=e=>d.clone().lerp(f,e).add(H(t,-Math.sin(Math.PI*e)*.045,0));e.add(F(1,1,4),`#4a4f58`,U(r(n/12),r((n+1)/12),.0018))}e.add(F(.6,1,6),`#7f868e`,V(.33,q+.085,.1,[.007,.07,.007])),e.add(F(.6,1,6),`#7f868e`,V(f.x,f.y-.05,f.z,[.008,.12,.008])),Pc(e,d,f,.045,K.red,.09),Pc(e,d,f,.045,`#2b78c4`,.075);let p=[];for(let t=0;t<6;t++){let n=i(.2+t*.022,-.27-t*.034,.002);e.group(V(n.x,n.y,n.z,1.15,[0,1,0]),()=>jl(e,{jacket:[`#f05a3c`,`#ffd23f`,`#2b78c4`,`#3cc9b7`,`#e2345f`,`#8a4fc0`][t],pack:`pack`,pole:!0,hat:`#26324a`})),p.push(n.clone().add(H(0,.026,0)))}e.add(N(p,.0011,3),`#e2345f`);for(let[t,n,r]of[[.42,`#f05a3c`,0],[.47,`#2b78c4`,1.4]])us(e,G.model(e=>e.group(V(0,.003,0,1.2),()=>{jl(e,{jacket:n,hat:`#26324a`});for(let t of[-1,1])e.add(I(),`#ffd23f`,V(.004,.001,t*.005,[.042,.0015,.004]))})),Array.from({length:20},(e,n)=>{let a=n/19;return i(t+Math.sin(a*13+r)*.035,-.42+a*.46,.012)}),{speed:.1});for(let[t,n,r]of[[-.5,-.24,.3],[-.44,-.2,2.6],[-.58,-.2,1]]){let a=i(t,n,-.003);e.group(V(a.x,a.y,a.z,1.1,[0,r,0]),()=>Ru(e))}let m=[t(-.96,.1,.0085),t(-.62,.06,.0085),t(-.3,.12,.0085),t(-.05,.36,.0085),t(.06,.62,.0085),t(.16,.95,.0085)];As(e,m,.07,`#7cc4d8`,1.3,`#b9bcc0`);let h=[t(-.78,.26,.005),t(-.5,.28,.005),t(-.3,.4,.005),t(-.17,.6,.005),t(-.1,.95,.005)];J(e,h,.075,`#c9c4bc`,{reach:.1});let g=[t(.05,.36,.005),t(.24,.42,.005),t(.46,.4,.005),t(.66,.36,.005)];J(e,g,.065,`#c9c4bc`,{fit:!1}),e.footprint(`structure`,()=>e.group(V(-.055,q,.335,1,[0,.05,0]),()=>{e.textured(W.rock,()=>e.add(Z(.15,.014,.055,.003),`#a8a29a`,V(0,.018,.025)));for(let t of[-1,1])e.textured(W.rock,()=>e.add(Z(.15,.014,.007,.002),`#8f8a84`,V(0,.031,.025+t*.026)))})),J(e,[t(-.14,.375,.0052),t(-.22,.43,.0052),t(-.27,.44,.0052)],.05,`#c9c4bc`,{fit:!1,verge:!1});let _=[];[[-.72,.38,.1,1.05],[-.56,.42,.25,1],[-.43,.54,.5,1.1],[-.33,.71,.8,.95],[-.62,.6,.3,.9],[-.48,.71,.4,.85],[-.66,.17,.1,.8],[-.44,.19,-.1,.85],[.17,.55,-.1,1],[.33,.54,.05,1.1],[.49,.52,-.15,1],[.62,.48,-.35,.9],[.27,.71,-.15,.9],[.44,.68,-.25,.95]].forEach(([t,n,r,i],a)=>{let o=Fp(e,t,n,r,i,a);a%4==1&&_.push(o)}),_.forEach(t=>is(e,t,{count:5,height:.18,size:.012})),Ip(e,.06,.22);for(let[t,n]of[[-.62,.32],[-.38,.4],[-.26,.55],[-.2,.75],[.15,.44],[.4,.45],[.58,.42]])Ml(e,t,q,n,.085);Q(e,q+.005,[[-.55,.27,.1,`#e2345f`],[-.51,.29,.2,`#2b78c4`],[-.3,.42,-.8,`#ffd23f`],[-.21,.53,1.9,`#f05a3c`],[-.18,.55,2,`#ffffff`],[-.15,.68,-1,`#3cc9b7`],[.2,.41,0,`#e2345f`],[.29,.42,3,`#ffd23f`],[.44,.4,.2,`#2b78c4`],[.52,.39,2.8,`#8a4fc0`]],1.2),us(e,G.model(e=>{e.add(Z(.055,.032,.03,.004),`#f0b02c`,V(0,.024,0)),e.add(I(),`#bfe0f0`,V(.004,.03,0,[.04,.012,.031]),`glass`),e.add(I(),`#bfe0f0`,V(.0275,.03,0,[.002,.014,.024]),`glass`);for(let t of[-.017,.017])e.add(F(1,1,8),`#26262b`,V(t,.007,0,[.007,.032,.007],[Math.PI/2,0,0]))}),[t(-.7,.272,.007),t(-.5,.288,.007),t(-.31,.41,.007),t(-.185,.6,.007),t(-.14,.76,.007)],{speed:.05}),rs(e,-.02,q,.52,{poleHeight:.2,width:.1,height:.0625,texture:Ap(),pole:`#d8d8d8`}),Js(e,`holiday/snowman-hat.glb`,.03,q,.47,.065,-.2,{footprint:!1});let v=[$(m,.08),$(h,.065),$(g,.06),$(c,.055)];iu(e,460,[-.92,.92,-.35,.88],(t,n,i)=>{let a=Math.max(0,r(t,n));a>.2||tu(e,t,q+a-.006,n,.1+Y(i,8)*.075,i,!0)},{seed:9,gap:.055,clear:.015,coast:.05,clump:.36,keep:(e,t)=>v.every(n=>n(e,t))&&!(e>.36&&e<.54&&t<.1)&&!(e>.13&&e<.36&&t<.1)&&Math.hypot(e+0,t-.5)>.07})}function Mp(e,t,n){let r=(e,r)=>{let i=r/26,a=e/56*Math.PI*2,o=.5-i*.25,s=Math.abs(Math.cos(2*(a-o)))**5,c=.62+.38*s,l=.34*(1-i)**(1+.24*(1-s))*c+(r===26?0:.004);i>.45&&i<.74&&Math.abs(Math.atan2(Math.sin(a-o),Math.cos(a-o)))<.5&&(l*=1.22),l*=.9+.2*wl(e*.5+40,r*.6)+(Y(e%56,r)-.5)*.1;let u=Math.max(0,i-.45)**2*.26;return[t+Math.cos(a)*l+u,q+i*1.12+(r<26?(Y(r,e%56)-.5)*.02:0),n+Math.sin(a)*l*.92]},i={rock:[[],[]],snow:[[],[]]},a=new A,o=(e,t,n,r,o)=>{let s=o/26,c=wl(r*.42+7,o*.5+3),l=r/56*Math.PI*2,u=Math.abs(Math.cos(2*(l-.42)))**5,d=c+(.42-s)*.75-u*.22>.53||s>.95,f=d?i.snow:i.rock;a.set(d?Y(r,o)<.3?`#e4edf6`:`#f8fbff`:[`#6f7078`,`#7f7f87`,`#625f68`,`#8a837f`][Math.floor(Y(o,r)*4)]);for(let r of[e,t,n])f[0].push(...r),f[1].push(a.r,a.g,a.b)};for(let e=0;e<26;e++)for(let t=0;t<56;t++){let n=r(t,e),i=r((t+1)%56,e),a=r(t,e+1),s=r((t+1)%56,e+1);o(n,a,i,t,e),e<25&&o(i,a,s,t,e)}for(let[t,[n,r]]of Object.entries(i)){let i=new x;i.setAttribute(`position`,new ke(new Float32Array(n),3)),i.setAttribute(`color`,new ke(new Float32Array(r),3)),i.computeVertexNormals(),e.textured(t===`rock`?W.rock:W.plain,()=>e.bake(i))}}function Np(e,t,n){let r=t=>e[Math.max(0,Math.min(e.length-1,t))],[i,a,o,s]=[r(t-1),r(t),r(t+1),r(t+2)],c=(e,t,r,i)=>t+.5*n*(r-e+n*(2*e-5*t+4*r-i+n*(3*(t-r)+i-e)));return H(c(i.x,a.x,o.x,s.x),c(i.y,a.y,o.y,s.y),c(i.z,a.z,o.z,s.z))}function Pp(e,t,n,r){e.add(I(),K.windowBlue,V(t,n,r,[.0095,.017,.004]),`glass`);for(let i of[-1,1])e.add(I(),`#b8342c`,V(t+i*.0072,n,r,[.0042,.019,.004]))}function Fp(e,t,n,r,i,a,o=!0){let s=.105,c=.1,l=.034,u=.036,d=[`#6b4428`,`#7d5232`,`#5a3a24`,`#8a5c38`][a%4],f=new A(d).multiplyScalar(.72);return e.footprint(`structure`,()=>e.group(V(t,q,n,i,[0,r,0]),()=>{e.add(Z(.097,l,.092,.002),`#f2ece0`,V(0,l/2,0)),e.add(Z(s,.066,c,.002),d,V(0,.134/2,0));for(let t=1;t<5;t++)e.add(I(),f,V(0,l+t*.066/5,0,[.107,.0018,.10200000000000001]));e.add(qe(),d,V(0,.1,0,[s,u,c])),e.add(I(),`#4a3020`,V(-.02,.014,.048,[.016,.028,.005])),e.add(I(),K.windowBlue,V(.018,.018,.048,[.028,.017,.005]),`glass`);for(let t of[.052,.082]){for(let n of[-.03,0,.03])e.add(I(),`#f3e6c8`,V(n,t,.051000000000000004,[.0165,.0195,.003])),e.add(I(),K.windowBlue,V(n,t,.052000000000000005,[.0125,.0155,.004]),`glass`);for(let n of[-1,1])for(let r of[-.024,.024])e.add(I(),K.windowBlue,V(n*.0535,t,r,[.004,.0155,.0125]),`glass`)}for(let t of[.039,.069]){e.add(I(),f,V(0,t,.059000000000000004,[s*.97,.003,.018])),e.add(I(),new A(d).lerp(new A(`#d8a060`),.3),V(0,t+.0065,.0675,[s*.97,.008,.002]));for(let n=0;n<8;n++)e.add(X(),n%3?`#e2342c`:`#ff8aa8`,V(-.105*.42+n*s*.12,t+.0115,.069,[.0052,.0036,.0036]))}e.add(I(),K.windowBlue,V(0,.111,.051000000000000004,[.014,.012,.004]),`glass`);let t=Math.atan2(u,s/2),n=.0705/Math.cos(t);for(let r of[-1,1]){let i=e=>V(r*.03525,.11800000000000001-.009*Math.tan(t)+e,.006,1,[0,0,-r*t]);e.add(Z(n,.005,.14200000000000002,.001),`#4a3426`,i(.003)),o&&e.add(Z(n*.97,.013,.136,.005),`#f8fbff`,i(.0115))}e.textured(W.rock,()=>e.add(I(),`#a59c90`,V(s*.2,.1288,-.1*.2,[.014,.05,.014]))),e.add(I(),o?`#f8fbff`:`#6b6560`,V(s*.2,.1558,-.1*.2,[.019,.005,.019]))})),H(t+s*.2*i,q+.1588*i,n-c*.2*i)}function Ip(e,t,n){e.footprint(`structure`,()=>e.group(V(t,q,n,1,[0,.25,0]),()=>{e.add(Z(.13,.075,.075,.003),`#f7f2e6`,V(.045,.0375,-.01)),e.add(qe(),`#6a5f5c`,V(.045,.075,-.01,[.088,.055,.136],[0,Math.PI/2,0])),e.add(qe(),`#f8fbff`,V(.045,.081,-.01,[.082,.054,.13],[0,Math.PI/2,0]));for(let t=0;t<4;t++)e.add(I(),K.windowBlue,V(.01+t*.027,.042,.028,[.009,.036,.003]),`glass`);e.add(Z(.044,.17,.044,.002),`#f7f2e6`,V(-.045,.085,0));for(let t of[.1,.17])e.add(I(),`#cfc4ae`,V(-.045,t,0,[.048,.005,.048]));for(let t of[0,Math.PI/2,-Math.PI/2])e.group(V(-.045,0,0,1,[0,t,0]),()=>{e.add(I(),`#3a2c28`,V(0,.152,.0225,[.016,.022,.002])),e.add(F(1,1,16),`#26324a`,V(0,.122,.0228,[.0125,.002,.0125],[Math.PI/2,0,0])),e.add(I(),`#ffd76a`,V(0,.1265,.0245,[.0018,.009,.001]),`glass`),e.add(I(),`#ffd76a`,V(.003,.122,.0245,[.007,.0018,.001]),`glass`)});e.add(R(4),`#7a4a3a`,V(-.045,.172,0,[.036,.13,.036],[0,Math.PI/4,0])),e.add(X(),`#e8b83a`,V(-.045,.303,0,.0045)),e.add(I(),`#e8b83a`,V(-.045,.316,0,[.0018,.022,.0018])),e.add(I(),`#e8b83a`,V(-.045,.319,0,[.01,.0018,.0018]))}))}function Lp(e){vs(e,{top:`#8cc152`});let t=Array.from({length:32},(t,n)=>{let r=n/32*Math.PI*2,i=H(Math.cos(r)*.79,q+.012,Math.sin(r)*.79);return e.shore&&Ns(e.shore,i.x,i.z)<.06?Ps(e.shore,i,.06):i});Oc(e,[...t,t[0]],.045),bl(e,t.map(e=>e.clone().setY(e.y+.008)),[{file:`train/train-electric-bullet-a.glb`},{file:`train/train-electric-bullet-b.glb`},{file:`train/train-electric-bullet-c.glb`},{file:`train/train-electric-bullet-b.glb`},{file:`train/train-electric-bullet-a.glb`,reversed:!0}],{scale:.045,speed:.32});let n=Dl(e,{ridges:[[[-.42,-.4,.4],[-.39,-.41,.4]]],bounds:[-.74,-.08,-.72,-.08],slope:1.75,foot:.13,rough:[.03,.025],cell:.02,grass:.09,rock:[`#5f7088`,`#6a7c94`,`#566780`],grassPaint:[`#5f9f3c`,`#6cab43`]});{let t=[],r=(e,t)=>{let r=e/26*Math.PI*2,i=t/5*(.105+(e%2?.026:-.01)+Y(e%26,3)*.02),a=-.405+Math.cos(r)*i,o=-.405+Math.sin(r)*i;return[a,q+n(a,o)+.011-(t===5?.012:0),o]};for(let e=0;e<26;e++)for(let n=0;n<5;n++)t.push(...r(e,n),...r(e+1,n+1),...r(e,n+1),...r(e,n),...r(e+1,n),...r(e+1,n+1));let i=new x;i.setAttribute(`position`,new ke(new Float32Array(t),3)),i.computeVertexNormals(),e.add(i,`#f8fbff`)}Hl(e,Vl(-.02,-.09,.4,.4,.4),q,`#d9d1bd`),Zs(e,`sketchfab/tokyo_tower.glb`,-.02,.364,-.09,1.02,.4,{glow:`#ffb46a`})||zc(e,0,q,-.06,{h:.82,base:.16}),Hl(e,Vl(.32,-.42,.56,.36,-.42),q,`#c3c1ba`),Ul(e,.08,q,-.6,{w:.13,d:.09,h:.5,skin:`bands`,wall:`#cfd3d6`,glass:`#5b88a8`,tiers:[[.16,.7]],top:`plant`});for(let t of[-1,1])Ul(e,.29+t*.045,q,-.5+t*.018,{w:.062,d:.075,h:.62,ry:-.38,wall:`#dcd8ce`,glass:`#6d8ea6`,tiers:[[.1,.78],[.04,.45]],top:`none`});e.footprint(`structure`,()=>{let t=.56,n=.48,r=-.34,i=e=>.062*Math.sin(Math.PI*(.22+e*.74))**.7;for(let a=0;a<16;a++){let o=(a+.5)/16;e.add(F(i(o+.5/16)/i(o-.5/16),1,14),a%2?`#3f7fae`:`#4c8fbe`,V(n,q+t*o,r,[i(o-.5/16),t/16,i(o-.5/16)]),`glass`)}for(let a=0;a<8;a++)for(let o of[-1,1])for(let s=0;s<16;s++){let c=a/8*Math.PI*2+s/16*o*1.9,l=c+o*1.9/16,u=H(n+Math.cos(c)*i(s/16)*1.02,q+t*s/16,r+Math.sin(c)*i(s/16)*1.02),d=H(n+Math.cos(l)*i((s+1)/16)*1.02,q+t*(s+1)/16,r+Math.sin(l)*i((s+1)/16)*1.02),f=u.clone().add(d).multiplyScalar(.5),p=u.distanceTo(d);e.add(I(),`#f4f7f8`,V(f.x,f.y,f.z,[.004,p,.004],[0,-(c+l)/2,0]))}}),Ul(e,.61,q,-.2,{w:.09,d:.09,h:.36,ry:-.5,skin:`bands`,wall:`#e8e4da`,glass:`#4f8fb8`,top:`pad`}),Ul(e,.33,q,-.28,{w:.09,d:.08,h:.32,ry:-.3,skin:`bands`,wall:`#a8604a`,glass:`#e8d9a8`,top:`tank`});let r=.42,i=.17,a=[H(.36,q+.006,-.14),H(r,q+.006,i),H(.44999999999999996,q+.006,.55)],o=[H(.12,q+.0055,.24000000000000002),H(r,q+.0055,i),H(.7,q+.0055,.12000000000000001)];Kl(e,a,.1,{fit:!1,dash:null}),Kl(e,o,.1,{fit:!1,dash:null}),e.group(V(r,q+.009,i,1,[0,.12,0]),()=>{e.add(I(),`#5f646d`,V(0,-.001,0,[.17,.002,.17]));for(let t=0;t<4;t++)e.group(V(0,0,0,1,[0,t*Math.PI/2,0]),()=>{for(let t=0;t<7;t++)e.add(I(),`#ffffff`,V(-.042+t*.014,.001,.07,[.0075,.001,.026]))});for(let t=0;t<12;t++)e.add(I(),`#ffffff`,V(-.044+t*.008,.001,-.044+t*.008,[.005,.001,.024],[0,-Math.PI/4,0]))});for(let t=0;t<4;t++){let n=G.model(e=>Q(e,0,Array.from({length:5},(e,n)=>[(Y(n,t)-.5)*.05,(n-2.5)*.014,0,[`#e2345f`,`#2b78c4`,`#ffffff`,`#2f333c`,`#ffd23f`,`#3cc9b7`][(n+t)%6]]),1.05));e.part(()=>{let e=n.clone();return{object:e,update:n=>{let a=Math.sin(n*.45+t*.5),o=t*Math.PI/4+.12;e.position.set(r+Math.cos(o)*a*.085,q+.01,i-Math.sin(o)*a*.085),e.rotation.y=o+(Math.cos(n*.45+t*.5)<0?Math.PI:0)}}})}let s=(t,n,r,i,a,o,s)=>{Ul(e,t,q,n,{w:i,d:.085,h:a,ry:r,wall:o,glass:`#5b88a8`,top:`plant`}),e.group(V(t,q,n,1,[0,r,0]),()=>{e.add(I(),`#24262c`,V(0,a*.7,.045,[i*.86,a*.36,.006])),s.slice(0,3).forEach((t,n)=>e.add(I(),t,V((n-1)*i*.26,a*.7,.0495,[i*.24,a*.31,.003]),`glass`));for(let t=0;t<4;t++)e.add(I(),s[(t+1)%s.length],V(i/2+.009,a*.24+t*a*.17,.036,[.013,a*.13,.005]),`glass`);e.add(I(),s[3],V(0,.043,.047,[i*.9,.01,.008]),`glass`)})};s(.585,.04,-.35,.11,.22,`#e6e2d8`,[`#ff3f7f`,`#3fd0ff`,`#ffe04a`,`#ff6a3c`]),s(.285,.33,.12,.09,.13,`#d8d4ca`,[`#3fd0ff`,`#ff5fa8`,`#7cf08a`,`#ffe04a`]),s(.58,.3,-.75,.1,.15,`#c9d2d8`,[`#ffb13b`,`#ff3f5f`,`#8f6bff`,`#3fd0ff`]),Zs(e,`sketchfab/storefront.glb`,.17,q,.46,.2,Math.PI),us(e,G.model(e=>Wl(e,`#f2b52c`,{kind:`taxi`})),[H(.43,q+.008,.32),H(.45,q+.008,.52)],{speed:.05}),e.group(V(.2,q+.007,.24000000000000002,.95,[0,.2,0]),()=>Wl(e,`#3f9f6a`,{kind:`taxi`})),e.group(V(.62,q+.007,.15000000000000002,.95,[0,3.3,0]),()=>Wl(e,`#ffffff`,{kind:`van`}));let c=-.34;Hl(e,Vl(c,.33,.085,.5),q,`#d9d1bd`,.005),Hl(e,Vl(-.39,.09,.44,.2),q,`#cfc6b0`,.004),e.footprint(`structure`,()=>{e.add(Z(.24,.02,.15,.002),`#c9c0ac`,V(c,q+.01,.07));for(let t=0;t<3;t++)e.add(I(),`#ded6c4`,V(c,q+.016-t*.006,.15+t*.01,[.07,.008,.012]));Rp(e,c,q+.02,.07,.19,.1,.05,.085)});for(let t=0;t<4;t++)for(let n of[-1,1])Ql(e,c+n*.075,q,.24+t*.075,[`#e0412f`,`#3ca06a`,`#e0412f`,`#f0a02c`][(t+ +(n>0))%4],{ry:-n*1.571,s:.95});e.footprint(`structure`,()=>{Rp(e,c,q,.58,.13,.045,.062,.045,!0),e.add(X(),`#e0301e`,V(c,q+.04,.585,[.019,.022,.019]),`glass`);for(let t of[-1,1])e.add(F(1,1,12),`#26201e`,V(c,q+.04+t*.021,.585,[.012,.004,.012]))}),Q(e,q+.005,Array.from({length:13},(e,t)=>[c+(Y(t,6)-.5)*.06,.2+t*.027,t%2?1.57:-1.57,[`#ff9ec4`,`#2b78c4`,`#ffffff`,`#ffd23f`,`#e2345f`,`#4a4a55`][t%6]]),1.1),zp(e,-.59,q,.09);for(let t of[-1,1])Fl(e,H(c+t*.045,q+.085,.19),H(c+t*.045,q+.085,.53),{n:14,sag:.012,colors:[`#ff6a4c`,`#fff0d0`],size:.008});e.footprint(`structure`,()=>e.group(V(-.08,q,.36),()=>{for(let t of[-1,1])e.add(F(.9,1,8),`#d8402a`,V(t*.04,.05,0,[.0055,.1,.0055]));e.add(I(),`#d8402a`,V(0,.077,0,[.095,.007,.007])),e.add(I(),`#d8402a`,V(0,.099,0,[.12,.008,.01])),e.add(I(),`#2c2a2e`,V(0,.105,0,[.13,.005,.014]))})),Hl(e,Vl(-.08,.38,.045,.36),q,`#d9d1bd`,.004),Q(e,q+.004,[[-.08,.5,-1.57,`#7fc4e8`],[-.095,.44,-1.57,`#ff9ec4`],[-.06,.25,1.2,`#ffd23f`]],1.15),mc(e,-.56,q,.3,.19);for(let[t,n,r]of[[-.2,.19,.19],[-.19,.5,.17],[.06,.32,.16],[.04,.56,.17],[-.21,.02,.17],[-.6,.42,.15],[-.45,.42,.16],[.16,.6,.15],[.34,.6,.16],[.5,.49,.15]])Vp(e,t,q,n,r);for(let[t,n]of[[-.13,.32],[-.03,.46],[.33,.24],[.51,.23],[.34,.1],[-.24,.6],[-.44,.6]])Ml(e,t,q,n,.08);let l=$([...t,t[0]],.05);iu(e,1500,[-.95,.95,-.95,.95],(t,n,r)=>n>.1&&r%3?Bp(e,t,q,n,.1,r,[`#f7b6cf`,`#fcd3e1`]):Bp(e,t,q,n,.1,r),{gap:.095,coast:.035,keep:(e,t)=>l(e,t)&&Math.hypot(e,t)>.8}),iu(e,300,[-.72,-.02,-.74,-.04],(t,n,r)=>Bp(e,t,q,n,.085,r),{gap:.062,seed:8,keep:(e,t)=>n(e,t)<.015&&Math.hypot(e,t)<.71&&Math.hypot(e+.02,t+.09)>.3}),iu(e,90,[-.3,.3,-.45,.62],(t,n,r)=>eu(e,t,q,n,.1,r),{gap:.08,clear:.045,seed:4,keep:(e,t)=>$(o,.09)(e,t)&&Math.abs(e+.08)>.06&&Math.hypot(e,t+.06)>.2&&Math.abs(e-c)>.14})}function Rp(e,t,n,r,i,a,o,s,c=!1){e.group(V(t,n,r),()=>{if(c)for(let t of[-1,1])e.add(Z(i*.27,o,a*.8,.002),`#c9402c`,V(t*i*.33,o/2,0));else e.add(Z(i*.94,o,a*.8,.002),`#b23a28`,V(0,o/2,0));let t=c?4:7;for(let n=0;n<t;n++)for(let r of[-1,1])e.add(F(1,1,6),`#d8402a`,V(-i/2+n*i/(t-1),o/2,r*a/2,[.004,o,.004]));if(!c)for(let n=0;n<t-1;n++)e.add(I(),`#ffe3a8`,V(-i/2+(n+.5)*i/(t-1),o*.45,a*.4+.001,[i/t*.6,o*.55,.002]),`glass`);e.add(I(),`#f3e2bd`,V(0,o+.002,0,[i+.014,.008,a+.014])),e.add(Pl(i+.075,a+.07,s,.018),`#56606e`,V(0,o+.006,0)),e.add(Z(i-a*.6,.009,.01,.002),`#3f4854`,V(0,o+s+.006,0));for(let t of[-1,1])e.add(I(),`#e8b83a`,V(t*(i-a*.6)*.5,o+s+.011,0,[.006,.014,.012]))})}function zp(e,t,n,r){e.footprint(`structure`,()=>e.group(V(t,n,r),()=>{e.add(Z(.13,.02,.13,.002),`#cbc1ab`,V(0,.01,0));let t=.02;for(let n=0;n<5;n++){let r=.074-n*.007;e.add(I(),`#c23a28`,V(0,t+.019,0,[r,.038,r]));for(let n of[-1,1])e.add(I(),`#ffe3a8`,V(0,t+.018,n*r/2,[r*.4,.02,.002]),`glass`),e.add(I(),`#ffe3a8`,V(n*r/2,t+.018,0,[.002,.02,r*.4]),`glass`);e.add(I(),`#f3e2bd`,V(0,t+.036,0,[r+.012,.005,r+.012])),e.add(Pl(r+.056,r+.056,n===4?.032:.022,.011),`#4d6e66`,V(0,t+.038,0)),t+=.054}e.add(F(1,1,5),`#d8a83a`,V(0,t+.055,0,[.0022,.09,.0022]));for(let n=0;n<6;n++)e.add(qt(.25),`#e8b83a`,V(0,t+.03+n*.009,0,[.0075,.0075,.0075],[Math.PI/2,0,0]))}))}function Bp(e,t,n,r,i,a,o=[`#5f9f3c`,`#74b548`,`#549238`]){e.add(F(.7,1,4),`#7a5840`,V(t,n+i*.22,r,[i*.05,i*.44,i*.05])),e.add(X(),o[a%o.length],V(t,n+i*.66,r,[i*.32,i*.34,i*.32],[0,a,0])),e.add(X(),o[(a+1)%o.length],V(t+Math.cos(a)*i*.2,n+i*.52,r+Math.sin(a)*i*.2,i*.21))}function Vp(e,t,n,r,i){e.add(F(.6,1,5),`#6d4533`,V(t,n+i*.25,r,[i*.045,i*.5,i*.045]));let a=Y(t*40,r*40)*6;[[0,.68,0,.3],[.24,.56,.1,.22],[-.23,.58,.06,.23],[.04,.56,-.24,.22],[-.06,.55,.24,.2]].forEach(([o,s,c,l],u)=>e.add(X(),[`#f7b6cf`,`#fcd3e1`,`#f3a2c1`][u%3],V(t+(o*Math.cos(a)-c*Math.sin(a))*i,n+s*i,r+(o*Math.sin(a)+c*Math.cos(a))*i,l*i)))}var Hp=e=>F(e,1,4).clone().rotateY(Math.PI/4);function Up(e){vs(e,{radius:.98,top:`#ecc98a`,side:K.sandDark,sideDark:K.ochreDark});let t=q+.008,n=Dl(e,{ridges:[[[-.84,-.28,.12],[-.68,-.52,.27],[-.48,-.7,.32],[-.3,-.8,.2]],[[.2,-.82,.18],[.44,-.74,.3],[.66,-.58,.34],[.82,-.32,.16]]],bounds:[-.97,.97,-.97,-.04],slope:1.7,foot:.05,grass:-1,rough:[.12,.05],rock:[`#c9603c`,`#b9502f`,`#d98a5a`,`#e0a070`]}),r=[H(.03,t,-.98),H(-.02,t,-.3),H(-.02,t,.2),H(.03,t,.98)],i=[H(-.98,t-.001,.36),H(-.4,t-.001,.36),H(.4,t-.001,.41),H(.98,t-.001,.4)];Hl(e,Vl(-.4,-.06,.62,.7),q,`#dcd0b8`,.004),Hl(e,Vl(.36,-.06,.6,.78),q,`#d6c8ae`,.004),Kl(e,i,.075,{paint:`#5b5862`}),Kl(e,r,.14,{paint:`#55525c`});for(let n of[-1,1])for(let r=0;r<22;r++)Math.abs(-.8+r*.076-.38)>.06&&e.add(I(),`#f3e6b8`,V(-.012+n*.034,t+.0022,-.8+r*.076,[.003,.001,.028]));Zp(e,-.22,-.66);for(let[t,n,r]of[[-.62,-.33,.34],[-.46,-.37,.42],[-.3,-.36,.3]]){let i=Ul(e,t,q,n,{w:.14,d:.08,h:r,wall:`#f4ecdc`,glass:`#7fa8c4`,top:`none`});e.add(R(3),`#e6d8bc`,V(t,i,n+.038,[.08,.035,.012]))}e.footprint(`structure`,()=>ou(e,-.4,q,-.27,{w:.34,h:.05,d:.05,n:11,wall:`#fbf5e8`,dark:`#ffd98a`,lit:!0})),e.footprint(`structure`,()=>{for(let t=0;t<9;t++){let n=(t-4)/4,r=-.42+n*.215,i=-.12+n*n*.055,a=.24-Math.abs(n)*.03;e.group(V(r,q,i,1,[0,-n*.42,0]),()=>{e.add(Z(.058,a,.07,.002),`#efdcb4`,V(0,a/2,0));for(let t=0;t<6;t++)for(let n of[-1,1])e.add(I(),`#5f8fae`,V(n*.013,.04+t*.032,.0355,[.014,.02,.002]),`glass`);e.add(Z(.062,.01,.076,.002),`#c9805a`,V(0,a+.004,0))})}e.add(Z(.1,.28,.08,.003),`#f4e4c0`,V(-.42,q+.14,-.115));for(let t=0;t<7;t++)for(let n=-1;n<2;n++)e.add(I(),`#5f8fae`,V(-.42+n*.028,q+.045+t*.032,-.074,[.016,.02,.002]),`glass`);su(e,-.42,q+.28,-.115,.034,`#5f9a84`,{drum:`#f4e4c0`}),ou(e,-.42,q,-.055,{w:.24,h:.04,d:.03,n:8,wall:`#f8ecd0`,dark:`#ffd98a`,lit:!0})}),Cs(e,Tl(e,-.38,.13,.24,.125,2),q,`#3f9fd0`,{paint:`#f1e4c6`,width:.03}),Wp(e,-.38,.12),Qp(e,-.5,.6),e.footprint(`structure`,()=>e.group(V(-.25,q,.6,1.15,[0,-.25,0]),()=>{let t=`#e0b060`;e.add(Z(.12,.014,.05,.002),`#cfa052`,V(0,.007,0)),e.add(Z(.075,.03,.03,.008),t,V(-.018,.028,0));for(let n of[-1,1])e.add(Z(.05,.013,.011,.003),t,V(.036,.021,n*.013));e.add(Z(.026,.038,.034,.004),`#2f6fb0`,V(.019,.055,0)),e.add(X(),`#e8bc74`,V(.029,.058,0,[.01,.013,.0105]));for(let t=0;t<4;t++)e.add(I(),`#f2c84a`,V(.019,.043+t*.008,0,[.027,.003,.035]))})),e.footprint(`structure`,()=>{e.add(F(.62,1,4),`#d9b070`,V(-.3,q+.085,.76,[.015,.17,.015],[0,Math.PI/4,0])),e.add(R(4),`#f2c84a`,V(-.3,q+.17,.76,[.0095,.018,.0095],[0,Math.PI/4,0]),`glass`)}),e.footprint(`structure`,()=>{for(let t=0;t<12;t++){let n=-.75+t/11*1.5,r=.3,i=.3+Math.sin(n)*r,a=-.76+Math.cos(n)*r,o=.4+t/11*.12;e.group(V(i,q,a,1,[0,n,0]),()=>{e.add(I(),`#a87238`,V(0,o/2,0,[.045,o,.05]));for(let t=0;t<15;t++)(t+1)*.029<o-.02&&e.add(I(),`#d89a50`,V(0,.028+t*.029,.0255,[.0445,.016,.002]),`glass`);e.add(I(),`#5a3a22`,V(0,o-.012,.0262,[.046,.022,.002]))})}}),e.footprint(`structure`,()=>e.group(V(.14,q,-.33),()=>{e.add(Z(.05,.25,.05,.002),`#c4764c`,V(0,.125,0)),e.add(Z(.056,.04,.056,.002),`#f6ead2`,V(0,.268,0)),e.add(I(),`#5a4030`,V(0,.268,.0285,[.036,.026,.002])),e.add(R(4),`#5f9a84`,V(0,.288,0,[.036,.075,.036],[0,Math.PI/4,0]))})),Zs(e,`sketchfab/tokyo_tower.glb`,.25,.36,.04,.72,.3,{tint:`#9a6a40`,glow:`#c98a34`})||zc(e,.25,q,.04,{h:.5,base:.09,paint:`#8c6f4e`,accent:`#c9ab80`});for(let[t,n,r]of[[.42,0,0],[.54,.02,0]])kl(e,t,q,n,{w:.11,d:.09,floors:4,h:.17,bays:3,kind:`flat`,wall:`#f0e2c6`,roof:`#fff8e8`,ry:r,awning:`#2f5f9f`,shop:!0,door:`#2f4f7f`}),e.add(Hp(.78),`#55708a`,V(t,q+.19,n,[.075,.04,.062]));Jp(e,.45,.15),Gp(e,.6,-.24),Mc(e,.68,.22,.2,{rim:`#f4f6fa`,pods:`capsule`,gondolas:[`#f4f6fa`],count:16,speed:.1,frameColor:`#f4f6fa`}),e.footprint(`structure`,()=>e.group(V(.3,q,.56,1.15,[0,-.15,0]),()=>{let t=`#ffffff`;e.add(Z(.08,.055,.11,.002),t,V(0,.0275,-.01));for(let t of[-1,1]){e.add(Z(.056,.005,.118,.002),`#ff9ec4`,V(t*.022,.071,-.01,1,[0,0,-t*.66]));for(let n=0;n<3;n++)e.add(I(),`#ff9ec4`,V(t*.0405,.03,-.045+n*.032,[.002,.026,.012]),`glass`)}e.add(Z(.03,.09,.03,.002),t,V(0,.045,.05)),e.add(R(4),`#ff9ec4`,V(0,.09,.05,[.024,.055,.024],[0,Math.PI/4,0])),e.add(I(),`#d8486a`,V(0,.02,.066,[.016,.036,.002]));for(let t of[-1,1])e.add(X(),`#ff3f7a`,V(t*.0036,.066,.066,[.0055,.0055,.002]),`glass`);e.add(R(3),`#ff3f7a`,V(0,.0635,.066,[.0085,.011,.002],[Math.PI,0,0]),`glass`)})),Q(e,q,[[.29,.665,1.57,`#26262b`],[.34,.68,2,`#ffd23f`],[.24,.68,.6,`#3cc9b7`]],1.3),e.group(V(.312,q,.665,1.3,[0,-1.57,0]),()=>{jl(e,{jacket:`#ffffff`}),e.add(R(10),`#ffffff`,V(0,0,0,[.014,.028,.014]))}),Yp(e,.52,.56),$p(e,.19,.83),Xp(e,.1,-.12,[`#ff3f7a`,`#ffd23f`,`#3fd0ff`],.16),Xp(e,-.13,-.26,[`#ffd23f`,`#ff6a2e`,`#ffd23f`],.18),Xp(e,-.12,.47,[`#3fd0ff`,`#ffffff`,`#3fd0ff`],.13),Xp(e,.12,.3,[`#7cff6a`,`#ffffff`,`#ff3f7a`],.13);let a=e=>r.map(n=>H(n.x+e,t+.002,n.z*.86)),o=G.model(e=>{e.add(Z(.15,.018,.034,.004),`#ffffff`,V(0,.018,0)),e.add(Z(.11,.014,.03,.004),`#26384a`,V(-.006,.033,0),`glass`),e.add(Z(.106,.004,.028,.002),`#ffffff`,V(-.006,.041,0));for(let t of[-.055,.055])e.add(F(1,1,10),`#26262b`,V(t,.0085,0,[.0085,.036,.0085],[Math.PI/2,0,0]));for(let t of[-1,1])e.add(I(),`#fff6d2`,V(.0755,.02,t*.011,[.002,.005,.006]),`glass`)});Jl(e,G.model(e=>Wl(e,`#ffd23f`,{kind:`taxi`})),a(-.05),{speed:.12}),Jl(e,o,a(.05).reverse(),{speed:.09}),Jl(e,G.model(e=>Gl(e,`#8a3fb0`,2,`#ffd23f`)),a(.018).reverse(),{speed:.075}),Jl(e,G.model(e=>Wl(e,`#e2345f`,{kind:`sport`})),i.map(e=>H(e.x*.88,t+.002,e.z+.018)),{speed:.13});let s=[];for(let e=0;e<34;e++){let t=e%2?1:-1;s.push([-.012+t*(.088+Y(e,1)*.02),-.5+Y(e,2)*.8,Y(e,3)*6.28,[`#e2345f`,`#2b78c4`,`#ffd23f`,`#3cc9b7`,`#ffffff`,`#f47a2c`][e%6]])}Q(e,q+.004,s,1.15),Q(e,q+.002,[[-.42,.285,-1.4,`#ffd23f`],[-.36,.29,-1.7,`#e2345f`],[-.3,.285,-1.5,`#2b78c4`],[-.26,.55,2,`#ffffff`],[-.36,.7,.5,`#f47a2c`],[.16,.91,-1.6,`#3cc9b7`],[.22,.915,-1.5,`#f05a3c`]],1.2);for(let t=0;t<12;t++)for(let n of[-1,1]){let r=-.55+t*.12;Math.abs(r-.38)<.08||n>0&&r>.72||(t%2?zl(e,-.012+n*.1,q,r,.15+Y(t,n+2)*.05,t*3+n):Ml(e,-.012+n*.086,q,r,.085))}for(let[t,n]of[[-.62,.24],[-.52,.29],[-.18,.27],[-.64,0],[-.7,.5],[.44,.74],[.7,.55]])zl(e,t,q,n,.17,Math.round(t*40)+50);let c=[$(r,.13),$(i,.06)];iu(e,200,[-.93,.93,-.8,.93],(t,n,r)=>{if(r%5==0)gc(e,t,q,n,.1+Y(r,1)*.05);else if(r%5==1)hc(e,t,q,n,.022+Y(r,2)*.015,`#d08a5a`);else for(let i=0;i<3;i++)e.add(X(),[`#a8a860`,`#b8b070`,`#8f9a56`][i],V(t+(i-1)*.013,q+.007,n+i%2*.01,.011+wl(r,i)*.005))},{seed:7,gap:.075,clear:.02,keep:(e,t)=>c.every(n=>n(e,t))&&n(e,t)<.01&&!(Math.abs(e)<.72&&t>-.42&&t<.33)&&!(e>.05&&e<.32&&t>.72)})}function Wp(e,t,n){e.part(()=>{let e=new Kt,t=new Zt({color:`#ffffff`,emissive:`#dff2ff`,transparent:!0,opacity:.82,roughness:.4}),n=new At(.0015,.0045,1,5).translate(0,.5,0),r=Array.from({length:22},(r,i)=>{let a=new v(n,t),o=i/22*Math.PI*2;return a.position.set(Math.cos(o)*.15,0,Math.sin(o)*.055),e.add(a),a}),i=new v(n,t);return i.scale.set(1.8,.2,1.8),e.add(i),{object:e,update:e=>{t.emissiveIntensity=.1+ka.value*.6;let n=.55+.45*Math.sin(e*.5);r.forEach((t,r)=>{t.scale.y=.02+n*.09*(.55+.45*Math.sin(e*2.4+r*.57)),t.rotation.z=Math.sin(e*1.6+r*.3)*.25}),i.scale.y=.05+.15*Math.max(0,Math.sin(e*.9))}}},V(t,q+.012,n))}function Gp(e,t,n){let r=.135;e.footprint(`structure`,()=>{e.add(F(1,1,28),`#8a8f98`,V(t,q+.015,n,[r*.95,.03,r*.95]));for(let i=0;i<14;i++){let a=i/14*6.283;e.add(I(),`#ffe9b0`,V(t+Math.cos(a)*r*.95,q+.015,n+Math.sin(a)*r*.95,[.004,.016,.03],[0,-a,0]),`glass`)}}),e.part(()=>{let e=qp(),t=new v(new Xe(r,36,24),e);return{object:t,update:n=>{t.rotation.y=Math.sin(n*.35)*.55,e.emissiveIntensity=.12+ka.value*.75}}},V(t,q+r*.86,n))}var Kp;function qp(){if(Kp)return Kp;let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#ffcf2e`,t.fillRect(0,0,1024,512);let[n,r]=[256,190];t.fillStyle=`#4a2a14`;for(let e of[-1,1])t.beginPath(),t.ellipse(n+e*48,r-34,17,29,0,0,Math.PI*2),t.fill();t.fillStyle=`#ffffff`;for(let e of[-1,1])t.beginPath(),t.arc(n+e*48+5,r-46,6,0,Math.PI*2),t.fill();t.fillStyle=`#7a2a1c`,t.beginPath(),t.moveTo(n-84,r+22),t.quadraticCurveTo(n,r+130,n+84,r+22),t.quadraticCurveTo(n,r+46,n-84,r+22),t.fill(),t.fillStyle=`rgba(255,120,90,0.55)`;for(let e of[-1,1])t.beginPath(),t.ellipse(n+e*100,r+8,22,14,0,0,Math.PI*2),t.fill();let i=new y(e);return i.colorSpace=Et,Kp=new Zt({map:i,emissiveMap:i,emissive:`#ffffff`,emissiveIntensity:.12,roughness:.5}),Kp}function Jp(e,t,n){e.footprint(`structure`,()=>e.group(V(t,q,n),()=>{e.add(F(1,1,12),`#c8b48a`,V(0,.01,0,[.03,.02,.03])),e.add(F(1,1,6),`#c9a24a`,V(0,.06,0,[.005,.1,.005])),e.add(zt(),`#2f5fb8`,V(0,.165,0,[.058,.062,.058]),`solid`),e.add(F(.35,1,14),`#2f5fb8`,V(0,.115,0,[.036,.03,.036],[Math.PI,0,0]));for(let t=0;t<10;t++){let n=t/10*6.283;e.add(X(),`#f2c84a`,V(Math.cos(n)*.057,.158,Math.sin(n)*.057,[.009,.006,.009]),`glass`),e.add(F(1,1,3),`#f2c84a`,U(new P(Math.cos(n)*.057,.172,Math.sin(n)*.057),new P(Math.cos(n)*.02,.223,Math.sin(n)*.02),.002))}}))}function Yp(e,t,n){let r=`#4fc0c4`;e.footprint(`structure`,()=>e.group(V(t,q,n,1,[0,-.25,0]),()=>{e.add(Z(.26,.09,.06,.002),`#f8d8c0`,V(0,.045,-.055)),e.add(Z(.275,.007,.092,.002),r,V(0,.094,-.045)),e.add(Z(.26,.005,.022,.001),`#fff8ec`,V(0,.047,-.015));for(let t=0;t<2;t++)for(let n=0;n<7;n++){let r=-.111+n*.037;e.add(I(),[`#e2542c`,`#2f86b8`][(n+t)%2],V(r-.008,.02+t*.047,-.0245,[.011,.032,.002])),e.add(I(),`#bfe0f0`,V(r+.007,.024+t*.047,-.0245,[.013,.016,.002]),`glass`)}for(let t=0;t<14;t++)e.add(I(),r,V(-.127+t*.0195,.057,-.0045,[.0016,.018,.0016]));e.add(I(),r,V(0,.066,-.0045,[.26,.0025,.0025]))})),Cs(e,Tl(e,t+0,n+.085,.085,.042,1,28),q,K.pool,{paint:`#fff4e0`,width:.014});for(let[r,i,a]of[[-.115,.075,`#e2542c`],[.11,.05,`#ffd23f`]])Nl(e,t+r,q,n+i,a,.95);Xp(e,t-.13,n+.01,[`#ff6a2e`,`#4fc0c4`,`#ffd23f`],.15)}function Xp(e,t,n,r,i){e.footprint(`prop`,()=>e.group(V(t,q,n),()=>{for(let t of[-1,1])e.add(I(),`#6a6f78`,V(t*.014,i/2,0,[.004,i,.004]));r.forEach((t,n)=>{let r=[.06,.044,.052][n%3],a=i-.018-n*.034;e.add(Z(r+.006,.03,.01,.002),`#3a3444`,V(0,a,0)),e.add(I(),t,V(0,a,.0055,[r,.024,.002]),`glass`);for(let t=0;t<3;t++)e.add(I(),`#3a3444`,V((t-1)*r*.26,a,.007,[r*.13,.011,.001]))});for(let t=0;t<6;t++)e.add(X(),`#fff3c0`,V(.038,i-.01-t*.018,.002,.0042),`glass`);e.add(R(5),`#ffd23f`,V(0,i,0,[.012,.03,.005]),`glass`)}))}function Zp(e,t,n){e.footprint(`structure`,()=>{e.group(V(t,q,n),()=>{let t=.78;e.add(F(1,1,12),`#e9e4da`,V(0,t/2,0,[.035,t,.035]));for(let n=0;n<3;n++){let r=n/3*Math.PI*2;e.add(L(.02,t*.55,.05,.006),`#ddd6c8`,V(Math.cos(r)*.04,t*.27,Math.sin(r)*.04,1,[0,-r,0]))}e.add(F(1,.8,16),`#e9e4da`,V(0,.81,0,[.09,.06,.09])),e.add(F(1,1,16),K.windowBlue,V(0,.8500000000000001,0,[.095,.03,.095]),`glass`),e.add(F(.8,1,16),`#e9e4da`,V(0,.88,0,[.085,.03,.085])),e.add(F(1,1,6),`#d8d8de`,V(0,.98,0,[.008,.18,.008])),e.add(zt(),K.red,V(0,1.08,0,.012),`glass`)})})}function Qp(e,t,n){e.footprint(`structure`,()=>{e.add(Qe(),`#26232b`,V(t,q,n,[.3,.3,.3],[0,Math.PI/4,0]));for(let r=1;r<9;r++){let i=r/9;e.add(Qe(),`#e8b86a`,V(t,q+.3*i-.003,n,[.3*(1-i)+.008,.006,.3*(1-i)+.008],[0,Math.PI/4,0]),`glass`)}}),e.part(()=>{let e=new E({color:`#fff4c2`,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),t=new v(new At(.006,.012,1,8,1,!0).translate(0,.5,0),e);return t.scale.set(1,1.1,1),{object:t,update(){e.opacity=ka.value*.85,t.visible=ka.value>.02}}},V(t,q+.3,n))}function $p(e,t,n){let r=.3,i=.22;e.footprint(`prop`,()=>{e.group(V(t,q,n),()=>{for(let t of[-1,1])e.add(L(.016,.238,.016,.004),`#d8d8de`,V(t*.06,.238/2,-.014));e.add(R(5),K.red,V(0,.382,0,[.024,.05,.01])),e.add(R(5),`#ffd23f`,V(0,.38,.002,[.016,.04,.01]),`glass`)}),e.part(()=>({object:new v(new O(r,i),tm())}),V(t,q+.15+i/2,n+.002),{halfX:r/2,halfZ:.02})})}var em;function tm(){if(em)return em;let e=document.createElement(`canvas`);e.width=512,e.height=376;let t=e.getContext(`2d`),n=e=>{t.beginPath(),t.moveTo(256,e),t.quadraticCurveTo(470,120,512-e,188),t.quadraticCurveTo(470,256,256,376-e),t.quadraticCurveTo(42,256,e,188),t.quadraticCurveTo(42,120,256,e),t.closePath()};n(2),t.fillStyle=`#d42a2a`,t.fill(),n(14),t.fillStyle=`#fbfaf3`,t.fill(),t.textAlign=`center`,t.textBaseline=`middle`,`WELCOME`.split(``).forEach((e,n)=>{let r=256+(n-3)*40;t.beginPath(),t.arc(r,128,18,0,Math.PI*2),t.fillStyle=`#e7e7ea`,t.fill(),t.lineWidth=3,t.strokeStyle=`#9a9aa4`,t.stroke(),t.fillStyle=`#c8202a`,t.font=`bold 24px Arial, sans-serif`,t.fillText(e,r,130)}),t.fillStyle=`#1d4fa8`,t.font=`italic bold 28px Georgia, serif`,t.fillText(`to Fabulous`,256,172),t.fillStyle=`#d42a2a`,t.font=`bold 64px Arial Black, Arial, sans-serif`,t.fillText(`LAS VEGAS`,256,224),t.fillStyle=`#1d4fa8`,t.font=`bold 22px Arial, sans-serif`,t.fillText(`N E V A D A`,256,270);let r=new y(e);return r.colorSpace=Et,em=new Zt({map:r,emissiveMap:r,emissive:`#ffffff`,emissiveIntensity:.35,roughness:.6,alphaTest:.5,transparent:!1,side:2}),em}var nm={miami:bf,NY:$f,madrid:hf,granada:xd,hyeres:ld,antibes:_u,cannes:ed,scotland:Sp,dakhla:dd,lisbon:Jd,santiago:yp,patagonia:gp,buenos_aires:$u,joshua_tree:Id,oahu:sp,orange_county:mp,la_ventana:Gd,denver:Ou,montana:Df,mystery:qf,roatan:Wd,tokyo:Lp,london:nf,brussels:Gu,amsterdam:uu,vegas:Up,montreal:Af,iceland:jd,switzerland:jp,seoul:Cp,chiang_mai:td,bangkok:yu,hong_kong:wd,boulder:Vu,munich:Bf,austria:lu,mumbai:jf,nepal:Jf},rm=new Map,im=new WeakMap;function am(e){return e in nm}function om(e,t){let n=nm[e];if(!n)return null;let r=t?.detail??(se&&Xa===`full`),i=(t?.snow===void 0?e:`${e}:${t.snow?`snow`:`summer`}`)+(r?``:`:plain`),a=rm.get(i);if(!a){let o=new G(e);n(o,t),ml(o),_l(o),rl(o),r&&o.detail&&il(o),a={template:o.template(),refs:0},rm.set(i,a)}a.refs++;let o=Qo(a.template);return im.set(o,i),o}function sm(e){let t=im.get(e);if(t===void 0)return;im.delete(e);let n=rm.get(t),r=new Set(n?.template.meshes.map(e=>e.geometry));if(e.object.traverse(e=>{let t=e.geometry;t&&!r.has(t)&&t.dispose()}),e.object.removeFromParent(),!(!n||--n.refs>0)){for(let e of n.template.meshes)e.geometry.dispose();rm.delete(t)}}var cm=1.25,lm=q+.002;function um(e){let t=new ze(e.map(e=>e.clone().set(e.x,-e.y))),n=new ve(t,1);n.rotateX(-Math.PI/2),n.translate(0,lm,0);let r=n.attributes.position,i=new Float32Array(r.count*2);for(let e=0;e<r.count;e++)i[e*2]=(r.getX(e)+cm)/(2*cm),i[e*2+1]=(cm-r.getZ(e))/(2*cm);return n.setAttribute(`uv`,new ke(i,2)),n}var dm=new P(0,Math.sin(xo),Math.cos(xo)),fm=new P(0,Math.cos(xo),-Math.sin(xo));function pm(e){let t=-e.bottom*Math.cos(xo)/Math.sin(xo),n=[],r=new P;for(let[i,a]of[[0,1],[1,1],[0,0],[1,0]])r.set((i-e.centerX)*e.width,0,0).addScaledVector(fm,e.bottom+(1-a)*e.height).addScaledVector(dm,t),n.push(r.x,r.y,r.z);let i=new x;return i.setAttribute(`position`,new ke(new Float32Array(n),3)),i.setAttribute(`uv`,new ke(new Float32Array([0,0,1,0,0,1,1,1]),2)),i.setIndex([0,1,2,2,1,3]),i}var mm=1.8,hm=1.1,gm=new A(`#f0dcaa`),_m=new A(`#b8f1e6`),vm=new A(`#ffffff`);function ym(e){if(e?.length){let t=[];for(let n=0;n<e.length;n+=2)t.push(new z(e[n],-e[n+1]));return t}return Array.from({length:32},(e,t)=>new z(Math.cos(t/32*Math.PI*2)*.95,Math.sin(t/32*Math.PI*2)*.95))}var bm=(e,t)=>e.map(e=>e.clone().multiplyScalar(t));function xm(e,t){let n=new ve(e,1);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function Sm(e,t,n){let r=new ze(e);return r.holes.push(new b(bm(e,1-t).reverse())),xm(r,n)}var Cm=new Map;function wm(e,t){let n=Cm.get(e);if(!n){let r=ym(t);n={shallows:xm(new ze(bm(r,1.08)),.012),sand:xm(new ze(bm(r,.8)),.016),ring:Sm(r,.05,.02)},Cm.set(e,n)}return n}function Tm(e){return new E({color:e,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}var Em=class{object=new Kt;shallows;sand;ripple;splash;risen;shown=0;phase;constructor(e,t){let n=wm(e,t);this.shallows=new v(n.shallows,Tm(_m.clone())),this.sand=new v(n.sand,Tm(gm.clone())),this.ripple=new v(n.ring,Tm(vm.clone())),this.splash=new v(n.ring,Tm(vm.clone())),this.splash.visible=!1;for(let e of[this.shallows,this.sand,this.ripple,this.splash])e.renderOrder=1,this.object.add(e);let r=0;for(let t of e)r=(r*31+t.charCodeAt(0))%997;this.phase=r/97,this.object.position.y=.1}rise(){this.risen=0,this.splash.visible=!0}sink(){this.risen=void 0,this.shown=0,this.splash.visible=!1}get idle(){return this.risen!==void 0&&this.risen>1.1}update(e,t,n){let r=e+this.phase;if(this.risen===void 0){this.object.visible=!0,this.shown=Math.min(1,this.shown+t*2);let e=.5+.5*Math.sin(r*2.4);this.paint(this.shallows,_m,n,(.4+.15*e)*this.shown),this.paint(this.sand,gm,n,(.45+.25*e)*this.shown);let i=r/mm%1;this.ripple.scale.set(1+i*.35,1,1+i*.35),this.paint(this.ripple,vm,n,.55*(1-i)*Math.min(1,i*6)*this.shown);return}this.risen+=t;let i=Math.min(1,this.risen/hm),a=Math.max(0,1-i*3);this.paint(this.shallows,_m,n,.5*a),this.paint(this.sand,gm,n,.6*a),this.ripple.material.opacity=0;let o=1-(1-i)**3;this.splash.scale.set(1+o*.6,1,1+o*.6),this.paint(this.splash,vm,n,.9*(1-i)),this.object.visible=i<1}paint(e,t,n,r){e.material.color.copy(t).multiply(n),e.material.opacity=r,e.visible=r>.003}dispose(){for(let e of[this.shallows,this.sand,this.ripple,this.splash])e.material.dispose();this.object.removeFromParent()}};function Dm(e){let t=1-(1-e)**3,n=1+2.9*(e-1)**3+1.9*(e-1)**2;return[-.35*(1-t),.12+.88*n,.9+.1*t]}async function Om(){try{let e=await fetch(`./islands/manifest.json`,{cache:`no-cache`});return e.ok?await e.json():{}}catch{return{}}}var km=new E({visible:!1}),Am=.42,jm=new Map,Mm=class{root=new Kt;list=[];onBuild;lastCenter=NaN;rest=0;ready=!1;build(t,n,r={}){this.dispose();for(let i of t){let t=new Kt;t.position.set(i.x,0,i.z);let a=i.width*.95,o=new v(new At(i.radius*1.05,i.radius*1.05,a,12),km);o.position.y=a/2-.2,o.userData={kind:`island`},t.add(o);let s={slot:i,group:t,hitProxy:o,labelAnchor:new P(i.x,0,i.z+i.radius*1.08),hover:0,hovered:!1};o.userData.island=s;let c=Ao(i.city),l=n[c];if(!e&&am(c)){s.recipe=c;let e=c===`boulder`||c===`denver`?`${c}${Fo(i.city)?`-snow`:``}`:c;r[e]?s.picture={name:e,info:r[e]}:Za===0&&this.placeSprite(s),Za>0&&(s.picture={name:e,info:r[e]??{width:0,height:0,centerX:0,bottom:0}})}else l?qo(l.file).then(e=>this.placeModel(s,e.scene.clone(!0),l.scale??1,l.yOffset??0,l.rotationY??0)).catch(()=>this.placeSprite(s)):this.placeSprite(s);this.root.add(t),this.list.push(s)}}pickTargets(){return this.list.map(e=>e.hitProxy)}update(e,t,n,r,i){Ia(t,r);for(let e of jm.values())e.material.opacity=e.material.alphaMap?Am*(1-.7*r):0;let a=i.maxZ-i.minZ,o=(i.minZ+i.maxZ)/2,s=(e,t)=>e.slot.z+e.slot.radius>i.minZ-a*t&&e.slot.z-e.slot.radius<i.maxZ+a*t,c=e=>e.hovered?-1:Math.abs(e.slot.z-o);this.rest=Math.abs(o-this.lastCenter)<.001?this.rest+e:0,this.lastCenter=o;let l=[];for(let i of this.list){let a=+!!i.hovered;i.hover=oe.damp(i.hover,a,12,e);let o=1+i.hover*.06;i.group.scale.setScalar(o),i.sprite&&this.paintSprite(i,n,r),i.rise!==void 0&&this.raise(i,e),i.built?.update(t,e),Za===0?i.picture&&!i.sprite&&!i.picture.loading&&s(i,2)&&this.placePicture(i):i.picture&&s(i,1.5)&&(i.sandbar||(i.sandbar=new Em(i.picture.name,i.picture.info.shore??null),i.sandbar.object.scale.setScalar(i.slot.radius),i.group.add(i.sandbar.object)),i.sandbar.idle||i.sandbar.update(t,e,n)),i.recipe&&s(i,.75)&&l.push(i)}l.sort((e,t)=>c(e)-c(t)),l.length=Math.min(l.length,Za);let u=new Set(l);for(let e of this.list)e.built&&(Za===1/0?!s(e,1.5):!u.has(e))&&(sm(e.built),e.built=void 0,e.rise=void 0,e.sandbar?.sink(),e.sprite&&(e.sprite.visible=!0));let d=this.ready&&this.rest>=no?l.find(e=>!e.built):void 0;d&&(this.onBuild?.(d.slot.city.name,this.list.filter(e=>e.built).map(e=>e.slot.city.name)),this.placeBuilt(d,d.recipe))}async placePicture(e){let t=e.picture;t.loading=!0;let n=await Wo(`./islands/${t.name}.webp`).catch(()=>null);if(!n||!this.list.includes(e))return;t.day=n;let r=new E({map:n,transparent:!0,alphaTest:.1,toneMapped:!1,fog:!0}),i=new v(pm(t.info),r);i.scale.setScalar(e.slot.radius),i.visible=!e.built,e.sprite=i,e.group.add(i)}raise(e,t){e.rise=Math.min(hm,e.rise+t);let n=e.built?.object;if(!n)return void(e.rise=void 0);let[r,i,a]=Dm(e.rise/hm),o=e.slot.radius;n.position.y=r*o,n.scale.set(o*a,o*i,o*a),e.rise>=1.1&&(e.rise=void 0)}paintSprite(e,t,n){let r=e.sprite.material,i=e.picture;if(!i?.day)return void r.color.copy(t);n>.5&&!i.night&&!i.nightLoading&&(i.nightLoading=!0,Wo(`./islands/${i.name}-night.webp`).then(e=>i.night=e).catch(()=>{}));let a=n>.5&&i.night?i.night:i.day;r.map!==a&&(r.map=a,r.needsUpdate=!0),a===i.night?r.color.setRGB(1,1,1):r.color.copy(t)}layShadows(e,t,n){let r=jm.get(t);if(!r){let e=new E({color:`#14213a`,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2});r={geometry:um(n),material:e},jm.set(t,r),Wo(`./islands/${t}-shadow.webp`).then(t=>{e.alphaMap=t,e.needsUpdate=!0}).catch(()=>{})}let i=new v(r.geometry,r.material);i.renderOrder=1,e.add(i)}async placeSprite(e){let t=await Uo(e.slot.city.islandImg),n=new kt({map:t,alphaTest:.5,toneMapped:!1,fog:!0}),r=new vt(n),i=t.image,a=e.slot.width;r.scale.set(a,a*i.height/i.width,1),r.center.set(.5,.1),e.sprite=r,e.group.add(r)}placeBuilt(e,t){let n=om(t,t===`boulder`||t===`denver`?{snow:Fo(e.slot.city)}:void 0);if(!n)return this.placeSprite(e);!$a&&e.picture&&n.shore&&this.layShadows(n.object,e.picture.name,n.shore),n.object.scale.setScalar(e.slot.radius),e.group.add(n.object),e.built=n,e.sprite&&(e.sprite.visible=!1),e.sandbar&&(e.sandbar.rise(),e.rise=0,this.raise(e,0))}placeModel(e,t,n,r,i){t.rotation.y=i,t.updateMatrixWorld(!0);let a=new Yt().setFromObject(t),o=a.getSize(new P),s=e.slot.width*.92*n/Math.max(o.x,o.z,.001);t.scale.multiplyScalar(s),t.updateMatrixWorld(!0),a.setFromObject(t);let c=a.getCenter(new P);t.position.x-=c.x,t.position.z-=c.z,t.position.y+=-a.min.y-.18+r,t.traverse(e=>{let t=e;t.isMesh&&(t.userData.kind=`island-model`)}),e.group.add(t)}dispose(){for(let e of this.list)e.built&&sm(e.built),e.hitProxy.geometry.dispose(),e.sprite?.material.dispose(),e.sprite instanceof v&&e.sprite.geometry.dispose(),e.sandbar?.dispose(),this.root.remove(e.group);this.list.length=0}},Nm=`
uniform float uTime;
attribute float aDist;
varying float vDist;
${h}
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  world.y = waveHeight(world.xz, uTime) + 0.025;
  vDist = aDist;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,Pm=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;
varying float vDist;
void main() {
  float phase = fract(vDist / 0.6 - uTime * 0.15);
  if (phase > 0.5) discard;
  gl_FragColor = vec4(uColor, uOpacity);
}
`,Fm=class{mesh;constructor(){this.mesh=new v(new x,new Fe({vertexShader:Nm,fragmentShader:Pm,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uColor:{value:new A(`#ffffff`)},uOpacity:{value:.55}}})),this.mesh.frustumCulled=!1}build(e,t){let n=[],r=[],i=[],a=.07,o=e.every(t=>t.x===e[0].x);for(let s=0;s<e.length-1;s++){let c=e[s],l=e[s+1],u;if(l.crossesYear){let e=t.find(e=>e.z>c.z&&e.z<l.z),n=e?e.z+1:(c.z+l.z)/2;u=o?[[l.x,n],[l.x,l.z]]:[[c.x,c.z],[c.x,n],[l.x,n],[l.x,l.z]]}else u=[[c.x,c.z],[l.x,l.z]];o?l.crossesYear||Im(u,0,c.radius*1.08+2.4):Im(u,0,c.radius*.85),Im(u,u.length-1,l.radius*.85);let d=0;for(let e=0;e<u.length-1;e++){let[t,o]=u[e],[s,c]=u[e+1],l=Math.hypot(s-t,c-o);if(l<.001)continue;let f=Math.max(1,Math.ceil(l/.4)),p=-(c-o)/l*a,m=(s-t)/l*a,h=n.length/3;for(let e=0;e<=f;e++){let i=e/f,a=t+(s-t)*i,u=o+(c-o)*i;n.push(a-p,0,u-m,a+p,0,u+m),r.push(d+l*i,d+l*i)}for(let e=0;e<f;e++){let t=h+e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}d+=l}}let s=new x;s.setAttribute(`position`,new ke(new Float32Array(n),3)),s.setAttribute(`aDist`,new ke(new Float32Array(r),1)),s.setIndex(i),this.mesh.geometry.dispose(),this.mesh.geometry=s}update(e,t,n){let r=this.mesh.material.uniforms;r.uTime.value=e,r.uOpacity.value=t,r.uColor.value.setRGB(1-n,1-n*.45,1-n*.45)}};function Im(e,t,n){let r=t===0?1:t-1,[i,a]=e[t],[o,s]=e[r],c=Math.hypot(o-i,s-a),l=Math.min(n/Math.max(c,.001),.45);e[t]=[i+(o-i)*l,a+(s-a)*l]}var Lm={offset:.68,repeat:.32},Rm={offset:.025,repeat:.17},zm=class{world;root=new Kt;clouds=[];cloudTex=null;shadowTex=null;cloudAspect=.5;shadowAspect=.3;shadowGeometry=new O(1,1).rotateX(-Math.PI/2);scale=1;setScale(e){this.scale=e}constructor(e){this.world=e,Uo(`images/cloud.png`).then(t=>{let n=t.image;this.cloudTex=t.clone(),this.cloudTex.repeat.set(1,Lm.repeat),this.cloudTex.offset.set(0,Lm.offset),this.shadowTex=t.clone(),this.shadowTex.repeat.set(1,Rm.repeat),this.shadowTex.offset.set(0,Rm.offset),this.cloudTex.needsUpdate=this.shadowTex.needsUpdate=!0,this.cloudAspect=n.height*Lm.repeat/n.width,this.shadowAspect=n.height*Rm.repeat/n.width;let r=e.visibleBounds();for(let e=0;e<5;e++)this.spawn(-r.halfX+Math.random()*r.halfX*2)})}update(e,t){if(!this.cloudTex)return;Math.random()<f.cloudSpawnChance*60*e&&this.spawn();let n=this.world.visibleBounds(),r=this.world.sunDir;for(let i=this.clouds.length-1;i>=0;i--){let a=this.clouds[i],o=a.sprite.position;o.x-=a.speed*e,a.sprite.material.color.copy(t),a.shadow.position.set(o.x-r.x/r.y*o.y,.1,o.z-r.z/r.y*o.y),o.x<-n.halfX-8*this.scale&&(this.root.remove(a.sprite,a.shadow),a.sprite.material.dispose(),a.shadow.material.dispose(),this.clouds.splice(i,1))}}spawn(e){if(!this.cloudTex||!this.shadowTex)return;let t=this.world.visibleBounds(),n=new vt(new kt({map:this.cloudTex,transparent:!0,depthTest:!0,depthWrite:!0,alphaTest:.18,toneMapped:!1,fog:!1})),r=(2.2+Math.random()*2.4)*this.scale;n.scale.set(r,r*this.cloudAspect,1);let i=(2.6+Math.random()*1.4)*(.5+this.scale*.5);n.position.set(e??t.halfX+6*this.scale,i,t.minZ+Math.random()*(t.maxZ-t.minZ)),n.renderOrder=10;let a=new v(this.shadowGeometry,new E({map:this.shadowTex,transparent:!0,opacity:.45,depthWrite:!1,depthTest:!1,color:`#1f5560`}));a.scale.set(r*1.05,1,r*1.05*this.shadowAspect*1.6),a.renderOrder=1,this.root.add(n,a),this.clouds.push({sprite:n,shadow:a,speed:.35+Math.random()*.2})}},Bm=`'Outfit', 'Segoe UI', Arial, sans-serif`,Vm=64,Hm={title:{size:.84,weight:600,spacing:-.01,fill:[`#ffffff`,`#ffffff`],glow:.22},year:{size:.5,weight:500,spacing:.22,fill:[`#ffffff`,`#cfd6ff`],glow:.26},city:{size:.235,weight:600,spacing:.13,upper:!0,fill:[`#ffffff`,`#ffffff`],glow:.36}},Um=1.05,Wm=class{overlay;group=new Kt;texts=[];htmls=[];v=new P;night=!1;scale=1;constructor(e,t){this.overlay=e,this.night=t,this.group.name=`labels`,Promise.all([500,600].map(e=>document.fonts.load(`${e} 16px Outfit`))).then(()=>{for(let e of this.texts)this.paint(e)})}addTitle(e,t){this.spawn(`title`,e,new P(0,.45,t))}addYear(e,t){this.spawn(`year`,e,new P(0,.55,t))}addCity(e,t){return this.spawn(`city`,e,new P(t.x,.42*this.scale,t.z+(this.scale<1?.12:Um)))}addTooltip(e,t,n=0){return this.overlay.appendChild(e),this.htmls.push({el:e,anchor:t,offsetY:n}),e}setNight(e){if(this.night!==e){this.night=e;for(let e of this.texts)this.paint(e)}}clear(){for(let e of this.texts)this.group.remove(e.sprite),e.texture.dispose(),e.sprite.material.dispose();this.texts.length=0;for(let e of this.htmls)e.el.remove();this.htmls.length=0}update(e,t){let n=window.innerWidth,r=window.innerHeight;for(let e of this.texts)e.kind===`year`&&(e.sprite.position.y=e.anchor.y+Math.sin(Math.PI/2*t)*.06,e.sprite.material.rotation=Math.sin(Math.PI/2*t)*.008);for(let t of this.htmls){if(this.v.copy(t.anchor).project(e),!(this.v.z<1&&this.v.y>-1.4&&this.v.y<1.4)){t.el.style.visibility!==`hidden`&&(t.el.style.visibility=`hidden`);continue}let i=(this.v.x*.5+.5)*n,a=(-this.v.y*.5+.5)*r+t.offsetY;t.el.style.visibility=``,t.el.style.transform=`translate3d(${i.toFixed(1)}px, ${a.toFixed(1)}px, 0) translate(-50%, 0)`}}spawn(e,t,n){let r=document.createElement(`canvas`),i=new y(r);i.colorSpace=Et,i.minFilter=d,i.magFilter=m;let a=new kt({map:i,transparent:!0,depthTest:!0,depthWrite:!1,alphaTest:.04,toneMapped:!1,fog:!1,sizeAttenuation:!0}),o=new vt(a);o.position.copy(n),o.center.set(.5,.5),o.renderOrder=11,o.layers.set(1),this.group.add(o);let s={kind:e,text:t,sprite:o,texture:i,canvas:r,dpr:Math.min(2,window.devicePixelRatio||1),anchor:n.clone()};return this.paint(s),this.texts.push(s),o}paint(e){let t=Hm[e.kind],n=t.upper?e.text.toUpperCase():e.text,r=Vm*e.dpr,i=e.canvas.getContext(`2d`),a=()=>{i.font=`${t.weight} ${r}px ${Bm}`,i.letterSpacing=`${t.spacing*r}px`};a();let o=r*.5,s=Math.ceil(i.measureText(n).width+o*2),c=Math.ceil(r*1.2+o*2);(e.canvas.width!==s||e.canvas.height!==c)&&e.texture.dispose(),e.canvas.width=s,e.canvas.height=c,a(),i.textAlign=`center`,i.textBaseline=`middle`;let l=s/2+t.spacing*r/2,u=c/2;i.fillStyle=t.fill[+!!this.night],i.shadowColor=this.night?`rgba(4, 6, 30, 0.9)`:`rgba(5, 40, 70, 0.85)`,i.shadowOffsetY=r*.03;for(let e of[t.glow,t.glow,t.glow,t.glow*.4,t.glow*.4])i.shadowBlur=r*e,i.fillText(n,l,u);i.shadowColor=`transparent`,i.fillText(n,l,u),e.texture.needsUpdate=!0;let d=t.size*this.scale/r;e.sprite.scale.set(s*d,c*d,1)}};function Gm(e,t){let n=e.replace(/!\[([^\]]*)\]\(([^)]+)\)/gm,(e,n,r)=>`<div class="image-container"><img src="${t(r)}" alt="${n}"></div>`),r=[];for(let e of n.split(`
`)){if(e.trim()===``){r.push(``);continue}if(e.includes(`<div class="image-container">`)){r.push(e);continue}let t=e.replace(/^### (.*$)/gim,`<h3>$1</h3>`).replace(/^## (.*$)/gim,`<h2>$1</h2>`).replace(/^# (.*$)/gim,`<h1>$1</h1>`).replace(/\*\*(.*?)\*\*/g,`<strong>$1</strong>`).replace(/\*(.*?)\*/g,`<em>$1</em>`).replace(/__(.*?)__/g,`<strong>$1</strong>`).replace(/_(.*?)_/g,`<em>$1</em>`).replace(/\[([^\]]+)\]\(([^)]+)\)/g,`<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>`);/^<(h[1-6]|div)/.test(t)||(t=`<p>${t}</p>`),r.push(t)}return r.join(``).replace(/<p><\/p>/g,``).replace(/<\/p><p>/g,`</p>
<p>`)}var Km=e=>document.getElementById(e);function qm(e){return/^(https?:|data:|\/)/.test(e)?e:pe(e)}var Jm=class{current=null;overlay=Km(`blog-overlay`);onOpenChange=()=>{};constructor(){Km(`share-button`).addEventListener(`click`,()=>this.copyLink()),Km(`close-button`).addEventListener(`click`,()=>this.close()),Km(`prev-button`).addEventListener(`click`,()=>this.navigate(-1)),Km(`next-button`).addEventListener(`click`,()=>this.navigate(1)),this.overlay.addEventListener(`click`,e=>{e.target===this.overlay&&this.close()}),document.addEventListener(`keydown`,e=>{this.isOpen&&(e.key===`Escape`?this.close():e.key===`ArrowLeft`?this.navigate(-1):e.key===`ArrowRight`&&this.navigate(1))}),window.addEventListener(`popstate`,()=>this.syncWithUrl())}get isOpen(){return this.overlay.classList.contains(`active`)}adopt(){let e=window.__pre,t=e&&this.isOpen?Oo.find(t=>t.blog===e.blog):void 0;e&&(e.handoff=!0),t?(this.current=t,this.updateNav()):this.syncWithUrl()}syncWithUrl(){let e=new URLSearchParams(window.location.search);if(e.get(`blog`)===`latest`){this.openLatest();return}let t=e.get(`city`),n=t?Oo.find(e=>e.blog&&e.name.toLowerCase()===t.toLowerCase()):void 0;n?this.isOpen&&this.current===n||this.open(n,!1):this.isOpen&&this.close(!1)}openLatest(){let e=jo();e.length&&this.open(e[e.length-1])}async open(e,t=!0){if(!e.blog)return;let n;try{let t=await fetch(pe(e.blog));if(!t.ok)throw Error(`HTTP ${t.status}`);n=await t.text()}catch(e){console.error(`Error loading blog post:`,e),alert(`Error loading blog post. Please try again.`);return}this.current=e,Km(`blog-title`).textContent=e.blogTitle??e.name;let r=Km(`blog-hero`);r.innerHTML=`<img src="${e.islandImg.replace(`./images/`,`/islands/`).replace(/\.png$/,`.webp`)}" alt="${e.name}">`,this.renderText(n),this.updateNav(),this.overlay.classList.add(`active`),Km(`blog-content`).scrollTop=0,document.body.classList.add(`reading`),this.onOpenChange(!0),t&&window.history.pushState({},document.title,`${window.location.pathname}?city=${encodeURIComponent(e.name)}`)}close(e=!0){this.overlay.classList.remove(`active`),Km(`blog-title`).textContent=``,Km(`blog-text`).innerHTML=``,Km(`blog-hero`).innerHTML=``,this.current=null,document.body.classList.remove(`reading`),this.onOpenChange(!1),e&&window.history.pushState({},document.title,window.location.pathname)}navigate(e){let t=jo(),n=this.current?t.indexOf(this.current):-1,r=n>=0?t[n+e]:void 0;r&&this.open(r)}renderText(e){let t=document.createElement(`div`);t.innerHTML=Gm(e,qm);let n=``;t.querySelectorAll(`p, h1, h2, h3, h4, h5, h6, div.image-container`).forEach((e,t)=>{if(!e.textContent?.trim()&&!e.classList.contains(`image-container`))return;let r=e.tagName.toLowerCase(),i=e.classList.contains(`image-container`)?`image-container paragraph-fade`:`paragraph-fade`;n+=`<${r} class="${i}" style="animation-delay: ${t*.3}s;">${e.innerHTML}</${r}>`}),Km(`blog-text`).innerHTML=n}updateNav(){let e=jo(),t=this.current?e.indexOf(this.current):-1,n=t>0?e[t-1]:null,r=t>=0&&t<e.length-1?e[t+1]:null,i=Km(`prev-button`),a=Km(`next-button`);i.textContent=n?`${n.blogTitle} →`:``,i.style.visibility=n?`visible`:`hidden`,a.textContent=r?`← ${r.blogTitle}`:``,a.style.visibility=r?`visible`:`hidden`}async copyLink(){if(!this.current)return;let e=`${window.location.origin}${window.location.pathname}?city=${encodeURIComponent(this.current.name)}`;try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,t.style.cssText=`position:fixed;left:-9999px;top:-9999px`,document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}let t=Km(`share-button`);t.textContent=`Copied!`,t.classList.add(`copied`),setTimeout(()=>{t.textContent=`Share`,t.classList.remove(`copied`)},2e3)}},Ym;function Xm(e,t){let n=document.getElementById(`quote-display`);n||(n=document.createElement(`div`),n.id=`quote-display`,n.setAttribute(`role`,`status`),n.addEventListener(`click`,()=>n.remove()),document.body.appendChild(n)),n.replaceChildren();let r=document.createElement(`span`);r.textContent=e.replace(/'/g,`’`),n.appendChild(r),window.clearTimeout(Ym),t&&(Ym=window.setTimeout(()=>n?.remove(),t*1e3))}var Zm=`modulepreload`,Qm=function(e,t){return new URL(e,t).href},$m={},eh=function(e){return e.pathname.endsWith(`.css`)},th=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},nh=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Qm(t,n);let r=s(t),i=eh(r);return th($m,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Zm,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},rh=`https://cit.earth/trail/`;async function ih(){document.getElementById(`reward-card`)?.remove();let e=document.createElement(`div`);e.id=`reward-card`,e.setAttribute(`role`,`dialog`),e.innerHTML=`
    <button class="reward-close" aria-label="Close">×</button>
    <div class="reward-icon">🏆</div>
    <p class="reward-text">Congratulations adventurer! You've defeated the boss ship and unlocked the Nomad Trail mini game.</p>
    <div class="reward-action"></div>`,e.querySelector(`.reward-close`).addEventListener(`click`,()=>e.remove()),document.body.appendChild(e);let t=e.querySelector(`.reward-action`);if(ie||st()){t.innerHTML=`<a class="reward-play" href="${rh}" target="_blank" rel="noopener">Play Now</a>`;return}let{toString:n}=await nh(async()=>{let{toString:e}=await import(`./browser-Bi-olwYT.js`).then(e=>sn(e.default,1));return{toString:e}},[],import.meta.url);t.innerHTML=`
    <div class="reward-qr">${await n(rh,{type:`svg`,margin:1,color:{dark:`#1f2d3a`,light:`#ffffff`}})}</div>
    <div class="reward-hint">Scan with your phone to play</div>
    <a class="reward-link" href="${rh}" target="_blank" rel="noopener">or open it here</a>`}var ah=e=>document.getElementById(e);function oh(e){return e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e])}var sh=e=>oh(e.replace(` - `,` – `));function ch(e){let t=e.slot.city,n=document.createElement(`div`);n.className=`island-label`;let r=t.stops?.map(e=>`
      <div class="city-stop">
        <div class="city-stop-name">${oh(e.name)}${e.subtitle?` <span class="city-stop-sub">${oh(e.subtitle)}</span>`:``}</div>
        <div class="city-dates">${sh(e.dates)}<span class="right">${oh(e.duration)}</span></div>
      </div>`).join(``);return r?(n.innerHTML=`<div class="island-tooltip">${r}${t.blog?`<a>${oh(t.blogTitle??``)}</a>`:``}</div>`,n):(n.innerHTML=`
    <div class="island-tooltip">
      ${t.subtitle?`<div class="city-subtitle">${oh(t.subtitle)}</div>`:``}
      <div class="city-dates">${sh(t.dates)}${t.subtitle?`<span class="right">${oh(t.duration)}</span>`:``}</div>
      ${t.subtitle?``:`<div class="city-duration">${oh(t.duration)}</div>`}
      ${t.blog?`<a>${oh(t.blogTitle??``)}</a>`:``}
    </div>`,n)}function lh(e){let t=e;for(;t;){if(t.userData.kind)return{kind:t.userData.kind,target:t};t=t.parent}return null}function uh(e,t=!1){let n=ah(`loading`);n.classList.remove(`done`),n.classList.add(`stalled`);let r=e?`<p class="stalled-detail">${t?`At the time`:`Last visit`}: ${oh(e)}</p>`:``;n.innerHTML=`<div><p>${t?`The 3D graphics crashed.`:`The browser has blocked 3D graphics for this site after a crash.`} Fully closing and reopening the browser usually clears it; the next visit will draw less.</p>${r}<button type="button">Try again</button></div>`,n.querySelector(`button`).addEventListener(`click`,()=>window.location.reload())}function dh(e){let t=document.createElement(`div`);t.className=`crash-note`,t.innerHTML=`<p>The last visit crashed (${oh(e)}). Now showing: ${Xa}.</p><button type="button" aria-label="Dismiss">✕</button>`,t.querySelector(`button`).addEventListener(`click`,()=>t.remove()),document.body.append(t),window.setTimeout(()=>t.remove(),2e4)}async function fh(){let e=new URLSearchParams(window.location.search).get(`preview`)===null?new Jm:null;if(e?.adopt(),!ya.isWebGL2Available()){ao(),uh(Ka);return}let t=new URLSearchParams(window.location.search).get(`preview`);if(t!==null||!e){let{runPreview:e}=await nh(async()=>{let{runPreview:e}=await import(`./preview-Cy3aScI7.js`);return{runPreview:e}},__vite__mapDeps([0,1]),import.meta.url);await e(t??``);return}let n=localStorage.getItem(`night-mode`)===`true`;document.body.classList.toggle(`night-mode`,n),document.documentElement.classList.remove(`night-preload`),ro(ah(`scene`),e=>uh(e,!0));let r=new wo(ah(`scene`),ah(`scroll-spacer`),n);r.fx.setStyle(so());let i=to?Ks():Promise.resolve(),[a,o]=await Promise.all([Go(),Om()]),s=new Wm(ah(`labels`),n),c=new Mm,l=new Fm,u=new zm(r),d=ah(`sunk-ships-counter`);r.add(c.root,l.mesh,u.root,s.group);let p=null,m,h=!1,g=new Map,_=new Map,v=ah(`scroll-spacer`);function y(){if(!ie)return;document.documentElement.classList.add(`snap`);let e=new Set([0,v.offsetHeight-window.innerHeight]);for(let t of m.islands)e.add(Math.round(r.scrollYFor(t.z+m.below)));let t=[];for(let n of[...e].sort((e,t)=>e-t))(!t.length||n-t[t.length-1]>150)&&t.push(n);v.replaceChildren(...t.map(e=>{let t=document.createElement(`div`);return t.className=`snap-stop`,t.style.top=`${e}px`,t}))}function b(){m=zo(window.innerWidth,h),c.build(m.islands,a,o),l.build(m.islands,m.years),r.ocean.setIslands(m.islands),p?.setIslands(m.islands),s.clear(),s.scale=m.zoomed?.36:1,g.clear(),_.clear(),s.addTitle(`Citizen Earth`,m.titleZ);for(let e of m.years)s.addYear(String(e.year),e.z);for(let t of c.list){let n=s.addCity(t.slot.city.name,t.labelAnchor);_.set(t,n);let r=s.addTooltip(ch(t),n.position,m.columns===1&&!m.zoomed?30:22);g.set(t,r),r.querySelector(`a`)?.addEventListener(`click`,n=>{n.stopPropagation(),e.open(t.slot.city)})}r.configureView(m.halfWidth,m.titleZ,m.endZ,m.minDistance),y(),p?.setViewportHeight(window.innerHeight),u.setScale(m.columns===1?.45:m.columns===2?.7:1),u.root.visible=!m.zoomed,r.fx.softness=m.zoomed?.12:1,document.body.classList.toggle(`zoomed`,m.zoomed)}b();let x=window.innerWidth,S;window.addEventListener(`resize`,()=>{window.clearTimeout(S),S=window.setTimeout(()=>{let e=r.focus.z;window.innerWidth!==x&&zo(window.innerWidth,h).columns!==m.columns?b():(r.configureView(m.halfWidth,m.titleZ,m.endZ,m.minDistance),y(),p?.setViewportHeight(window.innerHeight)),x=window.innerWidth,window.scrollTo({top:r.scrollYFor(e),behavior:`instant`})},120)});function C(e,t){let n=r.raycast(e,t,p?.pickTargets()??[])??r.raycast(e,t,c.pickTargets());return n?lh(n.object):null}let w=null;function T(e){w!==e&&(w&&(w.hovered=!1),w=e,w&&(w.hovered=!0))}if(!ie){let t=null;window.addEventListener(`pointermove`,e=>{t=e}),r.onUpdate(()=>{if(!t||e.isOpen)return;if(m.zoomed){let e=C(t.clientX,t.clientY),n=e?.kind!==`island`||!!e.target.userData.island.slot.city.blog;document.body.style.cursor=e&&n?`pointer`:`default`;return}let n=w&&g.get(w)?.querySelector(`.island-tooltip`)?.getBoundingClientRect(),{clientX:r,clientY:i}=t;if(n&&r>=n.left-8&&r<=n.right+8&&i>=n.top-70&&i<=n.bottom+8){document.body.style.cursor=`default`;return}let a=C(r,i);T(a?.kind===`island`?a.target.userData.island:null);let o=a&&(a.kind!==`island`||!!w?.slot.city.blog);document.body.style.cursor=o?`pointer`:`default`})}ah(`scene`).addEventListener(`click`,t=>{let n=C(t.clientX,t.clientY);if(n)switch(n.kind){case`ship`:p?.battle.fireAt(n.target.userData.ship);break;case`flotsam`:p?.battle.flotsamClicked();break;case`bottle`:{let e=p?.bottles.quoteFor(n.target)??null;e!==null&&Xm(ko[e],f.quoteDisplaySeconds);break}case`island`:{let t=n.target.userData.island.slot.city;t.blog&&e.open(t);break}}});let E=new P;function ee(){let e=c.list;if(!e.length)return;let t=document.documentElement.scrollHeight-window.innerHeight;if(window.scrollY<=50)return T(e[0]);if(window.scrollY>=t-50)return T(e[e.length-1]);let n=null,i=m.zoomed?1:.5;for(let t of e){E.set(t.slot.x,t.slot.width*.4,t.slot.z).project(r.camera);let e=Math.abs(E.y-(m.zoomed?.25:.1));e<i&&(n=t,i=e)}T(n)}let D=r.renderer.getContext(),O=D.getExtension(`WEBGL_debug_renderer_info`),k=String(D.getParameter(O?O.UNMASKED_RENDERER_WEBGL:D.RENDERER)).slice(0,60),te=()=>{let e=performance.memory?.usedJSHeapSize;return`${e?`, ${Math.round(e/1e6)} MB`:``}, ${k}`},ne=to?`models loading`:`no models`;i.then(()=>{to&&(ne=`models loaded`),re=-1/0}),c.onBuild=(e,t)=>{io(`building ${e}, in 3D: ${t.join(`, `)||`none`}${te()}`)},io(`starting${te()}`);let re=0;r.onUpdate((e,t)=>{if((ie||m.zoomed)&&ee(),t-re>2){re=t;let e=c.list.filter(e=>e.built).map(e=>e.slot.city.name);io(`near ${w?.slot.city.name??`the open sea`}, in 3D: ${e.join(`, `)||`none`}, ${ne}, shadows ${eo}${te()}`)}let n=r.theme.current;p?.update(e,t),c.update(e,t,n.spriteTint,r.theme.blend,r.visibleBounds()),u.update(e,n.spriteTint),l.update(t,n.routeOpacity,r.theme.blend),s.update(r.camera,t);for(let[e,t]of g)t.classList.toggle(`show`,e.hovered);let i=m.columns===1;for(let[t,n]of _){let r=n.material;r.opacity=i?oe.damp(r.opacity,+!!t.hovered,10,e):1,n.visible=r.opacity>.02}});function ae(){r.theme.night=!r.theme.night,document.body.classList.toggle(`night-mode`,r.theme.night),localStorage.setItem(`night-mode`,String(r.theme.night)),s.setNight(r.theme.night)}function se(){if(window.scrollY<=50)return c.list[0];let e,t=1/0;for(let n of c.list){E.set(n.slot.x,n.slot.width*.2,n.slot.z).project(r.camera);let i=Math.hypot(E.x,E.y);i<t&&([e,t]=[n,i])}return e}let ce=ah(`zoom-toggle`),le=!1;function ue(e){if(le||e===h||!Ro(window.innerWidth))return;le=!0;let t=se()?.slot.index;document.body.classList.add(`zooming`),window.setTimeout(()=>{h=e,T(null),b();let n=m.islands.find(e=>e.index===t);n&&window.scrollTo({top:r.scrollYFor(n.z+m.below),behavior:`instant`}),ce.setAttribute(`aria-pressed`,String(e)),ce.title=e?`Back to the whole map`:`Look closer`,ce.setAttribute(`aria-label`,ce.title),document.body.classList.remove(`zooming`),le=!1},220)}if(ce.addEventListener(`click`,()=>ue(!h)),document.addEventListener(`keydown`,t=>{if(!m.zoomed||e.isOpen||t.ctrlKey||t.altKey||t.metaKey)return;if(t.key===`Escape`)return ue(!1);let n=t.key===`ArrowDown`||t.key===`ArrowRight`?1:t.key===`ArrowUp`||t.key===`ArrowLeft`?-1:0;if(!n)return;t.preventDefault();let i=m.islands.map(e=>r.scrollYFor(e.z+m.below)),a=n>0?i.find(e=>e>window.scrollY+20):i.filter(e=>e<window.scrollY-20).pop();window.scrollTo({top:a??(n>0?i[i.length-1]:0),behavior:`smooth`})}),ah(`night-toggle`).addEventListener(`click`,ae),ah(`latest-blog`).addEventListener(`click`,()=>e.openLatest()),document.addEventListener(`keydown`,t=>{t.key.toLowerCase()!==`n`||t.ctrlKey||t.altKey||t.metaKey||e.isOpen||ae()}),e.onOpenChange=e=>{r.paused=e},r.start(),r.paused=e.isOpen,ah(`loading`).classList.add(`done`),Ka&&dh(Ka),i.then(()=>{c.ready=!0}),e.isOpen||e.syncWithUrl(),st()){let e=Io(),t=m.islands.find(t=>t.index===e);t&&window.scrollTo({top:r.scrollYFor(t.z),behavior:`smooth`})}let{Game:de}=await nh(async()=>{let{Game:e}=await import(`./Game-BpesKrR5.js`);return{Game:e}},__vite__mapDeps([2,1]),import.meta.url);p=await de.create(r,ko.length,{onSunkChange(e){d.style.display=e>0?`block`:`none`,d.textContent=`Ships Sunk: ${e}`},onFlotsamClicked(){ih()}}),p.setIslands(m.islands),p.setViewportHeight(window.innerHeight),lt&&Object.assign(window,{__ce:{world:r,islands:c,game:p,tier:Xa}})}fh();export{_o as a,Ia as c,an as d,Uo as i,Ca as l,nm as n,go as o,Ks as r,so as s,om as t,va as u};