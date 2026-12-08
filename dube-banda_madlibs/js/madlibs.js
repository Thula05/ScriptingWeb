console.log("What");

function madlib() {

    let noun = document.querySelector('input[name="noun"]').value;
    let adjective = document.querySelector('input[name="adjective"]').value;
    let object = document.querySelector('input[name="object"]').value;
    let sound = document.querySelector('input[name="sound"]').value;
    let emotion = document.querySelector('input[name="emotion"]').value;
    let colour = document.querySelector('input[name="colour"]').value;
    let name = document.querySelector('input[name="name"]').value;
    let pluralNoun = document.querySelector('input[name="pluralNoun"]').value;
    let foodItem = document.querySelector('input[name="foodItem"]').value;
    let number = document.querySelector('input[name="number"]').value;


    if (!noun) {
        console.log("Please enter a word")

    }
    else if (!adjective) {
        console.log("Please enter a word")
    }
     else if (!object) {
        console.log("Please enter a word")
    }
     else if (!sound) {
        console.log("Please enter a word")
    }
     else if (!emotion) {
        console.log("Please enter a word")
    }
     else if (!colour) {
        console.log("Please enter a word")
    }
     else if (!name) {
        console.log("Please enter a word")
    }
     else if (!pluralNoun) {
        console.log("Please enter a word")
    }

     else if (!foodItem) {
        console.log("Please enter a word")
    }
     else if (!name) {
        console.log("Please enter a word")
    }

    




    console.log(noun);
    console.log(adjective);
    console.log(object);
    console.log(sound);
    console.log(emotion);
    console.log(colour);
    console.log(name);
    console.log(pluralNoun);
    console.log(foodItem);
    console.log(number);


    document.getElementById("story_output").innerHTML = `
     <div class="container">
            <div class="row">
                <div class="col-sm-12">

                    
                <p> One ${adjective} morning, a ${noun}, named ${name} woke up to discover that their &
 ${object} had mysteriously disappeared. They immediately grabbed their ${object} and rushed outside to investigate. While walking through the 
 ${noun}, they heard a strange ${sound} coming from a ${object}. Curious and ${emotion}, they decided to follow the noise. After walking for ${number} minutes, they discovered a mysterious ${colour} door  

Without thinking twice, ${name} opened the door and found themselves inside a secret underground [place]. The room was filled with ${pluralNoun}, glowing ${colour} lights, and a giant ${adjective} staircase. At the bottom of the staircase stood a strange ${noun} . The thing looked at ${name} and said, "If you want to find what you lost, you must first bring me a ${foodItem}." Luckily, ${name} had a ${foodItem} in their pocket. They handed it over, and the thing happily pointed toward a large ${adjective} chest sitting in the corner. 

Excited,${name} rushed toward the chest and slowly opened it. Inside, they found their missing ${object}, along with ${number} bags of ${pluralNoun} and a mysterious note. The note read, "Congratulations! You have successfully completed the challenge. Your reward is ${noun}."
</p> </div>
            </div>
        </div>`;


}