// import "./App.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Crypto from "./crypto-stock/crypto";
import SpanishIndicators from "./National-Indicators/spain-indicators";
import CryptoCharts from "./Graphics/cryptoGraphics";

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
      <header className="bg-white border-b border-gray-200 h-14 flex justify-center items-center">
        <img
          src="/src/assets/spainometer.png"
          alt="Logo"
          className="w-90 h-auto"
        />
      </header>
      <div className="flex min-h-screen">
        <aside className="w-120 bg-blue-950 text-white p-4">
          <h2 className="text-3xl font-bold mb-4 flex items-center">News</h2>
          {news.length > 0 ? (
            <ul className="space-y-4">
              {news.map((item) => (
                <li key={item.id}>
                  <span className="text-gray-300 text-xs block mb-1">
                    {new Date(item.date).toLocaleDateString()}
                  </span>
                  <Link
                    to={`/news/${item.id}`}
                    className="hover:underline text-white font-medium block"
                  >
                    {item.title}
                  </Link>
                  <span className="text-gray-300 text-xs">
                    💬 {item.commentsCount}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-300">No hay noticias</p>
          )}
        </aside>

        <main className=" max-w-7xl mx-auto p-6 space-y-6">
          <SpanishIndicators />

          <Crypto />

          <CryptoCharts />
        </main>
      </div>
    </>
  );
}
