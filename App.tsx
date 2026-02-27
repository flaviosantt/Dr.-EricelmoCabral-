
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustMetrics from './components/TrustMetrics';
import AuthorityBar from './components/AuthorityBar';
import About from './components/About';
import Associates from './components/Associates';
import PainSection from './components/PainSection';
import Process from './components/Process';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import UrgencyBanner from './components/UrgencyBanner';
import FAQ from './components/FAQ';
import Calculator from './components/Calculator';
import CalculatorPage from './components/CalculatorPage';
import BlogPostCalculator from './components/BlogPostCalculator';
import Blog from './components/Blog';
import BlogPostPage from './components/BlogPostPage';
import InstagramFeed from './components/InstagramFeed';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackToTop from './components/BackToTop';
import MemberArea from './components/MemberArea';
import ClientArea from './components/ClientArea';
import TermsOfUse from './components/TermsOfUse';
import PrivacyPolicy from './components/PrivacyPolicy';
import CookieBanner from './components/CookieBanner';
import { AppView, SectionId, BlogPost } from './types';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [view, setView] = useState<AppView>('home');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const handleOpenPost = (post: BlogPost) => {
    setSelectedPost(post);
    setView('blog-post');
  };

  const renderContent = () => {
    switch (view) {
      case 'home':
        return (
          <div className="w-full">
            <Hero setView={setView} />
            <TrustMetrics />
            <AuthorityBar />
            
            <div id={SectionId.About}>
               <About setView={setView} />
            </div>

            <Associates />

            <PainSection setView={setView} />

            <div id={SectionId.Services}>
              <Process />
              <Services />
            </div>
            
            <Testimonials />
            <UrgencyBanner setView={setView} />
            
            <InstagramFeed />

            <Calculator />
            
            <div id={SectionId.FAQ}>
              <FAQ />
            </div>
            
            <div id={SectionId.Contact}>
              <Contact />
            </div>
          </div>
        );
      case 'calculator-page':
        return <CalculatorPage setView={setView} />;
      case 'blog-post-calc':
        return <BlogPostCalculator setView={setView} />;
      case 'about':
        return <About setView={setView} isFullPage={true} />;
      case 'portal':
        return <div className="min-h-screen bg-bg-soft"><MemberArea setView={setView} /></div>;
      case 'client-portal':
        return <div className="min-h-screen bg-bg-soft"><ClientArea setView={setView} /></div>;
      case 'blog':
        return <div className="pt-24"><Blog onOpenPost={handleOpenPost} /></div>;
      case 'blog-post':
        return selectedPost ? <BlogPostPage post={selectedPost} setView={setView} /> : <div className="pt-24"><Blog onOpenPost={handleOpenPost} /></div>;
      case 'terms':
        return <TermsOfUse />;
      case 'privacy':
        return <PrivacyPolicy />;
      default:
        return <div className="pt-24"><Services /></div>;
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden selection:bg-gold-metallic/30 bg-white">
      {view !== 'portal' && view !== 'client-portal' && <Header isScrolled={isScrolled} setView={setView} currentView={view} />}
      
      <main className="w-full">
        {renderContent()}
      </main>
      
      {view !== 'portal' && view !== 'client-portal' && view !== 'blog-post' && <Footer setView={setView} />}
      
      {view !== 'portal' && view !== 'client-portal' && (
        <>
          <ChatBot />
          <FloatingWhatsApp />
          <BackToTop />
        </>
      )}
      <CookieBanner />
    </div>
  );
};

export default App;
