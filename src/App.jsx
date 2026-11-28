import React, { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Clergy from "./components/Clergy";
import History from "./components/History";
import Schedule from "./components/Schedule";
import Anbiyams from "./components/Anbiyams";
import Ministries from "./components/Ministries";
import ParishCouncil from "./components/ParishCouncil";
import Institutions from "./components/Institutions";
import Convent from "./components/Convent";
import NewsEvents from "./components/NewsEvents";
import Gallery from "./components/Gallery";
import Prayers from "./components/Prayers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ParishChatbot from "./components/ParishChatbot";

const ROUTE_TITLES = {
  "/": "St. Andrew's Catholic Church | Choolai, Chennai — Established 1830",
  "/clergy": "Clergy | St. Andrew's Catholic Church, Choolai",
  "/history": "History | St. Andrew's Catholic Church, Choolai",
  "/schedule": "Mass & Devotion Schedule | St. Andrew's Catholic Church, Choolai",
  "/anbiyams": "24 Anbiyams | St. Andrew's Catholic Church, Choolai",
  "/ministries": "Ministries & Associations | St. Andrew's Catholic Church, Choolai",
  "/parish-council": "Parish Pastoral Council | St. Andrew's Catholic Church, Choolai",
  "/institutions": "Educational Institutions | St. Andrew's Catholic Church, Choolai",
  "/convent": "FSJ Convent & School | St. Andrew's Catholic Church, Choolai",
  "/news-events": "News & Events | St. Andrew's Catholic Church, Choolai",
  "/gallery": "Photo Gallery | St. Andrew's Catholic Church, Choolai",
  "/prayers": "Prayers | St. Andrew's Catholic Church, Choolai",
  "/contact": "Contact & Prayer Requests | St. Andrew's Catholic Church, Choolai",
};

function AppContent() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || ROUTE_TITLES["/"];
  }, [pathname]);

  return (
    <div className="app-root">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className={isHome ? undefined : "subpage-main"}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Clergy />
                <History isLandingPreview />
                <Schedule />
                <Anbiyams />
                <Ministries />
                <ParishCouncil />
                <Institutions />
                <Convent />
                <NewsEvents />
                <Gallery />
                <Prayers />
                <Contact />
              </>
            }
          />
          <Route path="/clergy" element={<Clergy />} />
          <Route path="/history" element={<History />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/anbiyams" element={<Anbiyams />} />
          <Route path="/ministries" element={<Ministries />} />
          <Route path="/parish-council" element={<ParishCouncil />} />
          <Route path="/institutions" element={<Institutions />} />
          <Route path="/convent" element={<Convent />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/prayers" element={<Prayers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
      <ParishChatbot />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
