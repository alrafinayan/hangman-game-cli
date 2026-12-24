const {Hangman}=require('../src');const a=require('node:assert');const t=require('node:test');
t('hangman',()=>{const g=new Hangman('cat',2);a.strictEqual(g.guess('c').display,'c _ _');
g.guess('x');a.strictEqual(g.state().wrong,1);g.guess('a');a.strictEqual(g.guess('t').won,true);});
