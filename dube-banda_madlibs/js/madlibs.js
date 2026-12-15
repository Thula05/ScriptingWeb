console.log("What");


    let noun;
    let adjective;
    let object;
    let sound ;
    let emotion;
    let colour;
    let names;
    let pluralNoun;
    let foodItem;
    let number ;

function madlib() {

     noun = document.querySelector('input[name="noun"]').value;
     adjective = document.querySelector('input[name="adjective"]').value;
     object = document.querySelector('input[name="object"]').value;
    sound = document.querySelector('input[name="sound"]').value;
    emotion = document.querySelector('input[name="emotion"]').value;
    colour = document.querySelector('input[name="colour"]').value;
    names = document.querySelector('input[name="name"]').value;
    pluralNoun = document.querySelector('input[name="pluralNoun"]').value;
     foodItem = document.querySelector('input[name="foodItem"]').value;
     number = document.querySelector('input[name="number"]:checked').value;
  


    
    console.log(noun);
    console.log(adjective);
    console.log(object);
    console.log(sound);
    console.log(emotion);
    console.log(colour);
    console.log(names);
    console.log(pluralNoun);
    console.log(foodItem);
    console.log(number);
   


                     
 



}


const button2 = document.getElementById("highlightText");
  button2.addEventListener("click", Highlighttext);

function Highlighttext(){

 const paragraph1 = document.getElementById("story_output");
 const paragraph2 = document.getElementById("Shuffle_output");

  const wordsToFind = [
    adjective.trim(),
    noun.trim(),
    object.trim(),
    sound.trim(),
    emotion.trim(),
    colour.trim(),
    names.trim(),
    pluralNoun.trim(),
    foodItem.trim(),
    number.trim(),

  ];

  
  
   
   
  
paragraph1.innerHTML = paragraph1.innerHTML
paragraph2.innerHTML = paragraph2.innerHTML
    .replaceAll("<mark>", "")
    .replaceAll("</mark>", "");


[paragraph1, paragraph2].forEach((paragraph) => {
 
  if (!paragraph) return;


  paragraph.innerHTML = paragraph.innerHTML
    .replaceAll("<mark>", "")
    .replaceAll("</mark>", "");


  wordsToFind.forEach((word) => {
    if (!word) return;

    paragraph.innerHTML = paragraph.innerHTML.replaceAll(
      word,
      `<mark>${word}</mark>`
    );
  });
});

}


  const button = document.getElementById("maintext");
  button.addEventListener("click", Maintext);

function Maintext(){

console.log(noun);
    console.log(adjective);
    console.log(object);
    console.log(sound);
    console.log(emotion);
    console.log(colour);
    console.log(names);
    console.log(pluralNoun);
    console.log(foodItem);
    console.log(number);
  

    document.getElementById("story_output").innerHTML = `
     <div class="container SecBody">
            <div class="row">
                <div class="col-sm-12 SecColour ibm-plex-mono-regular 
	py-3
">

                    
 
<p>
One ${ adjective} morning, a  ${noun} named ${names} woke up aboard their spaceship to discover that their favourite ${object} had mysteriously disappeared. Confused and ${emotion}, they immediately checked the ship's computer, but all it displayed was a strange message: "WARNING! UNKNOWN LIFEFORM DETECTED!" ${names} quickly put on their ${adjective} spacesuit and headed outside to investigate. While travelling across the surface of the planet, they heard a strange ${sound} coming from behind a nearby ${noun}. Curious, they decided to follow the noise. After walking for ${number} minutes, they discovered a mysterious ${colour} portal floating above the ground.
</p>

<p>
Without thinking twice, ${names} stepped through the portal and found themselves inside a secret underground place. The room was filled with glowing ${pluralNoun}, strange machines, and bright ${colour} lights. At the bottom of a giant staircase stood a strange-looking alien with ${number} eyes and a ${adjective} voice. The alien introduced itself as the Guardian of Planet X and explained that it had taken the missing ${object} to protect the galaxy. It told ${names}, "If you want your belongings back, you must first bring me a ${foodItem} from the planet's surface." Luckily, ${names} had a ${foodItem} in their backpack and handed it over. The alien was delighted and pointed towards a massive ${colour} chest sitting in the corner of the room.
</p>

<p>
Excited, ${names} rushed towards the chest and slowly opened it. Inside, they found their missing ${object}, along with ${number} bags of ${pluralNoun} and a mysterious golden key. Before they could celebrate, the alien suddenly shouted, "The galaxy is in danger! You are the only one who can save us!" The alien handed ${names} a map leading to the planet's most powerful ${noun}. Determined to become a hero, ${names} grabbed the map and rushed back through the portal towards their spaceship. As they prepared for takeoff, the ship's computer announced, "Mission accepted. Destination: Planet X." And just like that, ${names}'s ordinary day had turned into the greatest space adventure in the history of the galaxy.
</p>

  

            </div>
        </div>`;

}





const button3 = document.getElementById("shuffle");
  button3.addEventListener("click", Shuffle);

function Shuffle() {

 
   noun = adjective;
    adjective = colour;
    object = emotion;
    sound = names;
    emotion = noun;
    names = foodItem;
    pluralNoun = number;
    foodItem = sound;
    number = object;
    
  
 


     document.getElementById("Shuffle_output").innerHTML = `
     <div class="container SecBody">
            <div class="row">
                <div class="col-sm-12 SecColour ibm-plex-mono-regular 
	py-3
">

                    
 
<p>
One ${ adjective} morning, a  ${noun} named ${names} woke up aboard their spaceship to discover that their favourite ${object} had mysteriously disappeared. Confused and ${emotion}, they immediately checked the ship's computer, but all it displayed was a strange message: "WARNING! UNKNOWN LIFEFORM DETECTED!" ${names} quickly put on their ${adjective} spacesuit and headed outside to investigate. While travelling across the surface of the planet, they heard a strange ${sound} coming from behind a nearby ${noun}. Curious, they decided to follow the noise. After walking for ${number} minutes, they discovered a mysterious ${colour} portal floating above the ground.
</p>

<p>
Without thinking twice, ${names} stepped through the portal and found themselves inside a secret underground place. The room was filled with glowing ${pluralNoun}, strange machines, and bright ${colour} lights. At the bottom of a giant staircase stood a strange-looking alien with ${number} eyes and a ${adjective} voice. The alien introduced itself as the Guardian of Planet X and explained that it had taken the missing ${object} to protect the galaxy. It told ${names}, "If you want your belongings back, you must first bring me a ${foodItem} from the planet's surface." Luckily, ${names} had a ${foodItem} in their backpack and handed it over. The alien was delighted and pointed towards a massive ${colour} chest sitting in the corner of the room.
</p>

<p>
Excited, ${names} rushed towards the chest and slowly opened it. Inside, they found their missing ${object}, along with ${number} bags of ${pluralNoun} and a mysterious golden key. Before they could celebrate, the alien suddenly shouted, "The galaxy is in danger! You are the only one who can save us!" The alien handed ${names} a map leading to the planet's most powerful ${noun}. Determined to become a hero, ${names} grabbed the map and rushed back through the portal towards their spaceship. As they prepared for takeoff, the ship's computer announced, "Mission accepted. Destination: Planet X." And just like that, ${names}'s ordinary day had turned into the greatest space adventure in the history of the galaxy.
</p>



            </div>
        </div>`;

    

}