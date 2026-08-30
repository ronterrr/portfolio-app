import heroImage from "../assets/hero.png";

export default function Home() {
  return (
    <div>
      <section>
        <img src={heroImage} alt="Hero" style={{ width: "100%", maxHeight: "400px", objectFit: "cover" }} />
        <h1>Hi, I'm Ben-G</h1>
        <p>Welcome to my portfolio — I build web applications and love learning new things.</p>
      </section>
    </div>
  );
}