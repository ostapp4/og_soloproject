import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";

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
      <header className="bg-white border-b border-gray-200 h-14 flex justify-center items-center">
        <img
          src="/src/assets/spainometer.png"
          alt="Logo"
          className="w-90 h-auto"
        />
      </header>
      <h1 className="text-3xl font-bold mb-4 flex items-center ml-4">NEWS</h1>
      <p className="mb-6">
        <Link to="/" className="bg-blue-900 text-white px-3 py-1 rounded ml-4">
          ← Return to home page
        </Link>
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-[#FAFAFA] rounded-xl shadow-sm border border-gray-200 p-6 ml-4">
          <h2 className="text-2xl font-semibold mb-2">{news.title}</h2>
          <p className="text-sm text-gray-500 mb-4">
            {new Date(news.date).toLocaleString()}
          </p>
          <div className="prose mb-4">{news.content}</div>
          {news.url && (
            <img
              src={news.url}
              alt={news.title}
              className="rounded-lg border border-gray-100"
            />
          )}
        </Card>

        <Card className="bg-[#FAFAFA] rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold mb-4">Comments</h3>
          <ul className="space-y-3 mb-6">
            {comments.map((c) => (
              <li
                key={c.id}
                className="bg-[#FAFAFA] p-3 rounded-md border border-gray-100"
              >
                <strong className="text-gray-800">{c.author}</strong>
                <p className="text-gray-600 text-sm">{c.text}</p>
              </li>
            ))}
          </ul>

          <h4 className="text-lg font-medium mb-3">Add a comment</h4>
          <form onSubmit={submitComment} className="space-y-4">
            <label className="block">
              <span className="text-sm text-gray-600">Username</span>
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="mt-1 w-full border rounded-lg p-2 text-sm"
              />
            </label>

            <label className="block">
              <span className="text-sm text-gray-600">Comment</span>
              <textarea
                rows={3}
                value={form.text}
                onChange={(e) => setForm({ ...form, text: e.target.value })}
                className="mt-1 w-full border rounded-lg p-2 text-sm"
              />
            </label>

            <button
              type="submit"
              className="bg-blue-900 text-white rounded-lg px-4 py-2 hover:bg-blue-700 text-sm"
            >
              Publish
            </button>
          </form>
        </Card>
      </div>
    </>
  );
}
