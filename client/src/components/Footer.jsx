export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-2 px-4 py-6 text-sm text-muted-foreground sm:px-6">
        <p>Auth App, built by Prakash Khadka</p>
        <a className="font-semibold underline-offset-4 hover:text-foreground hover:underline" href="https://github.com/Prakashkhadka7/mern-auth" target="_blank" rel="noopener noreferrer">
          Source on GitHub
        </a>
      </div>
    </footer>
  );
}
