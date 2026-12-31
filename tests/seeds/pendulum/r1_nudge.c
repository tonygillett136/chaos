#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define DEF(T,N,SQ) \
static inline void acc_##N(T x,T y,T u,T w,T k,T g,T*ax,T*ay){static const T M[3][2]={{1,0},{(T)-.5,(T).8660254},{(T)-.5,(T)-.8660254}};T a=-k*x-g*u,b=-k*y-g*w;for(int i=0;i<3;i++){T dx=M[i][0]-x,dy=M[i][1]-y,q=dx*dx+dy*dy+(T).04,c=1/(q*SQ(q));a+=dx*c;b+=dy*c;}*ax=a;*ay=b;}\
static void step_##N(T*s,T k,T g,T h){T x=s[0],y=s[1],u=s[2],w=s[3],a1,b1,a2,b2,a3,b3,a4,b4,H=h/2;acc_##N(x,y,u,w,k,g,&a1,&b1);T u2=u+H*a1,w2=w+H*b1;acc_##N(x+H*u,y+H*w,u2,w2,k,g,&a2,&b2);T u3=u+H*a2,w3=w+H*b2;acc_##N(x+H*u2,y+H*w2,u3,w3,k,g,&a3,&b3);T u4=u+h*a3,w4=w+h*b3;acc_##N(x+h*u3,y+h*w3,u4,w4,k,g,&a4,&b4);T z=h/6;s[0]=x+z*(u+2*u2+2*u3+u4);s[1]=y+z*(w+2*w2+2*w3+w4);s[2]=u+z*(a1+2*a2+2*a3+a4);s[3]=w+z*(b1+2*b2+2*b3+b4);}
DEF(double,d,sqrt) DEF(float,f,sqrtf)
static double V(double x,double y,double k){double v=k*(x*x+y*y)/2;double M[3][2]={{1,0},{-.5,.8660254},{-.5,-.8660254}};for(int i=0;i<3;i++){double a=x-M[i][0],b=y-M[i][1];v-=1/sqrt(a*a+b*b+.04);}return v;}
static double barrier(double k){double m=1e9;for(double x=0;x>-4;x-=1e-4){double v=V(x,0,k);if(v<m)m=v;}return m;}
static int nr(double x,double y){double M[3][2]={{1,0},{-.5,.8660254},{-.5,-.8660254}};int b=0;double bd=1e9;for(int i=0;i<3;i++){double d=hypot(x-M[i][0],y-M[i][1]);if(d<bd){bd=d;b=i;}}return b;}
// returns basin once trapped by energy; time in *t
static int run(double x,double y,double k,double g,double B,double*t){double s[4]={x,y,0,0};int n=0;for(;n<50000;n++){if(n%5==0&&(s[2]*s[2]+s[3]*s[3])/2+V(s[0],s[1],k)<B)break;step_d(s,k,g,.01);}if(t)*t=n*.01;return n>=50000?-1:nr(s[0],s[1]);}
static int runf(double x,double y,double k,double g,double B){float s[4]={x,y,0,0};int n=0;for(;n<25000;n++){if(n%5==0&&(s[2]*s[2]+s[3]*s[3])/2+V(s[0],s[1],k)<B)break;step_f(s,k,g,.02f);}return nr(s[0],s[1]);}
static int fixedT(double x,double y,double k,double g,int S,double*E){double s[4]={x,y,0,0};for(int i=0;i<S;i++)step_d(s,k,g,.02);*E=(s[2]*s[2]+s[3]*s[3])/2+V(s[0],s[1],k);return nr(s[0],s[1]);}
static double U(){return drand48();}
static int cmp(const void*a,const void*b){double x=*(double*)a,y=*(double*)b;return (x>y)-(x<y);}
int main(){double k=.5,g=.2,B=barrier(k);srand48(5);printf("barrier %g\n",B);int N=20000;double*X=malloc(N*8),*Y=malloc(N*8),*T=malloc(N*8);int*b=malloc(N*4);int bad=0,un=0,ff=0,c[3]={0};
for(int i=0;i<N;i++){X[i]=(U()-.5)*4*16/9;Y[i]=(U()-.5)*4;b[i]=run(X[i],Y[i],k,g,B,T+i);c[b[i]]++;double E;int q=fixedT(X[i],Y[i],k,g,600,&E);bad+=q!=b[i];un+=E>=B;ff+=runf(X[i],Y[i],k,g,B)!=b[i];}
printf("N=%d basins %d %d %d\n600x.02 steps: wrong magnet %.3f, not yet trapped %.3f\nf32(dt.02) vs f64(dt.01) to capture disagree %.4f\n",N,c[0],c[1],c[2],(double)bad/N,(double)un/N,(double)ff/N);
for(int S=1000;S<=4000;S+=500){int w=0;for(int i=0;i<N;i++){double E;fixedT(X[i],Y[i],k,g,S,&E);w+=E>=B;}printf("steps %d untrapped %.4f\n",S,(double)w/N);}
double*Q=malloc(N*8);memcpy(Q,T,N*8);qsort(Q,N,8,cmp);printf("capture time p10 %.1f p50 %.1f p90 %.1f p99 %.1f max %.1f\n",Q[N/10],Q[N/2],Q[N*9/10],Q[N*99/100],Q[N-1]);
double px=4./1440;double E[]={px*40,px*10,px*3,px,px/10,px/100,1e-6,1e-8};for(int e=0;e<8;e++){int d=0;for(int i=0;i<N;i++){double a=U()*2*M_PI;d+=run(X[i]+E[e]*cos(a),Y[i]+E[e]*sin(a),k,g,B,0)!=b[i];}printf("nudge %.3g units (%.3g px @1440): different magnet %.4f\n",E[e],E[e]/px,(double)d/N);}
double G[]={.201,.205,.21,.22};for(int e=0;e<4;e++){int d=0;for(int i=0;i<N;i++)d+=run(X[i],Y[i],k,G[e],B,0)!=b[i];printf("friction .2 -> %.3f: map pixels changed %.3f\n",G[e],(double)d/N);}
// lit samples by radius
for(int r=0;r<4;r++){int d=0,n=0;for(int i=0;i<N;i++){double h=hypot(X[i],Y[i]);if(h>=r&&h<r+1){n++;double a=U()*2*M_PI;d+=run(X[i]+px*3*cos(a),Y[i]+px*3*sin(a),k,g,B,0)!=b[i];}}printf("radius %d-%d: 3px nudge flips %.3f (n=%d)\n",r,r+1,(double)d/n,n);}
// zoom: bisect to boundary, then compare f32 with f64 at window widths; 'mixed' = share not the majority colour
for(double w=1;w>1e-9;w/=10){int d=0,n=0,maj=0,h=0;double ss=0;for(int j=0;j<20;j++){double x0,y0,x1,y1;int p,q;do{x0=(U()-.5)*6;y0=(U()-.5)*4;x1=(U()-.5)*6;y1=(U()-.5)*4;p=run(x0,y0,k,g,B,0);q=run(x1,y1,k,g,B,0);}while(p==q);for(int z=0;z<60;z++){double xm=(x0+x1)/2,ym=(y0+y1)/2;int m=run(xm,ym,k,g,B,0);if(m==p){x0=xm;y0=ym;}else{x1=xm;y1=ym;}}
 int cc[3]={0};for(int i=0;i<150;i++){double a=x0+(U()-.5)*w,bb=y0+(U()-.5)*w;int m=run(a,bb,k,g,B,0);cc[m]++;d+=runf(a,bb,k,g,B)!=m;n++;}int mx=cc[0]>cc[1]?cc[0]:cc[1];if(cc[2]>mx)mx=cc[2];maj+=mx;h+=(cc[0]>0)+(cc[1]>0)+(cc[2]>0);}printf("window %.0e at boundary: f32 wrong %.3f, minority share %.3f, mean colours seen %.2f\n",w,(double)d/n,1-(double)maj/n,h/20.);}
}
