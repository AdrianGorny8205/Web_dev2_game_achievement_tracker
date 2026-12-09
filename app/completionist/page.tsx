import Link from "next/link";

const links = [
    const links = [
    { href: "/completionist/grubs", label: "Grubs" },
    { href: "/completionist/upgrades", label: "upgrades" },
    { href: "/completionist/wanders-journal", label: "Wanderer's Journal" },
    { href: "/completionist/Kings-idols", label: "Kings Idols" },
    { href: "/completionist/hallownest-seals", label: "Hallownest Seals" },
    { href: "/completionist/Arcane-eggs", label: "Arcane Eggs" },
    {href: "/completionist/charms", label: "Charms" },

];

export default function Home() {
    return (
        <div className="p-4 flex flex-col gap-4">

            <Link href={links[0].href} className="text-lg text-zinc-500">
                {links[0].label}
            </Link>

            <Link href={links[1].href} className="text-lg text-zinc-500">
                {links[1].label}
            </Link>
            <Link href={links[2].href} className="text-lg text-zinc-500">
                {links[2].label}
            </Link>
            <Link href={links[3].href} className="text-lg text-zinc-500">
                {links[3].label}
            </Link>
            <Link href={links[4].href} className="text-lg text-zinc-500">
                {links[4].label}
            </Link>
            <Link href={links[5].href} className="text-lg text-zinc-500">
                {links[5].label}
            </Link>
            <Link href={links[6].href} className="text-lg text-zinc-500">
                {links[6].label}
            </Link>

        </div>
    );
}
