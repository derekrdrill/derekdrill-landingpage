import Image from "next/image";
import Link from "next/link";

import { notFoundCopy } from "@/lib/constants/notFound";
import { siteConfig } from "@/lib/constants/site";
import { notFoundStyles } from "@/lib/styles/notFoundStyles";

export default function NotFound() {
  const { notFoundBitmoji } = siteConfig;

  return (
    <main id="main" className={notFoundStyles.main}>
      <div className={notFoundStyles.container}>
        <Image
          src={notFoundBitmoji.src}
          alt={notFoundBitmoji.alt}
          width={notFoundBitmoji.width}
          height={notFoundBitmoji.height}
          className={notFoundStyles.image}
        />
        <h1 className={notFoundStyles.title}>{notFoundCopy.title}</h1>
        <p className={notFoundStyles.description}>{notFoundCopy.description}</p>
        <Link href="/" className={notFoundStyles.link}>
          {notFoundCopy.homeLabel}
        </Link>
      </div>
    </main>
  );
}
