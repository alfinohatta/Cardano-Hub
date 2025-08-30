export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-6 py-8 lg:px-8">
        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          <div className="text-center md:text-left">
            <p className="font-semibold text-foreground">Cardano Hub</p>
            <p className="text-sm text-muted-foreground">Advancing Public Digital Infrastructure.</p>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} The Cardano Foundation. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
