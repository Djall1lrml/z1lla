"use client";
import Link from "next/link";
import { useStore } from "./Store";
import { CATS, EM, fm } from "@/lib/constants";
const CAT_IMG = {
  Cameras: "/cats/cameras.jpg",
  Consoles: "/cats/consoles.jpg",
  Phones: "/cats/phones.jpg",
};
export default function Shop({ products, cat, settings }) {
  const { q, add, cart } = useStore();
  const list = products.filter(
    (x) => (cat === "All" || x.c === cat) && x.n.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <>
      <section className="hero">
        <div>
          <span className="pill">VINTAGE TECH · ALGERIA</span>
          <h1>Vintage tech.<br /><span>Zero hype.</span></h1>
          <p>
            Tested vintage digital cameras, PSP, iPods and more, picked one by one and delivered to your door.
            Follow the drops on Instagram @{settings.ig}.
          </p>
          <p>
            <Link className="btn r" href="/#shop">Shop now</Link>{" "}
            <Link className="btn o" href="/#how">How it works</Link>
          </p>
        </div>
        <img src="/logo.jpg" alt="Zilla" />
      </section>

      <div className="wrap">
        <div className="trust">
  <div><b>Every item tested</b><br /><small className="mu">Working before it ships</small></div>
  <div><b>58 wilayas</b><br /><small className="mu">Fast delivery</small></div>
  <div><b>Cash on delivery</b><br /><small className="mu">Pay when you receive</small></div>
  <div><b>Real photos</b><br /><small className="mu">What you see is what you get</small></div>
</div>

        <h2>Browse by category</h2>
        <div className="cats">
          {CATS.map((c) => (
            <Link key={c} className="ct" href={`/?cat=${encodeURIComponent(c)}#shop`}>
              <img src={CAT_IMG[c]} alt={c} />
              <b>{c}</b>
              <br />
              <small className="mu">{products.filter((x) => x.c === c).length} items</small>
            </Link>
          ))}
        </div>

        <h2 id="shop">
          {cat === "All" ? "All products" : cat}{" "}
          {cat !== "All" && (
            <Link href="/#shop" className="mu" style={{ fontSize: 14, fontWeight: 400 }}>show all</Link>
          )}
        </h2>
        <div className="grid">
          {list.length ? (
            list.map((x) => {
              const inCart = cart.find((c) => c.id === x.id)?.q || 0;
              const out = x.s < 1;
              const maxed = !out && inCart >= x.s;
              const original = Number(x.op ?? x.p ?? 0);
              const promo = original > 0 && x.p < original;
              const discountPercent = promo ? Math.round(((original - x.p) / original) * 100) : 0;
              return (
                <div className="p" key={x.id}>
                  <Link href={`/products/${x.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                    <div className="ph">
                      {x.i?.[0] ? <img src={x.i[0]} alt={x.n} /> : EM[x.c] || "📦"}
                      {out ? <span className="tag" style={{ left: 8, right: "auto" }}>SOLD OUT</span> : x.s < 3 ? <span className="tag" style={{ left: 8, right: "auto" }}>LAST {x.s}</span> : null}
                      {promo && <span className="tag" style={{ left: "auto", right: 8, background: "#fee2e2", color: "#b42318", borderColor: "#f7b0b1" }}>{discountPercent}% OFF</span>}
                    </div>
                  </Link>
                  <div className="pb">
                    <small>{x.c}</small>
                    <Link href={`/products/${x.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                      <b>{x.n}</b>
                    </Link>
                    <small>{x.d}</small>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      {promo && <span className="mu" style={{ textDecoration: "line-through" }}>{fm(original)}</span>}
                      <span className="pr">{fm(x.p)}</span>
                    </div>
                    <div className="product-card-actions">
                      <button className="btn" disabled={out || maxed} onClick={() => add(x)}>
                        {out ? "Sold out" : maxed ? "Max in cart" : "Add to cart"}
                      </button>
                      <Link href={`/products/${x.id}`} className="btn o">Details</Link>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p>No products found.</p>
          )}
        </div>

        <h2 id="how">How to order</h2>
        <div className="cats">
          <div className="step"><b>1. Pick</b><br /><small className="mu">Add items to your cart</small></div>
          <div className="step"><b>2. Confirm</b><br /><small className="mu">Enter your name, phone and wilaya</small></div>
          <div className="step"><b>3. Receive</b><br /><small className="mu">We call you, you pay on delivery</small></div>
        </div>

        <div className="cta">
          <h2 style={{ margin: "0 0 8px" }}>New vintage drops every week</h2>
          <p>Follow @{settings.ig} on Instagram so you never miss one.</p>
          <a className="btn r" href={`https://instagram.com/${settings.ig}`} target="_blank" rel="noopener noreferrer">
            Follow on Instagram
          </a>
        </div>
      </div>
    </>
  );
}
