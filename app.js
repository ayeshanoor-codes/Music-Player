 //Song 1
let audio = document.getElementById("audio");
let playBtn = document.getElementById("play");
let pauseBtn = document.getElementById("pause");
let progress = document.getElementById("progress");
let timeSpan = document.getElementById("time");

playBtn.onclick = () => audio.play();
pauseBtn.onclick = () => audio.pause();

audio.ontimeupdate = () =>{
    progress.value = (audio.currentTime / audio.duration) * 100;

    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);

    timeSpan.textContent = `${minutes}:${seconds.toString().padStart(2 , '0')}`;
};

progress.oninput = () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
};




 //Song 2
let audio2 = document.getElementById("audio2");
let playBtn2 = document.getElementById("play2");
let pauseBtn2 = document.getElementById("pause2");
let progress2 = document.getElementById("progress2");
let timeSpan2 = document.getElementById("time2");

playBtn2.onclick = () => audio2.play();
pauseBtn2.onclick = () => audio2.pause();

audio2.ontimeupdate = () =>{
    progress2.value = (audio2.currentTime / audio2.duration) * 100;

    let minutes2 = Math.floor(audio2.currentTime / 60);
    let seconds2 = Math.floor(audio2.currentTime % 60);

    timeSpan2.textContent = `${minutes2}:${seconds2.toString().padStart(2 , '0')}`;
};

progress2.oninput = () => {
    audio2.currentTime = (progress2.value / 100) * audio2.duration;
};




 //Song 3
let audio3 = document.getElementById("audio3");
let playBtn3 = document.getElementById("play3");
let pauseBtn3 = document.getElementById("pause3");
let progress3 = document.getElementById("progress3");
let timeSpan3 = document.getElementById("time3");

playBtn3.onclick = () => audio3.play();
pauseBtn3.onclick = () => audio3.pause();

audio3.ontimeupdate = () =>{
    progress3.value = (audio3.currentTime / audio3.duration) * 100;

    let minutes3 = Math.floor(audio3.currentTime / 60);
    let seconds3 = Math.floor(audio3.currentTime % 60);

    timeSpan3.textContent = `${minutes3}:${seconds3.toString().padStart(2 , '0')}`;
};

progress3.oninput = () => {
    audio3.currentTime = (progress3.value / 100) * audio3.duration;
};




 //Song 4
let audio4 = document.getElementById("audio4");
let playBtn4 = document.getElementById("play4");
let pauseBtn4 = document.getElementById("pause4");
let progress4 = document.getElementById("progress4");
let timeSpan4 = document.getElementById("time4");

playBtn4.onclick = () => audio4.play();
pauseBtn4.onclick = () => audio4.pause();

audio4.ontimeupdate = () =>{
    progress4.value = (audio4.currentTime / audio4.duration) * 100;

    let minutes4 = Math.floor(audio4.currentTime / 60);
    let seconds4 = Math.floor(audio4.currentTime % 60);

    timeSpan4.textContent = `${minutes4}:${seconds4.toString().padStart(2 , '0')}`;
};

progress4.oninput = () => {
    audio4.currentTime = (progress4.value / 100) * audio4.duration;
};





 //Song 5
let audio5 = document.getElementById("audio5");
let playBtn5 = document.getElementById("play5");
let pauseBtn5 = document.getElementById("pause5");
let progress5 = document.getElementById("progress5");
let timeSpan5 = document.getElementById("time5");

playBtn5.onclick = () => audio5.play();
pauseBtn5.onclick = () => audio5.pause();

audio5.ontimeupdate = () =>{
    progress5.value = (audio5.currentTime / audio5.duration) * 100;

    let minutes5 = Math.floor(audio5.currentTime / 60);
    let seconds5 = Math.floor(audio5.currentTime % 60);

    timeSpan5.textContent = `${minutes5}:${seconds5.toString().padStart(2 , '0')}`;
};

progress5.oninput = () => {
    audio5.currentTime = (progress5.value / 100) * audio5.duration;
};




 //Song 6
let audio6 = document.getElementById("audio6");
let playBtn6 = document.getElementById("play6");
let pauseBtn6 = document.getElementById("pause6");
let progress6 = document.getElementById("progress6");
let timeSpan6 = document.getElementById("time6");

playBtn6.onclick = () => audio6.play();
pauseBtn6.onclick = () => audio6.pause();

audio6.ontimeupdate = () =>{
    progress6.value = (audio6.currentTime / audio6.duration) * 100;

    let minutes6 = Math.floor(audio6.currentTime / 60);
    let seconds6 = Math.floor(audio6.currentTime % 60);

    timeSpan6.textContent = `${minutes6}:${seconds6.toString().padStart(2 , '0')}`;
};

progress6.oninput = () => {
    audio6.currentTime = (progress6.value / 100) * audio6.duration;
};




 //Song 7
let audio7 = document.getElementById("audio7");
let playBtn67= document.getElementById("play7");
let pauseBtn7 = document.getElementById("pause7");
let progress7 = document.getElementById("progress7");
let timeSpan7 = document.getElementById("time7");

playBtn7.onclick = () => audio7.play();
pauseBtn7.onclick = () => audio7.pause();

audio7.ontimeupdate = () =>{
    progress7.value = (audio7.currentTime / audio7.duration) * 100;

    let minutes7 = Math.floor(audio7.currentTime / 60);
    let seconds7 = Math.floor(audio7.currentTime % 60);

    timeSpan7.textContent = `${minutes7}:${seconds7.toString().padStart(2 , '0')}`;
};

progress7.oninput = () => {
    audio7.currentTime = (progress7.value / 100) * audio7.duration;
};




 //Song 8
let audio8 = document.getElementById("audio8");
let playBtn68 = document.getElementById("play8");
let pauseBtn8 = document.getElementById("pause8");
let progress8 = document.getElementById("progress8");
let timeSpan8 = document.getElementById("time8");

playBtn8.onclick = () => audio8.play();
pauseBtn8.onclick = () => audio8.pause();

audio8.ontimeupdate = () =>{
    progress8.value = (audio8.currentTime / audio8.duration) * 100;

    let minutes8 = Math.floor(audio8.currentTime / 60);
    let seconds8 = Math.floor(audio8.currentTime % 60);

    timeSpan8.textContent = `${minutes8}:${seconds8.toString().padStart(2 , '0')}`;
};

progress8.oninput = () => {
    audio8.currentTime = (progress8.value / 100) * audio8.duration;
};