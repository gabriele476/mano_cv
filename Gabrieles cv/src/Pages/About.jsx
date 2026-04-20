import { useState } from "react";

function About() {
  const [show, setShow] = useState(false);

  return (
    <div className="section">
      <h1>Apie mane</h1>

      <p>Aš esu Gabrielė Jocevičiūtė, 11tokė kuri mokosi programavimo.</p>

      <p>Moku:</p>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
      </ul>

      <button onClick={() => setShow(!show)}>
        {show ? "Slėpti info" : "Rodyti daugiau"}
      </button>

      {show && <p>Papildoma informacija apie mane esu komunikabili, kūrybinga, mėgstu sportuoti,daug savanoriauju, taip pat esu linksma ir pasiryžusi praeiti visus gyvenimo sunkumus.</p>}
    </div>
  );
}

export default About;