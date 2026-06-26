const quotes = [
  "No problem can be solved from the same level of consciousness that created it. - Albert Einstein",
  "If you are going through hell, keep going. - Winston Churchill",
  "If you don't like something, change it. If you can't change it, change your attitude. - Maya Angelou",
  "Your time is limited, so don't waste it living someone else's life. - Steve Jobs",
  "If you don't like the road you're walking, start paving another one. - Dolly Parton",
  "I think, therefore I am. - Rene Descartes",
  "It's kind of fun to do the impossible. - Walt Disney",
  "Do not go where the path may lead, go instead where there is no path and leave a trail. - Ralph Waldo Emerson",
  "You have power over your mind, not outside events. Realize this, and you will find strength. - Marcus Aurelius",
  "Why do they call it rush hour when nothing moves? - Robin Williams",
  "Optimism is the faith that leads to achievement. - Helen Keller",
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "A girl should be two things: who and what she wants. - Coco Chanel",
  "Always be yourself, express yourself, have faith in yourself. - Bruce Lee",
  "If at first you don't succeed, try, try again. Then quit. There's no point in being a damn fool about it. - W. C. Fields",
  "Today you are You, that is truer than true. There is no one alive who is Youer than You. - Dr. Seuss",
  "The time is always right to do what is right. - Martin Luther King Jr.",
  "Simplicity is the ultimate sophistication. - Leonardo da Vinci",
  "It always seems impossible until it's done. - Nelson Mandela",
  "It does not matter how slowly you go as long as you do not stop. - Confucius"
];

const button=document.querySelector('button');

const quote = document.querySelector('h1');

button.addEventListener('click',()=>{
    const index = Math.floor(Math.random()*20);
    quote.textContent=quotes[index];
})