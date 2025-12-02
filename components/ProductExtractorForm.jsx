
"use client";
import { useState } from "react";

export default function ProductExtractorForm() {
  const [urls, setUrls] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [emailHtml, setEmailHtml] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ urls: urls.split("\n") }),
    });

    const data = await res.json();
    setResults(data.items);
    setEmailHtml(data.emailHtml);
    setLoading(false);
  };

  const copyEmailHtml = () => {
    navigator.clipboard.writeText(emailHtml);
  };

  return (
    <div style={{maxWidth: '800px', margin: '0 auto', padding: '20px'}}>
      <h1 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '20px'}}>
        Fixture Selection Formatter
      </h1>

      <form onSubmit={handleSubmit}>
        <textarea
          style={{width:'100%', height:'150px', padding:'10px'}}
          placeholder="Paste one URL per line..."
          value={urls}
          onChange={(e) => setUrls(e.target.value)}
        />
        <button type="submit" style={{marginTop: '10px', padding: '10px 20px'}}>
          {loading ? "Processing..." : "Extract Products"}
        </button>
      </form>

      {results.length > 0 && (
        <>
          <div style={{
            display:'grid',
            gridTemplateColumns:'1fr 1fr',
            gap:'20px',
            marginTop:'30px'
          }}>
            {results.map((item, i) => (
              <div key={i} style={{border:'1px solid #ccc', padding:'10px', borderRadius:'8px'}}>
                <img src={item.image} alt={item.title} style={{width:'100%', height:'150px', objectFit:'cover'}} />
                <h2 style={{fontSize:'18px', marginTop:'10px'}}>{item.title}</h2>
                <p style={{fontSize:'14px'}}>{item.description}</p>
                <a href={item.url} style={{color:'blue'}}>View Product →</a>
              </div>
            ))}
          </div>

          <button onClick={copyEmailHtml} style={{marginTop:'20px', padding:'10px 20px', background:'green', color:'white'}}>
            Copy Email HTML
          </button>
        </>
      )}
    </div>
  );
}
