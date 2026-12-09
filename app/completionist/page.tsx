import Link from "next/link";
import { collections } from "@/data/collections";

// One link per collection in data/collections.ts.
export default function CompletionistPage() {
    return (
        <div className="p-4 flex flex-col gap-4">
            {collections.map((c) => (
                <Link key={c.slug} href={`/completionist/${c.slug}`} className="text-lg text-zinc-500 hover:text-zinc-300">
                    {c.name}
                </Link>
            ))}
        </div>
    );
}
