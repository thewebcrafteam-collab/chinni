import HTMLFlipBook from "react-pageflip";
import memories from "../data/memories";
import "./Diary.css";

function Diary({ onComplete }) {
  return (
    <div className="diary-container">

      <div className="hearts">
        {[...Array(25)].map((_, i) => (
          <span
  key={i}
  style={{
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 10}s`,
    fontSize: `${18 + Math.random() * 18}px`
  }}
>
  ❤️
</span>
        ))}
      </div>

      <HTMLFlipBook
        width={350}
        height={550}
        minWidth={300}
        maxWidth={450}
        mobileScrollSupport={true}
        showCover={true}
        drawShadow={true}
        flippingTime={900}
      >
        {/* Cover */}
        <div className="cover-page">

          <div className="cover-glow"></div>

          <h1>📖</h1>

          <h2>Mana Memories</h2>

          <p>
            Every page contains
            a small piece of our love ❤️
          </p>

          <h3>
            ❤️❤️Charitha
                      Weds 
                            Balaji ❤️❤️
          </h3>

        </div>

        {/* Memories */}

        {memories.map((memory) => (
          <div
            key={memory.id}
            className="memory-page"
          >
            <div className="page-number">
              {memory.id}/10
            </div>

            <h2>
              {memory.title}
            </h2>

            {memory.type === "image" ? (
              <img
                src={memory.image}
                alt=""
              />
            ) : (
              <video
                src={memory.image}
                controls
              />
            )}

            <p>
              {memory.text}
            </p>
          </div>
        ))}

        {/* Last Page */}

        <div className="last-page">

          <h2>
            Thank You Maa ❤️
          </h2>

          <p>
            Anthe Maaaa❤️...
            Thittukovaddu ado ala try chesa maa nee kannayya ni kshaminchesey amaina mistake chesi unte,
            Diary neeku nachindi ani anukuntunna Maaa,
            Love you so much Maaaaaaaaaaaa ❤️
          </p>

          <button onClick={onComplete}>
            Next konni danger things unnayi maa 😂
          </button>

        </div>

      </HTMLFlipBook>

    </div>
  );
}

export default Diary;