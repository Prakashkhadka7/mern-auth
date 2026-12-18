import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import Pass from "@/components/Pass";

const STACK = [
  ["Interface", "React, Redux Toolkit, Tailwind CSS", "Remembers who is signed in and keeps private pages private."],
  ["API", "Node.js, Express", "Checks every request before it touches an account."],
  ["Accounts", "MongoDB", "One record per person, with unique usernames and emails."],
  ["Sign-in", "JWT, bcrypt, Firebase", "Signed sessions, hashed passwords and Google sign-in."],
  ["Photos", "Cloudinary", "Stores and delivers profile pictures."],
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h1 className="text-4xl sm:text-5xl">Accounts, done properly</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Auth App is a complete account system: sign-up, sign-in with email or Google, profile editing, photo upload and account deletion. It can stand alone or be the front door to a larger product.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/sign-up">Create account</Link></Button>
            <Button asChild size="lg" variant="outline">
              <a href="https://github.com/Prakashkhadka7/mern-auth" target="_blank" rel="noopener noreferrer">View the code</a>
            </Button>
          </div>
        </div>
        <Pass name="Auth App" seed="Auth App" detailLabel="Type" detail="Account system" />
      </div>
      <h2 className="mt-20 text-3xl">What it&apos;s built with</h2>
      <dl className="mt-8 divide-y border-y">
        {STACK.map(([part, tools, role]) => (
          <div key={part} className="grid gap-1 py-5 sm:grid-cols-[1fr_2fr_3fr] sm:gap-8">
            <dt className="font-semibold">{part}</dt>
            <dd>{tools}</dd>
            <dd className="text-muted-foreground">{role}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
