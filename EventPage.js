function EventPage() {
  return (
    <main style={{ textAlign: 'center', padding: '1rem 1rem' }}>
      <h2> Live Event Stream</h2>
      <div style={{ margin: '2rem 0' }}>
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/your-placeholder-video"
          title="YouTube Live Stream"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

      <section>
        <h3>Event Rules & Instructions</h3>
        <p>Follow all event guidelines and participate responsibly.</p>
      </section>

      <button style={{ marginTop: '2rem' }}>Answer Sheet (Coming Soon)</button>
    </main>
  );
}

export default EventPage;
