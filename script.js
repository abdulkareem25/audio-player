const tracks = [
  {
    img: "./assets/images/001.jpg",
    title: "Surat Al-Fatiha",
    artist: "Saad al-Ghaamidi",
    dur: "00:00:46",
    audio: "./assets/audios/001.mp3"
  },
  {
    img: "./assets/images/002.jpg",
    title: "Surat Al-Baqara",
    artist: "Saad al-Ghaamidi",
    dur: "01:57:34",
    audio: "./assets/audios/002.mp3"
  },
  {
    img: "./assets/images/003.jpg",
    title: "Surat Aal-E-Imran",
    artist: "Saad al-Ghaamidi",
    dur: "01:05:35",
    audio: "./assets/audios/003.mp3"
  },
  {
    img: "./assets/images/004.jpg",
    title: "Surat An-Nisa",
    artist: "Saad al-Ghaamidi",
    dur: "01:13:07",
    audio: "./assets/audios/004.mp3"
  },
  {
    img: "./assets/images/005.jpg",
    title: "Surat Al-Maeda",
    artist: "Saad al-Ghaamidi",
    dur: "00:50:17",
    audio: "./assets/audios/005.mp3"
  },
  {
    img: "./assets/images/006.jpg",
    title: "Surat Al-Anaam",
    artist: "Saad al-Ghaamidi",
    dur: "00:55:34",
    audio: "./assets/audios/006.mp3"
  },
  {
    img: "./assets/images/007.jpg",
    title: "Surat Al-Araf",
    artist: "Saad al-Ghaamidi",
    dur: "01:04:14",
    audio: "./assets/audios/007.mp3"
  }
];

const createTrackElement = (track, idx) => {
  const trackEl = document.createElement('div');
  trackEl.classList.add('track');
  trackEl.dataset.index = idx;

  const thumbEl = document.createElement("div");
  thumbEl.classList.add("thumb");

  const img = document.createElement("img");
  thumbEl.appendChild(img);
  img.setAttribute('src', track.img)

  const meta = document.createElement("div");
  meta.classList.add("meta");

  const title = document.createElement("div");
  title.classList.add("title");
  title.textContent = track.title;

  const artist = document.createElement("div");
  artist.classList.add("artist");
  artist.textContent = track.artist;

  meta.appendChild(title);
  meta.appendChild(artist);

  const dur = document.createElement("div");
  dur.classList.add("dur");
  dur.textContent = track.dur;

  trackEl.appendChild(thumbEl);
  trackEl.appendChild(meta);
  trackEl.appendChild(dur);

  document.querySelector("aside").appendChild(trackEl);
};

tracks.forEach((track, idx) => createTrackElement(track, idx));

const album = document.querySelector('.album img');
const aside = document.querySelector('aside');
const playBtn = document.querySelector('.play-btn');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let current;
let activeTrack = null;
let aud = new Audio();

aside.addEventListener('click', (e) => {
  const track = e.target.closest('.track');

  if (!track) return;

  if (track === activeTrack) return;

  if (activeTrack) {
    activeTrack.classList.remove('active');
  }

  track.classList.add('active');
  activeTrack = track;
  let index = activeTrack.dataset.index;
  current = index;

  album.setAttribute('src', tracks[index].img);

  aud.src = tracks[index].audio;
  aud.play();

  playBtn.classList.add('playing');
});


playBtn.addEventListener('click', () => {
  let playing = playBtn.classList.contains('playing');
  if (playing) {
    playBtn.classList.remove('playing');
    aud.pause();
  } else {
    aud.play();
    playBtn.classList.add('playing');
  }
});


prevBtn.addEventListener('click', () => {
  if (current > 0) current--
  else current = tracks.length - 1;

  album.setAttribute('src', tracks[current].img);
  aud.src = tracks[current].audio;
  aud.play();

  playBtn.classList.add('playing');

  if (activeTrack) activeTrack.classList.remove('active');

  document.querySelectorAll('.track').forEach((track) => {
    if (track.dataset.index == current) {
      track.classList.add('active');
      activeTrack = track;
    }
  });

})


nextBtn.addEventListener('click', () => {
  if (current < tracks.length - 1) current++
  else current = 0;

  album.setAttribute('src', tracks[current].img);
  aud.src = tracks[current].audio;
  aud.play();

  playBtn.classList.add('playing');

  if (activeTrack) activeTrack.classList.remove('active');

  document.querySelectorAll('.track').forEach((track) => {
    if (track.dataset.index == current) {
      track.classList.add('active');
      activeTrack = track;
    }
  });

})