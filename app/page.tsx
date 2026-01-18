import Image from "next/image";
import styles from "./page.module.css";
import { createSupabaseAdminClient } from "@/lib/supabaseAdmin";
import GoalInput from "@/components/GoalInput";

export default function Home() {
  const envOk =
    !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p className="text-sm text-slate-600">
          Tailwind is on. If you see this in gray, it’s working.
        </p>
        <SupabaseSmoke envOk={envOk} />
        <GoalInput />
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <h1>To get started, edit the page.tsx file.</h1>
          <p>
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}

async function SupabaseSmoke({ envOk }: { envOk: boolean }) {
  if (!envOk) {
    return (
      <p className="text-sm text-amber-700">
        Supabase env missing. Copy `.env.local.example` to `.env.local` and fill values.
      </p>
    );
  }

  const supabase = createSupabaseAdminClient();
  const { error } = await supabase.from("plans").select("id").limit(1);

  if (error) {
    // Avoid rendering detailed backend errors in UI.
    console.error("Supabase query failed", error);
    return (
      <p className="text-sm text-red-700">
        Supabase query failed. Check server logs.
      </p>
    );
  }

  return <p className="text-sm text-emerald-700">Supabase query: OK</p>;
}
