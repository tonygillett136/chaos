// Round 2 re-measurement. cc -O3 -o r2 r2_layout.c -lm ; ./r2 SOFTENING FRICTION [all|edge]
// Damped pendulum over three magnets at radius 1, pull 0.5, dropped at rest. View 4 high, 16:9, unless stated.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <time.h>
static double S2=.04; static const double M[3][2]={{0,1},{-.86602540378,-.5},{.86602540378,-.5}};
#define DEF(T,N,SQ) \
static inline void ac_##N(T x,T y,T u,T w,T g,T*ax,T*ay){T a=-(T).5*x-g*u,b=-(T).5*y-g*w;for(int i=0;i<3;i++){T dx=(T)M[i][0]-x,dy=(T)M[i][1]-y,q=dx*dx+dy*dy+(T)S2,c=1/(q*SQ(q));a+=dx*c;b+=dy*c;}*ax=a;*ay=b;}\
static void st_##N(T*s,T g,T h){T x=s[0],y=s[1],u=s[2],w=s[3],a1,b1,a2,b2,a3,b3,a4,b4,H=h/2;ac_##N(x,y,u,w,g,&a1,&b1);T u2=u+H*a1,w2=w+H*b1;ac_##N(x+H*u,y+H*w,u2,w2,g,&a2,&b2);T u3=u+H*a2,w3=w+H*b2;ac_##N(x+H*u2,y+H*w2,u3,w3,g,&a3,&b3);T u4=u+h*a3,w4=w+h*b3;ac_##N(x+h*u3,y+h*w3,u4,w4,g,&a4,&b4);T z=h/6;s[0]=x+z*(u+2*u2+2*u3+u4);s[1]=y+z*(w+2*w2+2*w3+w4);s[2]=u+z*(a1+2*a2+2*a3+a4);s[3]=w+z*(b1+2*b2+2*b3+b4);}
DEF(double,d,sqrt) DEF(float,f,sqrtf)
static double V(double x,double y){double v=.25*(x*x+y*y);for(int i=0;i<3;i++){double a=x-M[i][0],b=y-M[i][1];v-=1/sqrt(a*a+b*b+S2);}return v;}
static double B; // lowest crossing between two wells: least V on the symmetry ray that separates magnets 1 and 2 (x=0,y<0)
static int nr(double x,double y){int b=0;double bd=1e9;for(int i=0;i<3;i++){double d=hypot(x-M[i][0],y-M[i][1]);if(d<bd){bd=d;b=i;}}return b;}
static long never=0;
static int run(double x,double y,double g,double h,double*t){double s[4]={x,y,0,0};int n=0,m=(int)(400/h);for(;n<m;n++){if((s[2]*s[2]+s[3]*s[3])/2+V(s[0],s[1])<B-1e-9)break;st_d(s,g,h);}if(t)*t=n*h;if(n>=m){never++;return 3;}return nr(s[0],s[1]);}
static int runf(double x,double y,double g,double h){float s[4]={x,y,0,0};int m=(int)(400/h);for(int n=0;n<m;n++){if((s[2]*s[2]+s[3]*s[3])/2+V(s[0],s[1])<B-1e-9)break;st_f(s,g,h);}return nr(s[0],s[1]);}
static double U(){return drand48();}
static void P(double*x,double*y){*x=(U()-.5)*64/9.;*y=(U()-.5)*4;}
static int cmp(const void*a,const void*b){double x=*(double*)a,y=*(double*)b;return (x>y)-(x<y);}
static void boundary(double g,double h,double*x,double*y){double a,b,c,d;int p,q;do{P(&a,&b);P(&c,&d);p=run(a,b,g,h,0);q=run(c,d,g,h,0);}while(p==q);for(int i=0;i<70;i++){double m=(a+c)/2,n=(b+d)/2;if(run(m,n,g,h,0)==p){a=m;b=n;}else{c=m;d=n;}}*x=a;*y=b;}
int main(int c,char**v){setbuf(stdout,0);S2=pow(atof(v[1]),2);double g=atof(v[2]);int edge=c>3&&!strcmp(v[3],"edge");srand48(31);B=1e9;for(double y=0;y>-4;y-=1e-4){double q=V(0,y);if(q<B)B=q;}
 printf("softening %s friction %s pass %.5f centre %.5f\n",v[1],v[2],B,V(0,0));double h=.01,px=4./1440;
 // fine structure: 300-point cuts of width w through 60 boundary points
 double bx[60],by[60];for(int j=0;j<60;j++)boundary(g,h,bx+j,by+j);
 for(double w=1e-2;w>5e-13;w/=10){int multi=0,three=0;double cr=0;for(int j=0;j<60;j++){int last=-1,k=0,see=0;double a=U()*M_PI,cx=cos(a),sy=sin(a);for(int i=0;i<300;i++){double t=((i+.5)/300-.5)*w;int r=run(bx[j]+t*cx,by[j]+t*sy,g,h,0);see|=1<<r;if(last>=0&&r!=last)k++;last=r;}multi+=k>1;cr+=k;three+=see==7;}printf("cut width %.0e: more than one edge in %d/60, three colours %d/60, mean edges %.1f\n",w,multi,three,cr/60);}
 if(edge)return 0;
 int N=20000,cn[4]={0};double*T=malloc(N*8);for(int i=0;i<N;i++){double x,y;P(&x,&y);cn[run(x,y,g,h,T+i)]++;}qsort(T,N,8,cmp);printf("endings %d %d %d none %d; capture p50 %.2f p90 %.2f max %.2f\n",cn[0],cn[1],cn[2],cn[3],T[N/2],T[N*9/10],T[N-1]);
 double Q[]={40,10,3,1,.1};for(int e=0;e<5;e++){int d=0;for(int i=0;i<N;i++){double x,y,a=U()*2*M_PI,r=Q[e]*px;P(&x,&y);d+=run(x,y,g,h,0)!=run(x+r*cos(a),y+r*sin(a),g,h,0);}printf("nudge %g px: different %.4f\n",Q[e],(double)d/N);}
 double prev=0;for(int e=1;e<=4;e++){int R=150000,d=0;double r=pow(10,-e);for(int i=0;i<R;i++){double x,y,a=U()*2*M_PI;P(&x,&y);d+=run(x,y,g,h,0)!=run(x+r*cos(a),y+r*sin(a),g,h,0);}double f=(double)d/R;printf("eps %.0e: %d flips %.5f factor %.2f\n",r,d,f,prev/f);prev=f;}
 {int d=0;for(int i=0;i<N;i++){double x,y;P(&x,&y);d+=run(x,y,g,h,0)!=run(x,y,g+.01,h,0);}printf("friction +0.01 recolours %.3f\n",(double)d/N);}
 for(int e=2;e<=4;e++){double r=pow(10,-e),ts[400];int n=0;while(n<400){double x,y,a=U()*2*M_PI;P(&x,&y);double x2=x+r*cos(a),y2=y+r*sin(a);if(run(x,y,g,h,0)==run(x2,y2,g,h,0))continue;double s[4]={x,y,0,0},q[4]={x2,y2,0,0};int i=0;for(;i<5000&&hypot(s[0]-q[0],s[1]-q[1])<.5;i++){st_d(s,g,h);st_d(q,g,h);}ts[n++]=i*h;}qsort(ts,n,8,cmp);printf("eps %.0e parted p50 %.2f\n",r,ts[200]);}
 double hs[][2]={{.04,.0065},{.04,.02},{.02,.01}};for(int e=0;e<3;e++){int d=0;for(int i=0;i<N;i++){double x,y;P(&x,&y);d+=run(x,y,g,hs[e][0],0)!=run(x,y,g,hs[e][1],0);}printf("full view: step %.4f vs %.4f disagree %.4f\n",hs[e][0],hs[e][1],(double)d/N);}
 for(double w=1e-2;w>5e-7;w/=10){int a=0,b=0,n=0;for(int j=0;j<40;j++)for(int i=0;i<150;i++){double x=bx[j]+(U()-.5)*w,y=by[j]+(U()-.5)*w;int t=run(x,y,g,.02,0);a+=runf(x,y,g,.02)!=t;b+=run(x,y,g,.01,0)!=t;n++;}printf("window %.0e: 32 v 64 bit same step %.3f; step .02 v .01 %.3f\n",w,(double)a/n,(double)b/n);}
 // Find the edge: doubling search (round 1 rule) against a fine search, 24 directions
 {int K=250,miss=0,off2=0,off=0;double sz[250];clock_t t0;double tc=0;for(int k=0;k<K;k++){double x,y;P(&x,&y);int b=run(x,y,g,h,0);double lo=9,fi=9;t0=clock();for(double r=1e-6;r<=.55&&lo>8;r*=2){for(int j=0;j<24;j++)if(run(x+r*cos(j*M_PI/12),y+r*sin(j*M_PI/12),g,h,0)!=b){double p=r/2,q=r;for(int z=0;z<12;z++){double m=(p+q)/2;if(run(x+m*cos(j*M_PI/12),y+m*sin(j*M_PI/12),g,h,0)==b)p=m;else q=m;}if(q<lo)lo=q;}}tc+=(double)(clock()-t0)/CLOCKS_PER_SEC;
   for(double r=1e-6;r<=.55&&fi>8;r*=1.05)for(int j=0;j<24;j++)if(run(x+r*cos(j*M_PI/12),y+r*sin(j*M_PI/12),g,h,0)!=b){fi=r;break;}
   if(lo>8)miss++;else{off+=fi<lo/1.1;off2+=fi<lo/2;}sz[k]=lo;}qsort(sz,K,8,cmp);printf("find the edge, %d starts: none within 0.5 %d; doubling answer >10%% too big in %d, >2x too big in %d; size p10 %.2g p50 %.2g p90 %.2g; %.1f ms each native\n",K,miss,off,off2,sz[K/10],sz[K/2],sz[K*9/10],1e3*tc/K);}
 printf("runs that never settled: %ld\n",never);}
