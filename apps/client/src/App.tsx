import "./App.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Crypto from "./crypto-stock/crypto";
import SpanishIndicators from "./National-Indicators/spain-indicators";

type NewsItem = {
  id: number;
  title: string;
  date: string;
  commentsCount: number;
};

const BASE_URL = "http://localhost:8080";

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    fetch(`${BASE_URL}/news`)
      .then((res) => res.json())
      .then((data) => setNews(data));
  }, []);

  return (
    <>
      <h1>SPAINDEX</h1>
      <section>
        <SpanishIndicators />
      </section>
      <section>
        <Crypto />
      </section>
      <section>
        <h2>News</h2>
        {news.length > 0 ? (
          <ul>
            {news.map((item) => (
              <li key={item.id}>
                <div>{new Date(item.date).toLocaleString()}</div>{" "}
                <Link to={`/news/${item.id}`}>{item.title}</Link>{" "}
                <div>💬{item.commentsCount}</div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No news available</p>
        )}
      </section>
    </>
  );
}
