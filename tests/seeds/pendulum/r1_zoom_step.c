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
static int rh(double x,double y,double k,double g,double B,double h){double s[4]={x,y,0,0};for(int n=0;n*h<400;n++){if((s[2]*s[2]+s[3]*s[3])/2+V(s[0],s[1],k)<B)break;step_d(s,k,g,h);}return nr(s[0],s[1]);}
static int rf(double x,double y,double k,double g,double B){float s[4]={x,y,0,0};for(int n=0;n<20000;n++){if((s[2]*s[2]+s[3]*s[3])/2+V(s[0],s[1],k)<B)break;step_f(s,k,g,.02f);}return nr(s[0],s[1]);}
int main(){double k=.5,g=.2,B=barrier(k);srand48(21);for(double w=1e-2;w>1e-7;w/=10){int a=0,b=0,n=0;for(int j=0;j<40;j++){double x0,y0,x1,y1;int p,q;do{x0=(U()-.5)*6;y0=(U()-.5)*4;x1=(U()-.5)*6;y1=(U()-.5)*4;p=rh(x0,y0,k,g,B,.02);q=rh(x1,y1,k,g,B,.02);}while(p==q);for(int z=0;z<60;z++){double xm=(x0+x1)/2,ym=(y0+y1)/2;if(rh(xm,ym,k,g,B,.02)==p){x0=xm;y0=ym;}else{x1=xm;y1=ym;}}
for(int i=0;i<200;i++){double u=x0+(U()-.5)*w,v=y0+(U()-.5)*w;int t=rh(u,v,k,g,B,.02);a+=rf(u,v,k,g,B)!=t;b+=rh(u,v,k,g,B,.01)!=t;n++;}}printf("window %.0e: f32 vs f64 SAME step wrong %.3f; f64 step .02 vs .01 differ %.3f (n=%d)\n",w,(double)a/n,(double)b/n,n);}}
