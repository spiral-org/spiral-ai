import Head from "next/head";

export default function BaseLayout({
  title,
  description,
  children,
}: {
  title?: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Head>
        <title key="title">
          {`Spiral Builder | ${title ?? "Custom Discord Bots for Free"}`}
        </title>
        <meta
          name="description"
          key="description"
          content={
            description ||
            "Spiral Builder - Build Discord bot plugins with a visual flow editor."
          }
        />
        <meta property="og:site_name" key="og:site_name" content="spiral-builder" />
        <meta property="og:image" key="og:site_name" content="/logo.png" />
      </Head>

      {children}
    </>
  );
}
