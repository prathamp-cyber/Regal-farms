(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,9324,e=>{"use strict";let t,i,n,r;var o=e.i(43476),a=e.i(932),s=e.i(71645),l=e.i(75056),c=e.i(30297),d=e.i(31067),u=e.i(88014),f=e.i(90072),m=e.i(15080),p=e.i(71753);let h=new f.Vector3,v=new f.Vector3,y=new f.Vector3,x=new f.Vector2;function g(e,t,i){let n=h.setFromMatrixPosition(e.matrixWorld);n.project(t);let r=i.width/2,o=i.height/2;return[n.x*r+r,-(n.y*o)+o]}let b=e=>1e-10>Math.abs(e)?0:e;function S(e,t,i=""){let n="matrix3d(";for(let i=0;16!==i;i++)n+=b(t[i]*e.elements[i])+(15!==i?",":")");return i+n}let w=(n=[1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1],e=>S(e,n)),E=(r=e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1],(e,t)=>S(e,r(t),"translate(-50%,-50%)")),M=s.forwardRef(({children:e,eps:t=.001,style:i,className:n,prepend:r,center:o,fullscreen:a,portal:l,distanceFactor:c,sprite:S=!1,transform:M=!1,occlude:A,onOcclude:_,castShadow:L,receiveShadow:z,material:P,geometry:U,zIndexRange:j=[0x1000037,0],calculatePosition:C=g,as:B="div",wrapperClass:O,pointerEvents:D="auto",...R},T)=>{let{gl:I,camera:W,scene:N,size:V,raycaster:H,events:F,viewport:G}=(0,m.useThree)(),[$]=s.useState(()=>document.createElement(B)),k=s.useRef(null),q=s.useRef(null),K=s.useRef(0),Z=s.useRef([0,0]),J=s.useRef(null),X=s.useRef(null),Q=(null==l?void 0:l.current)||F.connected||I.domElement.parentNode,Y=s.useRef(null),ee=s.useRef(!1),et=s.useMemo(()=>{var e;return A&&"blending"!==A||Array.isArray(A)&&A.length&&(e=A[0])&&"object"==typeof e&&"current"in e},[A]);s.useLayoutEffect(()=>{let e=I.domElement;A&&"blending"===A?(e.style.zIndex=`${Math.floor(j[0]/2)}`,e.style.position="absolute",e.style.pointerEvents="none"):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[A]),s.useLayoutEffect(()=>{if(q.current){let e=k.current=u.createRoot($);if(N.updateMatrixWorld(),M)$.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{let e=C(q.current,W,V);$.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return Q&&(r?Q.prepend($):Q.appendChild($)),()=>{Q&&Q.removeChild($),e.unmount()}}},[Q,M]),s.useLayoutEffect(()=>{O&&($.className=O)},[O]);let ei=s.useMemo(()=>M?{position:"absolute",top:0,left:0,width:V.width,height:V.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:o?"translate3d(-50%,-50%,0)":"none",...a&&{top:-V.height/2,left:-V.width/2,width:V.width,height:V.height},...i},[i,o,a,V,M]),en=s.useMemo(()=>({position:"absolute",pointerEvents:D}),[D]);s.useLayoutEffect(()=>{var t,r;ee.current=!1,M?null==(t=k.current)||t.render(s.createElement("div",{ref:J,style:ei},s.createElement("div",{ref:X,style:en},s.createElement("div",{ref:T,className:n,style:i,children:e})))):null==(r=k.current)||r.render(s.createElement("div",{ref:T,style:ei,className:n,children:e}))});let er=s.useRef(!0);(0,p.useFrame)(e=>{if(q.current){W.updateMatrixWorld(),q.current.updateWorldMatrix(!0,!1);let e=M?Z.current:C(q.current,W,V);if(M||Math.abs(K.current-W.zoom)>t||Math.abs(Z.current[0]-e[0])>t||Math.abs(Z.current[1]-e[1])>t){var i;let t,n,r,o,a=(i=q.current,t=h.setFromMatrixPosition(i.matrixWorld),n=v.setFromMatrixPosition(W.matrixWorld),r=t.sub(n),o=W.getWorldDirection(y),r.angleTo(o)>Math.PI/2),s=!1;et&&(Array.isArray(A)?s=A.map(e=>e.current):"blending"!==A&&(s=[N]));let l=er.current;s?er.current=function(e,t,i,n){let r=h.setFromMatrixPosition(e.matrixWorld),o=r.clone();o.project(t),x.set(o.x,o.y),i.setFromCamera(x,t);let a=i.intersectObjects(n,!0);if(a.length){let e=a[0].distance;return r.distanceTo(i.ray.origin)<e}return!0}(q.current,W,H,s)&&!a:er.current=!a,l!==er.current&&(_?_(!er.current):$.style.display=er.current?"block":"none");let d=Math.floor(j[0]/2),u=A?et?[j[0],d]:[d-1,0]:j;if($.style.zIndex=`${function(e,t,i){if(t instanceof f.PerspectiveCamera||t instanceof f.OrthographicCamera){let n=h.setFromMatrixPosition(e.matrixWorld),r=v.setFromMatrixPosition(t.matrixWorld),o=n.distanceTo(r),a=(i[1]-i[0])/(t.far-t.near),s=i[1]-a*t.far;return Math.round(a*o+s)}}(q.current,W,u)}`,M){let[e,t]=[V.width/2,V.height/2],i=W.projectionMatrix.elements[5]*t,{isOrthographicCamera:n,top:r,left:o,bottom:a,right:s}=W,l=w(W.matrixWorldInverse),d=n?`scale(${i})translate(${b(-(s+o)/2)}px,${b((r+a)/2)}px)`:`translateZ(${i}px)`,u=q.current.matrixWorld;S&&((u=W.matrixWorldInverse.clone().transpose().copyPosition(u).scale(q.current.scale)).elements[3]=u.elements[7]=u.elements[11]=0,u.elements[15]=1),$.style.width=V.width+"px",$.style.height=V.height+"px",$.style.perspective=n?"":`${i}px`,J.current&&X.current&&(J.current.style.transform=`${d}${l}translate(${e}px,${t}px)`,X.current.style.transform=E(u,1/((c||10)/400)))}else{let t=void 0===c?1:function(e,t){if(t instanceof f.OrthographicCamera)return t.zoom;if(!(t instanceof f.PerspectiveCamera))return 1;{let i=h.setFromMatrixPosition(e.matrixWorld),n=v.setFromMatrixPosition(t.matrixWorld);return 1/(2*Math.tan(t.fov*Math.PI/180/2)*i.distanceTo(n))}}(q.current,W)*c;$.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}Z.current=e,K.current=W.zoom}}if(!et&&Y.current&&!ee.current)if(M){if(J.current){let e=J.current.children[0];if(null!=e&&e.clientWidth&&null!=e&&e.clientHeight){let{isOrthographicCamera:t}=W;if(t||U)R.scale&&(Array.isArray(R.scale)?R.scale instanceof f.Vector3?Y.current.scale.copy(R.scale.clone().divideScalar(1)):Y.current.scale.set(1/R.scale[0],1/R.scale[1],1/R.scale[2]):Y.current.scale.setScalar(1/R.scale));else{let t=(c||10)/400,i=e.clientWidth*t,n=e.clientHeight*t;Y.current.scale.set(i,n,1)}ee.current=!0}}}else{let t=$.children[0];if(null!=t&&t.clientWidth&&null!=t&&t.clientHeight){let e=1/G.factor,i=t.clientWidth*e,n=t.clientHeight*e;Y.current.scale.set(i,n,1),ee.current=!0}Y.current.lookAt(e.camera.position)}});let eo=s.useMemo(()=>({vertexShader:M?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[M]);return s.createElement("group",(0,d.default)({},R,{ref:q}),A&&!et&&s.createElement("mesh",{castShadow:L,receiveShadow:z,ref:Y},U||s.createElement("planeGeometry",null),P||s.createElement("shaderMaterial",{side:f.DoubleSide,vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader})))});var A=f,_=f;let L=new _.Box3,z=new _.Vector3;class P extends _.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new _.Float32BufferAttribute([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new _.Float32BufferAttribute([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new _.InstancedInterleavedBuffer(t,6,1);return this.setAttribute("instanceStart",new _.InterleavedBufferAttribute(i,3,0)),this.setAttribute("instanceEnd",new _.InterleavedBufferAttribute(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));let n=new _.InstancedInterleavedBuffer(i,2*t,1);return this.setAttribute("instanceColorStart",new _.InterleavedBufferAttribute(n,t,0)),this.setAttribute("instanceColorEnd",new _.InterleavedBufferAttribute(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new _.WireframeGeometry(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new _.Box3);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),L.setFromBufferAttribute(t),this.boundingBox.union(L))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new _.Sphere),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let n=0;for(let r=0,o=e.count;r<o;r++)z.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(z)),z.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(z));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var U=f,j=e.i(8560),C=e.i(31497);class B extends U.ShaderMaterial{constructor(e){super({type:"LineMaterial",uniforms:U.UniformsUtils.clone(U.UniformsUtils.merge([j.UniformsLib.common,j.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new U.Vector2(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${C.version>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let O=C.version>=125?"uv1":"uv2",D=new A.Vector4,R=new A.Vector3,T=new A.Vector3,I=new A.Vector4,W=new A.Vector4,N=new A.Vector4,V=new A.Vector3,H=new A.Matrix4,F=new A.Line3,G=new A.Vector3,$=new A.Box3,k=new A.Sphere,q=new A.Vector4;function K(e,t,n){return q.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),q.multiplyScalar(1/q.w),q.x=i/n.width,q.y=i/n.height,q.applyMatrix4(e.projectionMatrixInverse),q.multiplyScalar(1/q.w),Math.abs(Math.max(q.x,q.y))}class Z extends A.Mesh{constructor(e=new P,t=new B({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let e=0,r=0,o=t.count;e<o;e++,r+=2)R.fromBufferAttribute(t,e),T.fromBufferAttribute(i,e),n[r]=0===r?0:n[r-1],n[r+1]=n[r]+R.distanceTo(T);let r=new A.InstancedInterleavedBuffer(n,2,1);return e.setAttribute("instanceDistanceStart",new A.InterleavedBufferAttribute(r,1,0)),e.setAttribute("instanceDistanceEnd",new A.InterleavedBufferAttribute(r,1,1)),this}raycast(e,n){let r,o,a=this.material.worldUnits,s=e.camera;null!==s||a||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let l=void 0!==e.params.Line2&&e.params.Line2.threshold||0;t=e.ray;let c=this.matrixWorld,d=this.geometry,u=this.material;if(i=u.linewidth+l,null===d.boundingSphere&&d.computeBoundingSphere(),k.copy(d.boundingSphere).applyMatrix4(c),a)r=.5*i;else{let e=Math.max(s.near,k.distanceToPoint(t.origin));r=K(s,e,u.resolution)}if(k.radius+=r,!1!==t.intersectsSphere(k)){if(null===d.boundingBox&&d.computeBoundingBox(),$.copy(d.boundingBox).applyMatrix4(c),a)o=.5*i;else{let e=Math.max(s.near,$.distanceToPoint(t.origin));o=K(s,e,u.resolution)}$.expandByScalar(o),!1!==t.intersectsBox($)&&(a?function(e,n){let r=e.matrixWorld,o=e.geometry,a=o.attributes.instanceStart,s=o.attributes.instanceEnd,l=Math.min(o.instanceCount,a.count);for(let o=0;o<l;o++){F.start.fromBufferAttribute(a,o),F.end.fromBufferAttribute(s,o),F.applyMatrix4(r);let l=new A.Vector3,c=new A.Vector3;t.distanceSqToSegment(F.start,F.end,c,l),c.distanceTo(l)<.5*i&&n.push({point:c,pointOnLine:l,distance:t.origin.distanceTo(c),object:e,face:null,faceIndex:o,uv:null,[O]:null})}}(this,n):function(e,n,r){let o=n.projectionMatrix,a=e.material.resolution,s=e.matrixWorld,l=e.geometry,c=l.attributes.instanceStart,d=l.attributes.instanceEnd,u=Math.min(l.instanceCount,c.count),f=-n.near;t.at(1,N),N.w=1,N.applyMatrix4(n.matrixWorldInverse),N.applyMatrix4(o),N.multiplyScalar(1/N.w),N.x*=a.x/2,N.y*=a.y/2,N.z=0,V.copy(N),H.multiplyMatrices(n.matrixWorldInverse,s);for(let n=0;n<u;n++){if(I.fromBufferAttribute(c,n),W.fromBufferAttribute(d,n),I.w=1,W.w=1,I.applyMatrix4(H),W.applyMatrix4(H),I.z>f&&W.z>f)continue;if(I.z>f){let e=I.z-W.z,t=(I.z-f)/e;I.lerp(W,t)}else if(W.z>f){let e=W.z-I.z,t=(W.z-f)/e;W.lerp(I,t)}I.applyMatrix4(o),W.applyMatrix4(o),I.multiplyScalar(1/I.w),W.multiplyScalar(1/W.w),I.x*=a.x/2,I.y*=a.y/2,W.x*=a.x/2,W.y*=a.y/2,F.start.copy(I),F.start.z=0,F.end.copy(W),F.end.z=0;let l=F.closestPointToPointParameter(V,!0);F.at(l,G);let u=A.MathUtils.lerp(I.z,W.z,l),m=u>=-1&&u<=1,p=V.distanceTo(G)<.5*i;if(m&&p){F.start.fromBufferAttribute(c,n),F.end.fromBufferAttribute(d,n),F.start.applyMatrix4(s),F.end.applyMatrix4(s);let i=new A.Vector3,o=new A.Vector3;t.distanceSqToSegment(F.start,F.end,o,i),r.push({point:o,pointOnLine:i,distance:t.origin.distanceTo(o),object:e,face:null,faceIndex:n,uv:null,[O]:null})}}}(this,s,n))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(D),this.material.uniforms.resolution.value.set(D.z,D.w))}}class J extends P{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,i=new Float32Array(2*t);for(let n=0;n<t;n+=3)i[2*n]=e[n],i[2*n+1]=e[n+1],i[2*n+2]=e[n+2],i[2*n+3]=e[n+3],i[2*n+4]=e[n+4],i[2*n+5]=e[n+5];return super.setPositions(i),this}setColors(e,t=3){let i=e.length-t,n=new Float32Array(2*i);if(3===t)for(let r=0;r<i;r+=t)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];else for(let r=0;r<i;r+=t)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5],n[2*r+6]=e[r+6],n[2*r+7]=e[r+7];return super.setColors(n,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class X extends Z{constructor(e=new J,t=new B({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let Q=s.forwardRef(function({points:e,color:t=0xffffff,vertexColors:i,linewidth:n,lineWidth:r,segments:o,dashed:a,...l},c){var u,p;let h=(0,m.useThree)(e=>e.size),v=s.useMemo(()=>o?new Z:new X,[o]),[y]=s.useState(()=>new B),x=(null==i||null==(u=i[0])?void 0:u.length)===4?4:3,g=s.useMemo(()=>{let n=o?new P:new J,r=e.map(e=>{let t=Array.isArray(e);return e instanceof f.Vector3||e instanceof f.Vector4?[e.x,e.y,e.z]:e instanceof f.Vector2?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(n.setPositions(r.flat()),i){t=0xffffff;let e=i.map(e=>e instanceof f.Color?e.toArray():e);n.setColors(e.flat(),x)}return n},[e,o,i,x]);return s.useLayoutEffect(()=>{v.computeLineDistances()},[e,v]),s.useLayoutEffect(()=>{a?y.defines.USE_DASH="":delete y.defines.USE_DASH,y.needsUpdate=!0},[a,y]),s.useEffect(()=>()=>{g.dispose(),y.dispose()},[g]),s.createElement("primitive",(0,d.default)({object:v,ref:c},l),s.createElement("primitive",{object:g,attach:"geometry"}),s.createElement("primitive",(0,d.default)({object:y,attach:"material",color:t,vertexColors:!!i,resolution:[h.width,h.height],linewidth:null!=(p=null!=n?n:r)?p:1,dashed:a,transparent:4===x},l)))}),Y=s.forwardRef(({threshold:e=15,geometry:t,...i},n)=>{let r=s.useRef(null);s.useImperativeHandle(n,()=>r.current,[]);let o=s.useMemo(()=>[0,0,0,1,0,0],[]),a=s.useRef(null),l=s.useRef(null);return s.useLayoutEffect(()=>{let i=r.current.parent,n=null!=t?t:null==i?void 0:i.geometry;if(!n||a.current===n&&l.current===e)return;a.current=n,l.current=e;let o=new f.EdgesGeometry(n,e).attributes.position.array;r.current.geometry.setPositions(o),r.current.geometry.attributes.instanceStart.needsUpdate=!0,r.current.geometry.attributes.instanceEnd.needsUpdate=!0,r.current.computeLineDistances()}),s.createElement(Q,(0,d.default)({segments:!0,points:o,ref:r,raycast:()=>null},i))}),ee=Array.from({length:15}).map((e,t)=>({id:t+1,position:[(Math.random()-.5)*12,0,(Math.random()-.5)*12],size:[1+1.5*Math.random(),.2,1+1.5*Math.random()],price:1e3*Math.floor(100+500*Math.random()),available:Math.random()>.4}));function et(){let e,t=(0,a.c)(3),[i,n]=(0,s.useState)(null);if(t[0]!==i){let r,a=ee.map(ei);t[2]===Symbol.for("react.memo_cache_sentinel")?(r=(0,o.jsxs)("mesh",{receiveShadow:!0,position:[0,-.2,0],children:[(0,o.jsx)("boxGeometry",{args:[16,.2,10]}),(0,o.jsx)("meshStandardMaterial",{color:"#0A1C14"})]}),t[2]=r):r=t[2],e=(0,o.jsxs)("group",{children:[r,a.map(e=>(0,o.jsxs)("mesh",{position:e.position,castShadow:!0,receiveShadow:!0,onPointerOver:t=>{t.stopPropagation(),n(e.id),document.body.style.cursor="pointer"},onPointerOut:()=>{n(null),document.body.style.cursor="auto"},children:[(0,o.jsx)("boxGeometry",{args:e.size}),(0,o.jsx)("meshStandardMaterial",{color:i===e.id?"#eab308":e.available?"#166534":"#374151",transparent:!0,opacity:i===e.id?1:.8,metalness:.2,roughness:.8}),(0,o.jsx)(Y,{color:e.available?"#D4AF37":"#000",threshold:15,colorWrite:!0,transparent:!0,opacity:.3}),i===e.id&&(0,o.jsx)(M,{position:[0,1,0],center:!0,zIndexRange:[100,0],className:"pointer-events-none",children:(0,o.jsxs)("div",{className:"glass-card p-4 rounded-xl min-w-[180px] text-sm text-white transform -translate-y-8 animate-in fade-in zoom-in duration-200",children:[(0,o.jsxs)("div",{className:"font-heading font-bold text-lg text-[var(--color-brand-gold)] mb-2 border-b border-white/10 pb-1",children:["Plot #",e.id]}),(0,o.jsxs)("div",{className:"flex justify-between items-center mb-1 text-gray-300",children:[(0,o.jsx)("span",{children:"Status:"}),(0,o.jsx)("span",{className:`font-semibold ${e.available?"text-green-400":"text-red-400"}`,children:e.available?"Available":"Reserved"})]}),(0,o.jsxs)("div",{className:"flex justify-between items-center mb-1 text-gray-300",children:[(0,o.jsx)("span",{children:"Size:"}),(0,o.jsx)("span",{className:"font-medium",children:"1.5 Acres"})]}),e.available&&(0,o.jsx)("div",{className:"mt-3 pt-2 border-t border-white/10 flex justify-between items-center",children:(0,o.jsxs)("span",{className:"text-[var(--color-brand-gold)] font-bold",children:["$",e.price.toLocaleString()]})})]})})]},e.id))]}),t[0]=i,t[1]=e}else e=t[1];return e}function ei(e,t){let i=Math.floor(t/5);return{...e,position:[(t%5-2)*2.5,0,(i-1)*2.5],size:[2,.2,2]}}function en(){let e,t,i,n,r,s=(0,a.c)(5);return s[0]===Symbol.for("react.memo_cache_sentinel")?(e={position:[0,8,12],fov:45},s[0]=e):e=s[0],s[1]===Symbol.for("react.memo_cache_sentinel")?(t=(0,o.jsx)("fog",{attach:"fog",args:["#0A1C14",10,25]}),i=(0,o.jsx)("ambientLight",{intensity:.6}),n=[10,15,10],s[1]=t,s[2]=i,s[3]=n):(t=s[1],i=s[2],n=s[3]),s[4]===Symbol.for("react.memo_cache_sentinel")?(r=(0,o.jsx)("div",{className:"w-full h-full relative z-0",children:(0,o.jsxs)(l.Canvas,{shadows:!0,camera:e,children:[t,i,(0,o.jsx)("directionalLight",{position:n,intensity:1.5,castShadow:!0,"shadow-mapSize":[1024,1024]}),(0,o.jsx)("pointLight",{position:[-10,5,-10],intensity:.5,color:"#D4AF37"}),(0,o.jsx)(et,{}),(0,o.jsx)(c.OrbitControls,{enableZoom:!0,maxPolarAngle:Math.PI/2.2,minDistance:5,maxDistance:18})]})}),s[4]=r):r=s[4],r}e.s(["default",()=>en],9324)},83476,e=>{e.n(e.i(9324))}]);