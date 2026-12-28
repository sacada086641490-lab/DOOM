import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();
  return (
    <section className="home-page">
      <div className="home-copy">
        <h1>RIP AND TEAR EAT AND REFUEL</h1>
        <p>
          Even the Slayer knows what happens when supplies run dry. When the
          ammo runs out, it's time to get resourceful. But when your stomach
          runs empty, there's only one solution: hit the refueling station, grab
          your rations, and get back to ripping and tearing.
        </p>
      </div>
      <div className="home-actions">
        <button onClick={() => navigate("/menu")}>REFILL MY SUPPLIES</button>
      </div>
    </section>
  );
}
