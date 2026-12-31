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
#include <time.h>
int main(){setbuf(stdout,0);double k=.5,g=.2,B=barrier(k),px=4./1440;srand48(11);
clock_t t0=clock();for(int i=0;i<200000;i++){volatile int z=run((U()-.5)*7.1,(U()-.5)*4,k,g,B,0);(void)z;}printf("f64 native single core runs/s %.0f\n",200000./((double)(clock()-t0)/CLOCKS_PER_SEC));
double E[]={1e-1,1e-2,1e-3,1e-4};int M=300000;for(int e=0;e<4;e++){int d=0;for(int i=0;i<M;i++){double x=(U()-.5)*7.1111,y=(U()-.5)*4,a=U()*2*M_PI;d+=run(x,y,k,g,B,0)!=run(x+E[e]*cos(a),y+E[e]*sin(a),k,g,B,0);}printf("eps %.0e flips %d / %d = %.5f\n",E[e],d,M,(double)d/M);}
// ring of 24 around starts on a boundary-near point vs random; share of rings with >=1 flip at 3px
int any=0,R=5000;for(int i=0;i<R;i++){double x=(U()-.5)*7.1111,y=(U()-.5)*4;int b=run(x,y,k,g,B,0),f=0;for(int j=0;j<24;j++)f+=run(x+3*px*cos(j*M_PI/12),y+3*px*sin(j*M_PI/12),k,g,B,0)!=b;any+=f>0;}printf("3px ring of 24: at least one flips at %.3f of random starts\n",(double)any/R);
// parting time (sep>0.5) vs eps for pairs straddling a boundary, and for random pairs
for(int e=0;e<3;e++){double E2[]={1e-2,1e-3,1e-4,1e-5};double ts[2000];int n=0,np=0,tot=0;while(n<400){double x=(U()-.5)*7.1111,y=(U()-.5)*4,a=U()*2*M_PI,x2=x+E2[e]*cos(a),y2=y+E2[e]*sin(a);tot++;if(e<3){}else if(tot>3000000)break;if(run(x,y,k,g,B,0)==run(x2,y2,k,g,B,0))continue;double s[4]={x,y,0,0},r[4]={x2,y2,0,0};int i=0;for(;i<5000&&hypot(s[0]-r[0],s[1]-r[1])<.5;i++){step_d(s,k,g,.01);step_d(r,k,g,.01);}ts[n++]=i*.01;}qsort(ts,n,8,cmp);printf("eps %.0e flipped pairs n=%d: part (0.5) at p10 %.2f p50 %.2f p90 %.2f\n",E2[e],n,ts[n/10],ts[n/2],ts[n*9/10]);}
int same=0,part=0;for(int i=0;i<20000;i++){double x=(U()-.5)*7.1111,y=(U()-.5)*4,a=U()*2*M_PI;if(run(x,y,k,g,B,0)!=run(x+3*px*cos(a),y+3*px*sin(a),k,g,B,0))continue;same++;double s[4]={x,y,0,0},r[4]={x+3*px*cos(a),y+3*px*sin(a),0,0};for(int i=0;i<2000;i++){step_d(s,k,g,.01);step_d(r,k,g,.01);if(hypot(s[0]-r[0],s[1]-r[1])>.5){part++;break;}}}printf("3px pairs ending on SAME magnet: %d, of which visibly parted (>0.5) on the way %.3f\n",same,(double)part/same);}
