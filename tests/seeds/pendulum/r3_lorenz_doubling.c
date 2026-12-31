// Does Lorenz double its period? Count distinct successive maxima of z after a long transient. cc -O3 -lm
#include <stdio.h>
#include <math.h>
static double R;static void f(const double*s,double*d){d[0]=10*(s[1]-s[0]);d[1]=s[0]*(R-s[2])-s[1];d[2]=s[0]*s[1]-8*s[2]/3;}
static void st(double*s,double h){double a[4][3],t[3];f(s,a[0]);for(int k=1;k<4;k++){double c=k<3?h/2:h;for(int i=0;i<3;i++)t[i]=s[i]+c*a[k-1][i];f(t,a[k]);}for(int i=0;i<3;i++)s[i]+=h/6*(a[0][i]+2*a[1][i]+2*a[2][i]+a[3][i]);}
int main(){double rs[]={28,99.55,99.6,99.7,99.9,100.2,100.5,155,160,220,230,240,320};for(int q=0;q<13;q++){R=rs[q];for(int H=0;H<2;H++){double h=H?.00025:.0005,s[3]={1.1,2.3,20},pk[400];int n=0;for(long i=0;i<(long)(1500/h);i++)st(s,h);double a=s[2],b=s[2];while(n<400){st(s,h);if(b>a&&b>s[2]){double d=a-2*b+s[2];pk[n++]=b-(s[2]-a)*(s[2]-a)/(8*d);}a=b;b=s[2];}
 int k=0;double u[400];for(int i=0;i<400;i++){int j=0;for(;j<k;j++)if(fabs(u[j]-pk[i])<1e-3)break;if(j==k)u[k++]=pk[i];}int per=0;for(int m=1;m<=64&&!per;m++){int ok=1;for(int i=0;i+m<400;i++)if(fabs(pk[i]-pk[i+m])>1e-3){ok=0;break;}if(ok)per=m;}printf("rho %.2f step %g: distinct peaks %d, repeats every %d peaks (0 = never)\n",R,h,k,per);}}}
