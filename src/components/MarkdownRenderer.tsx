import ReactMarkdown from "react-markdown";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ContentPage } from "../data/content";
import remarkGfm from "remark-gfm";

interface MarkdownRendererProps {
  page?: ContentPage;
  onNavigate: (pageId: string) => void;
  allPages: ContentPage[];
}

export function MarkdownRenderer({
  page,
  onNavigate,
  allPages,
}: MarkdownRendererProps) {
  if (!page) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-400">Página no encontrada</p>
      </div>
    );
  }

  const currentIndex = allPages.findIndex((p) => p.id === page.id);
  const prevPage = currentIndex > 0 ? allPages[currentIndex - 1] : null;
  const nextPage =
    currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full relative"
      >
        <img
          src={
            page.cover ??
            "https://img.freepik.com/foto-gratis/joven-escribiendo-cuaderno-sesion-estudio_23-2149285403.jpg?semt=ais_hybrid&w=740&q=80"
          }
          alt=""
          className="w-full rounded-2xl absolute top-0 left-0"
          style={{
            height: "260px",
            objectFit: "cover",
            filter: "blur(13px)",
            scale: "1",
            opacity: 0.6,
          }}
        />
        <img
          src={
            page.cover ??
            "https://img.freepik.com/foto-gratis/joven-escribiendo-cuaderno-sesion-estudio_23-2149285403.jpg?semt=ais_hybrid&w=740&q=80"
          }
          alt=""
          className="w-full rounded-2xl relative"
          style={{
            height: "260px",
            objectFit: "cover",
          }}
        />
        <div className="absolute w-full h-full bg-black/20 z-5 top-0 left-0 rounded-2xl"></div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Content container with glassmorphism */}
        <article
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 shadow-2xl shadow-black/20 mb-8 z-10"
          style={{
            transform: "translateY(-100px)",
            maxWidth: "90%",
            margin: "auto",
          }}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h1 className="text-white mb-8 pb-4 border-b border-white/10">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-white mt-10 mb-4">{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-white mt-8 mb-3">{children}</h3>
              ),
              p: ({ children }) => (
                <p className="text-slate-300 mb-6 leading-relaxed">
                  {children}
                </p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-inside mb-6 space-y-2 text-slate-300">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside mb-6 space-y-2 text-slate-300">
                  {children}
                </ol>
              ),
              li: ({ children }) => (
                <li className="text-slate-300 ml-4">{children}</li>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-blue-400/50 pl-6 py-2 my-6 bg-blue-500/5 rounded-r-lg">
                  <div className="text-slate-300 italic">{children}</div>
                </blockquote>
              ),
              code: ({ children, className }) => {
                const isBlock = className?.includes("language-");
                if (isBlock) {
                  return (
                    <pre className="bg-slate-950/50 border border-white/10 rounded-xl p-6 overflow-x-auto mb-6">
                      <code className="text-sm text-blue-300">{children}</code>
                    </pre>
                  );
                }
                return (
                  <code className="bg-slate-800/50 text-blue-300 px-2 py-1 rounded text-sm border border-white/10">
                    {children}
                  </code>
                );
              },
              table: ({ children }) => (
                <div className="overflow-x-auto mb-6">
                  <table className="w-full border-collapse bg-white/5 rounded-xl overflow-hidden">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-white/10">{children}</thead>
              ),
              th: ({ children }) => (
                <th className="px-6 py-3 text-left text-white border-b border-white/10">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="px-6 py-4 text-slate-300 border-b border-white/5">
                  {children}
                </td>
              ),
              strong: ({ children }) => (
                <strong className="text-white">{children}</strong>
              ),
              hr: () => <hr className="border-white/10 my-8" />,
              img: ({ src, alt }) => (
                <img className="rounded-lg w-full my-4" alt={alt} src={src} />
              ),
            }}
          >
            {page.content}
          </ReactMarkdown>
        </article>

        {/* Navigation buttons */}
        <div className="flex justify-between items-center gap-4">
          {prevPage ? (
            <motion.button
              whileHover={{ scale: 1.02, x: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate(prevPage.id)}
              className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
            >
              <ChevronLeft className="w-5 h-5 text-blue-300 group-hover:text-blue-200 transition-colors" />
              <div className="text-left">
                <p className="text-xs text-slate-500 mb-1">Anterior</p>
                <p className="text-sm text-slate-300 group-hover:text-white transition-colors">
                  {prevPage.title}
                </p>
              </div>
            </motion.button>
          ) : (
            <div />
          )}

          {nextPage && (
            <motion.button
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate(nextPage.id)}
              className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="text-right">
                <p className="text-xs text-slate-500 mb-1">Siguiente</p>
                <p className="text-sm text-slate-300 group-hover:text-white transition-colors">
                  {nextPage.title}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-blue-300 group-hover:text-blue-200 transition-colors" />
            </motion.button>
          )}
        </div>
      </motion.div>
    </>
  );
}
