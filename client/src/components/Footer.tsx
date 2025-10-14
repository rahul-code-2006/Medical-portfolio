export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t py-8">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center text-sm text-muted-foreground">
          <p data-testid="text-footer">
            © {currentYear} Rahul Rajesh Mhatre. Built with passion for medicine.
          </p>
        </div>
      </div>
    </footer>
  );
}
