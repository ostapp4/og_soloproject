import "./App.css";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

type CommentItem = { id: number; author: string; text: string };
type NewsPageData = {
  id: number;
  title: string;
  date: string;
  content: string;
  url: string;
};

const BASE_URL = "http://localhost:8080";

export default function NewsPage() {
  const { id } = useParams();
  const [news, setNews] = useState<NewsPageData | null>(null);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [form, setForm] = useState({ username: "", text: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const newsRes = await fetch(`${BASE_URL}/news/${id}`);
      const commentsRes = await fetch(`${BASE_URL}/news/${id}/comments`);
      setNews(await newsRes.json());
      setComments(await commentsRes.json());
      setLoading(false);
    })();
  }, [id]);

  async function submitComment(e: React.FormEvent) {
    e.preventDefault();

    await fetch(`${BASE_URL}/news/${id}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author: form.username, text: form.text }),
    });

    const res = await fetch(`${BASE_URL}/news/${id}/comments`);
    setComments(await res.json());
    setForm({ ...form, text: "" });
  }

  if (loading) return <p>Loading...</p>;
  if (!news) return <p>No news available</p>;

  return (
    <>
      <h1>SPAINDEX</h1>
      <p>
        <Link to="/">Return to home page</Link>
      </p>

      <article>
        <h2>{news.title}</h2>
        <p>{new Date(news.date).toLocaleString()}</p>
        <div>{news.content}</div>
        <img src={news.url} />
      </article>

      <section>
        <h3>Comments</h3>
        <ul>
          {comments.map((c) => (
            <li key={c.id}>
              <strong>{c.author}</strong>: {c.text}
            </li>
          ))}
        </ul>

        <h4>Add a comment</h4>
        <form onSubmit={submitComment}>
          <label>
            Username
            <input
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </label>

          <label>
            Comment
            <textarea
              rows={3}
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
            />
          </label>

          <button type="submit">Publish</button>
        </form>
      </section>
    </>
  );
}
