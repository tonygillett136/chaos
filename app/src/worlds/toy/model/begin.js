/** Where each named rule begins: a start on which it lives (app/tests/toy/claims.mjs runs them). [how, seed, block, steps before it is shown] */
export const BEGIN={Ripples:['ridges',48,5],Swimmers:['swimmers',1,4,320],Hodge:['1991',1,20,400],Eat:['1991',1,20,1000],NLUKY:['1991',29,20,350],Tube:['1991',1,20,1000],RUG:['static',1,38],LIFE:['static',2,2]},begin=k=>BEGIN[k]??['1991',1,20];
/** The starts each named rule goes on from, no two of them the same (app/tests/toy/truth.mjs runs every one). Other numbers get those of the rule they belong to. */
const ALL=['1991','static','square','diamond','ring'],MORE=[...ALL,'one'],TWO=['1991','static'],ONE=['1991'];
export const SUITS={Ripples:['long','handful','static'],Swimmers:['swimmers','ring'],Hodge:ALL,Eat:TWO,NLUKY:TWO,Tube:MORE,'Eat, crisp':ONE,Copier:MORE,CORRECT:ALL,DETAILS:MORE,RUG:['static','square','diamond'],WOVEN:MORE,LIFE:ALL,BRAIN:ONE,STICKS:['1991','ring'],RAINZHA:TWO,FADERS:ONE,SQUARES:MORE,OCTAGONS:MORE,JAZZ:MORE};
