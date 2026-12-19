import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/container";

interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Contact", href: "#contact" },
      { label: "Blog", href: "#contact" },
    ],
  },
  {
    heading: "Socials",
    links: [
      { label: "Facebook", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
  {
    heading: "Register",
    links: [
      { label: "Sign Up", href: "#pricing" },
      { label: "Login", href: "#pricing" },
      { label: "Book a demo", href: "#contact" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="border-border bg-background overflow-hidden border-t">
      <Container className="pt-16 pb-6 sm:pt-20 sm:pb-8">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:gap-16">
          <div className="max-w-xs shrink-0">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/assets/logos/startup-mark.svg"
                alt="StartUp"
                width={29}
                height={24}
                className="h-6 w-auto"
              />
              <span className="text-foreground text-sm font-semibold tracking-[-0.015em]">
                StartUp
              </span>
            </Link>
            <p className="text-muted-foreground mt-4 text-sm">
              &copy; {new Date().getFullYear()} StartUp. All rights reserved.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-10 lg:gap-14">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-foreground text-sm font-semibold">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="mt-14 select-none sm:mt-20">
          <p className="from-foreground/10 dark:from-foreground/12 bg-linear-to-b to-transparent bg-clip-text text-center text-[clamp(3.75rem,17vw,12.5rem)] leading-none font-bold tracking-[-0.04em] text-transparent uppercase">
            StartUp
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
