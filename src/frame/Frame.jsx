import React, { useEffect, useState } from "react";
import {
  Search,
  Compass,
  Bookmark,
  Heart,
  History,
  Menu,
  Play,
  ArrowUpRight,
  X,
  Check,
  Film,
  Code2,
  ChevronLeft,
  ExternalLink,
} from "lucide-react";
import catalog from "./catalog.json";
import "./frame.css";
const nav = [
  { name: "Discover", icon: Compass },
  { name: "Watch later", icon: Bookmark },
  { name: "Liked videos", icon: Heart },
  { name: "History", icon: History },
];
export function readLibrary() {
  try {
    const value = JSON.parse(localStorage.getItem("frame-library"));
    return Object.fromEntries(
      ["saved", "liked", "history"].map((key) => [
        key,
        Array.isArray(value?.[key])
          ? value[key].filter((id) => catalog.some((v) => v.id === id))
          : [],
      ]),
    );
  } catch {
    return { saved: [], liked: [], history: [] };
  }
}
export function filterVideos(videos, query, category) {
  return videos.filter(
    (v) =>
      (category === "All" || v.category === category) &&
      `${v.title} ${v.channel}`.toLowerCase().includes(query.toLowerCase()),
  );
}
export default function Frame() {
  const [library, setLibrary] = useState(readLibrary),
    [page, setPage] = useState("Discover"),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState("All"),
    [menu, setMenu] = useState(false),
    [hash, setHash] = useState(window.location.hash),
    [notice, setNotice] = useState("");
  useEffect(() => {
    const handler = () => setHash(window.location.hash);
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("frame-library", JSON.stringify(library));
    } catch {
      setNotice(
        "Browser storage is unavailable. Your list will last for this session.",
      );
    }
  }, [library]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);
  const video = catalog.find((v) => hash === `#watch=${v.id}`);
  const toggle = (type, id) =>
    setLibrary((old) => ({
      ...old,
      [type]: old[type].includes(id)
        ? old[type].filter((i) => i !== id)
        : [id, ...old[type]],
    }));
  const watch = (id) => {
    setLibrary((old) => ({
      ...old,
      history: [id, ...old.history.filter((i) => i !== id)].slice(0, 50),
    }));
    window.location.hash = `watch=${id}`;
    setMenu(false);
    window.scrollTo(0, 0);
  };
  const navigate = (name) => {
    window.location.hash = "";
    setPage(name);
    setMenu(false);
    setQuery("");
    setCategory("All");
  };
  const source =
    page === "Discover"
      ? catalog
      : page === "History"
        ? library.history
            .map((id) => catalog.find((v) => v.id === id))
            .filter(Boolean)
        : catalog.filter((v) =>
            library[page === "Watch later" ? "saved" : "liked"].includes(v.id),
          );
  const results = filterVideos(source, query, category);
  const card = (v) => (
    <article className="f-card" key={v.id}>
      <button
        className="f-thumb"
        onClick={() => watch(v.id)}
        aria-label={`Watch ${v.title}`}
      >
        <img src={`/thumbnails/${v.id}.jpg`} alt="" loading="lazy" />
        <span className="f-play">
          <Play size={19} fill="currentColor" />
        </span>
        <span className="f-category">{v.category}</span>
      </button>
      <div className="f-card-copy">
        <button className="f-title" onClick={() => watch(v.id)}>
          {v.title}
        </button>
        <button
          className={`f-icon ${library.saved.includes(v.id) ? "is-saved" : ""}`}
          aria-label={`${library.saved.includes(v.id) ? "Remove from" : "Add to"} watch later: ${v.title}`}
          aria-pressed={library.saved.includes(v.id)}
          onClick={() => toggle("saved", v.id)}
        >
          <Bookmark size={19} />
        </button>
        <a href={v.channelUrl} target="_blank" rel="noreferrer">
          {v.channel}
          <ArrowUpRight size={12} />
        </a>
      </div>
    </article>
  );
  return (
    <div className="frame">
      <a className="f-skip" href="#content">
        Skip to content
      </a>
      <header className="f-header">
        <button
          className="f-icon f-mobile-menu"
          aria-label="Toggle navigation"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <Menu />
        </button>
        <button className="f-brand" onClick={() => navigate("Discover")}>
          <span className="f-logo">
            <Play size={19} fill="currentColor" />
          </span>
          frame<span className="f-brand-dot">.</span>
        </button>
        <form
          className="f-search"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.hash = "";
          }}
        >
          <Search size={19} />
          <input
            aria-label="Search videos"
            placeholder="Search the collection"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (video) window.location.hash = "";
            }}
          />
          {query && (
            <button
              type="button"
              className="f-icon"
              aria-label="Clear search"
              onClick={() => setQuery("")}
            >
              <X size={17} />
            </button>
          )}
        </form>
        <span className="f-header-note">
          A little less scrolling.
          <br />
          <strong>A little more discovery.</strong>
        </span>
        <a
          className="f-avatar"
          href="https://github.com/Pranjhi/My-YouTube-Clone"
          target="_blank"
          rel="noreferrer"
          aria-label="View project on GitHub"
        >
          PS
        </a>
      </header>
      <aside className={`f-sidebar ${menu ? "is-open" : ""}`}>
        <div className="f-nav-label">YOUR SPACE</div>
        <nav aria-label="Main navigation">
          {nav.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={page === name && !video ? "active" : ""}
              onClick={() => navigate(name)}
            >
              <Icon size={19} />
              {name}
              {name === "Watch later" && <span>{library.saved.length}</span>}
            </button>
          ))}
        </nav>
        <div className="f-sidebar-divider" />
        <div className="f-nav-label">EXPLORE A LITTLE</div>
        <button
          className="f-topic"
          onClick={() => {
            navigate("Discover");
            setCategory("Development");
          }}
        >
          <Code2 size={18} /> Development
        </button>
        <button
          className="f-topic"
          onClick={() => {
            navigate("Discover");
            setCategory("Animation");
          }}
        >
          <Film size={18} /> Animation & film
        </button>
        <div className="f-sidebar-bottom">
          <span className="f-live-dot" /> An independent video space
          <p>A curated collection. Your saved videos stay in this browser.</p>
          <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
            Powered by YouTube <ArrowUpRight size={13} />
          </a>
        </div>
      </aside>
      {menu && (
        <button
          className="f-scrim"
          aria-label="Close navigation"
          onClick={() => setMenu(false)}
        />
      )}
      <main id="content" className="f-main">
        {video ? (
          <>
            <button
              className="f-back"
              onClick={() => {
                window.location.hash = "";
              }}
            >
              <ChevronLeft size={17} /> Back to collection
            </button>
            <div className="f-player">
              <iframe
                key={video.id}
                src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="f-watch-heading">
              <div>
                <h1>{video.title}</h1>
                <a
                  className="f-creator"
                  href={video.channelUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {video.channel}
                  <ArrowUpRight size={15} />
                </a>
              </div>
              <div className="f-watch-actions">
                <button
                  aria-pressed={library.liked.includes(video.id)}
                  onClick={() => toggle("liked", video.id)}
                >
                  <Heart size={17} />
                  {library.liked.includes(video.id) ? "Liked" : "Like"}
                </button>
                <button
                  aria-pressed={library.saved.includes(video.id)}
                  onClick={() => toggle("saved", video.id)}
                >
                  <Bookmark size={17} />
                  {library.saved.includes(video.id) ? "Saved" : "Watch later"}
                </button>
              </div>
            </div>
            <p className="f-embed-note">
              Playback is provided by YouTube and may be restricted by the
              creator or your browser.{" "}
              <a
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noreferrer"
              >
                Open on YouTube <ExternalLink size={12} />
              </a>
            </p>
            <div className="f-section-heading">
              <h2>Keep exploring</h2>
            </div>
            <div className="f-grid">
              {catalog
                .filter((v) => v.id !== video.id)
                .slice(0, 3)
                .map(card)}
            </div>
          </>
        ) : (
          <>
            <div className="f-intro">
              <div>
                <h1>
                  {page === "Discover"
                    ? "Good things deserve your attention."
                    : page}
                </h1>
                <p>
                  {page === "Discover"
                    ? "Films to get lost in. Ideas to build on. Find your next good watch."
                    : page === "Watch later"
                      ? "The good stuff, kept for a quieter moment."
                      : page === "History"
                        ? "Pick up where your curiosity left off."
                        : "A collection of videos you enjoyed."}
                </p>
              </div>
            </div>
            {page === "Discover" && !query && category === "All" && (
              <section className="f-feature-grid" aria-label="Featured videos">
                <button
                  className="f-feature"
                  onClick={() => watch(catalog[0].id)}
                >
                  <img
                    src="/thumbnails/aqz-KE-bpKQ.jpg"
                    alt="Big Buck Bunny film scene"
                  />
                  <div className="f-feature-shade" />
                  <div className="f-feature-content">
                    <h2>
                      Small rabbit.
                      <br />
                      Big imagination.
                    </h2>
                    <p>Big Buck Bunny · Blender</p>
                    <span className="f-watch-button">
                      <Play size={16} fill="currentColor" /> Watch the film{" "}
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </button>
                <div className="f-radar">
                  <div className="f-radar-heading">
                    A spark for your next build <Code2 size={19} />
                  </div>
                  {[catalog[3], catalog[5]].map((v) => (
                    <button key={v.id} onClick={() => watch(v.id)}>
                      <img src={`/thumbnails/${v.id}.jpg`} alt="" />
                      <span>
                        <small>{v.channel}</small>
                        <strong>{v.title}</strong>
                        <span>
                          Watch now <ArrowUpRight size={13} />
                        </span>
                      </span>
                    </button>
                  ))}
                  <p>Learn something. Make something.</p>
                </div>
              </section>
            )}
            <div className="f-section-heading">
              <h2>
                {query
                  ? `Results for “${query}”`
                  : page === "Discover"
                    ? "Find your next rabbit hole"
                    : "Your collection"}{" "}
                <span>{results.length}</span>
              </h2>
              {page === "History" && library.history.length > 0 && (
                <button
                  onClick={() => {
                    setLibrary((old) => ({ ...old, history: [] }));
                    setNotice("Watch history cleared.");
                  }}
                >
                  Clear history
                </button>
              )}
            </div>
            <div className="f-filters" aria-label="Video categories">
              {["All", "Development", "Animation"].map((c) => (
                <button
                  key={c}
                  aria-pressed={category === c}
                  className={category === c ? "selected" : ""}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
              <span>Selected with curiosity. No algorithm.</span>
            </div>
            {results.length ? (
              <div className="f-grid">{results.map(card)}</div>
            ) : (
              <div className="f-empty">
                <Bookmark size={30} />
                <h2>
                  {query ? "No matching videos" : "A little room for discovery"}
                </h2>
                <p>
                  {query
                    ? "Try a creator, a topic, or a shorter search."
                    : page === "Liked videos"
                      ? "Open a video and tap Like to add it here."
                      : page === "History"
                        ? "Open a video to see it here."
                        : "Tap the bookmark on a video to save it for later."}
                </p>
                <button onClick={() => navigate("Discover")}>
                  Explore the collection <ArrowUpRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
        <footer className="f-footer">
          <span>Made for the curious.</span>
          <span>
            Designed & built by{" "}
            <a href="https://github.com/Pranjhi">Pranjhi Singh</a> · Independent
            portfolio project
          </span>
        </footer>
      </main>
      <div className="f-toast" role="status">
        {notice && (
          <>
            <Check size={15} />
            {notice}
          </>
        )}
      </div>
    </div>
  );
}
