import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="py-section">
      <Container className="flex flex-col items-center justify-center py-section text-center">
        <p className="text-headline-md font-extrabold text-brand-accent">404</p>
        <h1 className="mt-2 text-headline-xl font-bold text-ink-primary">
          Halaman Berita Tidak Ditemukan
        </h1>
        <p className="mt-2 max-w-md text-body text-ink-secondary">
          Maaf, berita yang Anda cari mungkin telah dipindahkan atau tautan
          tidak valid.
        </p>
        <div className="mt-panel">
          <Button href="/" variant="primary" size="md">
            <ArrowLeftIcon size={16} weight="bold" />
            <span>Kembali ke Beranda</span>
          </Button>
        </div>
      </Container>
    </main>
  );
}
