"use client";
import { useState } from "react";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Yakin nih?",
      "Kalau aku maksa gimana?",
      "Ayolah, plis",
      "Jangan gitu dong :(",
      "Aku mati nih",
      "Fix, udah mati",
      "Oke, sekarang kamu ngobrol sama arwah Ewinn",
      "Plis!!!",
      "jahatt :((((",
      "Plis banget",
      "Aku udah di alam baka",
      "Parah bangett hiksss :("
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-6">
      {yesPressed ? (
        <>
          <img
            className="mt-4"
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
          />
          <div
            className="my-4 text-xl leading-relaxed max-w-2xl text-center"
            style={{ fontFamily: "Times New Roman, serif", whiteSpace: "pre-line" }}
          >
            <p className="font-bold text-2xl mb-4">MAACII VITAAA..</p>

            <p>
              Happy Birthday Vitaa!, Today is all about you, makasih yaaa kmu udah bertahan di dunia yang kejam cam babi ini sampai sekarang. 
              klasik banget ucapanku heheee, tapi seriusan, ini ucapan paling jujur dari aku, jangan kira bercanda ya hiksss.
            </p>

            <p>
              Makasih juga kamu masih tetap jadi dirimu sendiri sampe sekarang, semoga kamu tetap jadi orang yg sabar,
              selalu semangat dan selalu bisa membahagiakan orang" yg ada di sekitarmu salah satunya aku yg hidupnya semakin 
              bahagia semenjak ada km tapi jangan lupa utamain kebahagian diri kamu dulu baru orang lain.
              Aku memang ngaa gunaa, tapi aku janji akan selalu ada di sini, melewati semuanya.            
            </p>

            <p>
              Semoga di tahun-tahun berikutnya aku masih hidup yaa biar bisa ngerayain hari spesial kamu lagii
              sorry belum bisa ngasih banyak ke kamu tapi doaku selalu yg terbaik buat km.
              Doaku Semoga di usia baru ini selalu diberi kesehatan, lancar terus kuliahnya, hati yang tenang, 
              dan kebahagiaan tanpa henti. Semoga langkahmu selalu dimudahkan, dipertemukan dengan orang-orang baik, 
              dan harapanmu bisa terwujud satu per satu. Sekali lagi Happy Birthday.
            </p>

            <p>--- Live well, I always pray for u here and of course.</p>

            <p>I always support whatever choice u make, as long as it's good for u.</p>

            <p>GOD BLESS YOUU VITAA</p>

            <p className="font-bold">wlee :P</p>
          </div>
        </>
      ) : (
        <>
          <img
            className="h-[200px] mt-4"
            src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
          />
          <div
            className="my-6 text-center"
            style={{ fontFamily: "Times New Roman, serif" }}
          >
            <h1 className="text-4xl font-bold mb-2">Happy Birthday Vitaa!?!?</h1>
            <h2 className="text-2xl">Maww baca suratku tydaa</h2>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700"
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              Yes
            </button>
            <button
              onClick={handleNoClick}
              className="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
            >
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
