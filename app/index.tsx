import Button from "@/components/button";
import BlueskyIcon from "@/components/icons/brand-bluesky.svg" with { type: "text" };
import GitHubIcon from "@/components/icons/brand-github.svg" with { type: "text" };
import MailIcon from "@/components/icons/mail.svg" with { type: "text" };
import YouTubeIcon from "@/components/icons/brand-youtube.svg" with { type: "text" };
import { loadMetadata } from "@/lib/render";
import { dateFormat } from "@/lib/utils";
import { Link, Svg } from "buntal";
import { readdirSync } from "fs";

export const $ = async () => {
  const files = readdirSync("./app/writings/[[...slug]]", {
    recursive: true,
  }).filter(
    (file) => typeof file === "string" && file.endsWith(".mdx"),
  ) as string[];
  return {
    posts: files
      .map(
        (file) =>
          ({
            ...loadMetadata(`./app/writings/[[...slug]]/${file}`),
            slug: file.replace(/\.mdx$/, ""),
          }) as {
            title: string;
            slug: string;
            published: string | Date;
            [key: string]: unknown;
          },
      )
      .sort((a, b) => {
        const dateA = new Date(a.published);
        const dateB = new Date(b.published);
        return dateB.getTime() - dateA.getTime();
      }),
  };
};

export default function HomePage({
  data,
}: Readonly<{
  data?: Awaited<ReturnType<typeof $>>;
}>) {
  return (
    <div className="container min-h-svh flex flex-col justify-center py-8">
      <div className="flex flex-col-reverse md:flex-row gap-6 lg:gap-8 justify-center mx-auto max-w-3xl w-full">
        <div className="prose">
          <h2>M Gilang Januar</h2>
          <p className="sm:text-balance text-base">
            Expert multi-modal applied AI engineer, SaaS creator, and solo founder of an AI-based
            software agency in Indonesia.
          </p>
          <div className="flex items-center gap-2.5">
            <a
              href="https://bsky.app/profile/did:plc:fth3asm6yevtzy6qeze3bi7o"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Go to lang.ski on Bluesky"
            >
              <Button
                className="p-0 size-10"
                variant="ghost"
                aria-label="Bluesky"
              >
                <Svg className="[&>svg]:size-5" src={BlueskyIcon} />
              </Button>
            </a>
            <a
              href="https://github.com/mgilangjanuar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Go to mgilangjanuar on GitHub"
            >
              <Button
                className="p-0 size-10"
                variant="ghost"
                aria-label="GitHub"
              >
                <Svg className="[&>svg]:size-5" src={GitHubIcon} />
              </Button>
            </a>
            <a
              href="https://youtube.com/mgilangjanuar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch mgilangjanuar on YouTube"
            >
              <Button
                className="p-0 size-10"
                variant="ghost"
                aria-label="YouTube"
              >
                <Svg className="[&>svg]:size-5" src={YouTubeIcon} />
              </Button>
            </a>
            <a
              href="mailto:hi@lang.ski"
              rel="noopener noreferrer"
              aria-label="Email me at hi@lang.ski"
            >
              <Button
                className="p-0 size-10"
                variant="ghost"
                aria-label="Email"
              >
                <Svg className="[&>svg]:size-5" src={MailIcon} />
              </Button>
            </a>
          </div>
          <h3>projects</h3>
          <ul className="list-none pl-0 flex flex-wrap gap-2 flex-row [&>li]:my-0 [&>li]:pl-0 space-x-1.5">
            <li>
              <a
                className="font-normal no-underline hover:[&>span:first-child]:underline"
                href="https://buntaljs.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Buntal JS</span>{" "}
                <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
            <li>
              <a
                className="font-normal line-through hover:[&>span:first-child]:underline"
                href="https://chat.helpedby.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Helpedby AI</span>{" "}
                <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
            <li>
              <a
                className="font-normal no-underline hover:[&>span:first-child]:underline"
                href="https://notes.helpedby.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Notes</span> <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
            <li>
              <a
                className="font-normal line-through hover:[&>span:first-child]:underline"
                href="#"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>NextReady</span>{" "}
                <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
            <li>
              <a
                className="font-normal no-underline hover:[&>span:first-child]:underline"
                href="https://uselateron.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>LaterOn</span>{" "}
                <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
            <li>
              <a
                className="font-normal no-underline hover:[&>span:first-child]:underline"
                href="https://voicetaking.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>VoiceTaking</span>{" "}
                <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
            <li>
              <a
                className="font-normal no-underline hover:[&>span:first-child]:underline"
                href="https://menjadisolopreneur.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Menjadi Solopreneur</span>{" "}
                <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
          </ul>
          <h3>writings</h3>
          <ul>
            {data?.posts?.map((post) => (
              <li key={post.slug}>
                <Link
                  className="font-normal no-underline hover:underline"
                  href={`/writings/${post.slug}`}
                >
                  {post.title || post.slug}{" "}
                  <span className="whitespace-nowrap">
                    ({dateFormat(post.published)})
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <h3>talks</h3>
          <ul>
            <li>
              <a
                className="font-normal no-underline hover:[&>span:first-child]:underline"
                href="https://x.com/idswdev/status/1857691980568133814"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <strong className="font-semibold">
                    Best Practice == Bullsh*t?
                  </strong>
                  , <em>IDSW Conference</em> (Nov 2024)
                </span>{" "}
                <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
            <li>
              <a
                className="font-normal no-underline hover:[&>span:first-child]:underline"
                href="https://pitch.com/v/solopreneurship-5dmwh9"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <strong className="font-semibold">Solopreneurship</strong>,{" "}
                  <em>Guest Lecture at University of Indonesia</em> (Mar 2024)
                </span>{" "}
                <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
            <li>
              <a
                className="font-normal no-underline hover:[&>span:first-child]:underline"
                href="https://www.youtube.com/watch?v=k_baN_tPcts"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <strong className="font-semibold">
                    The Business Mind in a Pragmatic Engineer: &ldquo;Building
                    Boring Business&rdquo;
                  </strong>
                  , <em>Teknum Conference</em> (Nov 2023)
                </span>{" "}
                <span className="font-mono">↗&#xFE0E;</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-6">
          <pre className="leading-tight tracking-wide sm:text-[5px] text-[4px] not-prose w-fit">
            {`?.                                                                            .?


                                  .:~!7777!^: ::
                              ^!JG#@@@@@@@@@&G5G#Y:
                            7B@@@@@@@@@&BB#&#@@GB@&^
                          7B@@@@@@@###&@&#GPBG@@B@@B557
                        .?@@@@@@@#B####&@@@@&@&@@@@@@@@~
                        P&@@@@@@@@#5JJ5PGY???J7J77P@@@@&^
                        ?@@@@@@@@J.                !@@@@7
                        7@@@@#GY^                  .&@@@^
                        5@@@@7                     .#@@&.
                        ~&@@J                       ~@@G
                          5@B::JPBG5Y?!:    ~7?Y5P5J:.#&:
                        ?5PBY#??5P&BBBGPY5GPGG#B5Y7PGBJ5.
                        J5YP 5::::?^:.?G:!B.^:J!.^ J!P7#.
                        .JJG ~J:..  .~5:  ??.     ~J^P!7
                          77Y^ :~~~~~J?.    ~J~~~~~~ ??J
                          7YY       !^~7!!!~!       P?^
                            5~       .::::..       J7
                            :5^    :!7?JJJJ7!.    7?
                              ^#7.    .!777~     :J!
                              ^P7P?:    ...    ^?Y5
                          .!YB7 :Y#P7^:...:~J5J:.G7.
                      .^7YB@@P    :JB&&&&&&BJ:   5@#Y7^.
                  :~JP#@@@@@@#!      :!7?!^     ^#@@@@@&GY7^
              :!YG&@@@@@@@@@@@@G?:           .~5&@@@@@@@@@@@B57^
            :?G&@@@@@@@@@@@@@@@@@@@BPY?7777?YP#@@@@@@@@@@@@@@@@@@#5!.
          !&@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@&#G5Y7:
          .!B@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@&#GPY?!^:
            .?&@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@&#BPY?!^:.
              :Y@@@@@@@@@@@@@@@@@@@@@@&BG5J7~:.
                ^P@@@@@@@@@@@@&#G5J7~^.
                  !B@@&#BPY?!^:.
                    .!~:.


?.                                                                            .?`}
          </pre>
        </div>
      </div>
    </div>
  );
}
