import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Stack from '@/components/Skills';
import Projects from '@/components/Projects';
import GitHubActivity from '@/components/GitHubActivity';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="container pb-20 space-y-16">
        <Hero />
        <Experience />
        <Stack />
        <Projects />
        <GitHubActivity />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
