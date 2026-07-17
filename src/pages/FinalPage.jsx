import "./FinalPage.css";

function FinalPage() {
  return (
    <div className="final-page">

      {[...Array(40)].map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`
          }}
        >
          ❤️
        </span>
      ))}

      <div className="final-card">

        <h1>
          Thank You Maa ❤️
        </h1>
        <div className="final-photos">

  <img src="/final/1.jpg" />
  <img src="/final/2.jpg" />
  <img src="/final/3.jpg" />

</div>

        <p>
          Thank you for opening every page,
          reading every memory,
          and being the most beautiful part
          of my life.
        </p>

        <p>
          This website was made with lots
          and lots of love only for you.
        </p>

        <h2>
          Forever Yours,
          <br />
          Balaji ❤️
        </h2>

      </div>

    </div>
  );
}

export default FinalPage;