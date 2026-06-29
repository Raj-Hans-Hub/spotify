

let songs;
let currentfolder;
console.log("hello")
let currentsong = new Audio();


function secTomin(sec) {

    if (isNaN(sec) || sec < 0) {

        return "not";
    }

    const min = Math.floor(sec / 60);
    const remin = Math.floor(sec % 60);

    const floormin = String(min).padStart(2, "0");
    const flooresec = String(remin).padStart(2, "0");

    return ` ${floormin}:${flooresec}`



}

async function getsong(folder) {
    currentfolder = folder;
    let a = await fetch(`http://127.0.0.1:3000/songs/${folder}`);

    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let at = div.getElementsByTagName("a");
    songs = [];

    for (let index = 0; index < at.length; index++) {
        const element = at[index];
        if (element.href.endsWith(".mp3")) {
            // console.log(element.href)
            songs.push(element.href.split(`%5Csongs%5C${folder}%5C`)[1])
        }
    }

    
    let songul = document.querySelector(".song_list").getElementsByTagName("ul")[0];
     songul.innerHTML=""
    for (const song of songs) {
        songul.innerHTML += `
        
                        <li>
                            <img src="svg/music-1.webp" class="invert" width="">
                            <div class="info">
                                <div>${song.replaceAll("%20", " ").replaceAll(/&amp;/g, "&")}</div>
                                <div>song artist</div>
                                </div>
                                <div class="play_now">
                                <span>Play Now</span>
                                <img src="svg/play-1.webp" class="invert" alt="">
                                
                                </div>
                                </li> 
                                
        `
    }

    clicksong();
    
}

async function clickcard() {

    Array.from(document.getElementsByClassName("card")).forEach(e => {
          
          e.addEventListener("click" , async item => {
              console.log("rpp"+item.target);
              


            // console.log("rajjj"+item.currentTarget.dataset.folder)
          await  getsong(item.currentTarget.dataset.folder);
            // console.log("ab"+songs)
            
            playsong(songs[0]);
        })



    })
}
async function diplayablume() {
    
    let a = await fetch("http://127.0.0.1:3000/songs/");
    let response = await a.text();
    
    let div = document.createElement("div");
    div.innerHTML = response;
    let ato= div.getElementsByTagName("a"); 
    
    var dip = document.querySelector(".container_right");
    Array.from(ato).forEach(async e=>{
        
        if (e.href.includes("songs")) {
            
            let folder = await e.href.split("%5C")[2].replaceAll("/","")
            
            // console.log("ooooo"+e.href.split("%5C")[2].replaceAll("/",""))
            // console.log("oopp"+folder.replaceAll("/",""))
            
            
            let bg = await fetch(`http://127.0.0.1:3000/songs/${folder}/info.json`);
            let repo = await bg.json()
        //    console.log("ttt"+repo.des)
           dip.innerHTML +=`
           <div data-folder="${folder}" class="card ">

                        <img src="songs/${folder}/cover.png" alt="">
                        <h2>${repo.title}</h2>
                        <p> ${repo.des} </p>

                    </div>
           `
           
        }
        
        await clickcard();
    })
    
    
    
    
};


function playsong(song_name, pause = false) {

    currentsong.src = `songs/${currentfolder}/${song_name.replaceAll(/&amp;/g, "&").replaceAll("%20", " ")}`;
    // console.log("yyy" + currentsong.src);

    if (!pause) {

        currentsong.play();
        play_btn.src = "../svg/pause-s.webp"
    }

    document.querySelector(".song_info").innerHTML = decodeURI(song_name)
    document.querySelector(".song_time").innerHTML = "00:00/00:00";


}

function clicksong(){
    Array.from(document.querySelector(".song_list").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", () => {

            // console.log("rammmmmm"+e.querySelector(".info").firstElementChild.innerHTML);
            // currentsong.pause();
            playsong(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })
    
}

async function main() {

    await getsong("cs");
    
    // console.log("ttt" + songs)
    // console.log("uuu" + currentfolder)
    playsong(songs[0], true);
    
    diplayablume();


    // let songul = document.querySelector(".song_list").getElementsByTagName("ul")[0];

    // for (const song of songs) {
    //     songul.innerHTML += `
        
    //                     <li>
    //                         <img src="svg/music-1.webp" class="invert" width="">
    //                         <div class="info">
    //                             <div>${song.replaceAll("%20", " ").replaceAll(/&amp;/g, "&")}</div>
    //                             <div>song artist</div>
    //                             </div>
    //                             <div class="play_now">
    //                             <span>Play Now</span>
    //                             <img src="svg/play-1.webp" class="invert" alt="">
                                
    //                             </div>
    //                             </li> 
                                
    //     `
    // }

    // Array.from(document.querySelector(".song_list").getElementsByTagName("li")).forEach(e => {
    //     e.addEventListener("click", () => {

    //         console.log("rammmmmm"+e.querySelector(".info").firstElementChild.innerHTML);
    //         // currentsong.pause();
    //         playsong(e.querySelector(".info").firstElementChild.innerHTML.trim())
    //     })
    // })

    //   start code play pause btn

    play_btn.addEventListener("click", () => {

        if (currentsong.paused) {


            play_btn.src = "../svg/pause-s.webp"
            currentsong.play();
        }
        else {


            currentsong.pause();
            play_btn.src = "../svg/play-s.webp"


        }


    })
    //   end code play pause btn      

    // star next btn coding

    next_btn.addEventListener("click", () => {

        // console.log(currentsong.src.split("/")[4])
        let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])

        if (index < songs.length) {

            playsong(songs[index + 1]);

        }
    })



    // end next btn coding 

    // star pre btn coding

    previous_btn.addEventListener("click", () => {

        // console.log(currentsong.src.split("/")[4])
        let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])

        if (index > 0) {

            playsong(songs[index - 1]);

        }
    })



    // end pre btn coding 


    // currentsong durection

    currentsong.addEventListener("timeupdate", e => {
        // console.log(e.target.currentTime, e.target.duration)
        document.querySelector(".song_time").innerHTML = `${secTomin(e.target.currentTime)}/${secTomin(e.target.duration)}`;

        let pre = (e.target.currentTime / e.target.duration) * 100;
        document.querySelector(".cricle").style.left = pre + "%"
        
    })

    // start seekbar coding

    document.querySelector(".playbar").addEventListener("click", e => {

        // console.log(e, e.target.getBoundingClientRect().width, e.offsetX);

        const present = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".cricle").style.left = present + "%"
        currentsong.currentTime = (currentsong.duration) * present / 100;
    });


    // end seekbar coding
    // start volume codeing


    range.addEventListener("change", e => {

        // console.log(e.value, e.target.value)

        let prevo = e.target.value / 100

        currentsong.volume = prevo;
        if (currentsong.volume == 0) {

            document.querySelector(".volume_h").src = "svg/volume-m.webp";

        }

        else {

            document.querySelector(".volume_h").src = "svg/volume-h.webp";

        }

    })
    // end volume codeing



    // start mute coding

    document.querySelector(".volume_h").addEventListener("click", e => {
        if (e.target.src.includes("volume-h.webp")) {

            e.target.src = e.target.src.replace("volume-h.webp", "volume-m.webp")
            currentsong.volume = 0;
            range.value = 0;

        }

        else {

            e.target.src = e.target.src.replace("volume-m.webp", "volume-h.webp")
            currentsong.volume = .50;
            range.value = 50;

            
            
        }
        
        
        
    })
    

    // end mute coding
    //    start menubar conding
    document.querySelector(".menu_svg").addEventListener("click" , ()=>{
     
        document.querySelector(".left").style.left="0";


    })

    document.querySelector(".close_svg").addEventListener("click", ()=>{

        document.querySelector(".left").style.left="-100%";
    })

    //    end menubar conding


}

 

main();

            