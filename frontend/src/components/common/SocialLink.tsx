type SocialLinkProps = { label: string; title: string };

export function SocialLink({label, title}: { label: string; title: string }) {
    return (
        <a href="#" onClick={(event) => event.preventDefault()} aria-label={title}
           title={`${title} — добавьте ссылку автора`}
           className="flex h-10 min-w-10 items-center justify-center rounded-xl border border-[#aaa9bd] bg-white px-2 text-[10px] font-extrabold text-[#55536f] transition hover:-translate-y-0.5 hover:border-[#7f77a5] hover:text-[#504876]">
            {label}
        </a>
    );
}

