import manofoto from "../assets/manofoto.jpg" ;

function Home() {
  return (
    <div className="section">
      <h1>Gabrielė Jocevičiūtė</h1>
      <p>Esu pradedančioji programuotoja.</p>

      <img src={manofoto} alt="mano foto" />
    </div>
  );
}

export default Home;