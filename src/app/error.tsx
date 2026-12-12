"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main style={{ padding: "2rem", maxWidth: 480, margin: "0 auto", textAlign: "center" }}>
      <h2 style={{ marginBottom: "0.5rem" }}>エラーが発生しました</h2>
      <p style={{ color: "#555", marginBottom: "1rem" }}>
        予期しない問題が発生しました。もう一度お試しください。問題が続く場合は、下記のコードを管理者にお伝えください。
      </p>
      {error.digest && (
        <p style={{ fontSize: "0.8rem", color: "#888", marginBottom: "1.5rem" }}>
          エラーコード: {error.digest}
        </p>
      )}
      <button type="button" onClick={reset}>
        もう一度試す
      </button>
    </main>
  );
}
