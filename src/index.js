class Hangman{constructor(word,maxWrong=6){this.word=word.toLowerCase();this.maxWrong=maxWrong;this.guessed=new Set();this.wrong=0;}
 guess(letter){letter=letter.toLowerCase();if(this.guessed.has(letter))return this.state();
  this.guessed.add(letter);if(!this.word.includes(letter))this.wrong++;return this.state();}
 display(){return [...this.word].map(c=>this.guessed.has(c)?c:'_').join(' ');}
 state(){return {display:this.display(),wrong:this.wrong,
  won:[...this.word].every(c=>this.guessed.has(c)),lost:this.wrong>=this.maxWrong};}}
const WORDS=['bridge','english','dhaka','student','grammar','speaking'];
const randomWord=()=>WORDS[Math.floor(Math.random()*WORDS.length)];
module.exports={Hangman,randomWord,WORDS};
