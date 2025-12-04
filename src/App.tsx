import { useState } from "react";
import { Hero3D } from "./components/Hero3D";
import { Sidebar } from "./components/Sidebar";
import { MarkdownRenderer } from "./components/MarkdownRenderer";
import { SearchBar } from "./components/SearchBar";
import { Breadcrumbs } from "./components/Breadcrumbs";
import { content, ContentPage } from "./data/content";
import { BG3D } from "./components/common/3dbg";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<ContentPage[]>([]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setSearchResults([]);
      return;
    }

    const results = content.filter(
      (page) =>
        page.title.toLowerCase().includes(query.toLowerCase()) ||
        page.content.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(results);
  };

  const handlePageChange = (pageId: string) => {
    setCurrentPage(pageId);
    setSearchQuery("");
    setSearchResults([]);
  };

  const getCurrentPageData = () => {
    return content.find((page) => page.id === currentPage);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative">
      {/* Fondo 3D externalizado */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <BG3D />
      </div>

      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />

      <div
        className={`transition-all duration-300 ${
          sidebarOpen ? "ml-80" : "ml-0"
        }`}
      >
        {currentPage === "home" ? (
          <Hero3D onExplore={() => setCurrentPage("5.1")} />
        ) : (
          <main className="min-h-screen px-8 py-12">
            <div className="max-w-4xl mx-auto">
              <SearchBar
                onSearch={handleSearch}
                searchQuery={searchQuery}
                searchResults={searchResults}
                onResultClick={handlePageChange}
              />

              {searchQuery === "" && (
                <>
                  <Breadcrumbs currentPage={getCurrentPageData()} />
                  <MarkdownRenderer
                    page={getCurrentPageData()}
                    onNavigate={handlePageChange}
                    allPages={content}
                  />
                </>
              )}
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
