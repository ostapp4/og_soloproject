import "./App.css";
import { useState, useEffect } from "react";

type NewsItem = {
  id: number;
  title: string;
  date: string;
  commentsCount: number;
};

type CommentItem = {
  id: number;
  author: string;
  text: string;
};

type NewsPage = {
  id: number;
  title: string;
  date: string;
  content: string;
  imageUrl: string;
};

const BASE_URL = "http://localhost:8080";

function App() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [newsPage, setNewsPage] = useState<NewsPage>({
    id: 0,
    title: "",
    date: "",
    content: "",
    imageUrl: "",
  });
  const [username, setUsername] = useState<string>("");
  const [commentText, setCommentText] = useState<string>("");

  useEffect(() => {
    async function getNews() {
      const res = await fetch(`${BASE_URL}/news`);
      const data = await res.json();
      setNews(data);
    }
    getNews();
  }, []);

  async function openNews(id: number) {
    setSelectedId(id);
    setUsername("");
    setCommentText("");

    const resDetail = await fetch(`${BASE_URL}/news/${id}`);
    const detailData = await resDetail.json();
    setNewsPage(detailData);

    const resComments = await fetch(`${BASE_URL}/news/${id}/comments`);
    const commentsData = await resComments.json();
    setComments(commentsData);
  }
  async function submitComment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (selectedId === null) return;
    if (username === "" || commentText === "") return;

    await fetch(`${BASE_URL}/news/${selectedId}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ author: username, text: commentText }),
    });
    const resComments = await fetch(`${BASE_URL}/news/${selectedId}/comments`);
    const commentsData = await resComments.json();
    setComments(commentsData);
    setCommentText("");
  }
  if (selectedId !== null) {
    return (
      <>
        <h1>SPAINDEX</h1>
        <div>
          <h2>
            El Kremlin confirma los preparativos para que Putin y Trump se
            reúnan en los próximos días
          </h2>
          <p>{newsPage.date}</p>
          <div>
            Los presidentes de Rusia, Vladímir Putin, y Estados Unidos, Donald
            Trump, se reunirán en los próximos días, anunció hoy el asesor del
            Kremlin para política internacional, Yuri Ushakov. Según ha
            precisado el propio presidente ruso a la televisión, uno de los
            lugares en los que se podría realizar sería Emiratos Árabes Unidos.
            "La fecha aproximada se fijó para la próxima semana, pero las partes
            están empezando a prepararse para esta importante reunión y es
            difícil predecir cuántos días tomarán sus preparativos", dijo
            Ushakov, citado por la agencia oficial TASS. "Lo importante es que
            esta reunión sea exitosa y productiva", subrayó.
          </div>
          <img
            src="https://images.ecestaticos.com/UmmgIYGIJkAuH-6liY1K0edBSgM=/0x0:2272x1694/996x747/filters:fill(white):format(jpg)/f.elconfidencial.com%2Foriginal%2Fccf%2Fea5%2F48c%2Fccfea548c6e331316ad39ac0e63f8973.jpg"
            alt="Putin y Trump"
          />
        </div>

        <h3>Comments</h3>
        <ul>
          {comments.map((c) => (
            <li key={c.id}>
              <strong>{c.author}</strong>: {c.text}
            </li>
          ))}
        </ul>
        <h3>Add a comment</h3>
        <form onSubmit={submitComment}>
          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
          <label>
            Comment
            <textarea
              rows={3}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
          </label>
          <button type="submit">Publish</button>
        </form>
      </>
    );
  }

  return (
    <>
      <h1>SPAINDEX</h1>
      <section>
        <h2>News</h2>
        <ul>
          {news.map((item) => (
            <li key={item.id}>
              {item.date}{" "}
              <button onClick={() => openNews(item.id)}>{item.title}</button> 💬{" "}
              {item.commentsCount}
            </li>
          ))}
        </ul>
        {news.length === 0 && <p>No hay noticias.</p>}
      </section>
    </>
  );
}
export default App;
