"use client";

import { useState } from "react";
import {
  PaperPlaneTiltIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from "@phosphor-icons/react";
import type { ArticleComment } from "@/types/news";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";

interface ArticleCommentsProps {
  initialComments: ArticleComment[];
}

type SortMode = "newest" | "popular" | "mostReplies";

/**
 * Bagian komentar: tambah komentar baru, filter urutan, dan suka/tidak suka.
 */
export function ArticleComments({ initialComments }: ArticleCommentsProps) {
  const [comments, setComments] = useState<ArticleComment[]>(initialComments);
  const [draft, setDraft] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("newest");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  function handleAddComment(event: React.FormEvent) {
    event.preventDefault();
    const cleanText = draft.trim();
    if (!cleanText) return;

    const newComment: ArticleComment = {
      id: `user-${Date.now()}`,
      author: authorName.trim() || "Pembaca detikcom",
      avatarColor: "blue",
      timeAgo: "Baru saja",
      content: cleanText,
      likes: 0,
      dislikes: 0,
      repliesCount: 0,
    };

    setComments((prev) => [newComment, ...prev]);
    setDraft("");
  }

  function handleToggleLike(commentId: string) {
    const alreadyLiked = Boolean(likedIds[commentId]);
    setLikedIds((prev) => ({ ...prev, [commentId]: !alreadyLiked }));

    setComments((prev) =>
      prev.map((comment) => {
        if (comment.id !== commentId) return comment;
        return {
          ...comment,
          likes: alreadyLiked
            ? Math.max(0, comment.likes - 1)
            : comment.likes + 1,
        };
      }),
    );
  }

  const sortedComments = [...comments].sort((a, b) => {
    if (sortBy === "popular") return b.likes - a.likes;
    if (sortBy === "mostReplies") return b.repliesCount - a.repliesCount;
    return 0;
  });

  return (
    <section
      id="komentar"
      aria-label="Kolom Komentar"
      className="mt-section border-t border-line pt-panel"
    >
      <h2 className="mb-card text-headline-md font-bold text-ink-primary">
        Komentar ({comments.length})
      </h2>

      {/* Form Tulis Komentar */}
      <form
        onSubmit={handleAddComment}
        className="mb-panel rounded-card border border-line bg-surface-subtle p-card"
      >
        <div className="mb-2">
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Nama Anda (opsional)"
            aria-label="Nama pengomentar"
            className="w-full rounded-card border border-line bg-surface px-3 py-1.5 text-caption text-ink-primary placeholder:text-ink-muted focus:border-brand-primary focus:outline-none sm:w-64"
          />
        </div>
        <textarea
          rows={3}
          maxLength={500}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Tulis komentar yang sopan dan membangun..."
          aria-label="Tulis komentar"
          className="w-full resize-none rounded-card border border-line bg-surface p-compact text-body text-ink-primary placeholder:text-ink-muted focus:border-brand-primary focus:outline-none"
        />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-micro text-ink-muted">
            {500 - draft.length} karakter tersisa
          </span>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={!draft.trim()}
          >
            <PaperPlaneTiltIcon size={14} weight="fill" />
            <span>Kirim</span>
          </Button>
        </div>
      </form>

      {/* Filter Urutan Komentar */}
      <div className="mb-card flex flex-wrap gap-2">
        {[
          { key: "newest", label: "Terbaru" },
          { key: "popular", label: "Terpopuler" },
          { key: "mostReplies", label: "Komentar Terbanyak" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setSortBy(tab.key as SortMode)}
            className={`rounded-pill px-3 py-1 text-micro font-bold transition-colors cursor-pointer ${
              sortBy === tab.key
                ? "bg-brand-primary text-ink-inverse"
                : "border border-line bg-surface-subtle text-ink-secondary hover:border-brand-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Daftar Komentar */}
      {sortedComments.length > 0 ? (
        <ul className="flex flex-col divide-y divide-line">
          {sortedComments.map((comment) => (
            <li key={comment.id} className="py-card">
              <div className="flex items-start gap-compact">
                <Avatar name={comment.author} color={comment.avatarColor} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-caption font-bold text-ink-primary">
                      {comment.author}
                    </span>
                    <span className="text-micro text-ink-muted">
                      {comment.timeAgo}
                    </span>
                  </div>
                  <p className="mt-1 text-caption text-ink-secondary">
                    {comment.content}
                  </p>
                  <div className="mt-2 flex items-center gap-card text-micro text-ink-muted">
                    <button
                      type="button"
                      onClick={() => handleToggleLike(comment.id)}
                      className={`inline-flex items-center gap-1 hover:text-brand-primary-text cursor-pointer ${
                        likedIds[comment.id]
                          ? "font-bold text-brand-primary-text"
                          : ""
                      }`}
                    >
                      <ThumbsUpIcon
                        size={14}
                        weight={likedIds[comment.id] ? "fill" : "regular"}
                      />
                      <span>{comment.likes}</span>
                    </button>
                    <span className="inline-flex items-center gap-1">
                      <ThumbsDownIcon size={14} />
                      <span>{comment.dislikes}</span>
                    </span>
                  </div>

                  {/* Balasan Komentar */}
                  {comment.replies && comment.replies.length > 0 && (
                    <ul className="mt-compact space-y-compact border-l-2 border-line pl-card">
                      {comment.replies.map((reply) => (
                        <li key={reply.id} className="flex items-start gap-2">
                          <Avatar
                            name={reply.author}
                            color={reply.avatarColor}
                            size="sm"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-micro font-bold text-ink-primary">
                                {reply.author}
                              </span>
                              <span className="text-micro text-ink-muted">
                                {reply.timeAgo}
                              </span>
                            </div>
                            <p className="mt-0.5 text-micro text-ink-secondary">
                              {reply.content}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-card border border-line bg-surface-subtle p-card text-center text-caption text-ink-muted">
          Belum ada komentar. Jadilah pembaca pertama yang memberikan tanggapan!
        </p>
      )}
    </section>
  );
}
