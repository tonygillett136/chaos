// Lorenz's three equations (1963): the rule, the fixed step, where it rests, how fast neighbours part, and when its peaks repeat.
// Only + - * / and square root on the path that moves a grain, so a link replays the same 64 bits on any computer.
export const STEP=.005;
export const defaultRules=()=>({s:10,r:28,b:8/3});
/** One RK4 step of p=[x,y,z,...] at offset o, in place. */
export function step(p,R,h=STEP,o=0){const{s,r,b}=R,x=p[o],y=p[o+1],z=p[o+2],g=h/2;
 const a1=s*(y-x),b1=x*(r-z)-y,c1=x*y-b*z,x2=x+g*a1,y2=y+g*b1,z2=z+g*c1;
 const a2=s*(y2-x2),b2=x2*(r-z2)-y2,c2=x2*y2-b*z2,x3=x+g*a2,y3=y+g*b2,z3=z+g*c2;
 const a3=s*(y3-x3),b3=x3*(r-z3)-y3,c3=x3*y3-b*z3,x4=x+h*a3,y4=y+h*b3,z4=z+h*c3;
 const w=h/6;
 p[o]=x+w*(a1+2*(a2+a3)+s*(y4-x4));p[o+1]=y+w*(b1+2*(b2+b3)+x4*(r-z4)-y4);p[o+2]=z+w*(c1+2*(c2+c3)+x4*y4-b*z4);return p}
/** The same step together with the exact derivative of that step: k small arrows of three numbers follow the grain, from offset 3. */
export function stepTangent(p,R,h=STEP,k=1){const{s,r,b}=R,x=p[0],y=p[1],z=p[2],g=h/2,w=h/6;
 const a1=s*(y-x),b1=x*(r-z)-y,c1=x*y-b*z,x2=x+g*a1,y2=y+g*b1,z2=z+g*c1;
 const a2=s*(y2-x2),b2=x2*(r-z2)-y2,c2=x2*y2-b*z2,x3=x+g*a2,y3=y+g*b2,z3=z+g*c2;
 const a3=s*(y3-x3),b3=x3*(r-z3)-y3,c3=x3*y3-b*z3,x4=x+h*a3,y4=y+h*b3,z4=z+h*c3;
 for(let i=1,o=3;i<=k;i++,o+=3){const u=p[o],v=p[o+1],q=p[o+2];
  const A1=s*(v-u),B1=u*(r-z)-x*q-v,C1=u*y+x*v-b*q,u2=u+g*A1,v2=v+g*B1,q2=q+g*C1;
  const A2=s*(v2-u2),B2=u2*(r-z2)-x2*q2-v2,C2=u2*y2+x2*v2-b*q2,u3=u+g*A2,v3=v+g*B2,q3=q+g*C2;
  const A3=s*(v3-u3),B3=u3*(r-z3)-x3*q3-v3,C3=u3*y3+x3*v3-b*q3,u4=u+h*A3,v4=v+h*B3,q4=q+h*C3;
  p[o]=u+w*(A1+2*(A2+A3)+s*(v4-u4));p[o+1]=v+w*(B1+2*(B2+B3)+u4*(r-z4)-x4*q4-v4);p[o+2]=q+w*(C1+2*(C2+C3)+u4*y4+x4*v4-b*q4)}
 p[0]=x+w*(a1+2*(a2+a3)+s*(y4-x4));p[1]=y+w*(b1+2*(b2+b3)+x4*(r-z4)-y4);p[2]=z+w*(c1+2*(c2+c3)+x4*y4-b*z4);return p}
