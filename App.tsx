import { useRef, useCallback } from 'react';
import { Toaster, toast } from 'sonner';
import { Header } from '@/sections/Header';
import { HeroSection } from '@/sections/HeroSection';
import { UploadSection } from '@/sections/UploadSection';
import { GallerySection } from '@/sections/GallerySection';
import { useGallery } from '@/hooks/useGallery';
import './App.css';

function App() {
  const uploadRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const {
    filteredItems,
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    addItem,
    deleteItem,
    isLoaded,
  } = useGallery();

  const handleNavigate = useCallback((section: 'hero' | 'upload' | 'gallery') => {
    const refs = {
      hero: heroRef,
      upload: uploadRef,
      gallery: galleryRef,
    };
    refs[section].current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleUpload = useCallback((imageUrl: string, prompt: string, tags: string[]) => {
    addItem(imageUrl, prompt, tags);
    toast.success('Image saved to your gallery!');
    // Scroll to gallery after a short delay
    setTimeout(() => {
      galleryRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  }, [addItem]);

  const handleDelete = useCallback((id: string) => {
    deleteItem(id);
    toast.success('Image deleted');
  }, [deleteItem]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#F6F5F2] flex items-center justify-center">
        <div className="animate-pulse text-[#6F6F6F]">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F5F2]">
      <Toaster 
        position="bottom-right" 
        toastOptions={{
          style: {
            background: '#fff',
            border: '1px solid rgba(20,20,20,0.08)',
            borderRadius: '16px',
          },
        }}
      />
      
      <Header onNavigate={handleNavigate} />

      <main>
        <div ref={heroRef}>
          <HeroSection onScrollToUpload={() => handleNavigate('upload')} />
        </div>
        
        <div ref={uploadRef}>
          <UploadSection onUpload={handleUpload} />
        </div>
        
        <div ref={galleryRef}>
          <GallerySection
            items={filteredItems}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            onDelete={handleDelete}
          />
        </div>
      </main>

      <footer className="bg-[#141414] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-lg tracking-tight">
                Gemini Gallery
              </span>
            </div>
            <p className="text-white/60 text-sm">
              A quiet space for your AI-generated creations
            </p>
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Gemini Gallery
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
