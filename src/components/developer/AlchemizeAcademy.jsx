import { useMemo, useState } from "react";
import "./AlchemizeAcademy.css";

const lessons = [
  { title: "Create a Lead from a Contact Record", type: "Exercise", length: "3 minutes", topics: ["Marketing"], art: "magnet", description: "Practice turning a contact into a qualified lead from the CRM record." },
  { title: "Create a Contact and a Lead in alchemizetechnologies", type: "Exercise", length: "3 minutes", topics: ["Marketing", "Sales"], art: "people", description: "Learn how contact and lead records work together in your workspace." },
  { title: "Connect Your Calendar to alchemizetechnologies Meetings", type: "Exercise", length: "3 minutes", topics: ["Marketing"], art: "calendar", description: "Connect a calendar so customers can book time with your team." },
];
const academyTabs = ["Home", "My learning", "Watch later", "My playlists", "My profile", "My team"];
const contentTabs = ["Exercises", "Trending", "Recommended for you", "Certifications"];

function AcademyEmptyIllustration() {
  return <svg className="alc-empty-art" viewBox="0 0 170 150" aria-hidden="true">
    <circle cx="70" cy="62" r="48" fill="none" stroke="#a00062" strokeWidth="2" />
    <path d="M36 28a48 48 0 0 0 68 68" fill="none" stroke="#00a99a" strokeWidth="2" />
    <path d="m49 43 40 40m0-40L49 83" stroke="#a00062" strokeWidth="2" />
    <path d="m104 96 38 31-14-48" fill="#fff" stroke="#f04b19" strokeWidth="2" strokeLinejoin="round" />
    <path d="m127 122 13-8 7 16-16 1Z" fill="#a00062" stroke="#f04b19" strokeWidth="2" />
  </svg>;
}

export default function AlchemizeAcademy() {
  const [banner, setBanner] = useState(true);
  const [academyTab, setAcademyTab] = useState("Home");
  const [contentTab, setContentTab] = useState("Exercises");
  const [assistantTab, setAssistantTab] = useState("Academy Assistant");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [playlistFilter, setPlaylistFilter] = useState("All playlists");
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);
  const [playlistName, setPlaylistName] = useState("");
  const [profileName, setProfileName] = useState(() => localStorage.getItem("alchemize-academy-profile-name") || "Pooja Chauhan");
  const [profileDraft, setProfileDraft] = useState(profileName);
  const [profilePublic, setProfilePublic] = useState(() => localStorage.getItem("alchemize-academy-profile-public") === "true");
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showShareProfile, setShowShareProfile] = useState(false);
  const [profileShareStatus, setProfileShareStatus] = useState("");
  const [teamView, setTeamView] = useState("overview");
  const [teamQuery, setTeamQuery] = useState("");
  const [teamFilters, setTeamFilters] = useState({ status: "", topic: "", team: "", member: "" });
  const [teamActionStatus, setTeamActionStatus] = useState("");
  const [playlists, setPlaylists] = useState(() => { try { return JSON.parse(localStorage.getItem("alchemize-academy-playlists") || "[]"); } catch { return []; } });
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem("alchemize-academy-saved") || "[]"); } catch { return []; }
  });
  const shownLessons = useMemo(() => {
    if (academyTab === "Watch later") return lessons.filter((lesson) => saved.includes(lesson.title));
    if (contentTab === "Certifications") return [];
    return lessons;
  }, [academyTab, contentTab, saved]);

  function ask(event) {
    event.preventDefault();
    if (!question.trim()) return;
    setAnswer(`Start with â€œ${lessons[0].title},â€ then explore the Marketing exercises below. You can also search the Academy for a specific topic.`);
  }

  function toggleSaved(lesson) {
    const next = saved.includes(lesson.title) ? saved.filter((title) => title !== lesson.title) : [...saved, lesson.title];
    setSaved(next);
    try { localStorage.setItem("alchemize-academy-saved", JSON.stringify(next)); } catch { /* Local preview continues without storage. */ }
  }

  return (
    <main className="alc-academy">
      {banner && <div className="alc-academy-alert"><div><strong>alchemizetechnologies Academy: Happy Holidays!</strong><span>The Academy team will be slower to respond from Dec. 21 to Jan. 1. Manual exercise grading will resume the week of Jan. 4, 2027. Thank you for your flexibility.</span></div><button aria-label="Dismiss announcement" onClick={() => setBanner(false)}>×</button></div>}
      <header className="alc-academy-nav">
        <a className="alc-academy-wordmark" href="#home" onClick={(event) => { event.preventDefault(); setAcademyTab("Home"); }}>alchemizetechnologies <b>Academy</b></a>
        <nav aria-label="Academy navigation">{academyTabs.map((tab) => <button key={tab} className={academyTab === tab ? "active" : ""} onClick={() => setAcademyTab(tab)}>{tab}</button>)}</nav>
      </header>
      <div className="alc-academy-scroll">
        {academyTab === "Home" ? <>
          <section className="alc-academy-welcome" id="home">
            <h1>Hi, Pooja!</h1>
            <p>Welcome to alchemizetechnologies Academy. Your Academy Assistant will guide you to the right topics and connect you with the instructors who teach them best.</p>
            <p>To get started, what would you like to learn?</p>
            <div className="alc-assistant-tabs">{["Academy Assistant", "Search"].map((tab) => <button key={tab} className={assistantTab === tab ? "active" : ""} onClick={() => { setAssistantTab(tab); setAnswer(""); }}>{tab}</button>)}</div>
            {assistantTab === "Academy Assistant" ? <form className="alc-assistant-form" onSubmit={ask}>
              <input aria-label="Ask the Academy Assistant" placeholder="E.g. How do I get started with Alchemize email marketing?" value={question} onChange={(event) => setQuestion(event.target.value)} />
              <button aria-label="Ask question" type="submit">âž¤</button>
              {answer && <p className="alc-assistant-answer" role="status">{answer}</p>}
            </form> : <form className="alc-assistant-form" onSubmit={ask}>
              <input aria-label="Search Academy" placeholder="Search courses, lessons, and topics" value={question} onChange={(event) => setQuestion(event.target.value)} />
              <button aria-label="Search" type="submit">âŒ•</button>
            </form>}
          </section>
          <section className="alc-academy-learning">
            <div className="alc-content-tabs" role="tablist">{contentTabs.map((tab) => <button role="tab" aria-selected={contentTab === tab} key={tab} className={contentTab === tab ? "active" : ""} onClick={() => setContentTab(tab)}>{tab}</button>)}</div>
            <div className="alc-learning-intro"><p>{contentTab === "Exercises" ? "Put your skills into practice with hands-on exercises picked for you." : contentTab === "Trending" ? "Popular lessons and exercises across alchemizetechnologies Academy." : contentTab === "Certifications" ? "Build your skills and earn an Alchemize certification." : "Learning picks tailored to your goals and interests."}</p><button onClick={() => setContentTab("Exercises")}>Show all exercises</button></div>
            {shownLessons.length ? <div className="alc-lesson-grid">{shownLessons.map((lesson) => <article className="alc-lesson-card" key={lesson.title}>
              <button className="alc-lesson-art" onClick={() => setSelectedLesson(lesson)} aria-label={`Open ${lesson.title}`}><span>{lesson.type}</span><b>{lesson.title}</b><i className={lesson.art} aria-hidden="true" /></button>
              <div className="alc-lesson-info"><button className="alc-lesson-title" onClick={() => setSelectedLesson(lesson)}>{lesson.title}</button><p>Lesson <i /> {lesson.length}</p><div>{lesson.topics.map((topic) => <span key={topic}>{topic}</span>)}</div><button className="alc-save-lesson" aria-pressed={saved.includes(lesson.title)} onClick={() => toggleSaved(lesson)}>{saved.includes(lesson.title) ? "Saved" : "Save for later"}</button></div>
            </article>)}</div> : <div className="alc-academy-empty"><h2>{academyTab === "Watch later" ? "Nothing saved yet" : "No certifications to show yet"}</h2><p>Save a lesson or explore the Academy to find your next learning goal.</p><button onClick={() => { setAcademyTab("Home"); setContentTab("Exercises"); }}>Explore exercises</button></div>}
          </section>
        </> : academyTab === "My learning" ? (
          <section className="alc-academy-subpage alc-my-learning">
            <div className="alc-subpage-header"><div><h1>My learning</h1><p>Pick up where you left off or review what you’ve completed.</p></div><button onClick={() => setAcademyTab("My playlists")}>Create playlist</button></div>
            <div className="alc-empty-state"><div className="alc-empty-state-copy"><h2>Nothing in progress or completed</h2><p>It looks like there’s nothing here just yet.</p><p>Explore the catalog or search for a topic to get started with a short video, lesson, course, or certification.</p></div><AcademyEmptyIllustration /></div>
          </section>
        ) : academyTab === "Watch later" ? (
          <section className="alc-academy-subpage alc-watch-later">
            <div className="alc-subpage-header"><div><h1>Watch later</h1><p>Not quite ready to get started? Save any video, lesson, course, or certification to revisit later.</p></div></div>
            {shownLessons.length ? <div className="alc-lesson-grid">{shownLessons.map((lesson) => <article className="alc-lesson-card" key={lesson.title}><button className="alc-lesson-art" onClick={() => setSelectedLesson(lesson)}><span>{lesson.type}</span><b>{lesson.title}</b></button><div className="alc-lesson-info"><p>Lesson <i /> {lesson.length}</p><button className="alc-save-lesson" onClick={() => toggleSaved(lesson)}>Remove from saved</button></div></article>)}</div> : <div className="alc-empty-state"><div className="alc-empty-state-copy"><h2>Save content for later</h2><p>It looks like there’s nothing here yet. To save something for later:</p><ol><li>Find the video, lesson, course, or certification you want to save</li><li>Select the ellipsis icon.</li><li>Select <b>Add to Watch Later.</b></li></ol></div><AcademyEmptyIllustration /></div>}
          </section>
        ) : academyTab === "My playlists" ? (
          <section className="alc-playlists-page">
            <div className="alc-playlists-heading"><div><h1>My playlists</h1><p>Discover, create, and save playlists based on your favorite topics.</p></div><button className="alc-create-playlist" onClick={() => setShowPlaylistModal(true)}>Create playlist</button></div>
            <div className="alc-playlist-filter" role="tablist" aria-label="Playlist filters">{["All playlists", "Assigned to me", "Created by me", "Saved", "Archived"].map((filter) => <button key={filter} role="tab" aria-selected={playlistFilter === filter} className={playlistFilter === filter ? "active" : ""} onClick={() => setPlaylistFilter(filter)}>{filter}</button>)}</div>
            {playlists.length ? <div className="alc-playlist-grid">{playlists.filter((playlist) => playlistFilter === "All playlists" || playlistFilter === "Created by me").map((playlist) => <article className="alc-playlist-card" key={playlist.id}><span className="alc-playlist-icon">✦</span><h2>{playlist.name}</h2><p>Created by you · 0 lessons</p><button onClick={() => setAnswer(`Add lessons to “${playlist.name}” from the Academy catalog.`)}>Open playlist</button>{answer && <small role="status">{answer}</small>}</article>)}</div> : <div className="alc-playlist-empty"><div className="alc-playlist-empty-copy"><h2>Create a learning playlist for yourself<br />or others</h2><p>Think a colleague would be interested in a playlist? Share it.</p><p>Need to send a playlist to a direct report and track their progress? Assign it.</p><p>To create a playlist from this page, click <b>Create playlist.</b></p><p>To add to a playlist from a lesson, course, or certification page, click the ellipsis icon. Select <b>Add to playlist.</b> Choose from your playlists or click <b>Add to new playlist.</b></p></div><div className="alc-playlist-illustration" aria-hidden="true"><div className="alc-playlist-timeline">{[1,2,3,4,5].map((item) => <i key={item} />)}</div>{[1,2,3].map((item) => <div className="alc-playlist-person" key={item}><i /><span><b /><em /></span></div>)}</div></div>}
          </section>
        ) : academyTab === "My profile" ? (
          <section className="alc-profile-page">
            <div className="alc-profile-hero"><div className="alc-profile-identity"><div className="alc-profile-avatar" aria-hidden="true"><i /><b /></div><h1>{profileName}</h1></div><div className="alc-profile-actions"><button onClick={() => { setProfileShareStatus(""); setShowShareProfile(true); }}><span aria-hidden="true">↗</span> Share Profile</button><button onClick={() => { setProfileDraft(profileName); setShowEditProfile(true); }}>Edit profile</button></div></div>
            <section className="alc-profile-edit-card"><h2>Edit your Academy profile</h2><p>Once you complete a certification, it will be displayed on your profile. You can update your profile details at any time. Your team can view your profile, or you can choose to make it public for everyone to see.</p><button onClick={() => { setProfileDraft(profileName); setShowEditProfile(true); }}>Edit profile</button></section>
          </section>
        ) : teamView === "certifications" ? (
          <section className="alc-certifications-page">
            <div className="alc-cert-breadcrumb"><button onClick={() => { setTeamView("overview"); setTeamActionStatus(""); }}>My team</button><span>›</span><span>Certifications</span></div>
            <header className="alc-cert-title"><h1>Certifications</h1><p>A list of active, expired, and in-progress certifications.</p></header>
            <section className="alc-cert-results-panel" aria-label="Team certifications">
              <div className="alc-cert-toolbar">
                <label className="alc-cert-search"><input value={teamQuery} onChange={(event) => setTeamQuery(event.target.value)} placeholder="Search by name" aria-label="Search by name" /><span aria-hidden="true">⌕</span></label>
                <span className="alc-filter-by">Filter by:</span>
                <details className="alc-cert-filter"><summary>{teamFilters.status || "Certification status"}<span>⌄</span></summary><div>{["Active", "Expired", "In progress"].map((option) => <button key={option} onClick={(event) => { setTeamFilters({ ...teamFilters, status: option }); event.currentTarget.closest("details").open = false; }}>{option}</button>)}</div></details>
                <details className="alc-cert-filter"><summary>{teamFilters.topic || "Catalog topics"}<span>⌄</span></summary><div>{["Marketing", "Sales", "Service", "Data"].map((option) => <button key={option} onClick={(event) => { setTeamFilters({ ...teamFilters, topic: option }); event.currentTarget.closest("details").open = false; }}>{option}</button>)}</div></details>
                <details className="alc-cert-filter"><summary>{teamFilters.team || "Teams"}<span>⌄</span></summary><div>{["All teams", "My team"].map((option) => <button key={option} onClick={(event) => { setTeamFilters({ ...teamFilters, team: option }); event.currentTarget.closest("details").open = false; }}>{option}</button>)}</div></details>
                <details className="alc-cert-filter"><summary>{teamFilters.member || "Team members"}<span>⌄</span></summary><div>{["All members", "Pooja Chauhan"].map((option) => <button key={option} onClick={(event) => { setTeamFilters({ ...teamFilters, member: option }); event.currentTarget.closest("details").open = false; }}>{option}</button>)}</div></details>
                <details className="alc-cert-actions"><summary>Actions <span>⌄</span></summary><div><button onClick={(event) => { setTeamActionStatus("Your certification list is ready to export."); event.currentTarget.closest("details").open = false; }}>Export certifications</button></div></details>
              </div>
              <div className="alc-cert-empty"><AcademyEmptyIllustration /><h2>No results found</h2><p>Try resetting your filters to see all results.</p><button onClick={() => { setTeamQuery(""); setTeamFilters({ status: "", topic: "", team: "", member: "" }); setTeamActionStatus(""); }}>Reset filters</button>{teamActionStatus && <span role="status">{teamActionStatus}</span>}</div>
            </section>
          </section>
        ) :
        <section className="alc-team-page">
          <header className="alc-team-intro"><div><h1>My team</h1><p>Celebrate your team’s achievements and check out what they’ve been learning.</p></div></header><div className="alc-team-section-heading"><div><h2>Certifications</h2><p>A summary of all certifications for this Alchemize Technologies account.</p></div><button onClick={() => { setTeamView("certifications"); setTeamQuery(""); setTeamFilters({ status: "", topic: "", team: "", member: "" }); }}>Show all certifications</button></div>
          <div className="alc-team-summary">{[["Active", "0"], ["Expiring soon", "0"], ["Expired", "0"], ["In progress", "0"]].map(([label, count], index) => <div className="alc-team-stat" key={label}><strong>{label}{index === 1 && <span title="Certifications expiring soon"> ⓘ</span>}</strong><b>{count}</b></div>)}</div>
          <div className="alc-team-cert-grid">
            <article className="alc-team-panel"><h2>Active certifications by topics</h2><div className="alc-team-empty"><AcademyEmptyIllustration /><p>No active certifications found.</p><span>Check back when your team has completed some.</span></div></article>
            <article className="alc-team-panel"><div className="alc-team-panel-heading"><h2>Top certifications</h2><button onClick={() => { setTeamView("certifications"); setTeamQuery(""); setTeamFilters({ status: "", topic: "", team: "", member: "" }); }}>View all</button></div><div className="alc-team-empty"><AcademyEmptyIllustration /><p>No certifications found.</p><span>Find some content in our catalog to get started.</span></div></article>
          </div>
          <div className="alc-team-members-heading"><div><h2>Team members</h2><p>A summary of all team members for this Alchemize Technologies account.</p></div><button onClick={() => setAnswer("Your Academy team member list is up to date.")}>View all team members</button></div>
          {answer && <p className="alc-team-status" role="status">{answer}</p>}
          <div className="alc-team-cert-grid">
            <article className="alc-team-panel"><div className="alc-team-panel-heading"><h2>Most recently completed certifications</h2><button onClick={() => { setTeamView("certifications"); setTeamQuery(""); setTeamFilters({ status: "", topic: "", team: "", member: "" }); }}>View all</button></div><div className="alc-team-empty alc-team-empty-compact"><AcademyEmptyIllustration /><p>No completed certifications yet.</p></div></article>
            <article className="alc-team-panel"><div className="alc-team-panel-heading"><h2>Upcoming certification expirations</h2><button onClick={() => { setTeamView("certifications"); setTeamFilters({ status: "Expired", topic: "", team: "", member: "" }); }}>View all</button></div><div className="alc-team-empty alc-team-empty-compact"><AcademyEmptyIllustration /><p>No upcoming expirations.</p></div></article>
          </div>
          <div className="alc-team-assigned-heading"><div><h2>Team’s assigned content</h2><p>Here’s an overview of all content assigned to your team in this Alchemize Technologies account. To see more detailed information, click the “View all assignments” button.</p></div><button onClick={() => setAnswer("There is no assigned content to display yet.")}>View all assignments</button></div>
          {answer && <p className="alc-team-status" role="status">{answer}</p>}
          <div className="alc-team-cert-grid">
            <article className="alc-team-panel"><div className="alc-team-panel-heading"><h2>Most recently completed</h2><button onClick={() => setAnswer("No completed assignments yet.")}>View all</button></div><div className="alc-team-empty alc-team-empty-compact"><AcademyEmptyIllustration /><p>No content completed yet</p><span>Content will appear here once it’s finished.</span></div></article>
            <article className="alc-team-panel"><div className="alc-team-panel-heading"><h2>Most recently past due</h2><button onClick={() => setAnswer("There are no past due assignments.")}>View all</button></div><div className="alc-team-empty alc-team-empty-compact"><AcademyEmptyIllustration /><p>There is no past due content</p><span>Check if due dates are added or if content is already complete.</span></div></article>
          </div>
        </section>}
      </div>
      {showEditProfile && <div className="alc-lesson-overlay" onClick={() => setShowEditProfile(false)}><section className="alc-playlist-modal" role="dialog" aria-modal="true" aria-labelledby="alc-edit-profile-title" onClick={(event) => event.stopPropagation()}><button className="alc-lesson-close" onClick={() => setShowEditProfile(false)} aria-label="Close">×</button><span>ALCHEMIZE ACADEMY</span><h2 id="alc-edit-profile-title">Edit your profile</h2><form onSubmit={(event) => { event.preventDefault(); const name = profileDraft.trim(); if (!name) return; setProfileName(name); try { localStorage.setItem("alchemize-academy-profile-name", name); localStorage.setItem("alchemize-academy-profile-public", String(profilePublic)); } catch { /* Keep profile edits for this session. */ } setShowEditProfile(false); }}><label htmlFor="alc-profile-name">Display name</label><input id="alc-profile-name" autoFocus maxLength={80} value={profileDraft} onChange={(event) => setProfileDraft(event.target.value)} /><label className="alc-profile-public-toggle"><input type="checkbox" checked={profilePublic} onChange={(event) => setProfilePublic(event.target.checked)} /><span>Make my profile public</span></label><div><button type="button" onClick={() => setShowEditProfile(false)}>Cancel</button><button type="submit" disabled={!profileDraft.trim()}>Save changes</button></div></form></section></div>}
      {showShareProfile && <div className="alc-lesson-overlay" onClick={() => setShowShareProfile(false)}><section className="alc-playlist-modal" role="dialog" aria-modal="true" aria-labelledby="alc-share-profile-title" onClick={(event) => event.stopPropagation()}><button className="alc-lesson-close" onClick={() => setShowShareProfile(false)} aria-label="Close">×</button><span>ALCHEMIZE ACADEMY</span><h2 id="alc-share-profile-title">Share your profile</h2><p>{profilePublic ? "Your public Academy profile is ready to share." : "Your profile is currently visible to your team. Make it public in Edit profile to share it more widely."}</p><div className="alc-share-profile-link"><input readOnly aria-label="Profile link" value={`${window.location.origin}/academy/profile`} /><button onClick={async () => { try { await navigator.clipboard.writeText(`${window.location.origin}/academy/profile`); setProfileShareStatus("Profile link copied."); } catch { setProfileShareStatus("Copy the profile link above to share it."); } }}>Copy link</button></div>{profileShareStatus && <p className="alc-share-status" role="status">{profileShareStatus}</p>}</section></div>}
      {showPlaylistModal && <div className="alc-lesson-overlay" onClick={() => setShowPlaylistModal(false)}><section className="alc-playlist-modal" role="dialog" aria-modal="true" aria-labelledby="alc-playlist-modal-title" onClick={(event) => event.stopPropagation()}><button className="alc-lesson-close" onClick={() => setShowPlaylistModal(false)} aria-label="Close">×</button><span>ALCHEMIZE ACADEMY</span><h2 id="alc-playlist-modal-title">Create a playlist</h2><p>Give your learning collection a name. You can add lessons at any time.</p><form onSubmit={(event) => { event.preventDefault(); const name = playlistName.trim(); if (!name) return; const next = [...playlists, { id: Date.now(), name }]; setPlaylists(next); try { localStorage.setItem("alchemize-academy-playlists", JSON.stringify(next)); } catch { /* Keep the playlist in this session. */ } setPlaylistName(""); setShowPlaylistModal(false); setPlaylistFilter("All playlists"); }}><label htmlFor="alc-playlist-name">Playlist name</label><input id="alc-playlist-name" autoFocus maxLength={80} placeholder="e.g. Marketing foundations" value={playlistName} onChange={(event) => setPlaylistName(event.target.value)} /><div><button type="button" onClick={() => setShowPlaylistModal(false)}>Cancel</button><button type="submit" disabled={!playlistName.trim()}>Create playlist</button></div></form></section></div>}
      {selectedLesson && <div className="alc-lesson-overlay" onClick={() => setSelectedLesson(null)}><section role="dialog" aria-modal="true" aria-label={selectedLesson.title} onClick={(event) => event.stopPropagation()}><button className="alc-lesson-close" onClick={() => setSelectedLesson(null)} aria-label="Close">×</button><span>{selectedLesson.type} · {selectedLesson.length}</span><h2>{selectedLesson.title}</h2><p>{selectedLesson.description}</p><button className="alc-start-lesson" onClick={() => setSelectedLesson(null)}>Start lesson</button></section></div>}
    </main>
  );
}
