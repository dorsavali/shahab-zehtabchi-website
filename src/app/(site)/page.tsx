import { SiteFontPreview } from "@/components/site-font";
import { HomePage } from "@/features/home/home-page";

export default async function Page({ searchParams }: PageProps<"/">) {
  const { fontPreview, menuFontPreview } = await searchParams;

  return (
    <>
      {typeof fontPreview === "string" && (
        <SiteFontPreview
          body={fontPreview}
          menu={typeof menuFontPreview === "string" ? menuFontPreview : undefined}
        />
      )}
      <HomePage />
    </>
  );
}
